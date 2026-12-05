// Portadas y presentación de proyectos de las experiencias del portfolio
// (src/experiencias-portafolio.js). Las usa render-portafolio.js cuando el portfolio tiene una
// experiencia elegida; sin experiencia, la página sale como siempre («Clásica»).
//
// Todas comparten el mismo marcado (pf-h__* en la portada, pf-obra__* en los proyectos) y
// cada experiencia lo compone a su manera desde el CSS (_portafolio-experiencias.scss): así
// cada una tiene su identidad sin duplicar la lógica de datos. Lo que se mueve se marca con
// atributos (data-parallax, data-flotar, data-magnetico, data-inclinar, data-foco,
// data-vista-src, data-contar) y lo anima src/lib/movimiento.js, solo en el link.
//
// Nada se inventa: cada pieza sale de un dato que cargó el dueño, y si falta, no se dibuja.

import { esc } from './formato.js';
import {
  ICONO_EXTERNO,
  vacioHTML,
  proyectoMediaHTML,
  proyectoTagsYLink
} from './render.js';

const dosDigitos = n => String(n).padStart(2, '0');
const ICONO_FLECHA = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8h9M8.5 4l4 4-4 4"/></svg>';
const ICONO_MAS = '<svg class="pf-obra__abrir" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3v10M3 8h10"/></svg>';

// Texto de un título palabra por palabra, para revelarlo de a una. Cada palabra queda en una
// caja que no se corta (ajustar-texto.js achica la letra si alguna no entra) y las palabras
// con guion quedan juntas.
export const palabrasHTML = t => String(t || '').trim().split(/\s+/).filter(Boolean)
  .map((p, i) => `<span class="pf-w"><span style="--i:${i}">${esc(p).replace(/[^\s<>]+-[^\s<>]+/g, m => `<span class="pf-junto">${m}</span>`)}</span></span>`)
  .join(' ');

// Cinta que se desliza sola (marquesina): el contenido va dos veces para que el giro no
// tenga corte; la copia no la leen los lectores de pantalla.
export const cintaHTML = (items, { clase = '', separador = '✦' } = {}) => {
  const lista = items.filter(Boolean);
  if (!lista.length) return '';
  const tira = oculta => `<ul class="pf-cinta__tira"${oculta ? ' aria-hidden="true"' : ''}>${lista.map(t => `<li>${esc(t)}</li><li class="pf-cinta__sep" aria-hidden="true">${separador}</li>`).join('')}</ul>`;
  return `<div class="pf-cinta ${clase}"><div class="pf-cinta__pista">${tira(false)}${tira(true)}</div></div>`;
};

// ---------- Portada ----------

/**
 * Portada de una experiencia.
 * `d`: datos ya preparados por render-portafolio.js (textos, marca, visual, datos, botón).
 */
