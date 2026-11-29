// Secciones en el editor, en la propuesta y en el portfolio (reglas en src/secciones.js):
// - el paso «Orden de las secciones» (components/editor/PasoOrden.jsx): la lista en el orden
//   en que se ven, con subir / bajar y ocultar;
// - el «Se muestra» del recuadro de cada paso (components/editor/CamposSeccion.jsx).
//
// Los títulos y las etiquetas de cada sección están en el recuadro de su paso: son campos
// comunes del formulario (data-campo / data-campo-pf con `secciones.titulos.<id>` o
// `secciones.textos.<clave>`, o el campo que ya tenía el título, como `video.titulo`), así
// que se guardan, se deshacen y se tocan en el documento como cualquier otro.

import { $, $$, esc } from '../lib/formato.js';
import {
  SECCIONES_PROPUESTA,
  SECCIONES_PORTAFOLIO,
  normalizarSecciones,
  ordenDeSecciones,
  moverSeccion,
  alternarOculta,
  seccionOculta,
  tituloDeSeccion
} from '../secciones.js';
import { ctx } from './contexto.js';
import { registrarAcciones } from './acciones.js';
import { actualizar } from './documento.js';
import { alDibujarPropuesta } from './vista.js';

const ICONO_SUBIR = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 12.5v-9M4.5 7 8 3.5 11.5 7"/></svg>';
const ICONO_BAJAR = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3.5v9M4.5 9 8 12.5 11.5 9"/></svg>';
const ICONO_VISIBLE = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1.6 8.35a.9.9 0 0 1 0-.7C2.75 5.2 5.2 3.5 8 3.5s5.25 1.7 6.4 4.15a.9.9 0 0 1 0 .7C13.25 10.8 10.8 12.5 8 12.5S2.75 10.8 1.6 8.35z"/><circle cx="8" cy="8" r="2.1"/></svg>';
const ICONO_OCULTA = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 2.5l11 11M6.6 4.6A6.9 6.9 0 0 1 8 3.5c2.8 0 5.25 1.7 6.4 4.15a.9.9 0 0 1 0 .7 8 8 0 0 1-1.9 2.5M4.1 5.4a8 8 0 0 0-2.5 2.25.9.9 0 0 0 0 .7C2.75 10.8 5.2 12.5 8 12.5c.9 0 1.75-.17 2.55-.5"/></svg>';
const ICONO_FIJA = '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="7" width="9" height="6.5" rx="1.25"/><path d="M5.5 7V5.25a2.5 2.5 0 0 1 5 0V7"/></svg>';

const esPf = () => ctx.modoEditor === 'portafolio';
const estado = () => (esPf() ? ctx.estadoPortafolio : ctx.estado);
const catalogo = () => (esPf() ? SECCIONES_PORTAFOLIO : SECCIONES_PROPUESTA);
const tipo = () => (esPf() ? 'portafolio' : 'propuesta');

const seccionesDe = () => {
  const e = estado();
  if (!e) return null;
  if (!e.secciones || typeof e.secciones !== 'object') e.secciones = normalizarSecciones(e.secciones);
  e.secciones.orden ??= [];
  e.secciones.ocultas ??= [];
  e.secciones.titulos ??= {};
  e.secciones.textos ??= {};
  return e.secciones;
};

// Lo que se pintó por última vez (para no rehacer la lista con cada tecla).
let pintado = '';

const filaHTML = (s, i, total, secciones) => {
  const oculta = seccionOculta(catalogo(), secciones, s.id);
  const nombre = esc(s.nombre);
  // El título que se ve en el documento, si el dueño le puso uno propio.
  const propio = tituloDeSeccion(secciones, s.id, '');
  const mover = s.ultima || s.quieta
    ? `<span class="orden-seccion__fija" title="${s.ultima ? 'El cierre va siempre al final' : 'Queda en su lugar: el precio llega después del valor'}">${ICONO_FIJA}</span>`
    : `<button type="button" class="orden-seccion__boton" data-accion="seccion-subir" data-seccion="${s.id}" aria-label="Subir «${nombre}»" title="Subir"${i === 0 ? ' disabled' : ''}>${ICONO_SUBIR}</button>
       <button type="button" class="orden-seccion__boton" data-accion="seccion-bajar" data-seccion="${s.id}" aria-label="Bajar «${nombre}»" title="Bajar"${i >= total - 1 ? ' disabled' : ''}>${ICONO_BAJAR}</button>`;
  const ocultar = s.fija
    ? `<span class="orden-seccion__fija" title="${s.id === 'cierre' ? 'Tiene el botón para aceptar: no se oculta' : 'No se oculta'}">${ICONO_FIJA}</span>`
    : `<button type="button" class="orden-seccion__boton orden-seccion__ojo" data-accion="seccion-ocultar" data-seccion="${s.id}" aria-pressed="${oculta}" aria-label="${oculta ? 'Mostrar' : 'Ocultar'} «${nombre}»" title="${oculta ? 'Mostrar en el documento' : 'Ocultar del documento'}">${oculta ? ICONO_OCULTA : ICONO_VISIBLE}</button>`;
  return `
    <li class="orden-seccion${oculta ? ' orden-seccion--oculta' : ''}" data-seccion="${s.id}">
      <div class="orden-seccion__mover">${mover}</div>
      <div class="orden-seccion__campo">
        <span class="orden-seccion__nombre">${nombre}<span class="orden-seccion__estado" data-estado-seccion>${oculta ? 'Oculta' : ''}</span></span>
        <span class="orden-seccion__titulo">${propio ? `«${esc(propio)}»` : ''}</span>
      </div>
      ${ocultar}
    </li>`;
};

