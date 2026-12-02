// POST /api/ia-propuesta { texto } — «Contale tu propuesta»: el dueño dicta o escribe el
// trabajo y Gemini arma la propuesta (servicios, precios, opcionales, etapas, pagos y
// condiciones, preguntas frecuentes). El servidor valida todo lo que vuelve (src/ia.js) y
// lleva la cuenta del mes en planes/{uid}.ia: en Gratis, LIMITE_IA_GRATIS; en Pro, un tope
// anti abuso; con los planes apagados, uno intermedio (límites en src/consumo-ia.js). Para
// respetar el nivel de precios del dueño, se le pasan los que ya usó, y los datos de su negocio
// (users/{uid}.emisor: nombre, rol y ubicación) para ubicar el rubro.
// Con { accion: 'editar', pedido, propuesta } es «Editar con IA» (src/ia-editar.js): devuelve
// solo las secciones que cambian y cuenta aparte, en planes/{uid}.iaEdicion. Va en la misma
// función por el límite de funciones de Vercel.
//
// El uso se RESERVA antes de llamar a Gemini, en una transacción (reglas en src/consumo-ia.js):
// así dos pedidos simultáneos no se quedan con el mismo último cupo. Gemini se llama fuera de
// la transacción. Al terminar, la reserva se confirma (salió bien), se libera (falló de una
// forma confirmada: el uso se devuelve una sola vez) o queda reservada (timeout o corte de
// red: Gemini pudo haberla procesado, el uso queda contado y se registra en el log).
import { randomUUID } from 'node:crypto';
import { esPro, mesDe } from '../src/planes.js';
import {
  LIMITE_IA_GRATIS, TEXTO_MAX, TEXTO_MIN,
  esquemaIA, instruccionesIA, mensajeIA, preciosDeReferencia, propuestaDesdeIA, temasPermitidos
} from '../src/ia.js';
import {
  LIMITE_EDICION_GRATIS, PEDIDO_MAX, PEDIDO_MIN, PROPUESTA_MAX,
  cambiosDesdeIA, contenidoParaEditar, esquemaEdicion, instruccionesEdicion, mensajeEdicion
} from '../src/ia-editar.js';
import { confirmarUso, debeLiberar, liberarUso, nivelIA, nuevaReserva, reservarUso, usosDelMes } from '../src/consumo-ia.js';
import { ipDe } from '../src/limites.js';
import { firestore, sesionDeLaSolicitud } from './_lib/firebase-admin.js';
import { crearLimitador } from './_lib/limite-frecuencia.js';
import { planesActivosPara } from './_lib/planes-activos.js';
import { generarJSON } from './_lib/gemini.js';
import { ErrorHttp, fallar, leerPost, responder } from './_lib/http.js';

const historialDe = async (db, uid) => {
  try {
    const snap = await db().collection('proposals').where('userId', '==', uid).orderBy('createdAt', 'desc').limit(20).get();
    return snap.docs.map(d => d.data());
  } catch (e) {
    console.warn('No se pudo leer el historial de precios:', e.message);
    return [];
  }
};

const emisorDe = async (db, uid) => {
  try {
    const snap = await db().collection('users').doc(uid).get();
    const e = (snap.exists && snap.data()?.emisor) || {};
    return { nombre: e.nombre, rol: e.rol, ubicacion: e.ubicacion };
  } catch (e) {
    console.warn('No se pudieron leer los datos del emisor:', e.message);
    return {};
  }
};

// --- Reservas del consumo (planes/{uid} y planes/{uid}/reservasIA/{id}) ---

const refsDe = (db, uid, id) => {
  const plan = db().collection('planes').doc(uid);
  return { plan, reserva: plan.collection('reservasIA').doc(id) };
};

