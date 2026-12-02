import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { DIA, HORA, LIMITES, MINUTO, contadoresDe, evaluar, inicioVentana, ipDe } from '../src/limites.js';
import { crearLimitador } from '../api/_lib/limite-frecuencia.js';
import { crearHandler } from '../api/ia-propuesta.js';
import { ErrorHttp } from '../api/_lib/http.js';
import { vacio } from '../src/modelo.js';
import { ceder, crearFirestore } from './mocks/firestore-transaccional.js';

// Mediodía de Argentina del 15 de noviembre de 2026.
const T0 = Date.parse('2026-11-15T12:00:00-03:00');
const ENTORNO = { LIMITES_SAL: 'sal-de-prueba' };

beforeEach(() => {
  vi.spyOn(console, 'error').mockImplementation(() => {});
  vi.spyOn(console, 'warn').mockImplementation(() => {});
});
afterEach(() => vi.restoreAllMocks());

// Reloj que se puede adelantar.
const reloj = (inicio = T0) => {
  let ahora = inicio;
  const f = () => ahora;
  f.avanzar = ms => { ahora += ms; };
  return f;
};

const montarLimitador = ({ entorno = ENTORNO, intentos = 50, ahora = reloj() } = {}) => {
  const mock = crearFirestore({ intentos });
  return { mock, ahora, limitar: crearLimitador({ db: mock.db, entorno, ahora }) };
};
// Lo que devuelve un intento: 'ok', o el código y los segundos del error.
const intentar = async (limitar, pedido) => {
  try {
    await limitar(pedido);
    return 'ok';
  } catch (e) {
    return `${e.estado} ${e.codigo}${e.detalle ? ` ${e.detalle}` : ''}`;
  }
};

describe('reglas de frecuencia (src/limites.js)', () => {
  it('valores: generar 3/min y 15/día por cuenta, 30/hora por IP; editar el doble', () => {
    expect(LIMITES['ia-generar']).toEqual([['cuenta', 3, MINUTO], ['cuenta', 15, DIA], ['ip', 30, HORA]]);
    expect(LIMITES['ia-editar']).toEqual([['cuenta', 6, MINUTO], ['cuenta', 30, DIA], ['ip', 60, HORA]]);
  });

  it('las ventanas son el minuto y la hora en curso, y el día de Argentina', () => {
    const t = Date.parse('2026-11-15T12:34:56.789-03:00');
    expect(new Date(inicioVentana(t, MINUTO)).toISOString()).toBe('2026-11-15T15:34:00.000Z');
    expect(new Date(inicioVentana(t, HORA)).toISOString()).toBe('2026-11-15T15:00:00.000Z');
    expect(new Date(inicioVentana(t, DIA)).toISOString()).toBe('2026-11-15T03:00:00.000Z');
    // 22 h de Argentina = 1 h UTC del día siguiente: sigue siendo el mismo día en Argentina.
    expect(inicioVentana(Date.parse('2026-11-15T22:00:00-03:00'), DIA)).toBe(inicioVentana(t, DIA));
    expect(inicioVentana(Date.parse('2026-11-16T00:00:00-03:00'), DIA)).toBe(inicioVentana(t, DIA) + DIA);
  });

  it('arma un contador por regla; sin uid o sin IP, salta esas reglas', () => {
    expect(contadoresDe({ endpoint: 'ia-generar', uid: 'u1', ipHash: 'h', ahora: T0 })).toHaveLength(3);
    expect(contadoresDe({ endpoint: 'ia-generar', uid: 'u1', ipHash: null, ahora: T0 })).toHaveLength(2);
    expect(contadoresDe({ endpoint: 'ia-generar', uid: null, ipHash: 'h', ahora: T0 })).toHaveLength(1);
    expect(contadoresDe({ endpoint: 'otro', uid: 'u1', ipHash: 'h', ahora: T0 })).toEqual([]);
  });

  it('evalúa: pasa si ningún contador está lleno; si no, espera hasta el fin de la ventana más lejana', () => {
    const contadores = contadoresDe({ endpoint: 'ia-generar', uid: 'u1', ipHash: 'h', ahora: T0 });
    expect(evaluar(contadores, [2, 14, 29], T0)).toEqual({ pasa: true });
    expect(evaluar(contadores, [3, 0, 0], T0)).toEqual({ pasa: false, esperar: 60 });
    expect(evaluar(contadores, [3, 15, 0], T0)).toEqual({ pasa: false, esperar: 12 * 3600 });
  });

  it('toma la IP que deja Vercel', () => {
    expect(ipDe({ headers: { 'x-real-ip': '1.2.3.4', 'x-forwarded-for': '9.9.9.9' } })).toBe('1.2.3.4');
    expect(ipDe({ headers: { 'x-forwarded-for': '5.6.7.8, 10.0.0.1' } })).toBe('5.6.7.8');
    expect(ipDe({ headers: {} })).toBe('');
  });
});

