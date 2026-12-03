import { describe, expect, it } from 'vitest';
import { PLANTILLAS, PLANTILLAS_PORTAFOLIO, TEMAS, FUENTES_TITULOS, FUENTES_CUERPO, normalizarPropuesta, normalizarPortafolio, calcularTotales } from '../src/modelo.js';
import { PLANTILLAS_CATALOGO, TEMAS_CATALOGO } from '../src/plantillas-catalogo.js';
import { PLANTILLAS_PORTFOLIO_CATALOGO } from '../src/portfolios-catalogo.js';
import { PLANTILLAS_SEGMENTOS, TEMAS_SEGMENTOS, SEGMENTOS } from '../src/plantillas-segmentos.js';
import { SECCIONES_PROPUESTA, TEXTOS_PROPUESTA } from '../src/secciones.js';
import { CATEGORIAS, coincide } from '../src/categorias-plantillas.js';
import { usosPro } from '../src/planes.js';
import { generarPropuestaHTML } from '../src/lib/render.js';
import { generarPortafolioHTML } from '../src/lib/render-portafolio.js';

const catalogo = Object.keys(PLANTILLAS_CATALOGO);

describe('catálogo ampliado de plantillas', () => {
  it('suma al menos 1 gratis y 10 PRO, todas marcadas como catálogo', () => {
    const planes = catalogo.map(id => PLANTILLAS[id].plan);
    expect(planes.filter(p => p === 'gratis').length).toBeGreaterThanOrEqual(1);
    expect(planes.filter(p => p === 'pro').length).toBeGreaterThanOrEqual(10);
    catalogo.forEach(id => expect(PLANTILLAS[id].catalogo).toBe(true));
  });

  it('no pisa las plantillas ni los diseños que ya existían', () => {
    expect(PLANTILLAS['diseno-web'].catalogo).toBeUndefined();
    Object.keys(TEMAS_CATALOGO).forEach(id => expect(TEMAS[id]).toBe(TEMAS_CATALOGO[id]));
  });

  it('los diseños nuevos usan tipografías que el editor ofrece', () => {
    Object.entries(TEMAS_CATALOGO).forEach(([id, t]) => {
      expect(FUENTES_TITULOS, id).toContain(t.fuenteTitulos);
      expect(FUENTES_CUERPO, id).toContain(t.fuenteCuerpo);
    });
  });

  it.each(catalogo)('«%s» arma una propuesta completa y válida', id => {
    const tpl = PLANTILLAS[id];
    const datos = normalizarPropuesta({ ...tpl.crear(), plantilla: id });
    expect(datos.plantilla).toBe(id);
    expect(TEMAS[datos.tema.preset]).toBeTruthy();
    expect(datos.propuesta.titulo).not.toBe('');
    expect(datos.servicios.length).toBeGreaterThanOrEqual(4);
    expect(datos.servicios.every(s => s.id && s.nombre)).toBe(true);
    expect(datos.etapas.length).toBeGreaterThanOrEqual(3);
    expect(datos.inversion.pagos.reduce((a, p) => a + p.porcentaje, 0)).toBe(100);
    const t = calcularTotales(datos);
    expect(t.inicial.total + t.mensual.total).toBeGreaterThan(0);
    expect(generarPropuestaHTML(datos)).toContain(datos.propuesta.titulo);
    // Una plantilla PRO cuenta como uso PRO (no se puede enviar en Gratis); la gratis, no.
    expect(usosPro({ ...datos, plantilla: id }).length > 0).toBe(tpl.plan === 'pro');
  });

  it('cada plantilla nueva crea IDs nuevos cada vez', () => {
    const a = PLANTILLAS['oficios-reformas'].crear();
    const b = PLANTILLAS['oficios-reformas'].crear();
    expect(a.servicios[0].id).not.toBe(b.servicios[0].id);
  });
});

