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
import { LIMITE_IA_GRATIS, LIMITE_IA_PRO } from './ia.js';
import { LIMITE_EDICION_GRATIS, LIMITE_EDICION_PRO } from './ia-editar.js';

// Límites y códigos de error de cada consumo (los mismos de siempre).
export const TIPOS_IA = {
  ia: { gratis: LIMITE_IA_GRATIS, pro: LIMITE_IA_PRO, error: 'limite-ia', errorPro: 'limite-ia-pro' },
  iaEdicion: { gratis: LIMITE_EDICION_GRATIS, pro: LIMITE_EDICION_PRO, error: 'limite-edicion', errorPro: 'limite-edicion-pro' }
};

export const RESERVADA = 'reservada';
export const CONFIRMADA = 'confirmada';
export const LIBERADA = 'liberada';

const MES = /^\d{4}-\d{2}$/;

// Usos del mes de un consumo, nunca negativo (como usosIADelMes y usosEdicionDelMes).
export const usosDelMes = (plan, tipo, mes) => Math.max(0, Number(plan?.[tipo]?.[mes]) || 0);

// Reserva un uso. Devuelve { error } si ya llegó al límite, o los cambios para el plan.
// sinLimite: Pro, o los planes apagados para esa cuenta (como hasta ahora).
export const reservarUso = ({ plan, tipo, mes, sinLimite }) => {
  const t = TIPOS_IA[tipo];
  if (!t || !MES.test(mes)) throw new Error(`Consumo de IA inválido: ${tipo} ${mes}`);
  const limite = sinLimite ? t.pro : t.gratis;
  const usados = usosDelMes(plan, tipo, mes);
  if (usados >= limite) return { error: sinLimite ? t.errorPro : t.error };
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
