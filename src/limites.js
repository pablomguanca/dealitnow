// Límites de frecuencia (módulo puro, sin Firestore): cuántos pedidos se aceptan por ventana
// de tiempo, por cuenta y por IP. Complementan los topes del mes (src/consumo-ia.js): esos
// acotan cuánto se usa en el mes; estos, que alguien lo gaste todo de golpe con un script.
// Cuentan INTENTOS (también los que después fallan o chocan con el tope del mes).
//
// Ventanas fijas: el minuto, la hora o el día en curso (el día, en hora de Argentina). Cada
// combinación de endpoint, ámbito, identidad y ventana es un contador en Firestore
// (api/_lib/limite-frecuencia.js); la IP nunca se guarda: solo un hash con sal.

export const MINUTO = 60 * 1000;
export const HORA = 60 * MINUTO;
export const DIA = 24 * HORA;
const ARGENTINA = -3 * HORA; // UTC−3, sin horario de verano

// Por endpoint: [ámbito, máximo, ventana]. Ámbitos: `cuenta` (uid), `ip`, `propuesta` (el id
// del link) e `ip-propuesta` (la misma IP con la misma propuesta). Por IP es más generoso: en
// Argentina hay mucho CGNAT móvil y oficinas detrás de una misma IP.
export const LIMITES = {
  'ia-generar': [['cuenta', 3, MINUTO], ['cuenta', 15, DIA], ['ip', 30, HORA]],
  'ia-editar': [['cuenta', 6, MINUTO], ['cuenta', 30, DIA], ['ip', 60, HORA]],
  // Públicos (los usa el cliente desde el link; nunca se limita LEER el link).
  // visto: la misma IP no suma otra visita (ni otro aviso) de la misma propuesta en 30 s.
  visto: [['ip-propuesta', 1, 30 * 1000], ['ip', 120, 10 * MINUTO]],
  aceptar: [['ip', 30, 10 * MINUTO]], // aceptar, «No avanzo» y «Pedir un cambio», juntos
  'no-avanzo': [['propuesta', 5, HORA]],
  'mp-pagar': [['ip', 20, 10 * MINUTO], ['propuesta', 10, 10 * MINUTO]],
  'mp-estado': [['ip', 120, 10 * MINUTO]],
  // Con cuenta.
  activar: [['cuenta', 30, MINUTO]],
  // Página profesional (api/activar con tipo 'perfil'): sobre todo, ver si una dirección está
  // libre mientras se escribe. Acota que alguien recorra direcciones con un script.
  perfil: [['cuenta', 40, MINUTO], ['cuenta', 400, DIA]],
  suscripcion: [['cuenta', 5, 10 * MINUTO]],
  'push-prueba': [['cuenta', 5, 10 * MINUTO]]
};

// Endpoints que por ahora solo registran (cuentan y avisan en el log, pero dejan pasar), para
// ver una semana de uso real antes de aplicar. Para aplicarlos, sacarlos de acá.
export const EN_PRUEBA = new Set(['visto', 'aceptar', 'no-avanzo', 'mp-pagar', 'mp-estado', 'activar', 'suscripcion', 'push-prueba']);

// Comienzo de la ventana que contiene a `ahora` (ms). El día arranca a medianoche de Argentina.
export const inicioVentana = (ahora, ventana) => {
  const corrimiento = ventana === DIA ? ARGENTINA : 0;
  return Math.floor((ahora + corrimiento) / ventana) * ventana - corrimiento;
};

// La identidad de cada ámbito (null si falta: esa regla no se aplica).
const identidad = (ambito, { uid, ipHash, recurso }) => ({
  cuenta: uid,
  ip: ipHash,
  propuesta: recurso,
  'ip-propuesta': ipHash && recurso ? `${ipHash}:${recurso}` : null
})[ambito] || null;

// Contadores que toca un pedido: uno por regla del endpoint. Sin uid no hay reglas de cuenta;
// sin IP (o sin sal para el hash), no hay reglas de IP; sin recurso, no hay reglas de
// propuesta. `clave` es el texto que se hashea para el id del documento.
export const contadoresDe = ({ endpoint, uid = null, ipHash = null, recurso = null, ahora }) => (LIMITES[endpoint] || [])
  .map(([ambito, maximo, ventana]) => {
    const id = identidad(ambito, { uid, ipHash, recurso });
    if (!id) return null;
    const desde = inicioVentana(ahora, ventana);
    return { clave: `${endpoint}|${ambito}|${ventana}|${id}|${desde}`, maximo, hasta: desde + ventana };
  })
  .filter(Boolean);

// Dado lo que ya se contó en cada contador, si el pedido pasa. Si no pasa, cuántos segundos
// esperar: hasta que termine la ventana más lejana entre las que se llenaron.
export const evaluar = (contadores, usados, ahora) => {
  const llenos = contadores.filter((c, i) => (Number(usados[i]) || 0) >= c.maximo);
  if (!llenos.length) return { pasa: true };
  const hasta = Math.max(...llenos.map(c => c.hasta));
  return { pasa: false, esperar: Math.max(1, Math.ceil((hasta - ahora) / 1000)) };
};

// La IP de quien llama, como la deja Vercel (no se puede falsificar desde el navegador).
export const ipDe = req => {
  const real = String(req?.headers?.['x-real-ip'] || '').trim();
  if (real) return real;
  return String(req?.headers?.['x-forwarded-for'] || '').split(',')[0].trim();
};
