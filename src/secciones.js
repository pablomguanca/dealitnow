// Secciones de la propuesta y del portfolio: en qué orden van, cuáles se ocultan y con qué
// título, y los textos fijos del documento (etiquetas, insignias, subtítulos) que el dueño
// puede cambiar: «Sobre mí» puede ser «Quiénes somos», «Opcional» puede ser «Extra»…
//
// Se guarda en `payload.secciones` (propuesta y portfolio):
//   { orden: ['casos', 'servicios', …], ocultas: ['video'], titulos: { sobre: 'Quiénes somos' },
//     textos: { 'servicio-opcional': 'Extra' } }
// Todo es opcional: sin nada, el documento sale como siempre. Puro: lo usan render.js,
// render-portafolio.js, el editor (controlador/secciones.js), modelo.js y el servidor.

export const LARGO_TITULO = 120;
export const LARGO_TEXTO = 300;

// Secciones de la propuesta, en su orden por defecto.
// - `fija`: no se oculta (la inversión y el cierre, que tiene el botón de aceptar).
// - `quieta`: no tiene flechas para moverse (la inversión: el precio llega después del
//   valor); las demás secciones igual pueden pasar por encima.
// - `ultima`: va siempre al final (el cierre).
// - `campoTitulo`: el título ya tenía su campo (se edita ahí y no en secciones.titulos).
export const SECCIONES_PROPUESTA = [
  { id: 'sobre', nombre: 'Sobre mí', titulo: 'Sobre vos (tu nombre)' },
  { id: 'casos', nombre: 'Portfolio (casos)', titulo: 'Trabajos y casos destacados' },
  { id: 'video', nombre: 'Video', titulo: 'Te lo cuento en video', campoTitulo: 'video.titulo' },
  { id: 'contexto', nombre: 'Punto de partida', titulo: 'El punto de partida' },
  { id: 'objetivos', nombre: 'Objetivos', titulo: 'Qué queremos lograr' },
  { id: 'servicios', nombre: 'Servicios', titulo: 'Qué incluye la propuesta' },
  { id: 'etapas', nombre: 'Etapas', titulo: 'Cómo vamos a trabajar' },
  { id: 'inversion', nombre: 'Inversión', titulo: 'Inversión', fija: true, quieta: true },
  { id: 'galeria', nombre: 'Galería', titulo: 'Galería visual y referencias', campoTitulo: 'opciones.galeriaTitulo' },
  { id: 'testimonios', nombre: 'Testimonios', titulo: 'Referencias y experiencias de clientes' },
  { id: 'faqs', nombre: 'Preguntas frecuentes', titulo: 'Preguntas frecuentes' },
  { id: 'condiciones', nombre: 'Condiciones', titulo: 'Condiciones' },
  { id: 'cierre', nombre: 'Cierre', titulo: 'Próximos pasos', fija: true, ultima: true }
];

// Secciones del portfolio (entre la portada y el contacto, que quedan fijos).
export const SECCIONES_PORTAFOLIO = [
  { id: 'sobre', nombre: 'Sobre mí', titulo: 'Hola, soy (tu nombre)' },
  { id: 'metricas', nombre: 'Números', titulo: 'En números' },
  { id: 'video', nombre: 'Video', titulo: 'Mirá cómo trabajo', campoTitulo: 'video.titulo' },
  { id: 'proyectos', nombre: 'Proyectos', titulo: 'Proyectos' },
  { id: 'trayectoria', nombre: 'Trayectoria', titulo: 'Trayectoria' },
  { id: 'herramientas', nombre: 'Herramientas', titulo: 'Herramientas' },
  { id: 'galeria', nombre: 'Galería', titulo: 'Galería', campoTitulo: 'opciones.galeriaTitulo' },
  { id: 'servicios', nombre: 'Servicios', titulo: 'Servicios', campoTitulo: 'opciones.serviciosTitulo' },
  { id: 'testimonios', nombre: 'Testimonios', titulo: 'Lo que dicen mis clientes' },
  { id: 'faqs', nombre: 'Preguntas frecuentes', titulo: 'Preguntas frecuentes' }
];

// Textos fijos que se pueden cambiar, con su texto por defecto y dónde aparecen.
export const TEXTOS_PROPUESTA = {
  'portada-para': { texto: 'Propuesta para', donde: 'Portada' },
  'portada-preparadaPara': { texto: 'Preparada para', donde: 'Portada' },
  'portada-preparadaPor': { texto: 'Preparada por', donde: 'Portada' },
  'portada-fecha': { texto: 'Fecha', donde: 'Portada' },
  'portada-validaHasta': { texto: 'Válida hasta', donde: 'Portada' },
  'servicio-incluido': { texto: 'Incluido', donde: 'Servicios' },
  'servicio-mensual': { texto: 'Abono mensual', donde: 'Servicios' },
  'servicio-hora': { texto: 'Por hora', donde: 'Servicios' },
  'servicio-opcional': { texto: 'Opcional', donde: 'Servicios' },
  'servicios-opcionales': { texto: 'Para sumar, si querés', donde: 'Servicios' },
  'servicios-interactivo': { texto: 'Interactivo', donde: 'Servicios' },
  'servicios-nota': { texto: 'No están incluidos en la inversión base. Sumá los que quieras con un toque y el total se actualiza en el momento.', donde: 'Servicios' },
  'servicio-sumar': { texto: 'Sumar a la propuesta', donde: 'Servicios' },
  'inversion-total': { texto: 'Inversión total', donde: 'Inversión' },
  'inversion-inicial': { texto: 'Inversión inicial', donde: 'Inversión' },
  'inversion-mensual': { texto: 'Servicio mensual', donde: 'Inversión' },
  'inversion-pagos': { texto: 'Forma de pago', donde: 'Inversión' },
  'cierre-titulo': { texto: '¿Avanzamos?', donde: 'Cierre' }
};

