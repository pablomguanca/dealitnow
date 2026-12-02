import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  CONFIRMADA, LIBERADA, RESERVADA, TIPOS_IA, confirmarUso, debeLiberar, liberarUso, nivelIA, reservarUso, usosDelMes
} from '../src/consumo-ia.js';
import { LIMITE_IA_GRATIS, LIMITE_IA_LANZAMIENTO, LIMITE_IA_PRO } from '../src/ia.js';
import { LIMITE_EDICION_GRATIS, LIMITE_EDICION_LANZAMIENTO, LIMITE_EDICION_PRO } from '../src/ia-editar.js';
import { confirmar, crearHandler, liberar, reservar } from '../api/ia-propuesta.js';
import { ErrorHttp } from '../api/_lib/http.js';
import { vacio } from '../src/modelo.js';
import { ceder, crearFirestore } from './mocks/firestore-transaccional.js';

const AHORA = new Date('2026-11-15T15:00:00-03:00');
const MES = '2026-11';
const UID = 'duenio';
const PLAN = `planes/${UID}`;
const RESERVAS = `${PLAN}/reservasIA`;
const TEXTO = 'Reforma de baño para Javier, mano de obra 1.200.000 y termotanque opcional 300.000';
const PRO = { tipo: 'pro', estado: 'activa', vence: '2026-12-15T00:00:00Z' };

const respuestaIA = (cambios = {}) => ({
  titulo: 'Reforma de baño',
  cliente: { nombre: 'Javier', empresa: '', cargo: '' },
  servicios: [{ nombre: 'Mano de obra', descripcion: 'Colocación', entregables: [], modalidad: 'unico', cantidad: 1, precio: 1200000, opcional: false }],
  etapas: [], faqs: [], moneda: 'ARS', pagos: [], condiciones: [], proximosPasos: [], tema: 'calido', avisos: [],
  ...cambios
});
const PROPUESTA = {
  ...vacio(),
  propuesta: { ...vacio().propuesta, titulo: 'Web para Café Molino', validez: 15 },
  servicios: [{ id: 's1', nombre: 'Diseño web', descripcion: '', entregables: '', modalidad: 'unico', cantidad: 1, precio: 500000, opcional: false, imagen: '' }]
};

const res = () => {
  const r = { estado: null, cuerpo: undefined, headers: {} };
  r.setHeader = (k, v) => { r.headers[k] = v; };
  r.status = e => { r.estado = e; return r; };
  r.json = c => { r.cuerpo = c; return r; };
  r.end = () => r;
  return r;
};
const post = body => ({ method: 'POST', headers: { 'content-type': 'application/json' }, body });
const armar = () => post({ texto: TEXTO });
const editar = () => post({ accion: 'editar', pedido: 'Bajá 10 % los precios', propuesta: PROPUESTA });

// Gemini falso: cuenta las llamadas y cede el turno, como una llamada real que tarda.
const geminiFalso = (responder = async () => respuestaIA()) => {
  const g = async pedido => { g.llamadas += 1; await ceder(); return responder(pedido); };
  g.llamadas = 0;
  return g;
};
const ambiguo = () => Object.assign(new ErrorHttp(503, 'ia-ocupada'), { ambiguo: true });

let secuencia = 0;
const montar = ({ plan, intentos, activos = true, generar = geminiFalso(), ahora = () => AHORA } = {}) => {
  const mock = crearFirestore({ docs: plan ? { [PLAN]: plan } : {}, intentos });
  const handler = crearHandler({
    db: mock.db,
    sesionDe: async () => ({ uid: UID, email: 'a@b.com' }),
    planesActivos: () => activos,
    generar,
    ahora,
    nuevoId: () => `r${++secuencia}`
  });
  const pedir = async cuerpo => { const r = res(); await handler(cuerpo, r); return r; };
  const plan_ = () => mock.leer(PLAN) || {};
  const reservas = () => Object.values(mock.coleccion(RESERVAS));
  return { mock, pedir, generar, plan: plan_, reservas };
};
const estados = lista => lista.map(r => r.estado).sort();

