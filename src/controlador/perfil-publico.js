// Página profesional (dealit.com.ar/<slug>) en «Mis portfolios»: elegir la dirección (con
// disponibilidad en vivo), el portfolio que muestra, si la indexan los buscadores y si va en
// las propuestas; publicar, publicar cambios y despublicar. Todo pasa por el servidor
// (api/activar con tipo 'perfil'), que valida la dirección, aplica el plan y publica una copia
// del portfolio solo con lo habilitado (src/perfiles.js).

import { $, esc } from '../lib/formato.js';
import { copiar } from '../lib/portapapeles.js';
import { fechaDe } from '../lib/paneles.js';
import { MOTIVOS_SLUG, SLUG_MAX, normalizarSlug, validarSlug } from '../slug.js';
import { usosPro } from '../planes.js';
import { ctx, nube, normalizarPf } from './contexto.js';
import { registrarAcciones } from './acciones.js';
import { avisar, avisarError, avisarExito, confirmar } from './avisos.js';
import { llamarApi } from './api.js';
import { ofrecerPro, restriccionesActivas } from './plan.js';
import { proyectoConContenido } from '../lib/render.js';
import { nombreVisible } from './cuenta.js';

const api = cuerpo => llamarApi('/api/activar', { tipo: 'perfil', ...cuerpo });
const urlDe = slug => `${location.origin}/${slug}`;

// ctx.paginaPublica: lo que devolvió el servidor (null: no tiene; undefined: todavía no se sabe).
let cargando = null;
let consulta = 0;
let espera = null;
let tocado = false; // el dueño ya escribió una dirección: no se la cambiamos
let ultimaPropuesta = ''; // la dirección que le propusimos (ya consultada)

const mensajeError = e => {
  if (e.codigo === 'muy-seguido') return 'Hiciste muchos cambios seguidos. Esperá un minuto y probá de nuevo.';
  if (e.codigo === 'slug-ocupado') return MOTIVOS_SLUG.ocupada;
  if (e.codigo === 'slug-invalido') return MOTIVOS_SLUG[e.detalle] || 'Esa dirección no sirve. Probá con otra.';
  if (e.codigo === 'no-existe') return 'Ese portfolio ya no existe. Elegí otro.';
  return navigator.onLine ? 'No pudimos guardar tu página. Probá de nuevo en unos segundos.' : 'Necesitás conexión a internet para publicar tu página.';
};

const disponible = () => !!(nube() && !ctx.invitado && AteneaDBReal());
// En la app con cuenta (no sin cuenta ni en una pestaña sin sesión).
const AteneaDBReal = () => !!nube()?.portfolios;

const portafolioElegido = () => ctx.portafolios.find(p => p.id === $('#perfil-portafolio')?.value) || null;

// Mientras escribe: minúsculas, sin acentos, espacios a guiones; deja el guion final para que
// pueda seguir escribiendo («pablo-»).
const limpiarMientrasEscribe = v => v.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
  .replace(/ñ/g, 'n').replace(/[\s_.]+/g, '-').replace(/[^a-z0-9-]/g, '').replace(/-{2,}/g, '-').replace(/^-+/, '').slice(0, SLUG_MAX);

const mostrarEstadoSlug = (texto, tipo = '') => {
  const el = $('#perfil-slug-estado');
  if (!el) return;
  el.textContent = texto;
  el.dataset.tipo = tipo;
};

const mostrarSugerencias = (lista = []) => {
  const el = $('#perfil-sugerencias');
  if (!el) return;
  el.hidden = !lista.length;
  el.innerHTML = lista.length
    ? `<span>Libres:</span>${lista.map(s => `<button type="button" class="filtro" data-accion="perfil-usar-slug" data-slug="${esc(s)}">${esc(s)}</button>`).join('')}`
    : '';
};

const verificarSlug = async () => {
  const slug = $('#perfil-slug')?.value.replace(/-+$/, '') || '';
  mostrarSugerencias();
  const motivo = validarSlug(slug);
  if (motivo) {
    mostrarEstadoSlug(MOTIVOS_SLUG[motivo], motivo === 'vacio' ? '' : 'error');
    return false;
  }
  if (ctx.paginaPublica?.slug === slug) {
    mostrarEstadoSlug('Es la dirección de tu página.', 'ok');
    return true;
  }
  const n = ++consulta;
  mostrarEstadoSlug('Fijándonos si está libre…');
  try {
    const r = await api({ accion: 'disponible', slug });
    if (n !== consulta) return null;
    if (r.disponible) {
      mostrarEstadoSlug(`${location.host}/${slug} está libre.`, 'ok');
      return true;
    }
    mostrarEstadoSlug(MOTIVOS_SLUG[r.motivo] || MOTIVOS_SLUG.ocupada, 'error');
    mostrarSugerencias(r.sugerencias);
    return false;
  } catch (e) {
    if (n === consulta) mostrarEstadoSlug(e.codigo === 'muy-seguido' ? 'Esperá un momento antes de probar otra dirección.' : 'No pudimos comprobar la dirección.', 'error');
    return null;
  }
};

