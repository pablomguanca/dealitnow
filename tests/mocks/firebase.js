// Modo demo (npm run dev:demo): reemplaza src/firebase.js por una base en memoria
// guardada en localStorage, y simula las funciones de /api con las mismas reglas del
// servidor. Sirve para probar la app de punta a punta sin tocar Firebase.
//   /                 → el dueño, con sesión iniciada
//   /p/DEMO0000000000000001 → el cliente, sin sesión (abrilo en otra pestaña)
//   /<dirección>            → la página profesional publicada desde «Mis portfolios»
//                             (/estudio-ocupado está tomada por otra cuenta, para probarlo)
// Para empezar de cero: localStorage.removeItem('dealit-demo') y recargar.
import { validarAceptacion } from '../../src/aceptacion.js';
import { respuestaPublica, validarPedidoCambio, validarRechazo } from '../../src/respuestas.js';
import { ejemplo, normalizarCobro, normalizarDatosCobro, usaTransferencia } from '../../src/modelo.js';
import { LIMITE_ENVIOS_GRATIS, clienteDe, contenidoDelLink, enviosDelMes, esPro, mesDe, mismoCliente, tieneCliente, usosPro } from '../../src/planes.js';
import { pagoEsperado, pagoPublico, resumenDePropuesta } from '../../src/pagos.js';
import { contenidoPublico } from '../../src/perfiles.js';
import { slugDeRuta, sugerirSlugs, validarSlug } from '../../src/slug.js';

const CLAVE = 'dealit-demo';
const ID_DEMO = 'DEMO0000000000000001';
const UID = 'demo-duenio';

const hoy = () => new Date().toISOString().slice(0, 10);
const semilla = () => {
  const payload = ejemplo();
  payload.propuesta.fecha = hoy();
  const ahora = new Date().toISOString();
  return {
    [ID_DEMO]: {
      userId: UID, title: payload.propuesta.titulo, clientName: payload.cliente.empresa,
      amount: 4570, status: 'sent', theme: 'elegante-oscuro', publico: true, payload,
      createdAt: ahora, updatedAt: ahora
    }
  };
};

const leer = () => {
  const guardados = JSON.parse(localStorage.getItem(CLAVE) || 'null');
  if (guardados) return guardados;
  const nuevos = semilla(); // se guarda ya: los IDs de los servicios tienen que ser estables
  localStorage.setItem(CLAVE, JSON.stringify(nuevos));
  return nuevos;
};
const guardar = docs => {
  localStorage.setItem(CLAVE, JSON.stringify(docs));
  emitir();
};

// Firestore devuelve Timestamps: se imitan con { toDate }.
const FECHAS = ['createdAt', 'updatedAt', 'vistoPrimero', 'vistoUltimo', 'enviadaEn'];
const comoFirestore = (id, d) => {
  const doc = { id, ...structuredClone(d) };
  for (const k of FECHAS) if (doc[k]) doc[k] = { toDate: () => new Date(d[k]) };
  if (doc.aceptacion?.fecha) doc.aceptacion.fecha = { toDate: () => new Date(d.aceptacion.fecha) };
  if (doc.rechazo?.fecha) doc.rechazo.fecha = { toDate: () => new Date(d.rechazo.fecha) };
  (doc.cambios || []).forEach((c, i) => { if (c.fecha) c.fecha = { toDate: () => new Date(d.cambios[i].fecha), toMillis: () => Date.parse(d.cambios[i].fecha) }; });
  return doc;
};

// Plan del usuario (lo que en producción es planes/{uid}, escrito solo por el servidor).
const leerPlan = () => JSON.parse(localStorage.getItem(`${CLAVE}:plan`) || '{}');
const oyentesPlan = new Set();
const guardarPlan = plan => {
  localStorage.setItem(`${CLAVE}:plan`, JSON.stringify(plan));
  oyentesPlan.forEach(cb => cb(plan));
};

const leerVersiones = (coleccion, id) => JSON.parse(localStorage.getItem(`${CLAVE}:versiones:${coleccion}:${id}`) || '[]');