beforeEach(() => {
  vi.spyOn(console, 'error').mockImplementation(() => {});
  vi.spyOn(console, 'warn').mockImplementation(() => {});
});
afterEach(() => vi.restoreAllMocks());

describe('reglas del consumo de IA (src/consumo-ia.js)', () => {
  it('límites del mes: Gratis 3 / 5, Pro 60 / 120, lanzamiento 20 / 30', () => {
    expect([LIMITE_IA_GRATIS, LIMITE_IA_PRO, LIMITE_IA_LANZAMIENTO]).toEqual([3, 60, 20]);
    expect([LIMITE_EDICION_GRATIS, LIMITE_EDICION_PRO, LIMITE_EDICION_LANZAMIENTO]).toEqual([5, 120, 30]);
    expect(TIPOS_IA.ia).toEqual({ limites: { gratis: 3, pro: 60, lanzamiento: 20 }, error: 'limite-ia', errorPro: 'limite-ia-pro' });
    expect(TIPOS_IA.iaEdicion).toEqual({ limites: { gratis: 5, pro: 120, lanzamiento: 30 }, error: 'limite-edicion', errorPro: 'limite-edicion-pro' });
  });

  it('nivel de la cuenta: Pro manda; si no, según los planes', () => {
    expect(nivelIA({ pro: true, activos: true })).toBe('pro');
    expect(nivelIA({ pro: true, activos: false })).toBe('pro');
    expect(nivelIA({ pro: false, activos: true })).toBe('gratis');
    expect(nivelIA({ pro: false, activos: false })).toBe('lanzamiento');
  });

  it('cuenta los usos del mes sin negativos ni basura', () => {
    expect(usosDelMes({ ia: { [MES]: 2 } }, 'ia', MES)).toBe(2);
    expect(usosDelMes({ ia: { [MES]: -4 } }, 'ia', MES)).toBe(0);
    expect(usosDelMes({ ia: { [MES]: 'x' } }, 'ia', MES)).toBe(0);
    expect(usosDelMes({}, 'iaEdicion', MES)).toBe(0);
  });

  it('reserva con cupo y frena en el límite de cada nivel', () => {
    const reservaCon = (tipo, usados, nivel) => reservarUso({ plan: { [tipo]: { [MES]: usados } }, tipo, mes: MES, nivel });
    expect(reservaCon('ia', 2, 'gratis')).toEqual({ usados: 3, cambiosPlan: { ia: { [MES]: 3 } } });
    expect(reservaCon('ia', 3, 'gratis')).toEqual({ error: 'limite-ia' });
    expect(reservaCon('ia', 59, 'pro').usados).toBe(60);
    expect(reservaCon('ia', 60, 'pro')).toEqual({ error: 'limite-ia-pro' });
    expect(reservaCon('ia', 19, 'lanzamiento').usados).toBe(20);
    expect(reservaCon('ia', 20, 'lanzamiento')).toEqual({ error: 'limite-ia-pro' });
    expect(reservaCon('iaEdicion', 5, 'gratis')).toEqual({ error: 'limite-edicion' });
    expect(reservaCon('iaEdicion', 119, 'pro').usados).toBe(120);
    expect(reservaCon('iaEdicion', 120, 'pro')).toEqual({ error: 'limite-edicion-pro' });
    expect(reservaCon('iaEdicion', 29, 'lanzamiento').usados).toBe(30);
    expect(reservaCon('iaEdicion', 30, 'lanzamiento')).toEqual({ error: 'limite-edicion-pro' });
    expect(() => reservarUso({ plan: {}, tipo: 'otro', mes: MES, nivel: 'gratis' })).toThrow();
    expect(() => reservarUso({ plan: {}, tipo: 'ia', mes: MES, nivel: 'otro' })).toThrow();
  });

  it('libera solo una reserva «reservada», en su mes, sin bajar de cero', () => {
    const reserva = { tipo: 'ia', mes: '2026-11', estado: RESERVADA };
    expect(liberarUso({ plan: { ia: { '2026-11': 2, '2026-12': 5 } }, reserva }))
      .toEqual({ cambiosPlan: { ia: { '2026-11': 1 } }, estado: LIBERADA });
    expect(liberarUso({ plan: { ia: { '2026-11': 0 } }, reserva }).cambiosPlan.ia['2026-11']).toBe(0);
    expect(liberarUso({ plan: {}, reserva: { ...reserva, estado: CONFIRMADA } })).toBeNull();
    expect(liberarUso({ plan: {}, reserva: { ...reserva, estado: LIBERADA } })).toBeNull();
    expect(liberarUso({ plan: {}, reserva: null })).toBeNull();
    expect(liberarUso({ plan: {}, reserva: { ...reserva, mes: 'basura' } })).toBeNull();
  });

  it('confirma solo una reserva «reservada»', () => {
    expect(confirmarUso({ estado: RESERVADA })).toEqual({ estado: CONFIRMADA });
    expect(confirmarUso({ estado: LIBERADA })).toBeNull();
    expect(confirmarUso({ estado: CONFIRMADA })).toBeNull();
    expect(confirmarUso(null)).toBeNull();
  });

  it('clasifica los errores: solo lo ambiguo conserva el uso', () => {
    for (const codigo of ['ia-rechazo', 'ia-incompleta', 'ia-sin-servicios', 'ia-error', 'ia-no-configurada', 'ia-ocupada']) {
      expect(debeLiberar(new ErrorHttp(422, codigo))).toBe(true);
    }
    expect(debeLiberar(new TypeError('error del código'))).toBe(true);
    expect(debeLiberar(ambiguo())).toBe(false);
  });
});

