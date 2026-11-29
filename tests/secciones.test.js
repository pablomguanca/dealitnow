import { describe, expect, it } from 'vitest';
import {
  SECCIONES_PROPUESTA,
  SECCIONES_PORTAFOLIO,
  TEXTOS_PROPUESTA,
  normalizarSecciones,
  ordenDeSecciones,
  ordenarBloques,
  moverSeccion,
  alternarOculta,
  seccionOculta,
  tituloDeSeccion,
  textoDe
} from '../src/secciones.js';

const ids = SECCIONES_PROPUESTA.map(s => s.id);

describe('normalizarSecciones', () => {
  it('sin nada devuelve la forma vacía', () => {
    expect(normalizarSecciones(undefined)).toEqual({ orden: [], ocultas: [], titulos: {}, textos: {} });
    expect(normalizarSecciones('x')).toEqual({ orden: [], ocultas: [], titulos: {}, textos: {} });
  });

  it('limpia ids, repetidos, claves raras, vacíos y largos', () => {
    const n = normalizarSecciones({
      orden: ['casos', 'casos', 'Malo!', 3, 'servicios'],
      ocultas: ['video', '__proto__'],
      titulos: { sobre: 'Quiénes somos', vacio: '   ', 'mal clave': 'x', largo: 'a'.repeat(500) },
      textos: { 'servicio-opcional': 'Extra', 'nada': '' }
    });
    expect(n.orden).toEqual(['casos', 'servicios']);
    expect(n.ocultas).toEqual(['video']);
    expect(n.titulos.sobre).toBe('Quiénes somos');
    expect(n.titulos.vacio).toBeUndefined();
    expect(n.titulos['mal clave']).toBeUndefined();
    expect(n.titulos.largo).toHaveLength(120);
    expect(n.textos).toEqual({ 'servicio-opcional': 'Extra' });
  });
});

describe('ordenDeSecciones', () => {
  it('sin orden propio es el de Dealit', () => {
    expect(ordenDeSecciones(SECCIONES_PROPUESTA, {})).toEqual(ids);
  });

  it('respeta lo elegido y mete las que faltan después de su anterior por defecto', () => {
    const orden = ordenDeSecciones(SECCIONES_PROPUESTA, { orden: ['servicios', 'inversion', 'casos'] });
    expect(orden.slice(0, 3)).toEqual(['sobre', 'servicios', 'etapas']);
    expect(orden.indexOf('casos')).toBeGreaterThan(orden.indexOf('inversion'));
    expect(orden.at(-1)).toBe('cierre');
    expect(new Set(orden).size).toBe(ids.length);
  });

  it('el cierre queda al final aunque lo pongan primero', () => {
    expect(ordenDeSecciones(SECCIONES_PROPUESTA, { orden: ['cierre', 'casos'] }).at(-1)).toBe('cierre');
  });
});

describe('moverSeccion', () => {
  it('baja el portfolio un lugar', () => {
    const orden = moverSeccion(SECCIONES_PROPUESTA, {}, 'casos', 1);
    expect(orden.slice(0, 3)).toEqual(['sobre', 'video', 'casos']);
    expect(orden).not.toContain('cierre');
  });

  it('no sube la primera, no baja la última ni mueve el cierre', () => {
    expect(moverSeccion(SECCIONES_PROPUESTA, {}, 'sobre', -1)).toBeNull();
    expect(moverSeccion(SECCIONES_PROPUESTA, {}, 'condiciones', 1)).toBeNull();
    expect(moverSeccion(SECCIONES_PROPUESTA, {}, 'cierre', -1)).toBeNull();
    expect(moverSeccion(SECCIONES_PROPUESTA, {}, 'inversion', -1)).toBeNull();
    expect(moverSeccion(SECCIONES_PROPUESTA, {}, 'inversion', 1)).toBeNull();
  });
});

describe('ocultar', () => {
  it('alterna y no deja ocultar la inversión ni el cierre', () => {
    expect(alternarOculta(SECCIONES_PROPUESTA, {}, 'video')).toEqual(['video']);
    expect(alternarOculta(SECCIONES_PROPUESTA, { ocultas: ['video'] }, 'video')).toEqual([]);
    expect(alternarOculta(SECCIONES_PROPUESTA, {}, 'inversion')).toEqual([]);
    expect(seccionOculta(SECCIONES_PROPUESTA, { ocultas: ['cierre'] }, 'cierre')).toBe(false);
  });
});