const oyentes = new Set();
const emitir = () => {
  const docs = Object.entries(leer()).filter(([, d]) => d.userId === UID).map(([id, d]) => comoFirestore(id, d));
  setTimeout(() => oyentes.forEach(cb => cb(docs)), 20);
};
window.addEventListener('storage', e => { if (e.key === CLAVE) emitir(); });

const esCliente = location.pathname.startsWith('/p/') || location.pathname.startsWith('/portafolio/') || !!slugDeRuta(location.pathname);
// Sin sesión al empezar si se cerró sesión antes (para probar el editor sin cuenta).
const USUARIO = { uid: UID, email: 'demo@dealit.test', displayName: 'Cuenta demo', emailVerified: true };
let usuario = esCliente || localStorage.getItem(CLAVE + ':sin-sesion') ? null : USUARIO;
const oyentesSesion = new Set();
let n = 0;

const actualizarDoc = (id, cambios) => {
  const docs = leer();
  if (!docs[id]) throw Object.assign(new Error('not-found'), { code: 'not-found' });
  Object.assign(docs[id], cambios, { updatedAt: new Date().toISOString() });
  guardar(docs);
};

// Portfolios (portfolios/{id}) y páginas profesionales (perfiles/{slug}, en producción las
// escribe solo el servidor). Los ids de portfolio tienen 20 caracteres, como en Firestore.
const leerPf = () => JSON.parse(localStorage.getItem(`${CLAVE}:portafolios`) || '{}');
const oyentesPf = new Set();
const emitirPf = () => {
  const docs = Object.entries(leerPf()).filter(([, d]) => d.userId === UID).map(([id, d]) => comoFirestore(id, d));
  setTimeout(() => oyentesPf.forEach(cb => cb(docs)), 20);
};
const guardarPf = docs => {
  localStorage.setItem(`${CLAVE}:portafolios`, JSON.stringify(docs));
  emitirPf();
};
const PERFIL_AJENO = { 'estudio-ocupado': { userId: 'otra-cuenta', publico: true, contenido: { emisor: { nombre: 'Otro estudio' }, portafolio: { titulo: 'Otro estudio' } } } };
const leerPerfiles = () => ({ ...PERFIL_AJENO, ...JSON.parse(localStorage.getItem(`${CLAVE}:perfiles`) || '{}') });
const guardarPerfiles = docs => {
  const propios = Object.fromEntries(Object.entries(docs).filter(([slug]) => !PERFIL_AJENO[slug]));
  localStorage.setItem(`${CLAVE}:perfiles`, JSON.stringify(propios));
};