// Rehace las dos listas del editor abierto (propuesta o portfolio).
export const pintarOrden = ({ forzar = false } = {}) => {
  const secciones = seccionesDe();
  const lista = $(`[data-orden-secciones="${tipo()}"]`);
  if (!secciones || !lista) return;
  const firma = JSON.stringify([tipo(), ctx.propuestaId, ctx.portafolioId, secciones.orden, secciones.ocultas, secciones.titulos]);
  if (!forzar && firma === pintado) return;
  pintado = firma;
  const porId = Object.fromEntries(catalogo().map(s => [s.id, s]));
  const orden = ordenDeSecciones(catalogo(), secciones).map(id => porId[id]);
  const movibles = orden.filter(s => !s.ultima);
  lista.innerHTML = orden.map(s => filaHTML(s, movibles.indexOf(s), movibles.length, secciones)).join('');
  pintarMostrar();
  marcarVacias();
};

// El «Se muestra» del recuadro de cada paso, al día con las secciones ocultas.
const pintarMostrar = () => {
  const secciones = seccionesDe();
  if (!secciones) return;
  $$(`[data-mostrar-seccion][data-modo="${tipo()}"]`).forEach(c => {
    c.checked = !seccionOculta(catalogo(), secciones, c.dataset.mostrarSeccion);
  });
};

// «Sin contenido»: la sección no aparece en el documento porque todavía no tiene nada.
const marcarVacias = () => {
  const lista = $(`[data-orden-secciones="${tipo()}"]`);
  const doc = $('#documento');
  if (!lista || !doc) return;
  const dibujadas = new Set($$('[data-seccion]', doc).map(el => el.dataset.seccion));
  $$('.orden-seccion', lista).forEach(fila => {
    const oculta = fila.classList.contains('orden-seccion--oculta');
    const vacia = !oculta && !dibujadas.has(fila.dataset.seccion);
    fila.classList.toggle('orden-seccion--vacia', vacia);
    const estadoFila = $('[data-estado-seccion]', fila);
    if (estadoFila) estadoFila.textContent = oculta ? 'Oculta' : vacia ? 'Sin contenido todavía' : '';
  });
};

const cambiar = (boton, hacer) => {
  const secciones = seccionesDe();
  if (!secciones) return;
  const id = boton.dataset.seccion || boton.dataset.mostrarSeccion;
  if (!hacer(secciones, id)) return;
  pintarOrden({ forzar: true });
  // El foco sigue en el mismo botón de la misma sección, aunque se haya movido (en la casilla
  // de un paso, queda donde estaba).
  const accion = boton.dataset.accion;
  if (!accion) {
    actualizar();
    return;
  }
  const destino = $(`[data-orden-secciones="${tipo()}"] [data-seccion="${id}"] [data-accion="${accion}"]`);
  (destino && !destino.disabled ? destino : $(`[data-orden-secciones="${tipo()}"] [data-seccion="${id}"] input`))?.focus();
  actualizar();
};

export const instalarSecciones = () => {
  // Después de cada dibujo: lista al día (cambió el documento, se deshizo algo) y «Sin contenido».
  alDibujarPropuesta(() => {
    if (document.body.classList.contains('vista-inicio')) return;
    if (!document.activeElement?.closest?.('.orden-secciones')) pintarOrden();
    pintarMostrar();
    marcarVacias();
  });

  // «Se muestra» en el recuadro de un paso: lo mismo que el ojo del paso de orden.
  $('#formulario')?.addEventListener('change', ev => {
    const casilla = ev.target;
    if (!casilla.matches?.('[data-mostrar-seccion]')) return;
    cambiar(casilla, (secciones, id) => {
      const oculta = seccionOculta(catalogo(), secciones, id);
      if (oculta === !casilla.checked) return false;
      secciones.ocultas = alternarOculta(catalogo(), secciones, id);
      return true;
    });
  });

  // Un mismo campo puede estar en dos pasos (el título del video, por ejemplo): se copian.
  $('#formulario')?.addEventListener('input', ev => {
    const el = ev.target;
    const attr = el.dataset?.campo !== undefined ? 'data-campo' : el.dataset?.campoPf !== undefined ? 'data-campo-pf' : null;
    if (!attr || el.type === 'checkbox') return;
    $$(`[${attr}="${CSS.escape(el.getAttribute(attr))}"]`).forEach(otro => {
      if (otro !== el && otro.value !== el.value) otro.value = el.value;
    });
  });

  registrarAcciones({
    'seccion-subir': boton => cambiar(boton, (secciones, id) => {
      const orden = moverSeccion(catalogo(), secciones, id, -1);
      if (orden) secciones.orden = orden;
      return !!orden;
    }),
    'seccion-bajar': boton => cambiar(boton, (secciones, id) => {
      const orden = moverSeccion(catalogo(), secciones, id, 1);
      if (orden) secciones.orden = orden;
      return !!orden;
    }),
    'seccion-ocultar': boton => cambiar(boton, (secciones, id) => {
      secciones.ocultas = alternarOculta(catalogo(), secciones, id);
      return true;
    })
  });
};
