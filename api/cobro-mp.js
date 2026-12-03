// /api/cobro-mp — cobrar las propuestas con el Mercado Pago de cada freelancer (ver
// _lib/mp-connect.js). Una sola función para todo (el plan de Vercel limita la cantidad):
//   GET  ?code&state                     vuelta del OAuth: guarda la cuenta y vuelve a la app
//   POST { accion: 'vincular' }          (dueño) devuelve la URL para autorizar en Mercado Pago
//   POST { accion: 'estado' }            (dueño) si está configurado y si su cuenta está vinculada
//   POST { accion: 'desvincular' }       (dueño) borra la cuenta vinculada
//   POST { accion: 'pagar', id }         (cliente) link de pago del primer pago de una propuesta
//                                        aceptada; el monto lo calcula el servidor
//   POST { accion: 'estado-pago', id }   (cliente) estado del pago al volver de Mercado Pago:
//                                        el servidor lo busca en Mercado Pago y lo registra
// La confirmación de cada pago llega por el aviso de Mercado Pago (notification_url →
// api/mercadopago?cobro=<id>); ver _lib/cobros-mp.js y src/pagos.js.
import { ID_PROPUESTA } from '../src/aceptacion.js';
import { pagoEsperado, pagoPublico } from '../src/pagos.js';
import { FieldValue, firestore, sesionDeLaSolicitud } from './_lib/firebase-admin.js';
import { ErrorHttp, fallar, leerPost, responder } from './_lib/http.js';
import { crearAvisador, urlAppDe } from './_lib/avisos.js';
import { planesActivosPara } from './_lib/planes-activos.js';
import { sincronizarPagos as sincronizarPagosReal } from './_lib/cobros-mp.js';
import { ipDe } from '../src/limites.js';
import { crearLimitador } from './_lib/limite-frecuencia.js';
import {
  credenciales, crearPreferencia, cuentasMp, datosDeLaCuenta, firmarEstado, pedirToken,
  registroDeCuenta, tokenVigente, urlAutorizacion, verificarEstado
} from './_lib/mp-connect.js';

const redirigir = (res, url) => {
  res.setHeader('Cache-Control', 'no-store');
  res.statusCode = 302;
  res.setHeader('Location', url);
  return res.end();
};

// Al volver de pagar, el link pregunta varias veces: a Mercado Pago se le consulta como mucho
// una vez cada tanto por propuesta.
const PAUSA_CONSULTA_MS = 4000;
// No se crea otro pago si el anterior ya se acreditó o Mercado Pago lo está revisando.
const PAGO_EN_CURSO = { acreditado: 'ya-pagado', 'en-mediacion': 'ya-pagado', 'en-proceso': 'pago-en-proceso' };

