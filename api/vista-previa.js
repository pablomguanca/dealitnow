// GET /api/vista-previa?tipo=propuesta|portafolio&id=… — la vista previa del link compartido
// (WhatsApp, Telegram, Facebook, iMessage, LinkedIn, Slack…). Esos lectores no ejecutan
// JavaScript: leen las etiquetas og: del HTML. vercel.json manda acá solo a esos lectores
// (por su user-agent) cuando piden /p/… o /portafolio/…; las personas abren la app como siempre.
//
// La imagen es el logo que el dueño cargó en esa propuesta o portfolio, en cualquier plan (de la
// misma versión que ve el cliente, contenidoDelLink); si no tiene, el logo de su cuenta (Mi cuenta);
// y si tampoco, el ícono de Dealit.
//
// Con &imagen=1 devuelve el logo en un cuadrado chico (centrado, con margen y el color de su
// fondo). WhatsApp muestra la imagen chica, al costado del texto, solo si mide menos de 300 px
// de ancho; desde 300 la pone enorme arriba del mensaje, aunque sea cuadrada.
import { createHash } from 'node:crypto';
import { firestore } from './_lib/firebase-admin.js';
import { urlAppDe } from './_lib/avisos.js';
import { contenidoDelLink } from '../src/planes.js';
import { ID_PROPUESTA } from '../src/aceptacion.js';
import { descripcionPerfil, proyectosVisibles, tituloPerfil } from '../src/perfiles.js';
import { validarSlug } from '../src/slug.js';

const TIPOS = {
  propuesta: {
    coleccion: 'proposals',
    ruta: 'p',
    titulo: 'Tenés una propuesta para revisar',
    descripcion: 'Abrí el link para ver la propuesta completa, sumar opcionales y confirmarla.'
  },
  portafolio: {
    coleccion: 'portfolios',
    ruta: 'portafolio',
    titulo: 'Te compartieron un portfolio',
    descripcion: 'Abrí el link para ver los trabajos, los servicios y cómo contactarte.'
  }
};

export const LADO_IMAGEN = 240;
const LADO_ICONO = 192;
const MAX_LOGO_BYTES = 5 * 1024 * 1024;

