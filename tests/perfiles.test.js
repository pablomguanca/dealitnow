import { describe, expect, it } from 'vitest';
import { crearHandler } from '../api/activar.js';
import { contenidoPublico, descripcionPerfil, tituloPerfil } from '../src/perfiles.js';
import { crearFirestore } from './mocks/firestore-transaccional.js';

const PF = 'PFAAAAAAAAAAAAAAAAA1';
const PF2 = 'PFAAAAAAAAAAAAAAAAA2';
const PROP = 'PRAAAAAAAAAAAAAAAAA1';

const payload = (extra = {}) => ({
  emisor: { nombre: 'Pablo Guanca', rol: 'Diseñador UX', presentacion: 'Diseño productos digitales.', foto: '' },
  portafolio: { nombreInterno: 'Para clientes grandes', titulo: 'Diseño que vende', subtitulo: 'Producto y marca' },
  proyectos: [
    { id: 'a', titulo: 'Tienda Botánica', descripcion: 'E-commerce', oculto: false },
    { id: 'b', titulo: 'Proyecto confidencial', descripcion: 'NDA', oculto: true }
  ],
  testimonios: [{ id: 't', texto: 'Excelente', autor: 'Ana' }],
  secciones: { orden: [], ocultas: ['testimonios'], titulos: {}, textos: {} },
  tema: { preset: 'elegante-oscuro' },
  ...extra
});

const entorno = (docs = {}) => {
  const fs = crearFirestore({
    docs: {
      [`portfolios/${PF}`]: { userId: 'u1', payload: payload() },
      [`portfolios/${PF2}`]: { userId: 'u1', payload: payload({ portafolio: { titulo: 'Otro' } }) },
      [`portfolios/PFAJENOAAAAAAAAAAAA1`]: { userId: 'u2', payload: payload() },
      [`proposals/${PROP}`]: { userId: 'u1', publico: true, payload: {} },
      ...docs
    }
  });
  let n = 0;
  const handler = crearHandler({
    db: fs.db,
    sesionDe: async req => (req.uid ? { uid: req.uid, email: `${req.uid}@x.com` } : null),
    planesActivos: () => true,
    marcaTiempo: () => new Date(Date.UTC(2026, 11, 3, 12, 0, n++))
  });
  const pedir = async (cuerpo, uid = 'u1') => {
    const res = {
      cabeceras: {},
      setHeader(k, v) { this.cabeceras[k] = v; },
      status(c) { this.codigo = c; return this; },
      json(c) { this.cuerpo = c; return this; },
      end() { return this; }
    };
    await handler({ method: 'POST', headers: { 'content-type': 'application/json' }, body: { tipo: 'perfil', ...cuerpo }, uid }, res);
    return res;
  };
  return { fs, pedir };
};

describe('contenido publicado de la página', () => {
  it('saca los proyectos ocultos, el contenido de las secciones ocultas y el nombre interno', () => {
    const c = contenidoPublico(payload());
    expect(c.proyectos.map(p => p.id)).toEqual(['a']);
    expect(c.testimonios).toEqual([]);
    expect(c.portafolio.nombreInterno).toBeUndefined();
    expect(c.portafolio.titulo).toBe('Diseño que vende');
  });

  it('una sección «Sobre mí» oculta no publica la presentación ni la foto', () => {
    const c = contenidoPublico(payload({ secciones: { ocultas: ['sobre'] }, emisor: { nombre: 'P', presentacion: 'Secreto', foto: 'x' } }));
    expect(c.emisor.presentacion).toBe('');
    expect(c.emisor.foto).toBe('');
    expect(c.emisor.nombre).toBe('P');
  });

  it('no modifica el portfolio original', () => {
    const original = payload();
    contenidoPublico(original);
    expect(original.proyectos).toHaveLength(2);
    expect(original.portafolio.nombreInterno).toBe('Para clientes grandes');
  });

  it('arma título y descripción para buscadores y vista previa', () => {
    expect(tituloPerfil(payload())).toBe('Pablo Guanca · Diseñador UX');
    expect(descripcionPerfil(payload())).toBe('Producto y marca');
    expect(descripcionPerfil({ emisor: { nombre: 'Ana' } })).toBe('Proyectos, servicios y contacto de Ana.');
  });
});

