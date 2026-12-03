import sharp from 'sharp';
import { describe, expect, it } from 'vitest';
import { crearHandler, logoDe } from '../api/vista-previa.js';

const ID = 'AAAAAAAAAAAAAAAAAAA1';
const LOGO = 'https://firebasestorage.googleapis.com/v0/b/dealit/o/users%2Fu%2Flogos%2Fabc.png?alt=media';

const crearDb = docs => () => ({
  collection: nombre => ({
    doc: id => ({
      get: async () => {
        const datos = docs[`${nombre}/${id}`];
        return { exists: !!datos, data: () => datos, get: campo => datos?.[campo] };
      }
    })
  })
});

const pedir = async (db, query, fetchFn) => {
  const res = {
    cabeceras: {},
    setHeader(k, v) { this.cabeceras[k] = v; },
    status(c) { this.codigo = c; return this; },
    send(cuerpo) { this.cuerpo = cuerpo; return this; },
    end() { return this; }
  };
  await crearHandler({ db, fetchFn })({ query, headers: { host: 'dealit.com.ar' } }, res);
  return res;
};
const imagen = html => html.match(/property="og:image" content="([^"]*)"/)[1].replaceAll('&amp;', '&');

describe('vista previa del link', () => {
  it('usa el logo de la propuesta, también en Gratis (versión que ve el cliente)', async () => {
    const db = crearDb({
      [`proposals/${ID}`]: { publico: true, marca: true, publicado: { emisor: { logo: LOGO, nombre: 'Atenea' } }, payload: { emisor: { logo: '' } } }
    });
    const res = await pedir(db, { tipo: 'propuesta', id: ID });
    expect(res.codigo).toBe(200);
    expect(imagen(res.cuerpo)).toMatch(/^https:\/\/dealit\.com\.ar\/api\/vista-previa\?tipo=propuesta&id=AAAAAAAAAAAAAAAAAAA1&imagen=1&v=[0-9a-f]{12}$/);
    expect(res.cuerpo).toContain('og:image:width" content="240"');
    expect(res.cuerpo).toContain('content="https://dealit.com.ar/p/AAAAAAAAAAAAAAAAAAA1"');
    expect(res.cuerpo).toContain('og:site_name" content="Atenea"');
  });

  it('sin logo en la propuesta, usa el logo de Mi cuenta', async () => {
    const db = crearDb({
      [`proposals/${ID}`]: { publico: true, userId: 'dueno1', payload: { emisor: { logo: '' } } },
      'users/dueno1': { emisor: { logo: LOGO } }
    });
    const res = await pedir(db, { tipo: 'propuesta', id: ID });
    expect(imagen(res.cuerpo)).toContain('&imagen=1&v=');
    const pedidos = [];
    const png = await sharp({ create: { width: 50, height: 50, channels: 3, background: '#fff' } }).png().toBuffer();
    const img = await pedir(db, { tipo: 'propuesta', id: ID, imagen: '1' }, async url => { pedidos.push(url); return new Response(png); });
    expect(img.codigo).toBe(200);
    expect(pedidos).toEqual([LOGO]);
  });

  it('usa el logo del portfolio', async () => {
    const db = crearDb({ [`portfolios/${ID}`]: { publico: true, marca: false, payload: { emisor: { logo: LOGO } } } });
    const res = await pedir(db, { tipo: 'portafolio', id: ID });
    expect(imagen(res.cuerpo)).toContain('tipo=portafolio&id=AAAAAAAAAAAAAAAAAAA1&imagen=1');
    expect(res.cuerpo).toContain('Te compartieron un portfolio');
  });

  it('sin logo, sin link activo o con un id raro, va el ícono de Dealit', async () => {
    const icono = 'https://dealit.com.ar/iconos/icono-192.png';
    const db = crearDb({
      [`proposals/${ID}`]: { publico: true, payload: { emisor: { logo: '' } } },
      'proposals/BBBBBBBBBBBBBBBBBBB2': { publico: false, payload: { emisor: { logo: LOGO } } }
    });
    expect(imagen((await pedir(db, { tipo: 'propuesta', id: ID })).cuerpo)).toBe(icono);
    expect(imagen((await pedir(db, { tipo: 'propuesta', id: 'BBBBBBBBBBBBBBBBBBB2' })).cuerpo)).toBe(icono);
    expect(imagen((await pedir(db, { tipo: 'propuesta', id: '../x' })).cuerpo)).toBe(icono);
  });

  it('solo acepta logos por https', () => {
    expect(logoDe({ emisor: { logo: LOGO } })).toBe(LOGO);
    expect(logoDe({ emisor: { logo: 'data:image/png;base64,AAAA' } })).toBe('');
    expect(logoDe({ emisor: { logo: 'http://x.com/a.png' } })).toBe('');
    expect(logoDe({ emisor: { logo: 'https://otro-sitio.com/a.png' } })).toBe('');
    expect(logoDe({ emisor: { logo: 'https://x.com/a.png" onload="x' } })).toBe('');
  });

  it('arma el logo apaisado en un cuadrado chico (menos de 300, para que WhatsApp no lo agrande) con el color de su fondo', async () => {
    const apaisado = await sharp({ create: { width: 900, height: 300, channels: 3, background: '#0b0b10' } })
      .composite([{ input: await sharp({ create: { width: 500, height: 120, channels: 3, background: '#d4af37' } }).png().toBuffer(), left: 200, top: 90 }])
      .png().toBuffer();
    const pedidos = [];
    const fetchFn = async url => { pedidos.push(url); return new Response(apaisado); };
    const db = crearDb({ [`proposals/${ID}`]: { publico: true, payload: { emisor: { logo: LOGO } } } });
    const res = await pedir(db, { tipo: 'propuesta', id: ID, imagen: '1' }, fetchFn);
    expect(pedidos).toEqual([LOGO]);
    expect(res.cabeceras['Content-Type']).toBe('image/png');
    const { width, height } = await sharp(res.cuerpo).metadata();
    expect([width, height]).toEqual([240, 240]);
    const { data } = await sharp(res.cuerpo).extract({ left: 0, top: 0, width: 1, height: 1 }).raw().toBuffer({ resolveWithObject: true });
    expect([...data.subarray(0, 3)]).toEqual([11, 11, 16]);
  });

  it('sin logo, o si no se puede descargar, la imagen redirige al ícono de Dealit', async () => {
    const db = crearDb({
      [`proposals/${ID}`]: { publico: true, payload: { emisor: { logo: '' } } },
      'proposals/BBBBBBBBBBBBBBBBBBB2': { publico: true, payload: { emisor: { logo: LOGO } } }
    });
    const sinLogo = await pedir(db, { tipo: 'propuesta', id: ID, imagen: '1' });
    expect([sinLogo.codigo, sinLogo.cabeceras.Location]).toEqual([302, 'https://dealit.com.ar/iconos/icono-192.png']);
    const caido = await pedir(db, { tipo: 'propuesta', id: 'BBBBBBBBBBBBBBBBBBB2', imagen: '1' }, async () => new Response('', { status: 404 }));
    expect(caido.codigo).toBe(302);
  });
});

