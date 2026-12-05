import { describe, expect, it } from 'vitest';
import { EXPERIENCIAS, DIRECCIONES, MOVIMIENTOS, experienciaDe, temaConExperiencia, experienciasPorDireccion } from '../src/experiencias-portafolio.js';
import { TEMAS, FUENTES_TITULOS, FUENTES_CUERPO, PLANTILLAS_PORTAFOLIO, EXPERIENCIA_DE_PLANTILLA_PF, normalizarPortafolio, vacioPortafolio } from '../src/modelo.js';
import { usosPro } from '../src/planes.js';
import { contenidoPublico } from '../src/perfiles.js';
import { generarPortafolioHTML, diferirImagenes } from '../src/lib/render-portafolio.js';
import { partirNumero } from '../src/lib/movimiento.js';

const ids = Object.keys(EXPERIENCIAS);
const norm = d => normalizarPortafolio(d, { logoValido: () => true });
const conExperiencia = (base, experiencia) => norm({ ...base, tema: { ...base.tema, experiencia } });
const lleno = () => ({
  ...PLANTILLAS_PORTAFOLIO['diseno-web'].crear(),
  metricas: [{ valor: '+120', etiqueta: 'proyectos entregados' }, { valor: '4,9', etiqueta: 'de calificación' }],
  trayectoria: [{ periodo: '2021 — hoy', rol: 'Directora de arte', lugar: 'Estudio Norte', descripcion: 'Marcas & <b>webs</b>' }],
  herramientas: [{ texto: 'Figma' }, { texto: 'React' }]
});

describe('catálogo de experiencias', () => {
  it('cada experiencia tiene dirección, diseño de colores y tipografías que existen', () => {
    for (const [id, x] of Object.entries(EXPERIENCIAS)) {
      expect(DIRECCIONES[x.direccion], id).toBeTruthy();
      expect(TEMAS[x.preset], id).toBeTruthy();
      expect(FUENTES_TITULOS, id).toContain(x.titulos);
      expect(FUENTES_CUERPO, id).toContain(x.cuerpo);
      expect(['gratis', 'pro']).toContain(x.plan);
    }
  });

  it('cada dirección tiene al menos dos variantes con composiciones distintas', () => {
    for (const d of experienciasPorDireccion()) {
      expect(d.experiencias.length, d.id).toBeGreaterThanOrEqual(2);
      expect(new Set(d.experiencias.map(x => x.hero)).size, d.id).toBe(d.experiencias.length);
      expect(new Set(d.experiencias.map(x => x.proyectos)).size, d.id).toBe(d.experiencias.length);
    }
    // Ninguna experiencia repite la composición de otra.
    expect(new Set(ids.map(id => EXPERIENCIAS[id].hero)).size).toBe(ids.length);
    expect(new Set(ids.map(id => EXPERIENCIAS[id].proyectos)).size).toBe(ids.length);
  });

  it('las experiencias gratis sugieren un diseño de colores gratis (no vuelven PRO el portfolio)', () => {
    for (const [id, x] of Object.entries(EXPERIENCIAS).filter(([, x]) => x.plan === 'gratis')) {
      expect(TEMAS[x.preset].plan, id).not.toBe('pro');
    }
  });

  it('elegir una experiencia aplica su diseño y tipografías, sin colores propios', () => {
    const t = temaConExperiencia({ preset: 'calido', acento: '#123456', colorFondo: '#000000', escalaTexto: 110, movimiento: 'sutil' }, 'terminal', TEMAS);
    expect(t).toMatchObject({ experiencia: 'terminal', preset: 'moderno', acento: TEMAS.moderno.acento, colorFondo: '', fuenteTitulos: 'Space Grotesk', escalaTexto: 110, movimiento: 'sutil' });
    expect(temaConExperiencia(t, '', TEMAS).experiencia).toBe('');
    expect(experienciaDe({ experiencia: 'inventada' })).toBeNull();
  });

  it('las plantillas de portfolio arrancan con su experiencia, que existe y respeta el plan', () => {
    for (const [id, exp] of Object.entries(EXPERIENCIA_DE_PLANTILLA_PF)) {
      const p = PLANTILLAS_PORTAFOLIO[id];
      expect(p, id).toBeTruthy();
      expect(EXPERIENCIAS[exp], id).toBeTruthy();
      if (p.plan !== 'pro') expect(EXPERIENCIAS[exp].plan, id).toBe('gratis');
      expect(norm(p.crear()).tema.experiencia, id).toBe(exp);
    }
  });
});