describe('POST /api/ia-propuesta: concurrencia', () => {
  it('control: el mock detecta la carrera de leer y después escribir (el código viejo)', async () => {
    const { mock } = montar({ plan: { ia: { [MES]: 2 } } });
    const ref = mock.db().collection('planes').doc(UID);
    let pasaron = 0;
    const comoAntes = async () => {
      const usados = (await ref.get()).data().ia[MES];
      if (usados >= LIMITE_IA_GRATIS) return;
      pasaron += 1;
      await ceder(); // Gemini
      await ref.set({ ia: { [MES]: usados + 1 } }, { merge: true });
    };
    await Promise.all(Array.from({ length: 20 }, comoAntes));
    expect(pasaron).toBe(20);
    expect(mock.leer(PLAN).ia[MES]).toBe(3);
  });

  it('caso A: 20 pedidos simultáneos con 1 uso disponible → 1 llega a Gemini, 19 frenan por límite', async () => {
    const m = montar({ plan: { ia: { [MES]: LIMITE_IA_GRATIS - 1 } } });
    const rs = await Promise.all(Array.from({ length: 20 }, () => m.pedir(armar())));
    expect(rs.filter(r => r.estado === 200)).toHaveLength(1);
    expect(rs.filter(r => r.estado === 403 && r.cuerpo.error === 'limite-ia')).toHaveLength(19);
    expect(m.generar.llamadas).toBe(1);
    expect(m.plan().ia[MES]).toBe(LIMITE_IA_GRATIS);
    expect(estados(m.reservas())).toEqual([CONFIRMADA]);
    expect(m.mock.control.conflictos).toBeGreaterThan(0); // hubo choques reales entre transacciones
  });

  it('caso B: 20 pedidos simultáneos con 3 usos disponibles → exactamente 3 llegan a Gemini', async () => {
    const m = montar();
    const rs = await Promise.all(Array.from({ length: 20 }, () => m.pedir(armar())));
    expect(rs.filter(r => r.estado === 200)).toHaveLength(3);
    expect(rs.filter(r => r.estado === 403)).toHaveLength(17);
    expect(m.generar.llamadas).toBe(3);
    expect(m.plan().ia[MES]).toBe(3);
    expect(rs.filter(r => r.estado === 200).map(r => r.cuerpo.usados).sort()).toEqual([1, 2, 3]);
    expect(estados(m.reservas())).toEqual([CONFIRMADA, CONFIRMADA, CONFIRMADA]);
  });

  it('con mucha contención, lo que no llega a reservar no llama a Gemini y el contador cuadra', async () => {
    const m = montar({ intentos: 2 });
    const rs = await Promise.all(Array.from({ length: 20 }, () => m.pedir(armar())));
    const ok = rs.filter(r => r.estado === 200).length;
    expect(ok).toBeLessThanOrEqual(LIMITE_IA_GRATIS);
    expect(rs.every(r => [200, 403, 500].includes(r.estado))).toBe(true);
    expect(m.generar.llamadas).toBe(ok);
    expect(m.plan().ia?.[MES] ?? 0).toBe(ok);
  });

  it('caso K: muchos pedidos simultáneos que fallan devuelven cada uso una vez y nada queda negativo', async () => {
    const generar = geminiFalso(async () => { throw new ErrorHttp(502, 'ia-error'); });
    // 20 reservas que pasan (Pro) chocan entre sí: con más intentos, todas terminan en serie,
    // como con los bloqueos de Firestore. El agotamiento de intentos tiene su propio test.
    const m = montar({ plan: { ...PRO, ia: { [MES]: 1 } }, generar, intentos: 50 });
    const rs = await Promise.all(Array.from({ length: 20 }, () => m.pedir(armar())));
    expect(rs.every(r => r.estado === 502 && r.cuerpo.error === 'ia-error')).toBe(true);
    expect(m.plan().ia[MES]).toBe(1);
    expect(estados(m.reservas()).every(e => e === LIBERADA)).toBe(true);
  });

  it('caso K: liberaciones simultáneas y repetidas no bajan de cero', async () => {
    const m = montar({ plan: { ia: { [MES]: 0 } } });
    const db = m.mock.db;
    await reservar({ db, uid: UID, id: 'a', tipo: 'ia', mes: MES, activos: true, momento: AHORA });
    await reservar({ db, uid: UID, id: 'b', tipo: 'ia', mes: MES, activos: true, momento: AHORA });
    // Alguien deja el contador en 0 a mano: las dos reservas siguen «reservadas».
    await db().collection('planes').doc(UID).set({ ia: { [MES]: 0 } }, { merge: true });
    const veces = ['a', 'b', 'a', 'b', 'a', 'b'].map(id => liberar({ db, uid: UID, id, ahora: () => AHORA }));
    const liberadas = await Promise.all(veces);
    expect(liberadas.filter(Boolean)).toHaveLength(2);
    expect(m.plan().ia[MES]).toBe(0);
  });
});

