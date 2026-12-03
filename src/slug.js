// Dirección de la página profesional (dealit.com.ar/<slug>). Módulo puro y sin dependencias:
// lo usan src/main.jsx (antes de cargar nada, para saber si la URL es una página pública), la
// app del dueño y el servidor (api/activar), que es el que decide.

export const SLUG_MIN = 3;
export const SLUG_MAX = 40;

// Primeros tramos de ruta que no pueden ser una página: las rutas de la app y de Vercel, las
// páginas sueltas y nombres que conviene guardar para Dealit (o que se prestan a engaños).
// Toda ruta nueva de la app de un solo tramo va acá (tests/slug.test.js lo controla con
// vercel.json).
export const RESERVADAS = new Set([
  // Rutas y archivos de la app
  'app', 'api', 'p', 'portafolio', 'portafolios', 'portfolio', 'portfolios', 'propuesta', 'propuestas',
  'editar-portafolio', 'empezar', 'ingresar', 'accion', 'plantillas', 'clientes', 'cuenta',
  'resultados', 'inicio', 'instalar', 'terminos', 'privacidad', 'assets', 'iconos', 'marcas',
  'manifest', 'sw', 'robots', 'sitemap', 'favicon', 'static', 'public', 'src', 'node-modules',
  // Lo que puede venir
  'admin', 'administrador', 'ayuda', 'soporte', 'blog', 'precios', 'planes', 'plan', 'pro', 'gratis',
  'estudio', 'fundadores', 'fundador', 'login', 'logout', 'registro', 'registrarse', 'salir',
  'entrar', 'signin', 'signup', 'perfil', 'perfiles', 'usuario', 'usuarios', 'configuracion',
  'ajustes', 'pago', 'pagos', 'cobro', 'cobros', 'checkout', 'suscripcion', 'factura', 'facturas',
  'docs', 'status', 'estado', 'legal', 'contacto', 'nosotros', 'equipo', 'empresa', 'prensa',
  'empleo', 'empleos', 'trabajo', 'demo', 'test', 'prueba', 'nuevo', 'nueva', 'editar', 'buscar',
  'explorar', 'home', 'index', 'about', 'help', 'support', 'terms', 'privacy', 'pricing',
  'dashboard', 'panel', 'seguridad', 'verificar', 'recuperar', 'oauth', 'auth', 'callback',
  'webhook', 'webhooks', 'mercadopago', 'android', 'ios', 'descargar', 'www', 'mail', 'email',
  // Marca y nombres que pueden usarse para hacerse pasar por Dealit
  'dealit', 'dealitnow', 'dealit-app', 'oficial', 'staff', 'root', 'sistema', 'null', 'undefined'
]);

export const MOTIVOS_SLUG = {
  vacio: 'Elegí la dirección de tu página.',
  corto: `Usá al menos ${SLUG_MIN} caracteres.`,
  largo: `Usá hasta ${SLUG_MAX} caracteres.`,
  caracteres: 'Solo letras sin acentos, números y guiones.',
  guiones: 'No puede empezar ni terminar con guion, ni llevar dos seguidos.',
  numeros: 'Sumale alguna letra: solo números no se puede.',
  reservada: 'Esa dirección está reservada. Probá con otra.',
  ocupada: 'Esa dirección ya la usa otra persona. Probá con otra.'
};

// Texto libre → dirección posible: «Pablo Guanca Estudio» → «pablo-guanca-estudio».
export const normalizarSlug = (texto = '') => String(texto)
  .normalize('NFD').replace(/[̀-ͯ]/g, '')
  .toLowerCase()
  .replace(/ñ/g, 'n')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '')
  .slice(0, SLUG_MAX)
  .replace(/-+$/, '');

// null si sirve; si no, la clave del motivo (MOTIVOS_SLUG). No mira si está ocupada: eso lo
// sabe solo el servidor.
export const validarSlug = slug => {
  if (typeof slug !== 'string' || !slug) return 'vacio';
  if (slug.length < SLUG_MIN) return 'corto';
  if (slug.length > SLUG_MAX) return 'largo';
  if (!/^[a-z0-9-]+$/.test(slug)) return 'caracteres';
  if (/^-|-$|--/.test(slug)) return 'guiones';
  if (/^[0-9-]+$/.test(slug)) return 'numeros';
  if (RESERVADAS.has(slug)) return 'reservada';
  return null;
};

// La dirección de una ruta (/pablo-guanca, también /Pablo-Guanca/), o null si no puede ser
// una página profesional (otra ruta de la app, un archivo, etc.).
export const slugDeRuta = (ruta = '') => {
  const m = /^\/([A-Za-z0-9-]+)\/?$/.exec(ruta);
  if (!m) return null;
  const slug = m[1].toLowerCase();
  return validarSlug(slug) ? null : slug;
};

// Alternativas cuando la elegida no está libre: con la especialidad, la ciudad o un número.
export const sugerirSlugs = (base, extras = []) => {
  const raiz = normalizarSlug(base).slice(0, SLUG_MAX - 4) || 'mi-pagina';
  const opciones = [
    ...extras.map(x => normalizarSlug(`${raiz}-${x}`)),
    `${raiz}-estudio`, `${raiz}-pro`, `${raiz}-ar`,
    ...[1, 2, 3].map(n => `${raiz}${n}`)
  ];
  return [...new Set(opciones)].filter(s => !validarSlug(s) && s !== raiz);
};
