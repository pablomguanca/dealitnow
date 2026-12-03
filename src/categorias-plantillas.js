// Categorías del explorador de plantillas y de la pestaña Plantillas, y la búsqueda por
// rubro. Puro (sin DOM): lo usan controlador/galeria-plantillas.js, el explorador y los tests.

import { PLANTILLAS } from './modelo.js';

// Las plantillas de la biblioteca por segmento (plantillas-segmentos.js) traen su categoría.
const delSegmento = segmento => Object.keys(PLANTILLAS).filter(id => PLANTILLAS[id].segmento === segmento);

// Categorías del catálogo (cada plantilla en una). «Gratis» y «PRO» filtran por plan.
export const CATEGORIAS = [
  { id: 'todas', nombre: 'Todas' },
  { id: 'diseno', nombre: 'Diseño & Branding', ids: ['diseno-web', 'ux-ui-producto', ...delSegmento('diseno')] },
  { id: 'web', nombre: 'Desarrollo web & Software', ids: ['web-pymes', 'software-saas', ...delSegmento('web')] },
  { id: 'marketing', nombre: 'Marketing & Contenido', ids: ['marketing-redes', 'ecommerce-performance', 'redaccion-contenidos', ...delSegmento('marketing')] },
  { id: 'arquitectura', nombre: 'Arquitectura & Obra', ids: ['arquitectura-interiorismo', 'oficios-reformas', 'paisajismo-jardines', 'presupuesto', ...delSegmento('arquitectura')] },
  { id: 'audiovisual', nombre: 'Audiovisual & Foto', ids: ['audiovisual-eventos', 'fotografia-bodas', ...delSegmento('audiovisual')] },
  { id: 'consultoria', nombre: 'Consultoría & Profesionales', ids: ['consultoria-b2b', 'estudio-juridico', 'contable-impositivo', 'traduccion-idiomas', ...delSegmento('consultoria')] },
  { id: 'eventos', nombre: 'Eventos & Bienestar', ids: ['eventos-dj', 'gastronomia-eventos', 'salud-nutricion', 'fitness-entrenamiento', 'coaching-capacitacion'] },
  { id: 'real-estate', nombre: 'Real Estate', ids: ['inmobiliaria-lanzamiento'] },
  { id: 'gratis', nombre: 'Gratis' },
  { id: 'pro', nombre: 'PRO' }
];

// Palabras con las que alguien busca su rubro, además del nombre y la descripción.
const CLAVES = {
  'en-blanco': 'vacia cero libre cualquier',
  'diseno-web': 'disenador disenadora branding logo identidad tienda marca grafico',
  'software-saas': 'programador desarrollador sistema app aplicacion plataforma',
  'marketing-redes': 'community manager redes instagram tiktok ads publicidad agencia',
  'arquitectura-interiorismo': 'arquitecto arquitecta interiorista reforma obra casa',
  'consultoria-b2b': 'consultor consultora procesos empresa estrategia',
  'audiovisual-eventos': 'video filmmaker camarografo fotografo produccion',
  'gastronomia-eventos': 'catering chef cocina comida evento',
  'coaching-capacitacion': 'coach taller capacitacion curso mentoria',
  'presupuesto': 'presupuesto oficio cualquier rubro tabla trabajos',
  'oficios-reformas': 'albanil plomero gasista electricista pintor obra refaccion construccion bano cocina',
  'fotografia-bodas': 'fotografo fotografa casamiento boda novios fiesta',
  'estudio-juridico': 'abogado abogada estudio legal juridico contrato sociedad sas',
  'contable-impositivo': 'contador contadora monotributo impuestos arca afip sueldos balance',
  'ux-ui-producto': 'disenador ux ui figma producto app experiencia',
  'ecommerce-performance': 'tienda nube shopify ads meta google ventas online',
  'eventos-dj': 'dj sonido iluminacion fiesta musica casamiento',
  'salud-nutricion': 'nutricionista nutricion medico kinesiologo bienestar salud',
  'fitness-entrenamiento': 'personal trainer entrenador gimnasio running deporte',
  'redaccion-contenidos': 'redactor redactora copywriter seo blog textos contenido',
  'inmobiliaria-lanzamiento': 'inmobiliaria desarrollista departamentos edificio propiedades',
  'paisajismo-jardines': 'jardinero paisajista jardin parque riego',
  'web-pymes': 'programador wordpress pagina web sitio pyme',
  'traduccion-idiomas': 'traductor traductora interprete ingles portugues idiomas'
};

// Sin tildes ni mayúsculas, para que «abogacía» y «abogacia» den lo mismo.
export const normalizarBusqueda = t => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

const categoriaDe = id => CATEGORIAS.find(c => c.ids?.includes(id))?.id || '';

export const coincide = (id, tpl, categoria, busqueda) => {
  if (categoria === 'gratis' && tpl.plan !== 'gratis') return false;
  if (categoria === 'pro' && tpl.plan !== 'pro') return false;
  if (!['todas', 'gratis', 'pro'].includes(categoria) && categoriaDe(id) !== categoria) return false;
  if (!busqueda) return true;
  const texto = normalizarBusqueda(`${tpl.nombre} ${tpl.rubro} ${tpl.desc} ${CLAVES[id] || tpl.claves || ''}`);
  return normalizarBusqueda(busqueda).split(/\s+/).filter(Boolean).every(p => texto.includes(p));
};
