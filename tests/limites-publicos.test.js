// Etapa 3: límite de frecuencia en los endpoints públicos (visto, aceptar, cobro-mp) y en los
// de la cuenta (activar, suscripcion, push). Empiezan en EN_PRUEBA (solo registran); estos tests
// prueban también cómo se comportan al aplicarlos (enPrueba vacío).
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { EN_PRUEBA, LIMITES, MINUTO, HORA, contadoresDe } from '../src/limites.js';
import { crearLimitador } from '../api/_lib/limite-frecuencia.js';
import { crearHandler as crearVisto } from '../api/visto.js';
import { crearHandler as crearAceptar } from '../api/aceptar.js';
import { crearHandler as crearCobroMp } from '../api/cobro-mp.js';
import { crearHandler as crearActivar } from '../api/activar.js';
import { MENSAJES_ACEPTACION } from '../src/aceptacion.js';
import { crearFirestore } from './mocks/firestore-transaccional.js';

const T0 = Date.parse('2026-11-15T12:00:00-03:00');
const ID = 'AAAAAAAAAAAAAAAAAAA1';
const ENTORNO = { LIMITES_SAL: 'sal-de-prueba' };

beforeEach(() => {
  vi.spyOn(console, 'error').mockImplementation(() => {});
  vi.spyOn(console, 'warn').mockImplementation(() => {});
});
afterEach(() => vi.restoreAllMocks());

const reloj = (inicio = T0) => {
  let ahora = inicio;
  const f = () => ahora;
  f.avanzar = ms => { ahora += ms; };
  return f;
};
// Limitador sobre su propio Firestore en memoria. aplicar: true lo saca de EN_PRUEBA.
const limitador = ({ aplicar = false, ahora = reloj() } = {}) => {
  const mock = crearFirestore({ intentos: 50 });
  return { mock, ahora, limitar: crearLimitador({ db: mock.db, entorno: ENTORNO, ahora, ...(aplicar ? { enPrueba: new Set() } : {}) }) };
};
const res = () => {
  const r = { estado: null, cuerpo: undefined, headers: {} };
  r.setHeader = (k, v) => { r.headers[k] = v; };
  r.status = e => { r.estado = e; return r; };
  r.json = c => { r.cuerpo = c; return r; };
  r.end = () => r;
  return r;
};
const post = (body, ip = '1.2.3.4') => ({ method: 'POST', headers: { 'content-type': 'application/json', 'x-real-ip': ip }, body });
const pedir = async (handler, req) => { const r = res(); await handler(req, r); return r; };

// Firestore mínimo para las propuestas (como en tests/api.test.js): guarda cada update.
const dbPropuestas = docs => {
  const escrituras = [];
  const snap = id => ({ exists: id in docs, data: () => docs[id], get: c => docs[id]?.[c] });
  const db = {
    collection: () => ({ doc: id => ({ id, get: async () => snap(id), update: async c => { escrituras.push(c); } }) }),
    runTransaction: async fn => fn({
      get: async r => snap(r.id),
      update: (r, cambios) => { escrituras.push(cambios); Object.assign(docs[r.id], cambios); }
    })
  };
  return { db: () => db, escrituras };
};

describe('reglas de los endpoints públicos (src/limites.js)', () => {
  it('valores y endpoints en prueba', () => {
    expect(LIMITES.visto).toEqual([['ip-propuesta', 1, 30 * 1000], ['ip', 120, 10 * MINUTO]]);
    expect(LIMITES.aceptar).toEqual([['ip', 30, 10 * MINUTO]]);
    expect(LIMITES['no-avanzo']).toEqual([['propuesta', 5, HORA]]);
    expect(LIMITES['mp-pagar']).toEqual([['ip', 20, 10 * MINUTO], ['propuesta', 10, 10 * MINUTO]]);
    expect(LIMITES['mp-estado']).toEqual([['ip', 120, 10 * MINUTO]]);
    expect(LIMITES.activar).toEqual([['cuenta', 30, MINUTO]]);
    expect(LIMITES.suscripcion).toEqual([['cuenta', 5, 10 * MINUTO]]);
    expect(LIMITES['push-prueba']).toEqual([['cuenta', 5, 10 * MINUTO]]);
    // La IA ya se aplica; lo nuevo arranca solo registrando.
    expect(EN_PRUEBA.has('ia-generar')).toBe(false);
    expect([...EN_PRUEBA].sort()).toEqual(['aceptar', 'activar', 'mp-estado', 'mp-pagar', 'no-avanzo', 'push-prueba', 'suscripcion', 'visto']);
  });

  it('las reglas por propuesta usan el recurso, y las de IP con propuesta, los dos', () => {
    expect(contadoresDe({ endpoint: 'visto', ipHash: 'h', recurso: ID, ahora: T0 })).toHaveLength(2);
    expect(contadoresDe({ endpoint: 'visto', ipHash: 'h', ahora: T0 })).toHaveLength(1);
    expect(contadoresDe({ endpoint: 'visto', recurso: ID, ahora: T0 })).toHaveLength(0);
    expect(contadoresDe({ endpoint: 'no-avanzo', recurso: ID, ahora: T0 })).toHaveLength(1);
  });
});