export const TEXTOS_PORTAFOLIO = {
  'sobre-etiqueta': { texto: 'Sobre mí', donde: 'Sobre mí' },
  'hero-verProyectos': { texto: 'Ver proyectos', donde: 'Portada' },
  'contacto-etiqueta': { texto: 'Contacto', donde: 'Contacto' }
};

const ID_VALIDO = /^[a-z][a-z0-9-]{0,39}$/;
const CLAVE_VALIDA = /^[a-z][a-zA-Z0-9.-]{0,59}$/;

const texto = (v, largo) => (typeof v === 'string' ? v : v == null ? '' : String(v)).slice(0, largo);

const listaDeIds = v => (Array.isArray(v)
  ? [...new Set(v.filter(x => typeof x === 'string' && ID_VALIDO.test(x)))].slice(0, 40)
  : []);

const mapaDeTextos = (v, largo, valida) => {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return {};
  const salida = {};
  for (const [k, valor] of Object.entries(v).slice(0, 80)) {
    if (!valida.test(k)) continue;
    const t = texto(valor, largo);
    if (t.trim()) salida[k] = t;
  }
  return salida;
};

// Lo que llega (del navegador, de una versión vieja o de la IA) queda con forma válida.
export const normalizarSecciones = d => {
  const v = d && typeof d === 'object' && !Array.isArray(d) ? d : {};
  return {
    orden: listaDeIds(v.orden),
    ocultas: listaDeIds(v.ocultas),
    titulos: mapaDeTextos(v.titulos, LARGO_TITULO, ID_VALIDO),
    textos: mapaDeTextos(v.textos, LARGO_TEXTO, CLAVE_VALIDA)
  };
};

/**
 * El orden completo de las secciones de un catálogo: primero las que el dueño ordenó, y las
 * que no están en su lista (secciones nuevas de Dealit) se insertan después de la sección
 * que tienen antes en el orden por defecto. La que es `ultima` va siempre al final.
 */
export const ordenDeSecciones = (catalogo, secciones) => {
  const porDefecto = catalogo.map(x => x.id);
  const ultimas = catalogo.filter(x => x.ultima).map(x => x.id);
  const movibles = porDefecto.filter(id => !ultimas.includes(id));
  const elegido = (secciones?.orden || []).filter(id => movibles.includes(id));
  const resultado = [...elegido];
  movibles.forEach((id, i) => {
    if (resultado.includes(id)) return;
    const anterior = movibles.slice(0, i).reverse().find(x => resultado.includes(x));
    resultado.splice(anterior ? resultado.indexOf(anterior) + 1 : 0, 0, id);
  });
  return [...resultado, ...ultimas];
};

export const seccionOculta = (catalogo, secciones, id) =>
  !catalogo.find(x => x.id === id)?.fija && (secciones?.ocultas || []).includes(id);

// El campo del editor que guarda el título de una sección.
export const campoTituloDe = (catalogo, id) => catalogo.find(x => x.id === id)?.campoTitulo || `secciones.titulos.${id}`;

// Título propio de una sección, o el que corresponde por defecto.
export const tituloDeSeccion = (secciones, id, porDefecto) =>
  texto(secciones?.titulos?.[id], LARGO_TITULO).trim() || porDefecto;

// Texto fijo propio, o el de Dealit.
export const textoDe = (secciones, catalogo, clave) =>
  texto(secciones?.textos?.[clave], LARGO_TEXTO).trim() || catalogo[clave]?.texto || '';

// Ordena los bloques ya armados ({ seccion: 'servicios', … }) y saca los ocultos. Los que no
// tienen `seccion` quedan donde estaban respecto de los demás (al final).
export const ordenarBloques = (bloques, catalogo, secciones) => {
  const orden = ordenDeSecciones(catalogo, secciones);
  const posicion = b => {
    const i = orden.indexOf(b.seccion);
    return i < 0 ? orden.length : i;
  };
  return bloques
    .filter(b => !b.seccion || !seccionOculta(catalogo, secciones, b.seccion))
    .map((b, i) => ({ b, i }))
    .sort((x, y) => posicion(x.b) - posicion(y.b) || x.i - y.i)
    .map(x => x.b);
};

// Mover una sección un lugar (paso -1 sube, +1 baja). Devuelve el nuevo orden completo, o
// null si no se puede (la primera no sube, la última movible no baja, el cierre no se mueve).
export const moverSeccion = (catalogo, secciones, id, paso) => {
  const orden = ordenDeSecciones(catalogo, secciones);
  const movibles = orden.filter(x => !catalogo.find(c => c.id === x)?.ultima);
  if (catalogo.find(c => c.id === id)?.quieta) return null;
  const i = movibles.indexOf(id);
  const j = i + paso;
  if (i < 0 || j < 0 || j >= movibles.length) return null;
  [movibles[i], movibles[j]] = [movibles[j], movibles[i]];
  return movibles;
};

// Mostrar u ocultar una sección: la lista nueva de ocultas (las fijas no se ocultan).
export const alternarOculta = (catalogo, secciones, id) => {
  const ocultas = secciones?.ocultas || [];
  if (catalogo.find(x => x.id === id)?.fija) return ocultas;
  return ocultas.includes(id) ? ocultas.filter(x => x !== id) : [...ocultas, id];
};
