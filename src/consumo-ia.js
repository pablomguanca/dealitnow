// Reglas del consumo de IA (módulo puro, sin Firestore): cuántos usos hay en el mes, cuándo
// se puede reservar uno, cuándo se libera y cuándo se confirma. Las usa api/ia-propuesta.js
// dentro de sus transacciones.
//
// Cada pedido a la IA reserva un uso ANTES de llamar a Gemini: el contador del mes
// (planes/{uid}.ia o .iaEdicion) sube en la misma transacción que valida el límite, así dos
// pedidos simultáneos no pueden quedarse con el mismo último cupo. Cada reserva queda
// registrada (planes/{uid}/reservasIA/{id}) con su tipo, su mes y su estado:
//   reservada  → el uso está contado y todavía no se sabe cómo terminó
//   confirmada → Gemini respondió bien: el uso queda
//   liberada   → falló de una forma confirmada: el uso se devolvió (una sola vez)
// Si el resultado es ambiguo (timeout o corte de red), la reserva queda «reservada»: el uso
// sigue contado, porque Gemini pudo haberla procesado.
import { LIMITE_IA_GRATIS, LIMITE_IA_LANZAMIENTO, LIMITE_IA_PRO } from './ia.js';
import { LIMITE_EDICION_GRATIS, LIMITE_EDICION_LANZAMIENTO, LIMITE_EDICION_PRO } from './ia-editar.js';

// Límites del mes y códigos de error de cada consumo, por nivel:
//   gratis      → planes prendidos y sin Pro: el límite del plan Gratis (con oferta de Pro)
//   pro         → Pro: un tope anti abuso que acota el costo de Gemini
//   lanzamiento → planes apagados y sin Pro: un tope intermedio, sin oferta de Pro
// Pro y lanzamiento responden el código «…-pro» (tope del mes, sin el cartel de Pro).
export const TIPOS_IA = {
  ia: {
    limites: { gratis: LIMITE_IA_GRATIS, pro: LIMITE_IA_PRO, lanzamiento: LIMITE_IA_LANZAMIENTO },
    error: 'limite-ia', errorPro: 'limite-ia-pro'
  },
  iaEdicion: {
    limites: { gratis: LIMITE_EDICION_GRATIS, pro: LIMITE_EDICION_PRO, lanzamiento: LIMITE_EDICION_LANZAMIENTO },
    error: 'limite-edicion', errorPro: 'limite-edicion-pro'
  }
};

// Nivel de la cuenta: Pro manda; si no, depende de si los planes están prendidos para ella.
export const nivelIA = ({ pro, activos }) => (pro ? 'pro' : activos ? 'gratis' : 'lanzamiento');

export const RESERVADA = 'reservada';
export const CONFIRMADA = 'confirmada';
export const LIBERADA = 'liberada';

const MES = /^\d{4}-\d{2}$/;

// Usos del mes de un consumo, nunca negativo (como usosIADelMes y usosEdicionDelMes).
export const usosDelMes = (plan, tipo, mes) => Math.max(0, Number(plan?.[tipo]?.[mes]) || 0);

// Reserva un uso. Devuelve { error } si ya llegó al límite, o los cambios para el plan.
// nivel: gratis | pro | lanzamiento (nivelIA).
export const reservarUso = ({ plan, tipo, mes, nivel }) => {
  const t = TIPOS_IA[tipo];
  const limite = t?.limites[nivel];
  if (!limite || !MES.test(mes)) throw new Error(`Consumo de IA inválido: ${tipo} ${nivel} ${mes}`);
  const usados = usosDelMes(plan, tipo, mes);
  if (usados >= limite) return { error: nivel === 'gratis' ? t.error : t.errorPro };
  return { usados: usados + 1, cambiosPlan: { [tipo]: { [mes]: usados + 1 } } };
};

// Lo que se guarda al reservar.
export const nuevaReserva = ({ tipo, mes }) => ({ tipo, mes, estado: RESERVADA });

// Libera una reserva: solo si sigue «reservada» (ni confirmada ni ya liberada), sobre el mes
// y el consumo de la reserva, y sin bajar de cero. Devuelve null si no hay nada que hacer.
export const liberarUso = ({ plan, reserva }) => {
  if (reserva?.estado !== RESERVADA || !TIPOS_IA[reserva.tipo] || !MES.test(reserva.mes || '')) return null;
  const { tipo, mes } = reserva;
  return {
    cambiosPlan: { [tipo]: { [mes]: Math.max(0, usosDelMes(plan, tipo, mes) - 1) } },
    estado: LIBERADA
  };
};

// Confirma una reserva: solo si sigue «reservada». Devuelve null si no hay nada que hacer.
export const confirmarUso = reserva => (reserva?.estado === RESERVADA ? { estado: CONFIRMADA } : null);

// Si un error devuelve el uso. Se devuelve siempre que se sepa cómo terminó (Gemini rechazó
// el pedido, respondió algo que no sirve, la IA no está configurada…), igual que antes, cuando
// nada se contaba si fallaba. Se conserva solo si el resultado es ambiguo: api/_lib/gemini.js
// marca con «ambiguo» los timeouts y cortes de red, en los que Gemini pudo haberla procesado.
export const debeLiberar = error => error?.ambiguo !== true;