describe('POST /api/ia-propuesta: reserva, confirmación y liberación', () => {
  it('éxito: el uso queda contado y la reserva confirmada', async () => {
    const m = montar();
    const r = await m.pedir(armar());
    expect(r.estado).toBe(200);
    expect(r.cuerpo).toMatchObject({ usados: 1, limite: LIMITE_IA_GRATIS });
    expect(m.plan().ia[MES]).toBe(1);
    expect(m.reservas()).toEqual([expect.objectContaining({ tipo: 'ia', mes: MES, estado: CONFIRMADA })]);
  });

  it('caso C: generar y editar tocan cada uno solo su contador', async () => {
    const generar = geminiFalso(async p => (p.mensaje.includes('Propuesta actual')
      ? { respuesta: 'Listo', resumen: [{ seccion: 'validezDias', texto: '30 días' }], cambios: { validezDias: 30 }, avisos: [] }
      : respuestaIA()));
    const m = montar({ plan: { ia: { [MES]: 1 }, iaEdicion: { [MES]: 2 } }, generar });
    expect((await m.pedir(armar())).estado).toBe(200);
    expect(m.plan()).toMatchObject({ ia: { [MES]: 2 }, iaEdicion: { [MES]: 2 } });
    const r = await m.pedir(editar());
    expect(r.estado).toBe(200);
    expect(r.cuerpo).toMatchObject({ usados: 3, limite: LIMITE_EDICION_GRATIS });
    expect(m.plan()).toMatchObject({ ia: { [MES]: 2 }, iaEdicion: { [MES]: 3 } });
    expect(m.reservas().map(x => x.tipo).sort()).toEqual(['ia', 'iaEdicion']);
  });

  it('caso D: un error confirmado de Gemini devuelve el uso', async () => {
    const generar = geminiFalso(async () => { throw new ErrorHttp(503, 'ia-ocupada'); });
    const m = montar({ plan: { ia: { [MES]: 2 } }, generar });
    const r = await m.pedir(armar());
    expect(r.estado).toBe(503);
    expect(r.cuerpo.error).toBe('ia-ocupada');
    expect(m.plan().ia[MES]).toBe(2);
    expect(estados(m.reservas())).toEqual([LIBERADA]);
  });

  it('devuelve el uso en cada error confirmado, con el código de siempre', async () => {
    const casos = [
      [new ErrorHttp(422, 'ia-rechazo'), 422],
      [new ErrorHttp(422, 'ia-incompleta'), 422],
      [new ErrorHttp(502, 'ia-error'), 502],
      [new ErrorHttp(503, 'ia-no-configurada'), 503]
    ];
    for (const [error, estado] of casos) {
      const m = montar({ generar: geminiFalso(async () => { throw error; }) });
      const r = await m.pedir(armar());
      expect([r.estado, r.cuerpo.error]).toEqual([estado, error.codigo]);
      expect(m.plan().ia[MES]).toBe(0);
      expect(estados(m.reservas())).toEqual([LIBERADA]);
    }
    // Sin servicios (lo decide el servidor después de Gemini): tampoco cuenta, como antes.
    const m = montar({ generar: geminiFalso(async () => respuestaIA({ servicios: [] })) });
    const r = await m.pedir(armar());
    expect([r.estado, r.cuerpo.error]).toEqual([422, 'ia-sin-servicios']);
    expect(m.plan().ia[MES]).toBe(0);
  });

  it('caso E: liberar dos veces la misma reserva devuelve un solo uso', async () => {
    const m = montar({ plan: { ia: { [MES]: 1 } } });
    const db = m.mock.db;
    const datos = { db, uid: UID, id: 'r-doble', ahora: () => AHORA };
    await reservar({ db, uid: UID, id: 'r-doble', tipo: 'ia', mes: MES, activos: true, momento: AHORA });
    expect(m.plan().ia[MES]).toBe(2);
    const [primera, segunda] = await Promise.all([liberar(datos), liberar(datos)]);
    expect([primera, segunda].filter(Boolean)).toHaveLength(1);
    expect(await liberar(datos)).toBe(false);
    expect(m.plan().ia[MES]).toBe(1);
    expect(m.mock.leer(`${RESERVAS}/r-doble`).estado).toBe(LIBERADA);
  });

  it('caso F: una reserva confirmada no se puede liberar', async () => {
    const m = montar();
    const db = m.mock.db;
    const datos = { db, uid: UID, id: 'r-ok', ahora: () => AHORA };
    await reservar({ db, uid: UID, id: 'r-ok', tipo: 'iaEdicion', mes: MES, activos: true, momento: AHORA });
    expect(await confirmar(datos)).toBe(true);
    expect(await liberar(datos)).toBe(false);
    expect(await confirmar(datos)).toBe(false);
    expect(m.plan().iaEdicion[MES]).toBe(1);
    expect(m.mock.leer(`${RESERVAS}/r-ok`).estado).toBe(CONFIRMADA);
  });

  it('el mismo id de reserva no cuenta dos veces (reintento de una transacción ya guardada)', async () => {
    const m = montar();
    const db = m.mock.db;
    const pedido = { db, uid: UID, id: 'r-mismo', tipo: 'ia', mes: MES, activos: true, momento: AHORA };
    expect(await reservar(pedido)).toMatchObject({ usados: 1 });
    expect(await reservar(pedido)).toMatchObject({ usados: 1 });
    expect(m.plan().ia[MES]).toBe(1);
  });

  it('caso G: si falla la liberación, responde el error original de Gemini y lo registra', async () => {
    const generar = geminiFalso(async () => { throw new ErrorHttp(422, 'ia-rechazo'); });
    const m = montar({ generar });
    m.mock.control.fallarTransaccion = n => n === 2; // 1 = reservar, 2 = liberar
    const r = await m.pedir(armar());
    expect([r.estado, r.cuerpo.error]).toEqual([422, 'ia-rechazo']);
    expect(console.error).toHaveBeenCalledWith(expect.stringContaining('No se pudo liberar'), expect.stringContaining('"reserva"'), expect.any(String));
    expect(estados(m.reservas())).toEqual([RESERVADA]);
  });

  it('si la reserva se guardó pero informó un error, no llama a Gemini y devuelve el uso', async () => {
    const m = montar({ plan: { ia: { [MES]: 1 } } });
    m.mock.control.fallarDespuesDeGuardar = n => n === 1;
    const r = await m.pedir(armar());
    expect([r.estado, r.cuerpo.error]).toEqual([500, 'error-interno']);
    expect(m.generar.llamadas).toBe(0);
    expect(m.plan().ia[MES]).toBe(1);
    expect(estados(m.reservas())).toEqual([LIBERADA]);
  });

  it('si falla la confirmación, igual responde la propuesta (el uso ya está contado)', async () => {
    const m = montar();
    m.mock.control.fallarTransaccion = n => n === 2; // 2 = confirmar
    const r = await m.pedir(armar());
    expect(r.estado).toBe(200);
    expect(m.plan().ia[MES]).toBe(1);
    expect(console.error).toHaveBeenCalledWith(expect.stringContaining('No se pudo confirmar'), expect.any(String), expect.any(String));
  });

  it('caso H: un pedido que cruza el cambio de mes libera y confirma en el mes de la reserva', async () => {
    const fin = new Date('2026-11-30T23:59:59.900-03:00');
    const despues = new Date('2026-12-01T00:00:05-03:00');
    const reloj = () => { let primera = true; return () => { const f = primera ? fin : despues; primera = false; return f; }; };

    const falla = montar({ plan: { ia: { '2026-11': 2, '2026-12': 0 } }, ahora: reloj(), generar: geminiFalso(async () => { throw new ErrorHttp(502, 'ia-error'); }) });
    expect((await falla.pedir(armar())).estado).toBe(502);
    expect(falla.plan().ia).toEqual({ '2026-11': 2, '2026-12': 0 });
    expect(falla.reservas()[0]).toMatchObject({ mes: '2026-11', estado: LIBERADA });

    const ok = montar({ plan: { ia: { '2026-11': 2 } }, ahora: reloj() });
    expect((await ok.pedir(armar())).estado).toBe(200);
    expect(ok.plan().ia).toEqual({ '2026-11': 3 });
    expect(ok.reservas()[0]).toMatchObject({ mes: '2026-11', estado: CONFIRMADA });
  });

  it('el mes se cuenta en hora de Argentina', async () => {
    // 1 de diciembre a la 1 de la mañana UTC = 30 de noviembre a las 22 en Argentina.
    const m = montar({ ahora: () => new Date('2026-12-01T01:00:00Z') });
    await m.pedir(armar());
    expect(m.plan().ia).toEqual({ '2026-11': 1 });
  });

  it('caso I: sin cupo no llama a Gemini (Gratis, Pro y lanzamiento; generar y editar)', async () => {
    const casos = [
      [{ ia: { [MES]: 3 } }, true, armar(), 'limite-ia'],
      [{ ...PRO, ia: { [MES]: 60 } }, true, armar(), 'limite-ia-pro'],
      [{ iaEdicion: { [MES]: 5 } }, true, editar(), 'limite-edicion'],
      [{ ...PRO, iaEdicion: { [MES]: 120 } }, true, editar(), 'limite-edicion-pro'],
      // Planes apagados: el tope de lanzamiento, sin el cartel de Pro; un Pro sigue con el suyo.
      [{ ia: { [MES]: 20 } }, false, armar(), 'limite-ia-pro'],
      [{ iaEdicion: { [MES]: 30 } }, false, editar(), 'limite-edicion-pro'],
      [{ ...PRO, ia: { [MES]: 60 } }, false, armar(), 'limite-ia-pro']
    ];
    for (const [plan, activos, cuerpo, error] of casos) {
      const m = montar({ plan, activos });
      const r = await m.pedir(cuerpo);
      expect([r.estado, r.cuerpo.error]).toEqual([403, error]);
      expect(m.generar.llamadas).toBe(0);
      expect(m.plan()).toEqual(plan);
      expect(m.reservas()).toEqual([]);
    }
  });

  it('con los planes apagados, una cuenta sin Pro pasa del límite de Gratis hasta el de lanzamiento (sin límite visible)', async () => {
    const m = montar({ plan: { ia: { [MES]: 19 } }, activos: false });
    const r = await m.pedir(armar());
    expect(r.estado).toBe(200);
    expect(r.cuerpo).toMatchObject({ usados: 20, limite: null });
    expect((await m.pedir(armar())).cuerpo.error).toBe('limite-ia-pro');
  });

  it('con los planes apagados, un Pro conserva su tope de 60', async () => {
    const m = montar({ plan: { ...PRO, ia: { [MES]: 25 } }, activos: false });
    const r = await m.pedir(armar());
    expect(r.estado).toBe(200);
    expect(r.cuerpo).toMatchObject({ usados: 26, limite: null });
  });

  it('caso J: un timeout ambiguo deja el uso contado y lo registra', async () => {
    const m = montar({ plan: { ia: { [MES]: 1 } }, generar: geminiFalso(async () => { throw ambiguo(); }) });
    const r = await m.pedir(armar());
    expect([r.estado, r.cuerpo.error]).toEqual([503, 'ia-ocupada']);
    expect(m.plan().ia[MES]).toBe(2);
    expect(estados(m.reservas())).toEqual([RESERVADA]);
    expect(console.warn).toHaveBeenCalledWith(expect.stringContaining('resultado ambiguo'), expect.stringContaining('"tipo":"ia"'), 'ia-ocupada');
  });

  it('caso L: editar sin cambios cuenta igual, como antes', async () => {
    const generar = geminiFalso(async () => ({ respuesta: 'No hay nada que cambiar', resumen: [], cambios: {}, avisos: [] }));
    const m = montar({ generar });
    const r = await m.pedir(editar());
    expect(r.estado).toBe(200);
    expect(r.cuerpo.resumen).toEqual([]);
    expect(m.plan().iaEdicion[MES]).toBe(1);
    expect(estados(m.reservas())).toEqual([CONFIRMADA]);
  });

  it('sin sesión o con datos inválidos no reserva nada', async () => {
    const mock = crearFirestore();
    const handler = crearHandler({ db: mock.db, sesionDe: async () => null, planesActivos: () => true, generar: geminiFalso() });
    const r = res();
    await handler(armar(), r);
    expect([r.estado, r.cuerpo.error]).toEqual([401, 'sin-sesion']);
    const m = montar();
    expect((await m.pedir(post({ texto: 'hola' }))).estado).toBe(400);
    expect((await m.pedir(post({ accion: 'editar', pedido: 'x', propuesta: PROPUESTA }))).estado).toBe(400);
    expect(m.generar.llamadas).toBe(0);
    expect(mock.leer(PLAN)).toBeUndefined();
    expect(m.mock.leer(PLAN)).toBeUndefined();
  });
});