// Reserva un uso del mes. El id se genera antes y se reusa en cada reintento de la
// transacción: si la reserva ya existe (un intento anterior se guardó), no se cuenta otra vez.
export const reservar = ({ db, uid, id, tipo, mes, activos, momento }) => {
  const refs = refsDe(db, uid, id);
  return db().runTransaction(async tx => {
    const snapPlan = await tx.get(refs.plan);
    const snapReserva = await tx.get(refs.reserva);
    const plan = snapPlan.exists ? snapPlan.data() : {};
    const nivel = nivelIA({ pro: esPro(plan, momento), activos });
    // Sin el límite de Gratis (temas PRO y sin cupo visible): Pro, o los planes apagados.
    const sinLimite = nivel !== 'gratis';
    if (snapReserva.exists) return { usados: usosDelMes(plan, tipo, mes), sinLimite };
    const r = reservarUso({ plan, tipo, mes, nivel });
    if (r.error) return { error: r.error };
    tx.set(refs.plan, r.cambiosPlan, { merge: true });
    tx.set(refs.reserva, { ...nuevaReserva({ tipo, mes }), creada: momento });
    return { usados: r.usados, sinLimite };
  });
};

// Devuelve el uso de una reserva que sigue «reservada», en el mes de la reserva. Si ya se
// liberó o se confirmó, no hace nada: liberar dos veces no devuelve dos usos.
export const liberar = ({ db, uid, id, ahora }) => {
  const refs = refsDe(db, uid, id);
  return db().runTransaction(async tx => {
    const snapReserva = await tx.get(refs.reserva);
    const reserva = snapReserva.exists ? snapReserva.data() : null;
    if (!liberarUso({ plan: {}, reserva })) return false;
    const snapPlan = await tx.get(refs.plan);
    const r = liberarUso({ plan: snapPlan.exists ? snapPlan.data() : {}, reserva });
    tx.set(refs.plan, r.cambiosPlan, { merge: true });
    tx.update(refs.reserva, { estado: r.estado, liberada: ahora() });
    return true;
  });
};

// Marca la reserva como confirmada (Gemini respondió bien). No toca el contador.
export const confirmar = ({ db, uid, id, ahora }) => {
  const refs = refsDe(db, uid, id);
  return db().runTransaction(async tx => {
    const snapReserva = await tx.get(refs.reserva);
    const r = confirmarUso(snapReserva.exists ? snapReserva.data() : null);
    if (!r) return false;
    tx.update(refs.reserva, { estado: r.estado, confirmada: ahora() });
    return true;
  });
};

// Reserva un uso de `tipo` (ia | iaEdicion), hace el trabajo con Gemini y cierra la reserva.
// Un error al liberar o al confirmar se registra, pero nunca reemplaza al error original.
const conReserva = async ({ db, sesion, planesActivos, momento, ahora, nuevoId }, tipo, trabajo) => {
  const { uid } = sesion;
  const mes = mesDe(momento);
  const id = nuevoId();
  const datos = { db, uid, id, ahora };
  const contexto = () => JSON.stringify({ uid, reserva: id, tipo, mes });
  const avisarSiFalla = accion => e => console.error(`No se pudo ${accion} la reserva de IA:`, contexto(), e?.message);

  let reserva;
  try {
    reserva = await reservar({ db, uid, id, tipo, mes, activos: planesActivos(sesion.email), momento });
  } catch (e) {
    // Por si la transacción se guardó pero informó un error: liberar es idempotente.
    await liberar(datos).catch(avisarSiFalla('liberar'));
    throw e;
  }
  if (reserva.error) throw new ErrorHttp(403, reserva.error);

  let resultado;
  try {
    resultado = await trabajo({ sinLimite: reserva.sinLimite });
  } catch (e) {
    if (debeLiberar(e)) await liberar(datos).catch(avisarSiFalla('liberar'));
    else console.warn('IA con resultado ambiguo: el uso queda contado.', contexto(), e?.codigo || e?.message);
    throw e;
  }
  await confirmar(datos).catch(avisarSiFalla('confirmar'));
  return { resultado, usados: reserva.usados, sinLimite: reserva.sinLimite };
};