export const crearHandler = ({
  db, sesionDe, entorno = process.env, fetchFn = fetch, ahora = () => Date.now(),
  sincronizarPagos = sincronizarPagosReal, avisar = async () => {},
  limitar = async () => ({ pasa: true })
}) => async (req, res) => {
  const cred = credenciales(entorno);
  const app = urlAppDe(req);
  const redirectUri = `${app}/api/cobro-mp`;

  // ---------- Vuelta del OAuth ----------
  if (req.method === 'GET') {
    const { code, state, error } = req.query || {};
    if (!cred) return redirigir(res, `${app}/cuenta?mp=no-configurado`);
    if (error || !code) return redirigir(res, `${app}/cuenta?mp=cancelado`);
    const uid = verificarEstado(state, { secreto: cred.secreto, ahora: ahora() });
    if (!uid) return redirigir(res, `${app}/cuenta?mp=vencido`);
    try {
      const respuesta = await pedirToken(fetchFn, cred, { grant_type: 'authorization_code', code: String(code), redirect_uri: redirectUri });
      const cuenta = await datosDeLaCuenta(fetchFn, respuesta.access_token).catch(() => null);
      await cuentasMp(db).doc(uid).set({
        ...registroDeCuenta({ respuesta, cuenta, secreto: cred.secreto, ahora: ahora() }),
        vinculada: FieldValue.serverTimestamp()
      });
      return redirigir(res, `${app}/cuenta?mp=vinculado`);
    } catch (e) {
      console.error('No se pudo vincular la cuenta de Mercado Pago:', e.message);
      return redirigir(res, `${app}/cuenta?mp=error`);
    }
  }

  const cuerpo = leerPost(req, res);
  if (!cuerpo) return;
  try {
    // ---------- Pagar (cliente, sin sesión) ----------
    if (cuerpo.accion === 'pagar') {
      if (typeof cuerpo.id !== 'string' || !ID_PROPUESTA.test(cuerpo.id)) return responder(res, 400, { error: 'id-invalido' });
      if (!cred) return responder(res, 503, { error: 'mp-no-configurado' });
      // Cada intento crea un pago en el Mercado Pago del freelancer: con límite por IP y por propuesta.
      await limitar({ endpoint: 'mp-pagar', ip: ipDe(req), recurso: cuerpo.id, siFalla: null });
      const snap = await db().collection('proposals').doc(cuerpo.id).get();
      const doc = snap.exists ? snap.data() : null;
      if (!doc || doc.publico !== true) return responder(res, 404, { error: 'no-disponible' });
      // Lo aceptado (con los opcionales que eligió el cliente): de ahí sale el monto.
      const esperado = pagoEsperado(doc);
      if (esperado.error) return responder(res, esperado.estado, { error: esperado.error });
      if (PAGO_EN_CURSO[doc.pago?.estado]) return responder(res, 409, { error: PAGO_EN_CURSO[doc.pago.estado] });
      const token = await tokenVigente({ db, uid: doc.userId, cred, fetchFn, ahora: ahora() });
      if (!token) return responder(res, 409, { error: 'mp-no-vinculado' });
      const titulo = String(esperado.contenido.propuesta.titulo || doc.title || 'Propuesta').trim().slice(0, 200);
      // La vuelta no dice cómo salió el pago: el link se lo pregunta al servidor ('estado-pago').
      const vuelta = `${app}/p/${encodeURIComponent(cuerpo.id)}?pago=mp`;
      const preferencia = await crearPreferencia(fetchFn, token, {
        items: [{ id: cuerpo.id, title: `${titulo} · ${esperado.concepto}`.slice(0, 250), quantity: 1, unit_price: esperado.monto, currency_id: 'ARS' }],
        external_reference: cuerpo.id,
        // source_news=webhooks: solo avisos Webhooks (los que vienen firmados), no los IPN.
        notification_url: `${app}/api/mercadopago?cobro=${encodeURIComponent(cuerpo.id)}&source_news=webhooks`,
        metadata: { propuesta: cuerpo.id, numero_pago: esperado.numero },
        back_urls: { success: vuelta, pending: vuelta, failure: vuelta },
        auto_return: 'approved',
        ...(doc.aceptacion.nombre ? { payer: { name: String(doc.aceptacion.nombre).slice(0, 120) } } : {})
      });
      const url = preferencia.init_point || preferencia.sandbox_init_point;
      if (!url) throw new Error('Mercado Pago no devolvió el link de pago');
      return responder(res, 200, { url, monto: esperado.monto, concepto: esperado.concepto });
    }

    // ---------- Estado del pago (cliente, sin sesión) ----------
    // El estado lo trae Mercado Pago y lo valida el servidor: nada de lo que mande el
    // navegador (ni la URL de vuelta) cambia un pago.
    if (cuerpo.accion === 'estado-pago') {
      if (typeof cuerpo.id !== 'string' || !ID_PROPUESTA.test(cuerpo.id)) return responder(res, 400, { error: 'id-invalido' });
      await limitar({ endpoint: 'mp-estado', ip: ipDe(req), siFalla: null });
      const ref = db().collection('proposals').doc(cuerpo.id);
      const snap = await ref.get();
      const doc = snap.exists ? snap.data() : null;
      if (!doc || doc.publico !== true) return responder(res, 404, { error: 'no-disponible' });
      if (!doc.aceptacion) return responder(res, 200, { pago: null });
      const acreditado = doc.pago?.estado === 'acreditado';
      if (!cred || acreditado || ahora() - (Number(doc.pagoConsultado) || 0) < PAUSA_CONSULTA_MS) {
        return responder(res, 200, { pago: pagoPublico(doc.pago) });
      }
      await ref.update({ pagoConsultado: ahora() });
      try {
        await sincronizarPagos({ db, propuestaId: cuerpo.id, cred, fetchFn, ahora: ahora(), avisar, urlApp: app });
      } catch (e) {
        console.error('No se pudo consultar el pago en Mercado Pago:', e.message);
      }
      const despues = await ref.get();
      return responder(res, 200, { pago: pagoPublico(despues.data()?.pago) });
    }

    // ---------- Acciones del dueño ----------
    const sesion = await sesionDe(req);
    if (!sesion) return responder(res, 401, { error: 'sin-sesion' });
    const ref = cuentasMp(db).doc(sesion.uid);

    if (cuerpo.accion === 'estado') {
      if (!cred) return responder(res, 200, { configurado: false, vinculado: false });
      const snap = await ref.get();
      const d = snap.exists ? snap.data() : null;
      return responder(res, 200, { configurado: true, vinculado: !!d, nombre: d?.nombre || '', email: d?.email || '', produccion: d ? d.produccion !== false : null });
    }
    if (cuerpo.accion === 'vincular') {
      if (!cred) return responder(res, 503, { error: 'mp-no-configurado' });
      const estado = firmarEstado(sesion.uid, { secreto: cred.secreto, ahora: ahora() });
      return responder(res, 200, { url: urlAutorizacion({ clienteId: cred.id, estado, redirectUri }) });
    }
    if (cuerpo.accion === 'desvincular') {
      await ref.delete();
      return responder(res, 204);
    }
    return responder(res, 400, { error: 'accion-invalida' });
  } catch (e) {
    if (e?.estado && !(e instanceof ErrorHttp)) {
      console.error('Mercado Pago rechazó el pedido:', e.message);
      return responder(res, 502, { error: 'mercadopago-rechazo' });
    }
    return fallar(res, e);
  }
};

export default crearHandler({
  db: firestore,
  sesionDe: sesionDeLaSolicitud,
  avisar: crearAvisador({ db: firestore, planesActivos: planesActivosPara }),
  limitar: crearLimitador({ db: firestore })
});
