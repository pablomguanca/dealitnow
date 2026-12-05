// Documento tal como lo ve el cliente: render de la propuesta o el portfolio y lo que se
// puede hacer sobre él (sumar opcionales, visor de imágenes, links internos, imprimir).
// Lo usan la vista del cliente y la vista previa del editor.

import { $ } from '../lib/formato.js';
import { aplicarTema, cargarFuente } from '../lib/tema.js';
import { observarElementos, generarPropuestaHTML, marcaDeAguaHTML } from '../lib/render.js';
import { generarPortafolioHTML } from '../lib/render-portafolio.js';
import { ajustarTextosSiempre } from '../lib/ajustar-texto.js';
import { montarMovimiento, desmontarMovimiento } from '../lib/movimiento.js';
import { experienciaDe } from '../experiencias-portafolio.js';
import { usosPro } from '../planes.js';
import {
  abrirLightboxDesdeNodo,
  moverLightbox,
  cerrarLightbox,
  estaAbiertoLightbox
} from '../lib/lightbox.js';
import { ctx, aceptada } from './contexto.js';
import { registrarAcciones } from './acciones.js';
import { avisar } from './avisos.js';
import { montarMarcasMp } from '../lib/mp-marca.js';
import { prepararBarraCliente } from './barra-cliente.js';

// Después de dibujar la propuesta en el editor (tocar-documento.js vuelve a resaltar el
// bloque del campo que se está editando; vista-previa.js pone el título en la barra).
// La vista del cliente no lo usa.
const alDibujar = [];
const despuesDeDibujar = () => alDibujar.forEach(fn => fn());
export const alDibujarPropuesta = fn => { alDibujar.push(fn); };

// La primera vez que se dibuja, el documento entra con animación; después queda estático.
const marcarAnimacionInicial = (doc, web) => {
  if (!ctx.animacionInicialLista && web) {
    ctx.animacionInicialLista = true;
    setTimeout(() => doc.classList.add('doc--estatico'), 1400);
  }
};

const prepararDocumento = tema => {
  const web = !ctx.imprimiendo && (ctx.esCliente || ctx.vista !== 'pdf');
  const doc = $('#documento');
  doc.classList.toggle('doc--web', web);
  aplicarTema(doc, tema);
  if (ctx.animacionInicialLista) doc.classList.add('doc--estatico');
  return {
    doc,
    web,
    tipoDecoracion: doc.dataset.decoracion || 'marco',
    tipoPortada: doc.dataset.portada || 'editorial'
  };
};

const terminarDocumento = (doc, web) => {
  if (web) observarElementos(doc, ctx.esCliente);
  marcarAnimacionInicial(doc, web);
  // La barra del total se fija abajo recién cuando el cliente está decidiendo (barra-cliente.js).
  prepararBarraCliente(web ? doc : null);
};

// En Gratis el pie lleva siempre «Propuesta creada con Dealit»: en el editor (ctx.marcaObligatoria,
// lo pone plan.js) y en el link (marca, que escribe el servidor al activarlo; en los
// portfolios, ctx.marcaLink).
const conMarca = s => {
  const forzar = ctx.compartida?.marca || ctx.marcaLink || ctx.marcaObligatoria;
  document.querySelectorAll('[data-campo="opciones.credito"], [data-campo-pf="opciones.credito"]').forEach(c => {
    c.disabled = !!ctx.marcaObligatoria;
    if (ctx.marcaObligatoria) c.checked = true;
    const etiqueta = c.closest('label');
    etiqueta?.setAttribute('title', ctx.marcaObligatoria ? 'Con Pro podés sacar la marca de Dealit.' : '');
    etiqueta?.toggleAttribute('data-pro-bloqueado', !!ctx.marcaObligatoria);
  });
  return forzar && !s.opciones.credito ? { ...s, opciones: { ...s.opciones, credito: true } } : s;
};

// Marca de agua al imprimir: sin cuenta, o en Gratis con un diseño o una plantilla PRO.
const llevaMarcaDeAgua = () => !ctx.esCliente && (ctx.invitado || (ctx.restringido && usosPro(
  ctx.modoEditor === 'portafolio' ? ctx.estadoPortafolio : ctx.estado,
  { esPortafolio: ctx.modoEditor === 'portafolio' }
).length > 0));

export const renderPortafolio = () => {
  // Los portfolios no se descargan en PDF: se comparten como link.
  document.body.classList.add('editando-portafolio');
  if (!ctx.esCliente && ctx.vista === 'pdf') {
    document.querySelector('[data-accion="vista"][data-vista="escritorio"]')?.click();
    return;
  }
  const { doc, web, tipoPortada } = prepararDocumento(ctx.estadoPortafolio.tema);
  // Tocar el documento para editar, como en las propuestas: solo en el editor.
  const editable = !ctx.esCliente && !ctx.imprimiendo && !ctx.vistaPrevia;
  const experiencia = experienciaDe(ctx.estadoPortafolio.tema);
  if (experiencia?.mono) cargarFuente(experiencia.mono);
  doc.innerHTML = generarPortafolioHTML(conMarca(ctx.estadoPortafolio), { web, tipoPortada, editable });
  doc.classList.add('doc--portafolio');
  terminarDocumento(doc, web);
  ajustarTextosSiempre(doc);
  // El movimiento de las experiencias: en el link y en la vista previa, no mientras se edita.
  if (web && !editable) montarMovimiento(doc, { raizScroll: ctx.esCliente ? null : doc.closest('.visor') });
  else desmontarMovimiento();
  if (!ctx.esCliente) despuesDeDibujar();
};