describe('ordenarBloques', () => {
  it('ordena, oculta y deja al final lo que no es sección', () => {
    const bloques = [{ seccion: 'sobre' }, { seccion: 'casos' }, { seccion: 'servicios' }, { seccion: 'cierre' }, { otro: true }];
    const r = ordenarBloques(bloques, SECCIONES_PROPUESTA, { orden: ['servicios', 'casos'], ocultas: ['sobre'] });
    expect(r.map(b => b.seccion || 'otro')).toEqual(['servicios', 'casos', 'cierre', 'otro']);
  });

  it('también ordena las del portfolio', () => {
    const r = ordenarBloques([{ seccion: 'sobre' }, { seccion: 'proyectos' }], SECCIONES_PORTAFOLIO, { orden: ['proyectos', 'sobre'] });
    expect(r.map(b => b.seccion)).toEqual(['proyectos', 'sobre']);
  });
});

describe('títulos y textos', () => {
  it('usa el propio o el de Dealit', () => {
    expect(tituloDeSeccion({ titulos: { sobre: 'Quiénes somos' } }, 'sobre', 'Sobre Ana')).toBe('Quiénes somos');
    expect(tituloDeSeccion({ titulos: { sobre: '  ' } }, 'sobre', 'Sobre Ana')).toBe('Sobre Ana');
    expect(textoDe({ textos: { 'servicio-opcional': 'Extra' } }, TEXTOS_PROPUESTA, 'servicio-opcional')).toBe('Extra');
    expect(textoDe({}, TEXTOS_PROPUESTA, 'servicio-opcional')).toBe('Opcional');
  });
});

describe('documentos con secciones propias', async () => {
  const { normalizarPropuesta, ejemplo, normalizarPortafolio, ejemploPortafolio } = await import('../src/modelo.js');
  const { generarPropuestaHTML } = await import('../src/lib/render.js');
  const { generarPortafolioHTML } = await import('../src/lib/render-portafolio.js');
  const ordenEnHTML = html => [...html.matchAll(/data-seccion="([a-z-]+)"/g)].map(m => m[1]);

  it('la propuesta respeta el orden, oculta y usa los títulos y textos propios', () => {
    const s = normalizarPropuesta({
      ...ejemplo(),
      secciones: {
        orden: ['inversion', 'servicios'],
        ocultas: ['contexto'],
        titulos: { sobre: 'Quiénes somos' },
        textos: { 'servicio-opcional': 'Extra', 'cierre-titulo': '¿Arrancamos?' }
      }
    });
    const html = generarPropuestaHTML(s, { web: true });
    const orden = ordenEnHTML(html);
    expect(orden.indexOf('inversion')).toBeLessThan(orden.indexOf('servicios'));
    expect(orden).not.toContain('contexto');
    expect(orden.at(-1)).toBe('cierre');
    expect(html).toContain('Quiénes somos');
    expect(html).toContain('>Extra');
    expect(html).toContain('¿Arrancamos?');
  });

  it('en el editor, los títulos y los textos se tocan para cambiarlos', () => {
    const s = normalizarPropuesta(ejemplo());
    const html = generarPropuestaHTML(s, { web: true, editable: true });
    expect(html).toContain('data-editar="secciones.titulos.servicios"');
    expect(html).toContain('data-editar="secciones.textos.servicio-opcional"');
    expect(generarPropuestaHTML(s, { web: true })).not.toContain('data-editar');
  });

  it('el portfolio se reordena y se renumera', () => {
    const s = normalizarPortafolio({
      ...ejemploPortafolio(),
      secciones: { orden: ['proyectos', 'sobre'], ocultas: ['faqs'], titulos: { sobre: 'Quiénes somos' }, textos: { 'sobre-etiqueta': 'Nosotros' } }
    });
    const html = generarPortafolioHTML(s, { web: true });
    const orden = ordenEnHTML(html);
    expect(orden[0]).toBe('proyectos');
    expect(orden).not.toContain('faqs');
    expect(html).toContain('Quiénes somos');
    expect(html).toContain('Nosotros');
    expect(html).not.toContain('§N§');
  });
});