describe('limitador con Firestore (api/_lib/limite-frecuencia.js)', () => {
  const pedido = { endpoint: 'ia-generar', uid: 'u1', ip: '1.2.3.4' };

  it('deja pasar 3 por minuto y frena el cuarto con los segundos a esperar', async () => {
    const { limitar, ahora } = montarLimitador();
    for (let i = 0; i < 3; i++) expect(await intentar(limitar, pedido)).toBe('ok');
    expect(await intentar(limitar, pedido)).toBe('429 muy-seguido 60');
    ahora.avanzar(MINUTO);
    expect(await intentar(limitar, pedido)).toBe('ok');
  });

  it('los rechazados no suman: al cambiar el minuto hay lugar otra vez', async () => {
    const { limitar, ahora } = montarLimitador();
    for (let i = 0; i < 10; i++) await intentar(limitar, pedido);
    ahora.avanzar(MINUTO);
    for (let i = 0; i < 3; i++) expect(await intentar(limitar, pedido)).toBe('ok');
  });

  it('frena a los 15 del día y vuelve a dejar pasar a la medianoche de Argentina', async () => {
    const { limitar, ahora } = montarLimitador();
    for (let i = 0; i < 15; i++) {
      expect(await intentar(limitar, pedido)).toBe('ok');
      ahora.avanzar(MINUTO);
    }
    const r = await intentar(limitar, pedido);
    expect(r).toMatch(/^429 muy-seguido \d+$/);
    expect(Number(r.split(' ')[2])).toBeGreaterThan(3600);
    ahora.avanzar(Date.parse('2026-11-16T00:00:00-03:00') - ahora());
    expect(await intentar(limitar, pedido)).toBe('ok');
  });

  it('por IP: 30 por hora entre todas las cuentas de esa IP', async () => {
    const { limitar } = montarLimitador();
    for (let i = 0; i < 30; i++) expect(await intentar(limitar, { ...pedido, uid: `u${i}` })).toBe('ok');
    expect(await intentar(limitar, { ...pedido, uid: 'otra' })).toMatch(/^429 muy-seguido/);
    expect(await intentar(limitar, { ...pedido, uid: 'otra', ip: '5.6.7.8' })).toBe('ok');
  });

  it('generar y editar cuentan por separado', async () => {
    const { limitar } = montarLimitador();
    for (let i = 0; i < 3; i++) await intentar(limitar, pedido);
    expect(await intentar(limitar, pedido)).toMatch(/^429/);
    expect(await intentar(limitar, { ...pedido, endpoint: 'ia-editar' })).toBe('ok');
  });

  it('pedidos simultáneos: con 3 lugares, pasan exactamente 3 de 10', async () => {
    const { limitar, mock } = montarLimitador();
    const rs = await Promise.all(Array.from({ length: 10 }, () => intentar(limitar, pedido)));
    expect(rs.filter(r => r === 'ok')).toHaveLength(3);
    expect(rs.filter(r => r.startsWith('429'))).toHaveLength(7);
    expect(mock.control.conflictos).toBeGreaterThan(0);
  });

  it('no guarda la IP ni el uid: los ids son hashes y solo hay n y expira', async () => {
    const { limitar, mock } = montarLimitador();
    await limitar(pedido);
    const docs = mock.coleccion('limites');
    expect(Object.keys(docs)).toHaveLength(3);
    for (const [id, datos] of Object.entries(docs)) {
      expect(id).toMatch(/^[0-9a-f]{64}$/);
      expect(Object.keys(datos).sort()).toEqual(['expira', 'n']);
      expect(datos.expira).toBeInstanceOf(Date);
    }
    expect(JSON.stringify(docs)).not.toContain('1.2.3.4');
    expect(JSON.stringify(docs)).not.toContain('u1');
  });

  it('sin LIMITES_SAL no hay límite por IP (solo por cuenta)', async () => {
    const { limitar, mock } = montarLimitador({ entorno: {} });
    await limitar(pedido);
    expect(Object.keys(mock.coleccion('limites'))).toHaveLength(2);
  });

  it('con LIMITES_MODO=registrar cuenta y avisa, pero deja pasar', async () => {
    const { limitar } = montarLimitador({ entorno: { ...ENTORNO, LIMITES_MODO: 'registrar' } });
    for (let i = 0; i < 5; i++) expect(await intentar(limitar, pedido)).toBe('ok');
    expect(console.warn).toHaveBeenCalledWith(expect.stringContaining('Límite de frecuencia'), expect.stringContaining('"modo":"registrar"'));
  });

  it('si Firestore falla, corta con ia-ocupada (o deja pasar si se pide)', async () => {
    const { limitar, mock } = montarLimitador();
    mock.control.fallarTransaccion = () => true;
    expect(await intentar(limitar, pedido)).toBe('503 ia-ocupada');
    expect(await intentar(limitar, { ...pedido, siFalla: null })).toBe('ok');
  });
});

