// Página profesional (dealit.com.ar/<slug>): reglas compartidas por la app, el servidor
// (api/activar, api/vista-previa) y la vista pública. Módulo puro.
//
// La página muestra un portfolio del dueño, pero no lee el portfolio: lee una copia que arma
// el servidor al publicar (perfiles/{slug}.contenido). Así solo sale lo que el dueño habilitó
// (sin proyectos ocultos ni el contenido de las secciones ocultas), en todos los planes, y el
// portfolio puede seguir editándose sin que cambie la página hasta «Publicar cambios».

// Direcciones viejas que siguen llevando a la nueva después de cambiarla (las más viejas se
// liberan).
export const MAX_REDIRECCIONES = 3;

// Contenido de cada sección oculta del portfolio (secciones.ocultas): no se publica.
const VACIAR_SECCION = {
  sobre: d => { if (d.emisor) { d.emisor.presentacion = ''; d.emisor.foto = ''; } },
  video: d => { if (d.video) d.video = { ...d.video, url: '', titulo: '', texto: '' }; },
  proyectos: d => { d.proyectos = []; },
  galeria: d => { d.galeria = []; },
  servicios: d => { d.serviciosWeb = []; },
  testimonios: d => { d.testimonios = []; },
  faqs: d => { d.faqs = []; },
  metricas: d => { d.metricas = []; },
  trayectoria: d => { d.trayectoria = []; },
  herramientas: d => { d.herramientas = []; }
};

// Lo que se publica de un portfolio: sin los proyectos ocultos, sin el contenido de las
// secciones ocultas y sin el nombre interno (es del dueño, no para sus clientes).
export const contenidoPublico = payload => {
  const d = structuredClone(payload && typeof payload === 'object' ? payload : {});
  if (Array.isArray(d.proyectos)) d.proyectos = d.proyectos.filter(p => p && typeof p === 'object' && p.oculto !== true);
  const ocultas = Array.isArray(d.secciones?.ocultas) ? d.secciones.ocultas : [];
  ocultas.forEach(id => VACIAR_SECCION[id]?.(d));
  if (d.portafolio && typeof d.portafolio === 'object') delete d.portafolio.nombreInterno;
  return d;
};

const limpio = t => String(t ?? '').replace(/\s+/g, ' ').trim();
const recortar = (t, max) => (t.length > max ? `${t.slice(0, max - 1).replace(/\s+\S*$/, '')}…` : t);

// Título de la página (pestaña, buscadores y vista previa del link): «Nombre · Rol».
export const tituloPerfil = contenido => {
  const nombre = limpio(contenido?.emisor?.nombre) || limpio(contenido?.portafolio?.titulo) || 'Página profesional';
  const rol = limpio(contenido?.emisor?.rol);
  return recortar(rol && rol.toLowerCase() !== nombre.toLowerCase() ? `${nombre} · ${rol}` : nombre, 90);
};

// Descripción: la bajada de la portada o el principio de la presentación.
export const descripcionPerfil = contenido => {
  const base = limpio(contenido?.portafolio?.subtitulo) || limpio(contenido?.emisor?.presentacion);
  if (base) return recortar(base, 180);
  const nombre = limpio(contenido?.emisor?.nombre);
  return nombre ? `Proyectos, servicios y contacto de ${nombre}.` : 'Proyectos, servicios y contacto.';
};

// Proyectos y servicios visibles (para el texto que leen los buscadores).
export const proyectosVisibles = contenido => (Array.isArray(contenido?.proyectos) ? contenido.proyectos : [])
  .filter(p => p && p.oculto !== true && (limpio(p.titulo) || limpio(p.descripcion)));