// Dirección propuesta la primera vez: el nombre del portfolio elegido o de la cuenta.
const slugSugerido = () => {
  const pf = portafolioElegido();
  const e = pf ? normalizarPf(pf.payload).emisor : null;
  return normalizarSlug(e?.nombre || ctx.perfil?.emisor?.nombre || nombreVisible());
};

const llenarSelector = () => {
  const sel = $('#perfil-portafolio');
  if (!sel) return;
  const actual = sel.value || ctx.paginaPublica?.portafolioId || '';
  const nombre = pf => String(pf.payload?.portafolio?.nombreInterno || pf.title || 'Portfolio sin título').trim();
  sel.innerHTML = ctx.portafolios.map(pf => `<option value="${esc(pf.id)}">${esc(nombre(pf))}</option>`).join('');
  sel.value = ctx.portafolios.some(p => p.id === actual) ? actual : (ctx.portafolios[0]?.id || '');
  sel.disabled = !ctx.portafolios.length;
};

export const renderPerfilPublico = () => {
  const caja = $('#perfil-publico');
  if (!caja) return;
  caja.hidden = !disponible();
  if (caja.hidden) return;
  if (ctx.paginaPublica === undefined) {
    cargarPerfil();
    return;
  }
  const perfil = ctx.paginaPublica;
  const publicado = perfil?.publico === true;
  llenarSelector();

  const campoSlug = $('#perfil-slug');
  if (!tocado && document.activeElement !== campoSlug) {
    campoSlug.value = perfil?.slug || slugSugerido();
    // El panel se redibuja con cada cambio de los portfolios: se consulta solo si cambió.
    if (campoSlug.value && campoSlug.value !== ultimaPropuesta) {
      ultimaPropuesta = campoSlug.value;
      verificarSlug();
    }
  }
  $('#perfil-dominio').textContent = `${location.host}/`;
  if (!tocado && perfil) {
    $('#perfil-indexable').checked = perfil.indexable;
    $('#perfil-en-propuestas').checked = perfil.enPropuestas;
  }

  const estado = $('#perfil-estado');
  estado.dataset.estado = publicado ? 'publicada' : 'borrador';
  estado.textContent = publicado ? 'Publicada' : 'Sin publicar';

  const url = perfil?.slug ? urlDe(perfil.slug) : '';
  $('#perfil-ver').hidden = !publicado;
  $('#perfil-ver').href = url || '/';
  $('#perfil-copiar').hidden = !publicado;
  $('#perfil-despublicar').hidden = !publicado;
  const editar = $('#perfil-editar');
  const pf = portafolioElegido();
  editar.hidden = !pf;
  editar.dataset.id = pf?.id || '';

  const boton = $('#perfil-publicar');
  const mismoPortafolio = perfil?.portafolioId === pf?.id;
  boton.textContent = publicado ? (mismoPortafolio && perfil.slug === campoSlug.value ? 'Publicar cambios' : 'Guardar y publicar') : 'Publicar página';
  boton.disabled = !ctx.portafolios.length;

  // El portfolio cambió después de publicar: la página todavía muestra la versión anterior.
  const aviso = $('#perfil-aviso');
  const editado = publicado && mismoPortafolio && perfil.publicadoEn && (fechaDe(pf.updatedAt)?.getTime() || 0) > Date.parse(perfil.publicadoEn) + 5000;
  const sinPortafolios = !ctx.portafolios.length && !ctx.portafoliosCargando;
  aviso.hidden = !(editado || sinPortafolios);
  aviso.textContent = sinPortafolios
    ? 'Primero creá un portfolio: tu página muestra uno de ellos.'
    : 'Hiciste cambios en este portfolio después de publicar. Tocá «Publicar cambios» para que se vean en tu página.';
};

export const cargarPerfil = () => {
  if (cargando || !disponible()) return cargando;
  $('#perfil-estado').textContent = 'Cargando…';
  cargando = api({ accion: 'estado' })
    .then(r => { ctx.paginaPublica = r.perfil || null; })
    .catch(() => { ctx.paginaPublica = null; })
    .finally(() => {
      cargando = null;
      renderPerfilPublico();
    });
  return cargando;
};