export const heroExperienciaHTML = (x, d) => {
  const { ed, titulo, nombre, rol, insignia, subtitulo, disponibilidad, ubicacion, marca, visual, conFoto,
    datos, botonCta, verProyectos, especialidades, web, anio } = d;
  const hero = x.hero;

  const tituloH = `<h1 class="pf-h__titulo"${ed('pf:portafolio.titulo')}>${titulo ? palabrasHTML(titulo) : vacioHTML('Título de tu página')}</h1>`;
  const sub = subtitulo ? `<p class="pf-h__sub"${ed('pf:portafolio.subtitulo')}>${esc(subtitulo)}</p>` : '';
  const etiqueta = insignia ? `<p class="pf-h__etiqueta"${ed('pf:portafolio.insignia')}>${esc(insignia)}</p>` : '';
  const firma = nombre || rol ? `
      <p class="pf-h__firma">
        ${nombre ? `<span class="pf-h__nombre"${ed('emisor.nombre')}>${esc(nombre)}</span>` : ''}
        ${rol ? `<span class="pf-h__rol"${ed('emisor.rol')}>${esc(rol)}</span>` : ''}
      </p>` : '';
  const estado = disponibilidad ? `<span class="pf-h__estado"${ed('pf:portafolio.disponibilidad')}><i aria-hidden="true"></i>${esc(disponibilidad)}</span>` : '';
  const acciones = web ? `
      <div class="pf-h__acciones">
        ${botonCta}
        ${verProyectos}
      </div>` : '';
  // Un dato sin cifras (la ubicación) se marca: en el celular va en su propia fila.
  const listaDatos = datos.length
    ? `<dl class="pf-h__datos">${datos.map(([v, t, k]) => `<div${/\d/.test(v) ? '' : ' class="pf-h__dato--texto"'}${ed(k)}><dt>${esc(t)}</dt><dd data-contar>${esc(v)}</dd></div>`).join('')}</dl>`
    : '';
  const visualH = `<div class="pf-h__visual" data-parallax="${hero === 'completa' ? '0.25' : '0.08'}">${visual}</div>`;

  // Líneas propias de cada composición (solo con datos reales).
  const meta = {
    revista: [`Portfolio${anio ? ` · ${anio}` : ''}`, datos.find(dd => dd[2] === 'pf:lista:proyectos') ? `Nº ${datos.find(dd => dd[2] === 'pf:lista:proyectos')[0]}` : '', ubicacion]
      .filter(Boolean).map(t => `<span>${esc(t)}</span>`).join(''),
    terminal: `<span class="pf-h__prompt" style="--n:${Math.min(40, (nombre || 'portfolio').length + 9)}"><span class="pf-h__ruta">~/${esc((nombre || 'portfolio').toLowerCase().replace(/[^a-z0-9ñáéíóú]+/gi, '-').replace(/^-|-$/g, '') || 'portfolio')}</span> $ whoami</span>`,
    plano: [ubicacion ? `Base: ${ubicacion}` : '', anio ? `Rev. ${anio}` : ''].filter(Boolean).map(t => `<span>${esc(t)}</span>`).join('')
  }[hero] || '';

  // Fondo: formas que siguen al cursor (Collage), grilla técnica (Terminal y Blueprint).
  const fondo = {
    cinetica: `<div class="pf-h__fondo" aria-hidden="true">
        <span class="pf-forma pf-forma--circulo" data-flotar="0.6"></span>
        <span class="pf-forma pf-forma--cuadro" data-flotar="-0.4"></span>
        <span class="pf-forma pf-forma--pildora" data-flotar="0.9"></span>
      </div>`,
    terminal: '<div class="pf-h__fondo pf-h__fondo--grilla" aria-hidden="true"></div>',
    plano: `<div class="pf-h__fondo pf-h__fondo--plano" aria-hidden="true">
        <span class="pf-cruz pf-cruz--1"></span><span class="pf-cruz pf-cruz--2"></span><span class="pf-cruz pf-cruz--3"></span><span class="pf-cruz pf-cruz--4"></span>
      </div>`
  }[hero] || '';

  // La marquesina de Pulso lleva el nombre (o el título); Collage, las especialidades.
  const cinta = hero === 'marquesina'
    ? cintaHTML([nombre || insignia || titulo, rol].filter(Boolean), { clase: 'pf-cinta--gigante', separador: '✺' })
    : hero === 'cinetica'
      ? cintaHTML(especialidades, { clase: 'pf-cinta--hero' })
      : '';

  const barra = `
      <div class="pf-h__barra">
        ${marca}
        ${estado}
      </div>`;

  return `
    <header class="pf-h pf-h--${hero} ${conFoto ? 'pf-h--con-foto' : 'pf-h--sin-foto'}" id="sec-inicio" aria-label="Portada"${['terminal', 'plano'].includes(hero) ? ' data-foco' : ''}>
      ${fondo}
      ${barra}
      ${meta ? `<p class="pf-h__meta">${meta}</p>` : ''}
      <div class="pf-h__texto">
        ${etiqueta}
        ${tituloH}
        ${sub}
        ${firma}
        ${acciones}
      </div>
      ${visualH}
      ${listaDatos}
      ${cinta}
    </header>`;
};

// ---------- Proyectos ----------

/**
 * Proyectos de una experiencia. `d`: proyectos visibles, la lista completa (para las claves
 * del editor), ed, web, lightbox y si es el editor.
 */