describe('biblioteca de plantillas por segmento', () => {
  const ids = Object.keys(PLANTILLAS_SEGMENTOS);

  it('suma al menos 4 plantillas por cada uno de los seis segmentos, todas PRO', () => {
    Object.keys(SEGMENTOS).forEach(seg => {
      expect(ids.filter(id => PLANTILLAS_SEGMENTOS[id].segmento === seg).length, seg).toBeGreaterThanOrEqual(4);
    });
    ids.forEach(id => {
      expect(PLANTILLAS[id].plan, id).toBe('pro');
      expect(PLANTILLAS[id].catalogo, id).toBe(true);
    });
  });

  it('no pisa plantillas ni diseños que ya existían, y no repite nombres', () => {
    const anteriores = Object.keys(PLANTILLAS).filter(id => !ids.includes(id));
    expect(anteriores.length).toBeGreaterThan(20);
    const nombres = Object.values(PLANTILLAS).map(t => t.nombre);
    expect(new Set(nombres).size).toBe(nombres.length);
    Object.keys(TEMAS_SEGMENTOS).forEach(id => {
      expect(TEMAS[id]).toBe(TEMAS_SEGMENTOS[id]);
      expect(TEMAS_SEGMENTOS[id].plan).toBe('pro');
    });
  });

  it.each(ids)('«%s» trae su estructura y es un uso PRO en Gratis', id => {
    const crudo = PLANTILLAS_SEGMENTOS[id].datos();
    const datos = normalizarPropuesta({ ...PLANTILLAS[id].crear(), plantilla: id });
    // El diseño elegido existe y conserva la composición pedida.
    const tema = typeof crudo.tema === 'string' ? { preset: crudo.tema } : crudo.tema;
    expect(TEMAS[tema.preset], id).toBeTruthy();
    expect(datos.tema.preset).toBe(tema.preset);
    ['portada', 'decoracion', 'estilo'].forEach(k => expect(datos.tema[k]).toBe(tema[k] || TEMAS[tema.preset][k]));
    // Secciones con ids que existen (si no, se perderían al normalizar).
    const validas = SECCIONES_PROPUESTA.map(s => s.id);
    const sec = crudo.secciones || {};
    [...(sec.orden || []), ...(sec.ocultas || []), ...Object.keys(sec.titulos || {})].forEach(s => expect(validas, `${id}: ${s}`).toContain(s));
    expect(datos.secciones.orden).toEqual(sec.orden || []);
    Object.keys(sec.textos || {}).forEach(k => expect(TEXTOS_PROPUESTA[k], `${id}: ${k}`).toBeTruthy());
    // Las opciones propias llegan y el formato es válido.
    if (crudo.opciones?.formato) expect(datos.opciones.formato).toBe(crudo.opciones.formato);
    if (crudo.inversion.impuesto) expect(datos.inversion.impuesto).toBe(crudo.inversion.impuesto);
    expect(usosPro({ ...datos, plantilla: id }).map(u => u.tipo)).toContain('plantilla');
    // Cada servicio tiene descripción y entregables: nada de relleno vacío.
    datos.servicios.forEach(s => {
      expect(s.descripcion.trim(), `${id}: ${s.nombre}`).not.toBe('');
      expect(s.entregables.trim(), `${id}: ${s.nombre}`).not.toBe('');
    });
  });

  it('cada plantilla está en una sola categoría del explorador, y todas las del catálogo en alguna', () => {
    const conCategoria = CATEGORIAS.flatMap(c => c.ids || []);
    expect(new Set(conCategoria).size).toBe(conCategoria.length);
    Object.keys(PLANTILLAS).filter(id => id !== 'en-blanco').forEach(id => expect(conCategoria, id).toContain(id));
  });

  it('se encuentran buscando por el oficio', () => {
    expect(coincide('packaging-linea-productos', PLANTILLAS['packaging-linea-productos'], 'todas', 'envase')).toBe(true);
    expect(coincide('tienda-online-completa', PLANTILLAS['tienda-online-completa'], 'web', 'tiendanube')).toBe(true);
    expect(coincide('tienda-online-completa', PLANTILLAS['tienda-online-completa'], 'gratis', '')).toBe(false);
  });
});

describe('catálogo de plantillas de portfolio', () => {
  const ids = Object.keys(PLANTILLAS_PORTFOLIO_CATALOGO);

  it('suma 10 plantillas: 1 gratis y 9 PRO, sin pisar las que había', () => {
    expect(ids).toHaveLength(10);
    expect(ids.filter(id => PLANTILLAS_PORTFOLIO_CATALOGO[id].plan === 'gratis')).toHaveLength(1);
    ['en-blanco', 'diseno-web', 'software-producto', 'marketing-contenido', 'conceptos-expertise']
      .forEach(id => expect(PLANTILLAS_PORTAFOLIO[id].catalogo).toBeUndefined());
  });

  it.each(ids)('«%s» arma un portfolio completo con un diseño que existe', id => {
    const tpl = PLANTILLAS_PORTAFOLIO[id];
    expect(tpl.catalogo).toBe(true);
    const datos = normalizarPortafolio({ ...tpl.crear(), plantilla: id }, { logoValido: () => true });
    expect(datos.plantilla).toBe(id);
    expect(TEMAS[datos.tema.preset]).toBeTruthy();
    expect(datos.tema.preset).toBe(PLANTILLAS_PORTFOLIO_CATALOGO[id].datos().tema);
    expect(datos.portafolio.titulo).not.toBe('');
    expect(datos.proyectos.length).toBeGreaterThanOrEqual(3);
    expect(datos.especialidades.every(e => e.id && e.texto)).toBe(true);
    // La gratis usa un diseño gratis; las PRO cuentan como uso PRO.
    expect(usosPro(datos, { esPortafolio: true }).length > 0).toBe(tpl.plan === 'pro');
    const html = generarPortafolioHTML(datos, { web: true, tipoDecoracion: datos.tema.decoracion, tipoPortada: datos.tema.portada });
    expect(html).toContain(datos.proyectos[0].titulo.replace(/&/g, '&amp;'));
  });
});
