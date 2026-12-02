// Menús desplegables de la barra (components/layout/TopBar.jsx): el «⋯» de la propuesta o el
// portfolio abierto y el de la cuenta en el avatar. Uno abierto a la vez; se cierran al
// elegir una opción, al tocar afuera y con Escape.

import { $$ } from '../lib/formato.js';
import { registrarAcciones, ejecutarAccion } from './acciones.js';

const panelDe = boton => document.getElementById(boton?.getAttribute('aria-controls') || '');

const botonAbierto = () => $$('.desplegable > [aria-expanded="true"]')[0] || null;

export const cerrarDesplegables = () => {
  $$('.desplegable > [aria-expanded="true"]').forEach(boton => {
    boton.setAttribute('aria-expanded', 'false');
    const panel = panelDe(boton);
    if (panel) panel.hidden = true;
  });
  document.body.classList.remove('desplegable-abierto');
};

export const hayDesplegableAbierto = () => !!botonAbierto();

const alternar = boton => {
  const abierto = boton.getAttribute('aria-expanded') === 'true';
  cerrarDesplegables();
  if (abierto) return;
  const panel = panelDe(boton);
  if (!panel) return;
  boton.setAttribute('aria-expanded', 'true');
  panel.hidden = false;
  document.body.classList.add('desplegable-abierto');
};

// En el celular el avatar va directo a Mi cuenta, que ya tiene la apariencia y cerrar sesión.
const esCelular = () => typeof matchMedia === 'function' && matchMedia('(max-width: 768px)').matches;

// Opciones que no cierran el desplegable (la apariencia se cambia y se ve en el momento).
const QUEDA_ABIERTO = ['desplegable', 'menu-cuenta', 'modo-app'];

export const instalarDesplegables = () => {
  // Corre antes de que se despache la acción del clic (instalarAcciones va después).
  document.addEventListener('click', ev => {
    const abierto = botonAbierto();
    if (!abierto) return;
    const panel = panelDe(abierto);
    const accion = ev.target.closest('[data-accion]')?.dataset.accion;
    const dentro = panel?.contains(ev.target) || abierto.contains(ev.target);
    if (!dentro || (accion && !QUEDA_ABIERTO.includes(accion))) cerrarDesplegables();
  });

  document.addEventListener('keydown', ev => {
    if (ev.key !== 'Escape') return;
    const abierto = botonAbierto();
    if (!abierto) return;
    cerrarDesplegables();
    abierto.focus();
  });

  registrarAcciones({
    'desplegable': boton => alternar(boton),
    'menu-cuenta': boton => {
      if (esCelular()) ejecutarAccion('ir-cuenta', boton);
      else alternar(boton);
    }
  });

  // Al cambiar de pantalla no queda nada abierto encima.
  window.addEventListener('popstate', cerrarDesplegables);
};