export const obrasHTML = (x, { proyectos, kp, web, usaLightbox, editable }) => {
  const layout = x.proyectos;
  const indice = layout === 'indice';
  const piezas = proyectos.map((p, i) => {
    const { media, tiraExtras, imagenPrincipal } = proyectoMediaHTML(p, i, web, usaLightbox);
    const { tags, url } = proyectoTagsYLink(p);
    const num = dosDigitos(i + 1);
    const categoria = p.categoria.trim();
    const afiche = `<div class="pf-obra__afiche" aria-hidden="true"><span class="pf-obra__afiche-num">${num}</span>${categoria || p.subtitulo.trim() ? `<span class="pf-obra__afiche-pie">${esc(p.subtitulo.trim() || categoria)}</span>` : ''}</div>`;
    // En el índice, sin foto no hay nada que mostrar en el bloque de imagen.
    const mediaH = imagenPrincipal
      ? `<div class="pf-obra__media" data-revelar="mascara"${['alternados', 'galeria', 'escalonados'].includes(layout) ? ' data-parallax="0.06"' : ''}>${media}${tiraExtras}</div>`
      : indice ? '' : `<div class="pf-obra__media pf-obra__media--afiche" data-revelar="mascara">${afiche}</div>`;
    const titulo = p.titulo.trim() ? esc(p.titulo.trim()).replace(/[^\s<>]+-[^\s<>]+/g, m => `<span class="pf-junto">${m}</span>`) : vacioHTML('Proyecto sin título');
    const info = `
        <div class="pf-obra__info">
          ${indice ? '' : `<p class="pf-obra__meta"><span class="pf-obra__num" aria-hidden="true">${num}</span>${categoria ? `<span class="pf-obra__cat"${kp(p, 'categoria')}>${esc(categoria)}</span>` : ''}</p>`}
          ${indice ? '' : `<h3 class="pf-obra__titulo"${kp(p, 'titulo')}>${titulo}</h3>`}
          ${p.subtitulo.trim() && !indice ? `<p class="pf-obra__sub"${kp(p, 'subtitulo')}>${esc(p.subtitulo.trim())}</p>` : ''}
          ${p.destacado.trim() ? `<p class="pf-obra__dato"${kp(p, 'destacado')}>${esc(p.destacado.trim())}</p>` : ''}
          ${p.descripcion.trim() ? `<p class="pf-obra__desc"${kp(p, 'descripcion')}>${esc(p.descripcion.trim()).replace(/\n/g, '<br>')}</p>` : ''}
          ${tags.length ? `<ul class="pf-obra__tags"${kp(p, 'tags')}>${tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
          ${url ? `<a class="pf-obra__link" href="${esc(url)}" target="_blank" rel="noopener" data-enlace-cliente><span>${esc(p.textoEnlace.trim() || 'Ver proyecto')}</span>${ICONO_EXTERNO}</a>` : ''}
        </div>`;
    const oculto = p.oculto ? '<p class="pf-caso__oculto">Oculto en la página pública</p>' : '';
    const clases = `pf-obra${p.oculto ? ' pf-caso--oculto' : ''}${imagenPrincipal ? '' : ' pf-obra--sin-foto'}`;

    if (indice) {
      // Índice: una fila por proyecto que se despliega (<details>: anda con teclado y sin
      // JavaScript). En computadora, al pasar el mouse, la foto sigue al cursor. En el editor
      // van abiertos, para poder tocar cada texto.
      const abierto = editable || proyectos.length === 1 ? ' open' : '';
      return `
      <details class="${clases} pf-obra--indice" id="pf-caso-${i + 1}"${kp(p)}${abierto}>
        <summary class="pf-obra__fila"${imagenPrincipal ? ` data-vista-src="${esc(imagenPrincipal)}"` : ''}>
          <span class="pf-obra__num" aria-hidden="true">${num}</span>
          <span class="pf-obra__titulo"${kp(p, 'titulo')}>${titulo}</span>
          ${categoria ? `<span class="pf-obra__cat"${kp(p, 'categoria')}>${esc(categoria)}</span>` : '<span class="pf-obra__cat"></span>'}
          ${ICONO_MAS}
        </summary>
        <div class="pf-obra__cuerpo">
          ${oculto}
          ${p.subtitulo.trim() ? `<p class="pf-obra__sub"${kp(p, 'subtitulo')}>${esc(p.subtitulo.trim())}</p>` : ''}
          ${mediaH}
          ${info}
        </div>
      </details>`;
    }

    return `
      <article class="${clases}" id="pf-caso-${i + 1}"${kp(p)} data-revelar${layout === 'mosaico' || layout === 'bento' ? ' data-inclinar' : ''}${layout === 'bento' ? ' data-foco' : ''} style="--i:${i}">
        ${oculto}
        ${mediaH}
        ${info}
      </article>`;
  }).join('');

  return `<div class="pf-obras" data-layout="${layout}" data-cantidad="${Math.min(proyectos.length, 12)}">${piezas}</div>`;
};

export const flechaVer = ICONO_FLECHA;