export const renderDocumento = () => {
  if (ctx.modoEditor === 'portafolio') return renderPortafolio();
  desmontarMovimiento();
  document.body.classList.remove('editando-portafolio');
  const { doc, web, tipoDecoracion, tipoPortada } = prepararDocumento(ctx.estado.tema);
  doc.classList.remove('doc--portafolio');
  doc.innerHTML = generarPropuestaHTML(conMarca(ctx.estado), {
    web,
    seleccion: ctx.seleccion,
    compartida: ctx.compartida,
    tipoDecoracion,
    tipoPortada,
    // Tocar el documento para editar: solo en el editor, nunca en el link ni al imprimir.
    editable: !ctx.esCliente && !ctx.imprimiendo && !ctx.vistaPrevia
  });
  terminarDocumento(doc, web);
  ajustarTextosSiempre(doc);
  if (!ctx.esCliente) despuesDeDibujar();
  // En el editor el documento se redibuja con cada tecla: el Brick se monta al dejar de escribir.
  if (web) montarMarcasMp(doc, { espera: ctx.esCliente ? 0 : 900 });
};

export const instalarVista = () => {
  // Cambió el plan (por ejemplo, pasó a Pro): la marca del pie se recalcula.
  document.addEventListener('dealit:plan', () => { if (!ctx.esCliente && $('#documento')) renderDocumento(); });
  // Al imprimir, la hoja entera (márgenes y el blanco que sobra en la última) toma el fondo
  // del documento según el tema, en lugar de quedar blanca.
  const fondoDelDocumento = () => {
    for (const sel of ['#documento .cuerpo', '#documento .presu', '#documento']) {
      const el = document.querySelector(sel);
      const color = el && getComputedStyle(el).backgroundColor;
      if (color && color !== 'transparent' && !/rgba\([^)]*,\s*0\)$/.test(color)) return color;
    }
    return '';
  };
  window.addEventListener('beforeprint', () => {
    ctx.imprimiendo = true;
    renderDocumento();
    const fondo = fondoDelDocumento();
    if (fondo) document.documentElement.style.setProperty('--fondo-impresion', fondo);
    document.querySelector('.marca-agua')?.remove();
    if (llevaMarcaDeAgua()) document.body.insertAdjacentHTML('beforeend', marcaDeAguaHTML(ctx.modoEditor));
  });
  window.addEventListener('afterprint', () => {
    ctx.imprimiendo = false;
    document.documentElement.style.removeProperty('--fondo-impresion');
    document.querySelector('.marca-agua')?.remove();
    renderDocumento();
  });

  document.addEventListener('click', ev => {
    const linkScroll = ev.target.closest('[data-scroll-interno]');
    if (linkScroll) {
      ev.preventDefault();
      const destinoId = (linkScroll.getAttribute('href') || '').replace(/^#/, '');
      const elDestino = destinoId ? document.getElementById(destinoId) : null;
      if (elDestino) elDestino.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    const nodoLb = ev.target.closest('[data-lightbox-src]');
    if (nodoLb && !ev.target.closest('a[href]')) {
      ev.preventDefault();
      abrirLightboxDesdeNodo(nodoLb);
      return;
    }
    const enlaceCliente = ev.target.closest('[data-enlace-cliente]');
    if (enlaceCliente && !ctx.esCliente) {
      ev.preventDefault();
      avisar('Así lo ve tu cliente. En el link, este enlace le abre una conversación con vos.');
    }
  });

  document.addEventListener('keydown', ev => {
    if (!estaAbiertoLightbox()) return;
    if (ev.key === 'ArrowLeft') { ev.preventDefault(); moverLightbox(-1); }
    if (ev.key === 'ArrowRight') { ev.preventDefault(); moverLightbox(1); }
  });

  registrarAcciones({
    'sumar': boton => {
      if (aceptada()) return;
      const id = boton.dataset.id;
      if (ctx.seleccion.has(id)) ctx.seleccion.delete(id);
      else ctx.seleccion.add(id);
      renderDocumento();
      const nuevo = $(`.servicio__sumar[data-id="${CSS.escape(id)}"]`);
      if (nuevo) nuevo.focus({ preventScroll: true });
    },
    'lightbox-cerrar': () => cerrarLightbox(),
    'lightbox-fondo': (boton, ev) => { if (ev.target === boton) cerrarLightbox(); },
    'lightbox-ant': () => moverLightbox(-1),
    'lightbox-sig': () => moverLightbox(1)
  });
};