// Al cerrar sesión o cambiar de cuenta.
export const reiniciarPerfil = () => {
  ctx.paginaPublica = undefined;
  tocado = false;
  ultimaPropuesta = '';
};

const publicar = async () => {
  const pf = portafolioElegido();
  if (!pf) {
    avisar('Primero creá un portfolio: tu página muestra uno de ellos.');
    return;
  }
  const contenido = normalizarPf(pf.payload);
  if (!contenido.portafolio.titulo.trim() && !contenido.proyectos.some(p => proyectoConContenido(p) && !p.oculto)) {
    avisar('Cargá al menos el título y un proyecto visible en ese portfolio antes de publicar tu página.');
    return;
  }
  const usos = restriccionesActivas() ? usosPro(contenido, { esPortafolio: true }) : [];
  if (usos.length) {
    ofrecerPro('diseno', usos.map(u => u.nombre));
    return;
  }
  const campo = $('#perfil-slug');
  campo.value = campo.value.replace(/-+$/, '');
  const slug = campo.value;
  const motivo = validarSlug(slug);
  if (motivo) {
    mostrarEstadoSlug(MOTIVOS_SLUG[motivo], 'error');
    campo.focus();
    return;
  }
  const anterior = ctx.paginaPublica?.slug;
  if (anterior && anterior !== slug && ctx.paginaPublica.publico && !await confirmar({
    titulo: '¿Cambiar la dirección de tu página?',
    texto: `Tu página pasa a ${location.host}/${slug}. Los links que ya compartiste con ${location.host}/${anterior} van a seguir llevando a la nueva.`,
    aceptar: 'Cambiar dirección'
  })) return;

  const boton = $('#perfil-publicar');
  boton.disabled = true;
  const texto = boton.textContent;
  boton.textContent = 'Publicando…';
  try {
    const r = await api({
      accion: 'publicar',
      slug,
      portafolioId: pf.id,
      indexable: $('#perfil-indexable').checked,
      enPropuestas: $('#perfil-en-propuestas').checked
    });
    ctx.paginaPublica = r.perfil;
    tocado = false;
    avisarExito(`Tu página está publicada en ${location.host}/${slug}`);
  } catch (e) {
    if (e.codigo === 'diseno-pro') ofrecerPro('diseno', usosPro(contenido, { esPortafolio: true }).map(u => u.nombre));
    else {
      if (e.codigo === 'slug-ocupado') verificarSlug();
      avisarError(mensajeError(e));
    }
  } finally {
    boton.textContent = texto;
    boton.disabled = false;
    renderPerfilPublico();
  }
};

const despublicar = async () => {
  const ok = await confirmar({
    titulo: '¿Despublicar tu página?',
    texto: `Quien abra ${location.host}/${ctx.paginaPublica?.slug} va a ver que la página no está disponible. La dirección sigue siendo tuya: la volvés a publicar cuando quieras.`,
    aceptar: 'Despublicar',
    peligro: true
  });
  if (!ok) return;
  try {
    const r = await api({ accion: 'despublicar' });
    ctx.paginaPublica = r.perfil;
    avisarExito('Despublicaste tu página.');
  } catch (e) {
    avisarError(mensajeError(e));
  }
  renderPerfilPublico();
};

export const instalarPerfilPublico = () => {
  const campo = $('#perfil-slug');
  if (!campo) return;
  campo.addEventListener('input', () => {
    tocado = true;
    const limpio = limpiarMientrasEscribe(campo.value);
    if (limpio !== campo.value) campo.value = limpio;
    clearTimeout(espera);
    mostrarSugerencias();
    mostrarEstadoSlug('');
    espera = setTimeout(verificarSlug, 450);
    renderPerfilPublico();
  });
  campo.addEventListener('blur', () => {
    const final = campo.value.replace(/-+$/, '');
    if (final !== campo.value) {
      campo.value = final;
      verificarSlug();
    }
  });
  $('#perfil-portafolio')?.addEventListener('change', () => renderPerfilPublico());
  ['#perfil-indexable', '#perfil-en-propuestas'].forEach(sel => $(sel)?.addEventListener('change', () => { tocado = true; }));

  registrarAcciones({
    'perfil-publicar': () => publicar(),
    'perfil-despublicar': () => despublicar(),
    'perfil-copiar': async () => {
      if (await copiar(urlDe(ctx.paginaPublica?.slug))) avisarExito('Link de tu página copiado.');
      else avisarError('No se pudo copiar el link.');
    },
    'perfil-usar-slug': boton => {
      campo.value = boton.dataset.slug;
      tocado = true;
      verificarSlug();
      renderPerfilPublico();
    }
  });
};