describe('compatibilidad con los portfolios guardados', () => {
  it('un portfolio de antes queda en la Clásica, con movimiento completo y listas nuevas vacías', () => {
    const viejo = { emisor: { nombre: 'Ana' }, portafolio: { titulo: 'Hola' }, tema: { preset: 'calido' } };
    const n = norm(viejo);
    expect(n.tema.experiencia).toBe('');
    expect(n.tema.movimiento).toBe('completo');
    expect(n.metricas).toEqual([]);
    expect(n.trayectoria).toEqual([]);
    expect(n.herramientas).toEqual([]);
    expect(generarPortafolioHTML(n, { web: true })).not.toContain('class="pfx"');
  });

  it('valores inválidos se corrigen', () => {
    const n = norm({ tema: { experiencia: '<script>', movimiento: 'loco' }, metricas: [{ valor: 'x'.repeat(100), etiqueta: 5 }] });
    expect(n.tema.experiencia).toBe('');
    expect(n.tema.movimiento).toBe('completo');
    expect(n.metricas[0].valor).toHaveLength(24);
    expect(n.metricas[0].etiqueta).toBe('5');
  });

  it('una experiencia PRO cuenta como uso PRO del portfolio (no de las propuestas)', () => {
    const pf = norm({ tema: { preset: 'calido', experiencia: 'atelier' } });
    expect(usosPro(pf, { esPortafolio: true }).map(u => u.tipo)).toContain('experiencia');
    expect(usosPro(norm({ tema: { preset: 'calido', experiencia: 'revista' } }), { esPortafolio: true })).toEqual([]);
    expect(usosPro({ tema: { preset: 'calido', experiencia: 'atelier' } })).toEqual([]);
  });

  it('las secciones nuevas ocultas no se publican en la página profesional', () => {
    const d = lleno();
    d.secciones = { ocultas: ['metricas', 'trayectoria', 'herramientas'] };
    const pub = contenidoPublico(d);
    expect(pub.metricas).toEqual([]);
    expect(pub.trayectoria).toEqual([]);
    expect(pub.herramientas).toEqual([]);
  });
});

describe('página con cada experiencia', () => {
  const variantes = ['', ...ids];

  it.each(variantes)('«%s» se arma completa y vacía, en el link y en el editor', id => {
    for (const base of [lleno(), vacioPortafolio()]) {
      const s = conExperiencia(base, id);
      for (const editable of [false, true]) {
        const html = generarPortafolioHTML(s, { web: true, editable });
        expect(html).not.toMatch(/undefined|NaN|\[object /);
        expect(html).toContain('id="sec-inicio"');
        if (id) expect(html).toContain(`data-experiencia="${id}"`);
      }
    }
  });

  it.each(ids)('«%s» muestra los datos reales y no inventa secciones', id => {
    const html = generarPortafolioHTML(conExperiencia(lleno(), id), { web: true });
    expect(html).toContain('Rebranding integral');
    expect(html).toContain('Directora de arte');
    expect(html).toContain('Marcas &amp; &lt;b&gt;webs&lt;/b&gt;');
    expect(html).toContain('+120');
    const vacio = generarPortafolioHTML(conExperiencia(vacioPortafolio(), id), { web: true });
    expect(vacio).not.toContain('sec-metricas');
    expect(vacio).not.toContain('sec-trayectoria');
    expect(vacio).not.toContain('sec-herramientas');
    expect(vacio).not.toContain('sec-testimonios');
    expect(vacio).not.toContain('pf-obras');
  });

  it('las portadas con números no repiten la sección «En números»', () => {
    const consultora = generarPortafolioHTML(conExperiencia(lleno(), 'consultora'), { web: true });
    expect(consultora).not.toContain('id="sec-metricas"');
    expect(consultora).toContain('pf-h__datos');
    expect(generarPortafolioHTML(conExperiencia(lleno(), 'revista'), { web: true })).toContain('id="sec-metricas"');
  });

  it('el índice va abierto en el editor y cerrado en el link', () => {
    const s = conExperiencia(lleno(), 'monografia');
    expect(generarPortafolioHTML(s, { web: true, editable: true })).toMatch(/pf-obra--indice"[^>]*open/);
    expect(generarPortafolioHTML(s, { web: true })).not.toMatch(/pf-obra--indice"[^>]*open/);
  });

  it('los textos llevan su campo del editor (tocar para editar)', () => {
    const html = generarPortafolioHTML(conExperiencia(lleno(), 'terminal'), { web: true, editable: true });
    expect(html).toContain('data-editar="pf:portafolio.titulo"');
    expect(html).toContain('data-editar="pf:trayectoria:0:rol"');
    expect(html).toContain('data-editar="pf:herramientas:0:texto"');
  });

  it('las secciones nuevas también se ven en la Clásica y respetan el orden', () => {
    const d = lleno();
    d.secciones = { orden: ['herramientas', 'proyectos'] };
    const html = generarPortafolioHTML(norm(d), { web: true });
    const orden = [...html.matchAll(/data-seccion="([a-z-]+)"/g)].map(m => m[1]);
    expect(orden.indexOf('herramientas')).toBeLessThan(orden.indexOf('proyectos'));
    expect(orden).toContain('metricas');
  });
});

describe('detalles', () => {
  it('las imágenes del cuerpo se cargan diferidas', () => {
    expect(diferirImagenes('<img src="a.jpg"><img loading="eager" src="b.jpg">'))
      .toBe('<img loading="lazy" decoding="async" src="a.jpg"><img loading="eager" src="b.jpg">');
  });

  it('los números se animan con el formato que escribió el dueño', () => {
    expect(partirNumero('+1.200 clientes').formato(1200)).toBe('+1.200 clientes');
    expect(partirNumero('+1.200').formato(600)).toBe('+600');
    expect(partirNumero('4,9').formato(4.9)).toBe('4,9');
    expect(partirNumero('98%').formato(49)).toBe('98%'.replace('98', '49'));
    expect(partirNumero('x3').formato(3)).toBe('x3');
    expect(partirNumero('Top')).toBeNull();
    expect(partirNumero('0')).toBeNull();
  });

  it('los niveles de movimiento son tres', () => {
    expect(Object.keys(MOVIMIENTOS)).toEqual(['completo', 'sutil', 'ninguno']);
  });
});
