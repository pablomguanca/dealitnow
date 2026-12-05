// Experiencias del portfolio: direcciones de arte completas para la página (link, página
// profesional y vista previa del editor). Cada una no es un color: es una composición propia
// de la portada, una forma de presentar los proyectos, su tipografía y su perfil de
// movimiento. Los colores siguen saliendo del tema (TEMAS): cada experiencia sugiere uno y
// el dueño lo puede cambiar sin romper el conjunto, porque los estilos usan las variables del
// tema y funcionan en claro y en oscuro.
//
// Se guarda en `tema.experiencia` (id) y `tema.movimiento` (nivel). Sin experiencia, la página
// sale como siempre («Clásica»): los portfolios guardados no cambian.
//
// Puro: lo usan render-portafolio.js, modelo.js, planes.js, el editor y los tests.

export const DIRECCIONES = {
  editorial: { nombre: 'Editorial', desc: 'Tipografía protagonista, fotos grandes y mucho aire, como una revista de diseño.' },
  lujo: { nombre: 'Minimal de lujo', desc: 'Sobria, precisa y elegante, como una marca de alta gama.' },
  experimental: { nombre: 'Creativa', desc: 'Composición inesperada, tipografía expresiva y movimiento.' },
  profesional: { nombre: 'Profesional', desc: 'Clara y directa: resultados, métricas y confianza.' },
  tech: { nombre: 'Tech', desc: 'Proyectos como casos técnicos, con estética de producto y código.' }
};

// - `hero`: composición de la portada (pf-h--<hero> en el CSS).
// - `proyectos`: cómo se presentan los proyectos (data-layout en .pf-obras).
// - `preset`: tema de colores sugerido (se aplica al elegirla; el dueño lo puede cambiar).
// - `titulos` / `cuerpo`: tipografías sugeridas. `mono`: tipografía de detalles, si usa.
// - `herramientas`: cómo se muestran las herramientas y especialidades ('chips' | 'cinta').
export const EXPERIENCIAS = {
  revista: {
    nombre: 'Revista',
    direccion: 'editorial',
    desc: 'Cabecera de revista, título monumental y casos que alternan de lado.',
    plan: 'gratis',
    hero: 'revista',
    proyectos: 'alternados',
    preset: 'terracota',
    titulos: 'Instrument Serif',
    cuerpo: 'Inter',
    herramientas: 'chips'
  },
  monografia: {
    nombre: 'Monografía',
    direccion: 'editorial',
    desc: 'Portada a sangre y un índice de proyectos que se despliega, con vista previa al pasar el mouse.',
    plan: 'pro',
    hero: 'completa',
    proyectos: 'indice',
    preset: 'tinta',
    titulos: 'Fraunces',
    cuerpo: 'Inter',
    herramientas: 'chips'
  },
  atelier: {
    nombre: 'Atelier',
    direccion: 'lujo',
    desc: 'Centrada, serena y en mayúsculas finas; cada proyecto se revela en grande.',
    plan: 'pro',
    hero: 'centrada',
    proyectos: 'galeria',
    preset: 'arena-nupcial',
    titulos: 'Cormorant Garamond',
    cuerpo: 'Manrope',
    herramientas: 'chips'
  },
  maison: {
    nombre: 'Maison',
    direccion: 'lujo',
    desc: 'Portada dividida en dos mitades y proyectos escalonados, con transiciones lentas.',
    plan: 'pro',
    hero: 'mitades',
    proyectos: 'escalonados',
    preset: 'nogal',
    titulos: 'DM Serif Display',
    cuerpo: 'Manrope',
    herramientas: 'chips'
  },
  collage: {
    nombre: 'Collage',
    direccion: 'experimental',
    desc: 'Tipografía gigante, formas que siguen al cursor y proyectos que se apilan al bajar.',
    plan: 'pro',
    hero: 'cinetica',
    proyectos: 'apilados',
    preset: 'naranja-suizo',
    titulos: 'Unbounded',
    cuerpo: 'Inter Tight',
    herramientas: 'cinta'
  },
  pulso: {
    nombre: 'Pulso',
    direccion: 'experimental',
    desc: 'Una marquesina con tu nombre y un mosaico de proyectos que reacciona al cursor.',
    plan: 'pro',
    hero: 'marquesina',
    proyectos: 'mosaico',
    preset: 'neon-pulso',
    titulos: 'Syne',
    cuerpo: 'Manrope',
    herramientas: 'cinta'
  },
  consultora: {
    nombre: 'Consultora',
    direccion: 'profesional',
    desc: 'Portada limpia con tus números a la vista y casos centrados en el resultado.',
    plan: 'gratis',
    hero: 'perfil',
    proyectos: 'resultados',
    preset: 'corporativo',
    titulos: 'Inter Tight',
    cuerpo: 'Inter',
    herramientas: 'chips'
  },
  especialista: {
    nombre: 'Especialista',
    direccion: 'profesional',
    desc: 'Tu foto y tus credenciales primero, proyectos en grilla y una trayectoria clara.',
    plan: 'pro',
    hero: 'credencial',
    proyectos: 'grilla',
    preset: 'grafito-ejecutivo',
    titulos: 'DM Serif Display',
    cuerpo: 'IBM Plex Sans',
    herramientas: 'chips'
  },
  terminal: {
    nombre: 'Terminal',
    direccion: 'tech',
    desc: 'Una línea de comando que se escribe sola y proyectos presentados como casos técnicos.',
    plan: 'gratis',
    hero: 'terminal',
    proyectos: 'expedientes',
    preset: 'moderno',
    titulos: 'Space Grotesk',
    cuerpo: 'Inter',
    mono: 'JetBrains Mono',
    herramientas: 'chips'
  },
  sistema: {
    nombre: 'Blueprint',
    direccion: 'tech',
    desc: 'Plano técnico con una luz que sigue al cursor y proyectos en una grilla bento.',
    plan: 'pro',
    hero: 'plano',
    proyectos: 'bento',
    preset: 'aurora-tech',
    titulos: 'Space Grotesk',
    cuerpo: 'IBM Plex Sans',
    mono: 'JetBrains Mono',
    herramientas: 'chips'
  }
};