describe('POST /api/visto con límite', () => {
  const propuesta = () => ({ [ID]: { userId: 'duenio', publico: true, status: 'sent', vistas: 0, payload: {} } });
  const vistasSumadas = escrituras => escrituras.filter(c => 'vistas' in c).length;

  it('aplicado: la misma IP no suma otra visita de la misma propuesta en 30 s, y siempre responde 204', async () => {
    const { db, escrituras } = dbPropuestas(propuesta());
    const l = limitador({ aplicar: true });
    const visto = crearVisto({ db, uidDe: async () => null, limitar: l.limitar });
    const rs = [await pedir(visto, post({ id: ID })), await pedir(visto, post({ id: ID })), await pedir(visto, post({ id: ID }))];
    expect(rs.map(r => r.estado)).toEqual([204, 204, 204]);
    expect(vistasSumadas(escrituras)).toBe(1);
    // Otra IP sí suma; la misma, pasados los 30 s, también.
    await pedir(visto, post({ id: ID }, '5.6.7.8'));
    l.ahora.avanzar(30 * 1000);
    await pedir(visto, post({ id: ID }));
    expect(vistasSumadas(escrituras)).toBe(3);
  });

  it('en prueba (como sale ahora): suma todas las visitas y solo avisa en el log', async () => {
    const { db, escrituras } = dbPropuestas(propuesta());
    const visto = crearVisto({ db, uidDe: async () => null, limitar: limitador().limitar });
    for (let i = 0; i < 3; i++) expect((await pedir(visto, post({ id: ID }))).estado).toBe(204);
    expect(vistasSumadas(escrituras)).toBe(3);
    expect(console.warn).toHaveBeenCalledWith(expect.stringContaining('Límite de frecuencia'), expect.stringContaining('"modo":"registrar"'));
  });

  it('si Firestore falla al contar, la visita se registra igual', async () => {
    const { db, escrituras } = dbPropuestas(propuesta());
    const l = limitador({ aplicar: true });
    l.mock.control.fallarTransaccion = () => true;
    const visto = crearVisto({ db, uidDe: async () => null, limitar: l.limitar });
    expect((await pedir(visto, post({ id: ID }))).estado).toBe(204);
    expect(vistasSumadas(escrituras)).toBe(1);
  });
});

describe('POST /api/aceptar con límite', () => {
  it('aplicado: 30 respuestas cada 10 minutos por IP; la 31 recibe 429 con Retry-After', async () => {
    const { db } = dbPropuestas({});
    const aceptar = crearAceptar({ db, uidDe: async () => null, limitar: limitador({ aplicar: true }).limitar });
    for (let i = 0; i < 30; i++) expect((await pedir(aceptar, post({ id: ID }))).estado).toBe(404); // no existe: pasó el límite
    const r = await pedir(aceptar, post({ id: ID }));
    expect([r.estado, r.cuerpo.error]).toEqual([429, 'muy-seguido']);
    expect(Number(r.headers['Retry-After'])).toBeGreaterThan(0);
    expect(MENSAJES_ACEPTACION['muy-seguido']).toMatch(/Esperá unos minutos/);
  });

  it('aplicado: «No avanzo» se frena a las 5 por hora en la misma propuesta, aunque cambie la IP', async () => {
    const { db } = dbPropuestas({});
    const aceptar = crearAceptar({ db, uidDe: async () => null, limitar: limitador({ aplicar: true }).limitar });
    const noAvanzo = i => post({ id: ID, accion: 'no-avanzo', motivo: 'precio' }, `10.0.0.${i}`);
    for (let i = 0; i < 5; i++) expect((await pedir(aceptar, noAvanzo(i))).estado).toBe(404);
    expect((await pedir(aceptar, noAvanzo(9))).estado).toBe(429);
  });

  it('en prueba: no frena a nadie', async () => {
    const { db } = dbPropuestas({});
    const aceptar = crearAceptar({ db, uidDe: async () => null, limitar: limitador().limitar });
    for (let i = 0; i < 35; i++) expect((await pedir(aceptar, post({ id: ID }))).estado).toBe(404);
  });
});

describe('POST /api/cobro-mp con límite', () => {
  const MP = { MP_CLIENT_ID: 'cliente', MP_CLIENT_SECRET: 'secreto' };

  it('aplicado: «pagar» se frena a los 10 intentos por propuesta cada 10 minutos', async () => {
    const { db } = dbPropuestas({});
    const cobro = crearCobroMp({ db, sesionDe: async () => null, entorno: MP, limitar: limitador({ aplicar: true }).limitar });
    const pagar = i => post({ accion: 'pagar', id: ID }, `10.0.0.${i}`);
    for (let i = 0; i < 10; i++) expect((await pedir(cobro, pagar(i))).estado).toBe(404);
    const r = await pedir(cobro, pagar(99));
    expect([r.estado, r.cuerpo.error]).toEqual([429, 'muy-seguido']);
  });

  it('aplicado: «pagar» también por IP (20 cada 10 minutos entre propuestas)', async () => {
    const { db } = dbPropuestas({});
    const cobro = crearCobroMp({ db, sesionDe: async () => null, entorno: MP, limitar: limitador({ aplicar: true }).limitar });
    for (let i = 0; i < 20; i++) {
      const id = `AAAAAAAAAAAAAAAAAA${String(i).padStart(2, '0')}`;
      expect((await pedir(cobro, post({ accion: 'pagar', id }))).estado).toBe(404);
    }
    expect((await pedir(cobro, post({ accion: 'pagar', id: 'BBBBBBBBBBBBBBBBBBB1' }))).estado).toBe(429);
  });
});

describe('POST /api/activar con límite', () => {
  it('aplicado: 30 por minuto por cuenta', async () => {
    const { db } = dbPropuestas({});
    const activar = crearActivar({
      db, sesionDe: async () => ({ uid: 'duenio', email: 'a@b.com' }), planesActivos: () => false,
      limitar: limitador({ aplicar: true }).limitar
    });
    for (let i = 0; i < 30; i++) expect((await pedir(activar, post({ id: ID }))).estado).toBe(404);
    expect((await pedir(activar, post({ id: ID }))).estado).toBe(429);
  });
});