const armar = async (ctx, res) => {
  const { cuerpo, sesion, db, generar } = ctx;
  const dictado = typeof cuerpo.texto === 'string' ? cuerpo.texto.trim() : '';
  if (dictado.length < TEXTO_MIN) return responder(res, 400, { error: 'texto-corto' });
  if (dictado.length > TEXTO_MAX) return responder(res, 400, { error: 'texto-largo' });
  // Antes de reservar: quien va demasiado rápido no toca el cupo del mes ni llama a Gemini.
  await ctx.limitar({ endpoint: 'ia-generar', uid: sesion.uid, ip: ipDe(ctx.req) });

  const { resultado, usados, sinLimite } = await conReserva(ctx, 'ia', async ({ sinLimite }) => {
    // En Gratis la IA elige solo diseños gratis: así la propuesta se puede enviar.
    const temas = temasPermitidos(sinLimite);
    const [emisor, historial] = await Promise.all([emisorDe(db, sesion.uid), historialDe(db, sesion.uid)]);
    const respuesta = await generar({
      sistema: instruccionesIA(temas, emisor),
      mensaje: mensajeIA(dictado, preciosDeReferencia(historial)),
      esquema: esquemaIA(temas)
    });
    const propuesta = propuestaDesdeIA(respuesta, { temas, dictado });
    if (!propuesta.contenido.servicios.length) throw new ErrorHttp(422, 'ia-sin-servicios');
    return propuesta;
  });
  return responder(res, 200, {
    contenido: resultado.contenido,
    avisos: resultado.avisos,
    usados,
    limite: sinLimite ? null : LIMITE_IA_GRATIS
  });
};

const editar = async (ctx, res) => {
  const { cuerpo, sesion, db, generar } = ctx;
  const pedido = typeof cuerpo.pedido === 'string' ? cuerpo.pedido.trim() : '';
  if (pedido.length < PEDIDO_MIN) return responder(res, 400, { error: 'pedido-corto' });
  if (pedido.length > PEDIDO_MAX) return responder(res, 400, { error: 'pedido-largo' });
  if (!cuerpo.propuesta || typeof cuerpo.propuesta !== 'object') return responder(res, 400, { error: 'sin-propuesta' });
  // Lo que manda el navegador se vuelve a compactar acá: solo pasa lo que la IA puede editar.
  const actual = contenidoParaEditar(cuerpo.propuesta);
  if (JSON.stringify(actual).length > PROPUESTA_MAX) return responder(res, 400, { error: 'propuesta-larga' });
  await ctx.limitar({ endpoint: 'ia-editar', uid: sesion.uid, ip: ipDe(ctx.req) });

  // La IA ya trabajó (y costó): cuenta aunque no haya encontrado qué cambiar.
  const { resultado, usados, sinLimite } = await conReserva(ctx, 'iaEdicion', async () => {
    const emisor = await emisorDe(db, sesion.uid);
    const respuesta = await generar({
      sistema: instruccionesEdicion(emisor),
      mensaje: mensajeEdicion(pedido, actual),
      esquema: esquemaEdicion()
    });
    return cambiosDesdeIA(respuesta, actual, { pedido });
  });
  return responder(res, 200, { ...resultado, usados, limite: sinLimite ? null : LIMITE_EDICION_GRATIS });
};

// limitar: el límite de frecuencia (api/_lib/limite-frecuencia.js); tira 429 «muy-seguido» con
// los segundos a esperar en `detalle`, que también van en Retry-After.
export const crearHandler = ({
  db, sesionDe, planesActivos, generar, ahora = () => new Date(), nuevoId = () => randomUUID(),
  limitar = async () => ({ pasa: true })
}) => async (req, res) => {
  const cuerpo = leerPost(req, res);
  if (!cuerpo) return;
  const accion = cuerpo.accion === 'editar' ? editar : armar;
  try {
    const sesion = await sesionDe(req);
    if (!sesion) return responder(res, 401, { error: 'sin-sesion' });
    return await accion({ cuerpo, sesion, db, planesActivos, generar, momento: ahora(), ahora, nuevoId, limitar, req }, res);
  } catch (e) {
    if (e?.codigo === 'muy-seguido' && e.detalle) res.setHeader('Retry-After', e.detalle);
    return fallar(res, e);
  }
};

export default crearHandler({
  db: firestore,
  sesionDe: sesionDeLaSolicitud,
  planesActivos: planesActivosPara,
  generar: generarJSON,
  limitar: crearLimitador({ db: firestore })
});