export const AteneaDB = {
  auth: {
    getUser: () => usuario,
    getUid: () => usuario?.uid,
    onAuthChange: cb => {
      oyentesSesion.add(cb);
      setTimeout(() => cb(usuario), 30);
      return () => oyentesSesion.delete(cb);
    },
    signInGoogle: async () => {
      usuario = USUARIO;
      localStorage.removeItem(`${CLAVE}:sin-sesion`);
      oyentesSesion.forEach(cb => cb(usuario));
    },
    signOut: async () => {
      usuario = null;
      localStorage.setItem(`${CLAVE}:sin-sesion`, '1');
    },
    enviarVerificacion: async () => {},
    comprobarVerificacion: async () => true,
    aplicarVerificacion: async () => 'nueva@dealit.test',
    recuperarPassword: async () => {},
    usaPassword: () => false,
    eliminarCuenta: async () => { localStorage.removeItem(CLAVE); },
    tokenDeSesion: async () => (usuario ? 'token-demo' : null)
  },
  logos: { prefijoURL: 'https://demo.invalid/', subir: async () => { throw new Error('Sin Storage en el modo demo'); } },
  plan: {
    escuchar: cb => {
      oyentesPlan.add(cb);
      setTimeout(() => cb(leerPlan()), 0);
      return () => oyentesPlan.delete(cb);
    }
  },
  versiones: {
    listar: async (coleccion, id) => leerVersiones(coleccion, id).map(v => comoFirestore(v.id, v)),
    crear: async (coleccion, id, { payload, title, motivo }) => {
      const lista = [{ id: `v${Date.now()}${++n}`, userId: UID, payload: structuredClone(payload), title, motivo, createdAt: new Date().toISOString() }, ...leerVersiones(coleccion, id)];
      localStorage.setItem(`${CLAVE}:versiones:${coleccion}:${id}`, JSON.stringify(lista.slice(0, 20)));
    }
  },
  perfil: {
    obtener: async () => JSON.parse(localStorage.getItem(`${CLAVE}:perfil`) || '{}'),
    guardar: async datos => { localStorage.setItem(`${CLAVE}:perfil`, JSON.stringify(datos)); }
  },
  cobro: {
    obtener: async () => JSON.parse(localStorage.getItem(`${CLAVE}:cobro`) || 'null'),
    guardar: async datos => { localStorage.setItem(`${CLAVE}:cobro`, JSON.stringify(datos)); }
  },
  // Pagos con Mercado Pago (en la app real los escribe solo el servidor).
  pagos: {
    listar: async propuestaId => JSON.parse(localStorage.getItem(`${CLAVE}:pagos`) || '[]').filter(x => x.propuestaId === propuestaId)
  },
  proposals: {
    nuevoId: () => `DEMO${String(Date.now()).slice(-12)}${String(++n).padStart(4, '0')}`,
    crear: async (datos, id) => {
      const docs = leer();
      const ahora = new Date().toISOString();
      docs[id] = { status: 'draft', ...datos, userId: UID, createdAt: ahora, updatedAt: ahora };
      guardar(docs);
      return id;
    },
    obtener: async id => (leer()[id] ? comoFirestore(id, leer()[id]) : null),
    obtenerPublica: async id => {
      const d = leer()[id];
      if (!d || d.publico !== true) return null;
      const doc = comoFirestore(id, d);
      return { payload: contenidoDelLink(doc), aceptacion: doc.aceptacion || null, marca: d.marca === true, respuesta: respuestaPublica(doc), pago: pagoPublico(doc.pago), perfil: d.perfil || null };
    },
    actualizar: async (id, cambios) => actualizarDoc(id, cambios),
    borrar: async id => { const docs = leer(); delete docs[id]; guardar(docs); localStorage.removeItem(`${CLAVE}:versiones:proposals:${id}`); },
    escuchar: cb => { oyentes.add(cb); emitir(); return () => oyentes.delete(cb); }
  },
  portfolios: {
    nuevoId: () => `DEMOPF${String(Date.now()).slice(-10)}${String(++n).padStart(4, '0')}`,
    crear: async (datos, id) => {
      const docs = leerPf();
      const ahora = new Date().toISOString();
      docs[id] = { title: '', subtitle: '', projectCount: 0, theme: 'elegante-oscuro', payload: {}, publico: false, ...datos, userId: UID, createdAt: ahora, updatedAt: ahora };
      guardarPf(docs);
      return id;
    },
    obtener: async id => (leerPf()[id] ? comoFirestore(id, leerPf()[id]) : null),
    obtenerPublico: async id => {
      const d = leerPf()[id];
      return d && d.publico === true ? { payload: contenidoDelLink(d), marca: d.marca === true } : null;
    },
    listar: async () => Object.entries(leerPf()).map(([id, d]) => comoFirestore(id, d)),
    actualizar: async (id, cambios) => {
      const docs = leerPf();
      if (!docs[id]) throw Object.assign(new Error('not-found'), { code: 'not-found' });
      Object.assign(docs[id], cambios, { updatedAt: new Date().toISOString() });
      guardarPf(docs);
    },
    borrar: async id => { const docs = leerPf(); delete docs[id]; guardarPf(docs); },
    escuchar: cb => { oyentesPf.add(cb); emitirPf(); return () => oyentesPf.delete(cb); }
  },
  // Como src/firebase-publico.js: solo las publicadas.
  perfiles: {
    obtener: async slug => {
      const d = leerPerfiles()[slug];
      if (!d || d.publico !== true) return null;
      if (d.redirige) return { redirige: d.redirige };
      return d.contenido ? { contenido: d.contenido, marca: d.marca === true, indexable: d.indexable !== false } : null;
    }
  }
};
export const AteneaDBError = null;