const esc = texto => String(texto ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// Solo logos del Storage de Firebase (los que sube Dealit), por https: el servidor los descarga
// para armar el cuadrado y no tiene que ir a buscar nada a otro lado.
export const logoDe = contenido => {
  const logo = String(contenido?.emisor?.logo || '').trim();
  return logo.length <= 1000 && /^https:\/\/(firebasestorage|storage)\.googleapis\.com\/[^\s"'<>]+$/.test(logo) ? logo : '';
};

export const htmlVistaPrevia = ({ titulo, descripcion, url, imagen, nombre, cuadrada }) => `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<title>${esc(titulo)}</title>
<meta name="robots" content="noindex">
<meta name="description" content="${esc(descripcion)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(nombre || 'Dealit')}">
<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(descripcion)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${esc(imagen)}">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="${cuadrada ? LADO_IMAGEN : LADO_ICONO}">
<meta property="og:image:height" content="${cuadrada ? LADO_IMAGEN : LADO_ICONO}">
<meta name="twitter:card" content="summary">
<meta name="twitter:title" content="${esc(titulo)}">
<meta name="twitter:description" content="${esc(descripcion)}">
<meta name="twitter:image" content="${esc(imagen)}">
</head>
<body><p><a href="${esc(url)}">${esc(titulo)}</a></p></body>
</html>
`;

// El logo en un cuadrado de LADO_IMAGEN, ocupando el 80 %. El fondo es el color de la esquina
// del logo (así un logo sobre negro queda en un cuadrado negro); si es transparente, blanco.
export const logoCuadrado = async datos => {
  const { default: sharp } = await import('sharp');
  const { data } = await sharp(datos).ensureAlpha().extract({ left: 0, top: 0, width: 1, height: 1 }).raw().toBuffer({ resolveWithObject: true });
  const fondo = data[3] > 200 ? { r: data[0], g: data[1], b: data[2], alpha: 1 } : { r: 255, g: 255, b: 255, alpha: 1 };
  const interior = Math.round(LADO_IMAGEN * 0.8);
  // Antes se le saca el borde liso que traiga el logo, para que aproveche el cuadrado.
  const recortado = await sharp(datos).trim({ threshold: 12 }).toBuffer().catch(() => datos);
  const logo = await sharp(recortado).resize(interior, interior, { fit: 'contain', background: fondo }).flatten({ background: fondo }).toBuffer();
  const margen = (LADO_IMAGEN - interior) / 2;
  return sharp(logo).extend({ top: margen, bottom: margen, left: margen, right: margen, background: fondo }).png().toBuffer();
};

const descargar = async (fetchFn, url) => {
  const respuesta = await fetchFn(url, { signal: AbortSignal.timeout(5000) });
  if (!respuesta.ok) throw new Error(`logo ${respuesta.status}`);
  const datos = Buffer.from(await respuesta.arrayBuffer());
  if (datos.length > MAX_LOGO_BYTES) throw new Error('logo demasiado grande');
  return datos;
};

// ---------- Página profesional (dealit.com.ar/<slug>) ----------
// vercel.json manda acá a los lectores de vista previa y a los buscadores (Googlebot, Bing…)
// cuando piden /<slug>: reciben el HTML con título, descripción, imagen, canonical, datos
// estructurados y el texto de la página (lo mismo que ve una persona, sin JavaScript). Las
// personas abren la app. Con &imagen=1, la foto (o el logo) en un cuadrado chico.

const urlExterna = v => {
  const t = String(v || '').trim();
  if (!t || /\s/.test(t) || t.length > 300) return '';
  const url = /^https?:\/\//i.test(t) ? t : /^[\w-]+(\.[\w-]+)+(\/.*)?$/.test(t) ? `https://${t}` : '';
  try { return url && ['http:', 'https:'].includes(new URL(url).protocol) ? url : ''; } catch { return ''; }
};

const PERFIL_NO_EXISTE = { estado: 404, titulo: 'Página no encontrada · Dealit', descripcion: 'Esta dirección no tiene una página publicada.' };

export const htmlPerfil = ({ contenido, slug, url, imagen, cuadrada, indexable }) => {
  const e = contenido?.emisor || {};
  const pf = contenido?.portafolio || {};
  const titulo = tituloPerfil(contenido);
  const descripcion = descripcionPerfil(contenido);
  const proyectos = proyectosVisibles(contenido).slice(0, 30);
  const servicios = (Array.isArray(contenido?.serviciosWeb) ? contenido.serviciosWeb : []).filter(s => s?.titulo?.trim()).slice(0, 20);
  const redes = [e.web, e.linkedin, e.behance, e.github, e.instagram].map(urlExterna).filter(Boolean);
  // Herramientas y especialidades (lo que sabe hacer) y trayectoria, si las cargó.
  const saberes = [...(Array.isArray(contenido?.especialidades) ? contenido.especialidades : []), ...(Array.isArray(contenido?.herramientas) ? contenido.herramientas : [])]
    .map(x => String(x?.texto || '').trim()).filter(Boolean).slice(0, 40);
  const trayectoria = (Array.isArray(contenido?.trayectoria) ? contenido.trayectoria : [])
    .filter(t => String(t?.rol || '').trim() || String(t?.lugar || '').trim()).slice(0, 20);
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url,
    name: titulo,
    description: descripcion,
    mainEntity: {
      '@type': 'Person',
      name: String(e.nombre || pf.titulo || slug).trim(),
      ...(e.rol?.trim() ? { jobTitle: e.rol.trim() } : {}),
      ...(e.ubicacion?.trim() ? { address: { '@type': 'PostalAddress', addressLocality: e.ubicacion.trim() } } : {}),
      ...(redes.length ? { sameAs: redes } : {}),
      ...(saberes.length ? { knowsAbout: saberes } : {}),
      ...(cuadrada ? { image: imagen } : {})
    }
  };
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titulo)}</title>
<meta name="robots" content="${indexable ? 'index, follow, max-image-preview:large' : 'noindex, nofollow'}">
<meta name="description" content="${esc(descripcion)}">
<link rel="canonical" href="${esc(url)}">
<meta property="og:type" content="profile">
<meta property="og:site_name" content="Dealit">
<meta property="og:locale" content="es_AR">
<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(descripcion)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${esc(imagen)}">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="${cuadrada ? LADO_IMAGEN : LADO_ICONO}">
<meta property="og:image:height" content="${cuadrada ? LADO_IMAGEN : LADO_ICONO}">
<meta name="twitter:card" content="summary">
<meta name="twitter:title" content="${esc(titulo)}">
<meta name="twitter:description" content="${esc(descripcion)}">
<meta name="twitter:image" content="${esc(imagen)}">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
</head>
<body>
<main>
<h1>${esc(String(e.nombre || pf.titulo || '').trim() || titulo)}</h1>
${e.rol?.trim() ? `<p>${esc(e.rol.trim())}</p>` : ''}
${pf.titulo?.trim() && e.nombre?.trim() ? `<h2>${esc(pf.titulo.trim())}</h2>` : ''}
${pf.subtitulo?.trim() ? `<p>${esc(pf.subtitulo.trim())}</p>` : ''}
${e.presentacion?.trim() ? `<p>${esc(e.presentacion.trim())}</p>` : ''}
${proyectos.length ? `<h2>Proyectos</h2>\n${proyectos.map(p => `<article><h3>${esc(p.titulo || 'Proyecto')}</h3>${p.categoria?.trim() ? `<p>${esc(p.categoria.trim())}</p>` : ''}${p.destacado?.trim() ? `<p>${esc(p.destacado.trim())}</p>` : ''}${p.descripcion?.trim() ? `<p>${esc(p.descripcion.trim())}</p>` : ''}</article>`).join('\n')}` : ''}
${servicios.length ? `<h2>Servicios</h2>\n<ul>${servicios.map(s => `<li>${esc(s.titulo.trim())}${s.descripcion?.trim() ? ` — ${esc(s.descripcion.trim())}` : ''}</li>`).join('')}</ul>` : ''}
${trayectoria.length ? `<h2>Trayectoria</h2>
<ul>${trayectoria.map(t => `<li>${[t.periodo, t.rol, t.lugar].map(v => String(v || '').trim()).filter(Boolean).map(esc).join(' · ')}</li>`).join('')}</ul>` : ''}
${saberes.length ? `<h2>Especialidades y herramientas</h2>
<p>${saberes.map(esc).join(', ')}</p>` : ''}
<p><a href="${esc(url)}">Ver la página de ${esc(String(e.nombre || '').trim() || 'este profesional')}</a></p>
</main>
</body>
</html>
`;
};

const htmlNoExiste = app => `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<title>${esc(PERFIL_NO_EXISTE.titulo)}</title>
<meta name="robots" content="noindex">
<meta name="description" content="${esc(PERFIL_NO_EXISTE.descripcion)}">
</head>
<body><h1>Página no encontrada</h1><p>${esc(PERFIL_NO_EXISTE.descripcion)}</p><p><a href="${esc(app)}/">Ir a Dealit</a></p></body>
</html>
`;

// La foto de la página (o el logo, o la portada), solo del Storage de Dealit.
export const imagenDePerfil = contenido => {
  for (const [src, foto] of [[contenido?.emisor?.foto, true], [contenido?.emisor?.logo, false], [contenido?.portafolio?.imagenPortada, true]]) {
    const ok = logoDe({ emisor: { logo: src } });
    if (ok) return { src: ok, foto };
  }
  return null;
};

const fotoCuadrada = async datos => {
  const { default: sharp } = await import('sharp');
  return sharp(datos).rotate().resize(LADO_IMAGEN, LADO_IMAGEN, { fit: 'cover', position: 'attention' }).png().toBuffer();
};

const atenderPerfil = async ({ db, fetchFn, req, res, app }) => {
  const pedido = String(req.query?.slug || '');
  const slug = pedido.toLowerCase();
  const icono = `${app}/iconos/icono-${LADO_ICONO}.png`;
  let datos = null;
  if (!validarSlug(slug)) {
    try {
      const snap = await db().collection('perfiles').doc(slug).get();
      if (snap.exists && snap.get('publico') === true) datos = snap.data();
    } catch { /* va como si no existiera */ }
  }
  // Dirección vieja o con mayúsculas: a la dirección actual, para que quede una sola.
  const destino = datos?.redirige && !validarSlug(datos.redirige) ? datos.redirige : (datos && pedido !== slug ? slug : null);
  if (destino && !req.query?.imagen) {
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=300');
    res.setHeader('Location', `${app}/${destino}`);
    return res.status(301).end();
  }
  const contenido = datos && !datos.redirige ? datos.contenido : null;

  if (req.query?.imagen) {
    const img = contenido ? imagenDePerfil(contenido) : null;
    if (img) {
      try {
        const original = await descargar(fetchFn, img.src);
        const png = img.foto ? await fotoCuadrada(original) : await logoCuadrado(original);
        res.setHeader('Content-Type', 'image/png');
        res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=31536000, immutable');
        return res.status(200).send(png);
      } catch { /* va el ícono */ }
    }
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=300');
    res.setHeader('Location', icono);
    return res.status(302).end();
  }

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  if (!contenido) {
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=60');
    return res.status(404).send(htmlNoExiste(app));
  }
  const img = imagenDePerfil(contenido);
  const version = img ? createHash('sha256').update(`${img.src}|${LADO_IMAGEN}`).digest('hex').slice(0, 12) : '';
  const imagen = img ? `${app}/api/vista-previa?tipo=perfil&slug=${encodeURIComponent(slug)}&imagen=1&v=${version}` : icono;
  res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=300, stale-while-revalidate=600');
  return res.status(200).send(htmlPerfil({ contenido, slug, url: `${app}/${slug}`, imagen, cuadrada: !!img, indexable: datos.indexable !== false }));
};

// /sitemap-perfiles.xml: las páginas publicadas que el dueño dejó indexar.
const atenderSitemap = async ({ db, res, app }) => {
  let urls = [];
  try {
    const snap = await db().collection('perfiles').where('publico', '==', true).limit(5000).get();
    urls = snap.docs
      .filter(d => d.get('publico') === true && !d.get('redirige') && d.get('indexable') !== false && d.get('contenido') && !validarSlug(d.id))
      .map(d => {
        const fecha = d.get('publicadoEn');
        const lastmod = fecha?.toDate ? fecha.toDate().toISOString().slice(0, 10) : '';
        return `<url><loc>${esc(`${app}/${d.id}`)}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`;
      });
  } catch (e) {
    console.error('No se pudo armar el sitemap de páginas:', e?.message);
  }
  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=3600');
  return res.status(200).send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
};

export const crearHandler = ({ db, fetchFn = fetch }) => async (req, res) => {
  if (req.query?.tipo === 'perfil') return atenderPerfil({ db, fetchFn, req, res, app: urlAppDe(req) });
  if (req.query?.tipo === 'sitemap') return atenderSitemap({ db, res, app: urlAppDe(req) });
  const tipo = TIPOS[req.query?.tipo] ? req.query.tipo : 'propuesta';
  const config = TIPOS[tipo];
  const id = String(req.query?.id || '');
  const app = urlAppDe(req);
  const url = `${app}/${config.ruta}/${encodeURIComponent(id)}`;
  // El de 192 (no el de 512), para que WhatsApp también lo muestre chico.
  const icono = `${app}/iconos/icono-${LADO_ICONO}.png`;
  let contenido = null;
  let logo = '';
  if (ID_PROPUESTA.test(id)) {
    try {
      const snap = await db().collection(config.coleccion).doc(id).get();
      if (snap.exists && snap.get('publico') === true) {
        contenido = contenidoDelLink(snap.data());
        logo = logoDe(contenido);
        // Sin logo en la propuesta, el de Mi cuenta.
        const uid = snap.get('userId');
        if (!logo && typeof uid === 'string' && /^[A-Za-z0-9_-]{1,128}$/.test(uid)) {
          const cuenta = await db().collection('users').doc(uid).get();
          if (cuenta.exists) logo = logoDe({ emisor: cuenta.get('emisor') });
        }
      }
    } catch { /* sin datos, va la vista previa genérica */ }
  }

  if (req.query?.imagen) {
    // Sin logo (o si no se puede armar el cuadrado), el ícono de Dealit, que ya es cuadrado.
    if (logo) {
      try {
        const png = await logoCuadrado(await descargar(fetchFn, logo));
        res.setHeader('Content-Type', 'image/png');
        // La URL lleva la versión del logo (&v=): si cambia el logo, cambia la URL.
        res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=31536000, immutable');
        return res.status(200).send(png);
      } catch { /* va el ícono */ }
    }
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=300');
    res.setHeader('Location', icono);
    return res.status(302).end();
  }

  // Cambia con el logo y con el tamaño del cuadrado: la imagen queda un año en la caché.
  const version = logo ? createHash('sha256').update(`${logo}|${LADO_IMAGEN}`).digest('hex').slice(0, 12) : '';
  const imagen = logo
    ? `${app}/api/vista-previa?tipo=${tipo}&id=${encodeURIComponent(id)}&imagen=1&v=${version}`
    : icono;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  // Unos minutos en la caché de Vercel: si cambia el logo, se ve enseguida en los links nuevos.
  res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=300, stale-while-revalidate=600');
  return res.status(200).send(htmlVistaPrevia({ ...config, url, imagen, nombre: contenido?.emisor?.nombre, cuadrada: !!logo }));
};

export default crearHandler({ db: firestore });