// Cuánto se mueve la página. «Sutil» deja solo apariciones suaves (sin parallax, sin efectos
// que siguen al cursor); «ninguno» la deja quieta. Quien pidió menos movimiento en su
// dispositivo (prefers-reduced-motion) la ve siempre quieta.
export const MOVIMIENTOS = {
  completo: 'Completo: apariciones, parallax y efectos al pasar el cursor',
  sutil: 'Sutil: solo apariciones suaves',
  ninguno: 'Sin animaciones'
};

export const experienciaValida = id => (typeof id === 'string' && EXPERIENCIAS[id] ? id : '');
export const movimientoValido = v => (MOVIMIENTOS[v] ? v : 'completo');

// La experiencia de un tema, o null (Clásica).
export const experienciaDe = tema => EXPERIENCIAS[experienciaValida(tema?.experiencia)] || null;

// Las experiencias agrupadas por dirección, en el orden del catálogo (para el editor).
export const experienciasPorDireccion = () => Object.keys(DIRECCIONES).map(id => ({
  id,
  ...DIRECCIONES[id],
  experiencias: Object.entries(EXPERIENCIAS).filter(([, x]) => x.direccion === id).map(([eid, x]) => ({ id: eid, ...x }))
}));

// El tema con una experiencia aplicada: su tema de colores y sus tipografías sugeridas, sin
// los colores propios (que se pensaron para otro diseño). `temas` es TEMAS de modelo.js (se
// pasa para que este módulo no dependa de él). Las escalas y el movimiento se conservan.
export const temaConExperiencia = (tema, id, temas) => {
  const x = EXPERIENCIAS[id];
  const t = { ...(tema || {}) };
  if (!x) {
    t.experiencia = '';
    return t;
  }
  const preset = temas?.[x.preset];
  t.experiencia = id;
  if (preset) {
    t.preset = x.preset;
    t.acento = preset.acento;
    t.colorTexto = '';
    t.colorPortada = '';
    t.colorFondo = '';
    t.colorSvg = '';
  }
  t.fuenteTitulos = x.titulos;
  t.fuenteCuerpo = x.cuerpo;
  return t;
};