describe('POST /api/ia-propuesta con límite de frecuencia', () => {
  const PROPUESTA = { ...vacio(), propuesta: { ...vacio().propuesta, titulo: 'Web', validez: 15 } };
  const respuestaIA = () => ({
    titulo: 'Web', cliente: { nombre: 'Ana', empresa: '', cargo: '' },
    servicios: [{ nombre: 'Diseño', descripcion: '', entregables: [], modalidad: 'unico', cantidad: 1, precio: 100000, opcional: false }],
    etapas: [], faqs: [], moneda: 'ARS', pagos: [], condiciones: [], proximosPasos: [], tema: 'calido', avisos: []
  });
  const res = () => {
    const r = { estado: null, cuerpo: undefined, headers: {} };
    r.setHeader = (k, v) => { r.headers[k] = v; };
    r.status = e => { r.estado = e; return r; };
    r.json = c => { r.cuerpo = c; return r; };
    r.end = () => r;
    return r;
  };
  const post = body => ({ method: 'POST', headers: { 'content-type': 'application/json', 'x-real-ip': '1.2.3.4' }, body });

  const montar = ({ generar } = {}) => {
    const mock = crearFirestore({ intentos: 50 });
    const llamadas = { n: 0 };
    const handler = crearHandler({
      db: mock.db,
      sesionDe: async () => ({ uid: 'duenio', email: 'a@b.com' }),
      planesActivos: () => false, // lanzamiento: 20 por mes, no molesta en estas pruebas
      generar: generar || (async () => { llamadas.n += 1; await ceder(); return respuestaIA(); }),
      ahora: () => new Date(T0),
      limitar: crearLimitador({ db: mock.db, entorno: ENTORNO, ahora: () => T0 })
    });
    const pedir = async cuerpo => { const r = res(); await handler(cuerpo, r); return r; };
    return { mock, pedir, llamadas };
  };

  it('el cuarto pedido del minuto recibe 429 con Retry-After, sin llamar a Gemini ni reservar', async () => {
    const m = montar();
    for (let i = 0; i < 3; i++) expect((await m.pedir(post({ texto: 'Sitio web para Ana, diseño 100.000' }))).estado).toBe(200);
    const r = await m.pedir(post({ texto: 'Sitio web para Ana, diseño 100.000' }));
    expect(r.estado).toBe(429);
    expect(r.cuerpo).toEqual({ error: 'muy-seguido', detalle: '60' });
    expect(r.headers['Retry-After']).toBe('60');
    expect(m.llamadas.n).toBe(3);
    expect(m.mock.leer('planes/duenio').ia['2026-11']).toBe(3);
    expect(Object.keys(m.mock.coleccion('planes/duenio/reservasIA'))).toHaveLength(3);
  });

  it('los intentos que fallan en Gemini también cuentan', async () => {
    const m = montar({ generar: async () => { throw new ErrorHttp(502, 'ia-error'); } });
    for (let i = 0; i < 3; i++) expect((await m.pedir(post({ texto: 'Sitio web para Ana, diseño 100.000' }))).estado).toBe(502);
    expect((await m.pedir(post({ texto: 'Sitio web para Ana, diseño 100.000' }))).estado).toBe(429);
    // El cupo del mes, en cambio, se devolvió.
    expect(m.mock.leer('planes/duenio').ia['2026-11']).toBe(0);
  });

  it('un pedido inválido no cuenta para el límite', async () => {
    const m = montar();
    for (let i = 0; i < 5; i++) expect((await m.pedir(post({ texto: 'hola' }))).estado).toBe(400);
    expect(m.mock.coleccion('limites')).toEqual({});
  });

  it('editar tiene su propio límite', async () => {
    const m = montar({ generar: async () => ({ respuesta: 'Listo', resumen: [], cambios: {}, avisos: [] }) });
    const editar = () => post({ accion: 'editar', pedido: 'Bajá 10 % los precios', propuesta: PROPUESTA });
    for (let i = 0; i < 6; i++) expect((await m.pedir(editar())).estado).toBe(200);
    expect((await m.pedir(editar())).estado).toBe(429);
  });
});