describe('página profesional para buscadores y vista previa (/<slug>)', () => {
  const contenido = {
    emisor: { nombre: 'Pablo Guanca', rol: 'Diseñador UX', presentacion: 'Diseño <productos> digitales.', foto: LOGO, linkedin: 'linkedin.com/in/pablo', email: 'pablo@x.com' },
    portafolio: { titulo: 'Diseño que vende', subtitulo: 'Producto y marca' },
    proyectos: [{ titulo: 'Tienda Botánica', descripcion: 'E-commerce', categoria: 'UX' }],
    serviciosWeb: [{ titulo: 'Auditoría UX', descripcion: 'En una semana' }]
  };

  it('responde título, descripción, canonical, Open Graph, datos estructurados y el texto de la página', async () => {
    const db = crearDb({ 'perfiles/pablo-guanca': { publico: true, indexable: true, contenido } });
    const res = await pedir(db, { tipo: 'perfil', slug: 'pablo-guanca' });
    expect(res.codigo).toBe(200);
    expect(res.cuerpo).toContain('<title>Pablo Guanca · Diseñador UX</title>');
    expect(res.cuerpo).toContain('<link rel="canonical" href="https://dealit.com.ar/pablo-guanca">');
    expect(res.cuerpo).toContain('content="index, follow, max-image-preview:large"');
    expect(res.cuerpo).toContain('property="og:description" content="Producto y marca"');
    expect(imagen(res.cuerpo)).toMatch(/^https:\/\/dealit\.com\.ar\/api\/vista-previa\?tipo=perfil&slug=pablo-guanca&imagen=1&v=[0-9a-f]{12}$/);
    expect(res.cuerpo).toContain('"@type":"ProfilePage"');
    expect(res.cuerpo).toContain('"sameAs":["https://linkedin.com/in/pablo"]');
    expect(res.cuerpo).toContain('<h3>Tienda Botánica</h3>');
    expect(res.cuerpo).toContain('Auditoría UX');
    expect(res.cuerpo).toContain('Diseño &lt;productos&gt; digitales.');
    // El email y el teléfono no van en el HTML para buscadores.
    expect(res.cuerpo).not.toContain('pablo@x.com');
  });

  it('sin permiso para indexar, la marca noindex', async () => {
    const db = crearDb({ 'perfiles/pablo-guanca': { publico: true, indexable: false, contenido } });
    expect((await pedir(db, { tipo: 'perfil', slug: 'pablo-guanca' })).cuerpo).toContain('content="noindex, nofollow"');
  });

  it('una dirección inexistente, despublicada, reservada o inválida responde 404 con noindex', async () => {
    const db = crearDb({ 'perfiles/despublicada': { publico: false, contenido } });
    for (const slug of ['no-existe', 'despublicada', 'cuenta', 'a', '../x']) {
      const res = await pedir(db, { tipo: 'perfil', slug });
      expect(res.codigo, slug).toBe(404);
      expect(res.cuerpo).toContain('noindex');
    }
  });

  it('una dirección vieja o con mayúsculas redirige a la actual', async () => {
    const db = crearDb({
      'perfiles/vieja': { publico: true, redirige: 'pablo-guanca' },
      'perfiles/pablo-guanca': { publico: true, contenido }
    });
    const vieja = await pedir(db, { tipo: 'perfil', slug: 'vieja' });
    expect([vieja.codigo, vieja.cabeceras.Location]).toEqual([301, 'https://dealit.com.ar/pablo-guanca']);
    const mayusculas = await pedir(db, { tipo: 'perfil', slug: 'Pablo-Guanca' });
    expect([mayusculas.codigo, mayusculas.cabeceras.Location]).toEqual([301, 'https://dealit.com.ar/pablo-guanca']);
  });

  it('la foto de la página va recortada en un cuadrado chico', async () => {
    const foto = await sharp({ create: { width: 800, height: 600, channels: 3, background: '#336699' } }).png().toBuffer();
    const db = crearDb({ 'perfiles/pablo-guanca': { publico: true, contenido } });
    const res = await pedir(db, { tipo: 'perfil', slug: 'pablo-guanca', imagen: '1' }, async () => new Response(foto));
    expect(res.cabeceras['Content-Type']).toBe('image/png');
    const { width, height } = await sharp(res.cuerpo).metadata();
    expect([width, height]).toEqual([240, 240]);
  });
});
