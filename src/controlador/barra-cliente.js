// Pastilla flotante del total con «Aceptar» (barraClienteHTML en lib/render.js), en el link
// y en la vista previa del editor. No se ve hasta que el cliente llega al precio total
// (la fila «Total» del resumen de la inversión, o la del presupuesto): recién ahí aparece y,
// de ahí en adelante, queda fija abajo, aunque vuelva a subir. Sobre el cierre
// («¿Avanzamos?») se esconde, porque el cierre ya tiene el botón de verdad.
// Primero el valor, después el precio. Los portfolios no la usan: su barra no tiene precio.

import { ctx } from './contexto.js';

const TOTAL = '.resumen__fila--total';

// La barra se dibuja de nuevo con cada cambio: lo que ya pasó se recuerda por documento.
let documento = null;
let alcanzada = false;
let enCierre = false;
let observadores = [];

const idDocumento = () => ctx.compartida?.id || ctx.propuestaId || 'local';

const aplicar = doc => {
  const barra = doc.querySelector(':scope > .barra-cliente');
  if (!barra) return;
  const fija = alcanzada && !enCierre;
  if (barra.classList.contains('barra-cliente--fija') !== fija) barra.classList.toggle('barra-cliente--fija', fija);
};

export const prepararBarraCliente = doc => {
  observadores.forEach(o => o.disconnect());
  observadores = [];
  if (!doc || doc.classList.contains('doc--portafolio') || typeof IntersectionObserver !== 'function') return;
  if (idDocumento() !== documento) {
    documento = idDocumento();
    alcanzada = false;
  }
  enCierre = false;
  aplicar(doc);

  // Recién cuando la fila del total entra en pantalla (o ya quedó arriba).
  const totales = [...doc.querySelectorAll(TOTAL)];
  if (totales.length && !alcanzada) {
    const desde = new IntersectionObserver(entradas => {
      if (entradas.some(e => e.isIntersecting || e.boundingClientRect.bottom < 0)) {
        alcanzada = true;
        desde.disconnect();
        aplicar(doc);
      }
    });
    totales.forEach(t => desde.observe(t));
    observadores.push(desde);
  }

  const cierre = doc.querySelector('.cierre');
  if (cierre) {
    const hasta = new IntersectionObserver(entradas => {
      const visible = entradas.some(e => e.isIntersecting);
      if (visible === enCierre) return;
      enCierre = visible;
      aplicar(doc);
    });
    hasta.observe(cierre);
    observadores.push(hasta);
  }
};
