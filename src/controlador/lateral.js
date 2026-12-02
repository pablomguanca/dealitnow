// Lateral de la computadora (components/layout/Lateral.jsx): ancho, con los nombres, o angosto,
// solo con íconos. Lo elige el dueño en el panel y se recuerda; en el editor va siempre angosto
// (lo resuelve el CSS), para dejarle el lugar al editor y a la vista previa.

import { $ } from '../lib/formato.js';
import { registrarAcciones } from './acciones.js';

const CLAVE = 'dealit-lateral-angosto';

const guardado = () => {
  try { return localStorage.getItem(CLAVE) === '1'; } catch { return false; }
};

const aplicar = angosto => {
  document.body.classList.toggle('lateral-angosto', angosto);
  const boton = $('#alternar-lateral');
  if (!boton) return;
  const texto = angosto ? 'Agrandar el lateral' : 'Achicar el lateral';
  boton.setAttribute('aria-expanded', String(!angosto));
  boton.setAttribute('aria-label', texto);
  boton.title = texto;
};

// El ancho se anima solo al tocar el botón (ver _lateral.scss): al cargar la página o al
// cambiar de pantalla cambia de una, sin la columna creciendo con los textos adentro.
let finAnimacion = 0;
const animarCambio = () => {
  const body = document.body;
  body.classList.add('lateral-animando');
  clearTimeout(finAnimacion);
  finAnimacion = setTimeout(() => body.classList.remove('lateral-animando'), 320);
};

export const instalarLateral = () => {
  aplicar(guardado());
  registrarAcciones({
    'alternar-lateral': () => {
      const angosto = !document.body.classList.contains('lateral-angosto');
      animarCambio();
      aplicar(angosto);
      try { localStorage.setItem(CLAVE, angosto ? '1' : ''); } catch { }
    }
  });
};