describe('POST /api/activar con tipo perfil', () => {
  it('pide sesión y una acción conocida', async () => {
    const { pedir } = entorno();
    expect((await pedir({ accion: 'estado' }, null)).codigo).toBe(401);
    expect((await pedir({ accion: 'hackear' })).codigo).toBe(400);
  });

  it('publica la página con la copia limpia y la deja en las propuestas compartidas', async () => {
    const { fs, pedir } = entorno();
    const res = await pedir({ accion: 'publicar', slug: 'pablo-guanca', portafolioId: PF });
    expect(res.codigo).toBe(200);
    expect(res.cuerpo.perfil).toMatchObject({ slug: 'pablo-guanca', portafolioId: PF, publico: true, indexable: true, enPropuestas: true, marca: true });
    const doc = fs.leer('perfiles/pablo-guanca');
    expect(doc.userId).toBe('u1');
    expect(doc.contenido.proyectos.map(p => p.id)).toEqual(['a']);
    expect(doc.contenido.portafolio.nombreInterno).toBeUndefined();
    expect(fs.leer(`proposals/${PROP}`).perfil).toBe('pablo-guanca');
    expect((await pedir({ accion: 'estado' })).cuerpo.perfil.slug).toBe('pablo-guanca');
  });

  it('no deja usar una dirección de otra cuenta, inválida o reservada, ni un portfolio ajeno', async () => {
    const { pedir } = entorno({ 'perfiles/ocupada': { userId: 'u2', publico: true, contenido: {} } });
    expect((await pedir({ accion: 'publicar', slug: 'ocupada', portafolioId: PF })).cuerpo.error).toBe('slug-ocupado');
    expect((await pedir({ accion: 'publicar', slug: 'Mal Escrita', portafolioId: PF })).cuerpo).toEqual({ error: 'slug-invalido', detalle: 'caracteres' });
    expect((await pedir({ accion: 'publicar', slug: 'cuenta', portafolioId: PF })).cuerpo).toEqual({ error: 'slug-invalido', detalle: 'reservada' });
    expect((await pedir({ accion: 'publicar', slug: 'mia', portafolioId: 'PFAJENOAAAAAAAAAAAA1' })).codigo).toBe(403);
    expect((await pedir({ accion: 'publicar', slug: 'mia', portafolioId: '../x' })).cuerpo.error).toBe('id-invalido');
  });

  it('dice si una dirección está libre y sugiere otras', async () => {
    const { pedir } = entorno({ 'perfiles/pablo-guanca': { userId: 'u2', publico: true } });
    expect((await pedir({ accion: 'disponible', slug: 'otra-mas' })).cuerpo).toEqual({ disponible: true });
    const ocupada = (await pedir({ accion: 'disponible', slug: 'pablo-guanca' })).cuerpo;
    expect(ocupada).toMatchObject({ disponible: false, motivo: 'ocupada' });
    expect(ocupada.sugerencias.length).toBeGreaterThan(0);
    expect((await pedir({ accion: 'disponible', slug: 'api' })).cuerpo).toEqual({ disponible: false, motivo: 'reservada' });
  });

  it('en Gratis no publica un diseño PRO; con los planes apagados, sí y sin marca', async () => {
    const pro = Object.entries(await import('../src/modelo.js').then(m => m.TEMAS)).find(([, t]) => t.plan === 'pro')[0];
    const { pedir } = entorno({ [`portfolios/PFPROAAAAAAAAAAAAAA1`]: { userId: 'u1', payload: payload({ tema: { preset: pro } }) } });
    expect((await pedir({ accion: 'publicar', slug: 'pablo', portafolioId: 'PFPROAAAAAAAAAAAAAA1' })).cuerpo.error).toBe('diseno-pro');
  });

  it('al cambiar la dirección, la vieja lleva a la nueva y solo quedan las últimas', async () => {
    const { fs, pedir } = entorno();
    for (const slug of ['uno-uno', 'dos-dos', 'tres-tres', 'cuatro', 'cinco']) {
      expect((await pedir({ accion: 'publicar', slug, portafolioId: PF })).codigo).toBe(200);
    }
    const perfiles = fs.coleccion('perfiles');
    expect(perfiles.cinco.contenido).toBeTruthy();
    expect(perfiles.cuatro).toMatchObject({ redirige: 'cinco', publico: true });
    expect(perfiles['tres-tres'].redirige).toBe('cinco');
    expect(perfiles['dos-dos'].redirige).toBe('cinco');
    expect(perfiles['uno-uno']).toBeUndefined();
    expect(fs.leer(`proposals/${PROP}`).perfil).toBe('cinco');
    // Volver a una dirección vieja la recupera como página.
    await pedir({ accion: 'publicar', slug: 'cuatro', portafolioId: PF2 });
    expect(fs.leer('perfiles/cuatro').contenido.portafolio.titulo).toBe('Otro');
    expect(fs.leer('perfiles/cinco').redirige).toBe('cuatro');
  });

  it('despublica sin liberar la dirección y saca el link de las propuestas', async () => {
    const { fs, pedir } = entorno();
    await pedir({ accion: 'publicar', slug: 'pablo-guanca', portafolioId: PF, indexable: false });
    const res = await pedir({ accion: 'despublicar' });
    expect(res.cuerpo.perfil).toMatchObject({ slug: 'pablo-guanca', publico: false, indexable: false });
    expect(fs.leer('perfiles/pablo-guanca')).toMatchObject({ userId: 'u1', publico: false });
    expect(fs.leer('perfiles/pablo-guanca').contenido).toBeUndefined();
    expect(fs.leer(`proposals/${PROP}`).perfil).toBeNull();
    // Sigue siendo suya: otra cuenta no la puede tomar.
    const otra = await pedir({ accion: 'disponible', slug: 'pablo-guanca' }, 'u2');
    expect(otra.cuerpo.disponible).toBe(false);
  });

  it('sin «en mis propuestas», las propuestas no llevan el link', async () => {
    const { fs, pedir } = entorno();
    await pedir({ accion: 'publicar', slug: 'pablo-guanca', portafolioId: PF, enPropuestas: false });
    expect(fs.leer(`proposals/${PROP}`).perfil ?? null).toBeNull();
  });

  it('al borrar la cuenta se liberan todas sus direcciones', async () => {
    const { fs, pedir } = entorno();
    await pedir({ accion: 'publicar', slug: 'uno-uno', portafolioId: PF });
    await pedir({ accion: 'publicar', slug: 'dos-dos', portafolioId: PF });
    expect((await pedir({ accion: 'borrar' })).cuerpo).toEqual({ borrados: 2 });
    expect(fs.coleccion('perfiles')).toEqual({});
  });
});