// API simulada con las mismas validaciones que api/visto.js y api/aceptar.js.
const respuesta = (estado, cuerpo) => new Response(cuerpo === undefined ? null : JSON.stringify(cuerpo), {
  status: estado, headers: { 'Content-Type': 'application/json' }
});
// Clave pública VAPID de prueba (sin su privada: en demo no se manda ningún push real).
const CLAVE_PUSH_DEMO = 'BOemXSiYz_TkO2Bc012Gh_basq6_TgJ1heIYnpSaFhyvYh5aGUa_m699pccgIXOhjI5zCDz8Vlbua3mBf8O5mPI';
const fetchReal = window.fetch.bind(window);
window.fetch = async (url, opciones = {}) => {
  const ruta = typeof url === 'string' ? url : url.url;
  if (!ruta.startsWith('/api/')) return fetchReal(url, opciones);
  await new Promise(r => setTimeout(r, 300));
  const cuerpo = JSON.parse(opciones.body || '{}');
  const uid = opciones.headers?.Authorization ? UID : null;
  const docs = leer();
  const doc = docs[cuerpo.id];
  if (ruta === '/api/visto') {
    if (!doc || doc.publico !== true) return respuesta(404, { error: 'no-disponible' });
    if (uid !== doc.userId) {
      const ahora = new Date().toISOString();
      doc.vistas = (doc.vistas || 0) + 1;
      doc.vistoUltimo = ahora;
      doc.vistoPrimero ||= ahora;
      guardar(docs);
    }
    return respuesta(204);
  }
  if (ruta === '/api/aceptar') {
    if (doc && uid === doc.userId) return respuesta(403, { error: 'propia' });
    // «No avanzo por ahora» y «Pedir un cambio», como api/aceptar.
    if (cuerpo.accion === 'no-avanzo') {
      const r = validarRechazo({ doc, cuerpo });
      if (r.error) return respuesta(r.estado, { error: r.error });
      const fecha = new Date().toISOString();
      Object.assign(doc, { status: 'rejected', rechazo: { ...r.datos, fecha }, updatedAt: fecha });
      guardar(docs);
      return respuesta(200, { rechazo: { ...r.datos, fecha } });
    }
    if (cuerpo.accion === 'cambio') {
      const r = validarPedidoCambio({ doc, cuerpo });
      if (r.error) return respuesta(r.estado, { error: r.error });
      const fecha = new Date().toISOString();
      doc.cambios = [...(doc.cambios || []), { ...r.datos, fecha }];
      guardar(docs);
      return respuesta(200, { cambio: { ...r.datos, fecha } });
    }
    const { datos, error, estado } = validarAceptacion({ doc, cuerpo });
    if (error) return respuesta(estado, { error });
    // Como api/aceptar: con transferencia, los datos de cobro del dueño van con la aceptación.
    if (usaTransferencia(normalizarCobro(contenidoDelLink(doc)?.cobro).metodo)) {
      const cobro = normalizarDatosCobro(JSON.parse(localStorage.getItem(`${CLAVE}:cobro`) || 'null') || {});
      if (cobro) datos.cobro = cobro;
    }
    const fecha = new Date().toISOString();
    Object.assign(doc, { status: 'accepted', aceptacion: { ...datos, fecha }, updatedAt: fecha });
    guardar(docs);
    const { contenido, ...resumen } = datos;
    return respuesta(200, { aceptacion: { ...resumen, fecha } });
  }
  // Mercado Pago simulado: vincular «autoriza» al instante y pagar acredita el pago (como si
  // hubiera llegado el aviso de Mercado Pago) y vuelve al link, que pregunta el estado.
  if (ruta === '/api/cobro-mp') {
    const claveMp = `${CLAVE}:mp`;
    if (cuerpo.accion === 'pagar') {
      const esperado = pagoEsperado(doc);
      if (esperado.error) return respuesta(esperado.estado, { error: esperado.error });
      const ahora = new Date().toISOString();
      const mpPagoId = String(Date.now());
      const registro = { id: `mp_${mpPagoId}`, mpPagoId, propuestaId: cuerpo.id, userId: doc.userId, monto: esperado.monto, moneda: 'ARS', concepto: esperado.concepto, numero: 1, estado: 'acreditado', detalleMp: 'accredited', creadoMp: ahora, aprobado: ahora, actualizadoMp: ahora };
      localStorage.setItem(`${CLAVE}:pagos`, JSON.stringify([...JSON.parse(localStorage.getItem(`${CLAVE}:pagos`) || '[]'), registro]));
      doc.pago = resumenDePropuesta(doc.pago, registro);
      guardar(docs);
      return respuesta(200, { url: `/p/${cuerpo.id}?pago=mp` });
    }
    if (cuerpo.accion === 'estado-pago') return respuesta(200, { pago: pagoPublico(doc?.pago) });
    if (!uid) return respuesta(401, { error: 'sin-sesion' });
    if (cuerpo.accion === 'estado') {
      const vinculado = localStorage.getItem(claveMp) === '1';
      return respuesta(200, { configurado: true, vinculado, nombre: vinculado ? 'CUENTADEMO' : '', email: '' });
    }
    if (cuerpo.accion === 'vincular') {
      localStorage.setItem(claveMp, '1');
      return respuesta(200, { url: '/cuenta?mp=vinculado' });
    }
    if (cuerpo.accion === 'desvincular') {
      localStorage.removeItem(claveMp);
      return respuesta(204);
    }
  }
  if (ruta === '/api/plan' && cuerpo.publico === true) return respuesta(200, { activos: true });
  if (ruta === '/api/plan') return respuesta(uid ? 200 : 401, uid ? { activos: true, ia: true, push: CLAVE_PUSH_DEMO, pro: esPro(leerPlan()) } : { error: 'sin-sesion' });
  // Push: no hay servidor que mande avisos; la prueba se muestra desde el propio service worker.
  if (ruta === '/api/push') {
    if (!uid) return respuesta(401, { error: 'sin-sesion' });
    if (cuerpo.accion === 'prueba') {
      const reg = await navigator.serviceWorker?.ready;
      await reg?.showNotification('Así te van a llegar los avisos', { body: 'Cuando tu cliente abra o acepte una propuesta, te avisamos acá al instante.', icon: '/iconos/icono-192.png', data: { url: '/cuenta' } });
      return respuesta(200, { enviados: reg ? 1 : 0 });
    }
    return respuesta(204);
  }
  if (ruta === '/api/sincronizar') return respuesta(uid ? 200 : 401, uid ? { encontrada: leerPlan().tipo === 'pro', plan: leerPlan() } : { error: 'sin-sesion' });
  if (ruta === '/api/ia-propuesta') {
    if (!uid) return respuesta(401, { error: 'sin-sesion' });
    // Editar con IA (demo): baja los precios el % que se pida (10 por defecto) y suma una
    // pregunta frecuente, como haría la IA con un pedido así.
    if (cuerpo?.accion === 'editar') {
      const pedido = String(cuerpo?.pedido || '').trim();
      if (pedido.length < 8) return respuesta(400, { error: 'pedido-corto' });
      const plan = leerPlan();
      const mes = mesDe();
      const usados = Number(plan.iaEdicion?.[mes]) || 0;
      if (!esPro(plan) && usados >= 5) return respuesta(403, { error: 'limite-edicion' });
      await new Promise(listo => setTimeout(listo, 1200));
      guardarPlan({ ...plan, iaEdicion: { ...plan.iaEdicion, [mes]: usados + 1 } });
      const { cambiosDesdeIA, contenidoParaEditar } = await import('../../src/ia-editar.js');
      const actual = contenidoParaEditar(cuerpo.propuesta);
      const porcentaje = Number(pedido.match(/(\d+)\s*%/)?.[1]) || 10;
      return respuesta(200, {
        ...cambiosDesdeIA({
          respuesta: `Modo demo: bajamos los precios un ${porcentaje} % y sumamos una pregunta frecuente.`,
          resumen: [
            { seccion: 'servicios', texto: `Bajamos ${porcentaje} % el precio de cada servicio.` },
            { seccion: 'faqs', texto: 'Sumamos una pregunta sobre los cambios incluidos.' }
          ],
          cambios: {
            servicios: actual.servicios.map(sv => ({ ...sv, precio: Math.round(sv.precio * (1 - porcentaje / 100) / 100) * 100 })),
            faqs: [...actual.faqs, { pregunta: '¿Cuántas rondas de cambios incluye?', respuesta: 'Dos rondas por entrega; las adicionales se cotizan aparte.' }]
          },
          avisos: ['Modo demo: los cambios son un ejemplo fijo.']
        }, actual),
        usados: usados + 1,
        limite: esPro(plan) ? null : 5
      });
    }
    const texto = String(cuerpo?.texto || '').trim();
    if (texto.length < 15) return respuesta(400, { error: 'texto-corto' });
    const plan = leerPlan();
    const mes = mesDe();
    const usados = Number(plan.ia?.[mes]) || 0;
    if (!esPro(plan) && usados >= 3) return respuesta(403, { error: 'limite-ia' });
    await new Promise(listo => setTimeout(listo, 1200));
    guardarPlan({ ...plan, ia: { ...plan.ia, [mes]: usados + 1 } });
    const { propuestaDesdeIA, temasPermitidos } = await import('../../src/ia.js');
    return respuesta(200, {
      ...propuestaDesdeIA({
        titulo: 'Renovación de marca para Café Molino',
        cliente: { nombre: '', empresa: 'Café Molino' },
        contexto: `Propuesta armada en modo demo a partir de: «${texto.slice(0, 160)}»`,
        objetivos: ['Una marca coherente en los dos locales', 'Comunicar mejor en redes'],
        servicios: [
          { nombre: 'Identidad visual', descripcion: 'Logo con tres propuestas y dos rondas de cambios.', entregables: ['Logo y versiones', 'Paleta y tipografías'], modalidad: 'unico', cantidad: 1, precio: 450000, opcional: false },
          { nombre: 'Menú y plantillas para Instagram', descripcion: 'Menú impreso y piezas editables.', entregables: ['Menú listo para imprenta', '10 plantillas'], modalidad: 'unico', cantidad: 1, precio: 280000, opcional: false },
          { nombre: 'Señalética del local nuevo', descripcion: 'Cartelería interior y exterior.', entregables: ['Diseño de 4 piezas'], modalidad: 'unico', cantidad: 1, precio: 220000, opcional: true }
        ],
        etapas: [{ nombre: 'Marca', duracion: '2 semanas', descripcion: 'Propuestas y ajustes.' }, { nombre: 'Piezas', duracion: '1 semana', descripcion: 'Menú y plantillas.' }],
        moneda: 'ARS',
        pagos: [{ concepto: 'Al aceptar', porcentaje: 50 }, { concepto: 'Al entregar', porcentaje: 50 }],
        impuesto: 0,
        validezDias: 15,
        condiciones: ['Incluye dos rondas de cambios por entrega.', 'La impresión se abona aparte.'],
        proximosPasos: ['Aceptar la propuesta desde este link.', 'Abonar la seña para reservar la fecha.'],
        tema: 'calido',
        avisos: ['Modo demo: la propuesta es un ejemplo fijo.']
      }, { temas: temasPermitidos(esPro(plan)) }),
      usados: usados + 1,
      limite: esPro(plan) ? null : 3
    });
  }
  // Página profesional, como api/_lib/perfiles.js.
  if (ruta === '/api/activar' && cuerpo.tipo === 'perfil') {
    if (!uid) return respuesta(401, { error: 'sin-sesion' });
    const perfiles = leerPerfiles();
    const propios = Object.entries(perfiles).filter(([, d]) => d.userId === uid);
    const principal = propios.find(([, d]) => !d.redirige);
    const resumen = (slug, d) => ({ slug, portafolioId: d.portafolioId, publico: d.publico === true, indexable: d.indexable !== false, enPropuestas: d.enPropuestas !== false, marca: d.marca === true, publicadoEn: d.publicadoEn || null });
    const marcarPropuestas = slug => {
      const todas = leer();
      Object.values(todas).forEach(d => { if (d.userId === uid && d.publico === true) d.perfil = slug; });
      guardar(todas);
    };
    if (cuerpo.accion === 'estado') return respuesta(200, { perfil: principal ? resumen(...principal) : null });
    if (cuerpo.accion === 'disponible') {
      const motivo = validarSlug(cuerpo.slug);
      if (motivo) return respuesta(200, { disponible: false, motivo });
      const libre = s => !perfiles[s] || perfiles[s].userId === uid;
      return respuesta(200, libre(cuerpo.slug) ? { disponible: true } : { disponible: false, motivo: 'ocupada', sugerencias: sugerirSlugs(cuerpo.slug).filter(libre).slice(0, 3) });
    }
    if (cuerpo.accion === 'despublicar') {
      if (!principal) return respuesta(200, { perfil: null });
      const [slug, d] = principal;
      delete d.contenido;
      d.publico = false;
      guardarPerfiles(perfiles);
      marcarPropuestas(null);
      return respuesta(200, { perfil: resumen(slug, d) });
    }
    if (cuerpo.accion === 'publicar') {
      const slug = cuerpo.slug;
      const motivo = validarSlug(slug);
      if (motivo) return respuesta(400, { error: 'slug-invalido', detalle: motivo });
      if (perfiles[slug] && perfiles[slug].userId !== uid) return respuesta(409, { error: 'slug-ocupado', detalle: 'ocupada' });
      const pf = leerPf()[cuerpo.portafolioId];
      if (!pf) return respuesta(404, { error: 'no-existe' });
      const pro = esPro(leerPlan());
      if (!pro && usosPro(pf.payload, { esPortafolio: true }).length) return respuesta(403, { error: 'diseno-pro' });
      const ahora = new Date().toISOString();
      propios.filter(([s]) => s !== slug).forEach(([s]) => { perfiles[s] = { userId: uid, redirige: slug, publico: true, actualizado: ahora }; });
      perfiles[slug] = { userId: uid, portafolioId: cuerpo.portafolioId, publico: true, indexable: cuerpo.indexable !== false, enPropuestas: cuerpo.enPropuestas !== false, marca: !pro, contenido: contenidoPublico(pf.payload), publicadoEn: ahora };
      guardarPerfiles(perfiles);
      marcarPropuestas(cuerpo.enPropuestas !== false ? slug : null);
      return respuesta(200, { perfil: resumen(slug, perfiles[slug]) });
    }
    if (cuerpo.accion === 'borrar') {
      guardarPerfiles(Object.fromEntries(Object.entries(perfiles).filter(([, d]) => d.userId !== uid)));
      return respuesta(200, { borrados: propios.length });
    }
    return respuesta(400, { error: 'accion-invalida' });
  }
  // Link del portfolio, como api/activar (en la demo, sin el límite de un portfolio activo).
  if (ruta === '/api/activar' && cuerpo.tipo === 'portafolio') {
    if (!uid) return respuesta(401, { error: 'sin-sesion' });
    const pfs = leerPf();
    const pf = pfs[cuerpo.id];
    if (!pf) return respuesta(404, { error: 'no-existe' });
    const pro = esPro(leerPlan());
    if (!pro && usosPro(pf.payload, { esPortafolio: true }).length) return respuesta(403, { error: 'diseno-pro' });
    Object.assign(pf, { publico: true, marca: !pro, updatedAt: new Date().toISOString() });
    if (pro) delete pf.publicado;
    else pf.publicado = structuredClone(pf.payload);
    guardarPf(pfs);
    return respuesta(200, { primeraVez: false, usados: 0, pro, limite: pro ? null : 1 });
  }
  if (ruta === '/api/activar') {
    if (!uid) return respuesta(401, { error: 'sin-sesion' });
    if (!doc) return respuesta(404, { error: 'no-existe' });
    if (doc.userId !== uid) return respuesta(403, { error: 'ajena' });
    const plan = leerPlan();
    const pro = esPro(plan);
    const usados = enviosDelMes(plan);
    const primeraVez = !doc.enviadaEn;
    const limite = pro ? null : LIMITE_ENVIOS_GRATIS;
    if (doc.aceptacion) return respuesta(200, { primeraVez: false, usados, limite });
    // Como api/activar: en Gratis el link muestra la versión enviada y no cambia de cliente.
    if (!pro) {
      if (usosPro(doc.payload).length) return respuesta(403, { error: 'diseno-pro' });
      if (!tieneCliente(doc.payload)) return respuesta(400, { error: 'sin-cliente' });
      const enviado = doc.clienteEnviado || (primeraVez ? null : clienteDe(doc.publicado || doc.payload));
      if (enviado && !mismoCliente(enviado, doc.payload)) return respuesta(409, { error: 'otro-cliente' });
      if (primeraVez && usados >= LIMITE_ENVIOS_GRATIS) return respuesta(403, { error: 'limite-envios' });
      doc.clienteEnviado ||= enviado || clienteDe(doc.payload);
      doc.publicado = structuredClone(doc.payload);
    } else delete doc.publicado;
    const actualizada = doc.publico === true;
    const principal = Object.entries(leerPerfiles()).find(([, d]) => d.userId === uid && !d.redirige && d.publico === true && d.enPropuestas !== false);
    Object.assign(doc, { publico: true, marca: !pro, perfil: principal ? principal[0] : null, updatedAt: new Date().toISOString() });
    if (!doc.status || doc.status === 'draft') doc.status = 'sent';
    if (primeraVez) doc.enviadaEn = new Date().toISOString();
    guardar(docs);
    // Como api/activar: compartir le da un cupo de Fundador (en la demo hay una sola cuenta: el #1).
    const fundador = plan.fundador?.numero ? null : 1;
    if (primeraVez || fundador) {
      guardarPlan({
        ...plan,
        ...(primeraVez ? { envios: { ...plan.envios, [mesDe()]: usados + 1 } } : {}),
        ...(fundador ? { fundador: { numero: fundador, desde: new Date().toISOString() } } : {})
      });
    }
    return respuesta(200, { primeraVez, usados: primeraVez ? usados + 1 : usados, limite, actualizada, ...(fundador ? { fundador } : {}) });
  }
  // En la demo no hay Mercado Pago: la suscripción se activa en el momento.
  if (ruta === '/api/suscripcion') {
    if (!uid) return respuesta(401, { error: 'sin-sesion' });
    if (!['mensual', 'anual'].includes(cuerpo.periodo)) return respuesta(400, { error: 'periodo-invalido' });
    const actual = leerPlan();
    const desde = esPro(actual) && actual.vence ? Math.max(Date.parse(actual.vence), Date.now()) : Date.now();
    const vence = new Date(desde + (cuerpo.periodo === 'anual' ? 365 : 30) * 86400000).toISOString();
    guardarPlan({ ...leerPlan(), tipo: 'pro', estado: 'activa', periodo: cuerpo.periodo, vence, mpSuscripcionId: 'demo' });
    return respuesta(200, { url: '/cuenta?suscripcion=volver' });
  }
  return respuesta(404, { error: 'ruta-desconocida' });
};
