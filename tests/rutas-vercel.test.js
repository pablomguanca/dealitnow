import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { leerCookies, resolverRuta } from '../src/lib/rutas-vercel.js';

const VERCEL = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));
const ir = (ruta, { query = '', cookie = '' } = {}) =>
  resolverRuta(VERCEL, { ruta, query: new URLSearchParams(query), cookies: leerCookies(cookie), esArchivo: r => ['/app', '/inicio', '/terminos', '/privacidad'].includes(r) });

describe('rutas de vercel.json', () => {
  it('la raíz muestra la landing a quien llega por primera vez', () => {
    expect(ir('/')).toEqual({ destino: '/inicio' });
  });

  it('la raíz muestra la app a quien tiene la sesión iniciada', () => {
    expect(ir('/', { cookie: 'otra=1; dealit_sesion=1' })).toEqual({ destino: '/app' });
  });

  it('la cookie vieja (dealit_app, la tenía cualquiera que abrió la app) ya no cuenta', () => {
    expect(ir('/', { cookie: 'dealit_app=1' })).toEqual({ destino: '/inicio' });
  });

  it('las vueltas a la raíz con parámetros de la app van a la app, sin cookie', () => {
    for (const query of ['verificado=a%40b.com', 'ingresar', 'propuesta=x', 'portafolio=x', 'seccion=cuenta']) {
      expect(ir('/', { query })).toEqual({ destino: '/app' });
    }
  });

  it('las puertas de entrada y las rutas de la app van a la app', () => {
    for (const ruta of ['/empezar', '/ingresar', '/cuenta', '/resultados', '/clientes', '/plantillas', '/p/DEMO0000000000000001', '/portafolio/abc', '/propuesta/abc', '/editar-portafolio/abc', '/accion']) {
      expect(ir(ruta)).toEqual({ destino: '/app' });
    }
  });

  it('/inicio sigue mostrando la landing, también con la cookie (sin reescritura: es el archivo)', () => {
    expect(ir('/inicio', { cookie: 'dealit_sesion=1' })).toBeNull();
  });

  it('/instalar (el QR de la landing) muestra la landing, también con la cookie', () => {
    expect(ir('/instalar')).toEqual({ destino: '/inicio' });
    expect(ir('/instalar', { cookie: 'dealit_sesion=1' })).toEqual({ destino: '/inicio' });
  });

  it('los lectores de vista previa de un link de cliente van a /api/vista-previa', () => {
    const whatsapp = { 'user-agent': 'WhatsApp/2.24.1.6 A' };
    const facebook = { 'user-agent': 'facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)' };
    expect(resolverRuta(VERCEL, { ruta: '/p/AAAAAAAAAAAAAAAAAAA1', cabeceras: whatsapp }))
      .toEqual({ destino: '/api/vista-previa?tipo=propuesta&id=AAAAAAAAAAAAAAAAAAA1' });
    expect(resolverRuta(VERCEL, { ruta: '/portafolio/AAAAAAAAAAAAAAAAAAA1', cabeceras: facebook }))
      .toEqual({ destino: '/api/vista-previa?tipo=portafolio&id=AAAAAAAAAAAAAAAAAAA1' });
  });

  it('una persona que abre el link va a la app, también desde el navegador del celular', () => {
    const chrome = { 'user-agent': 'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/131.0 Mobile Safari/537.36' };
    expect(resolverRuta(VERCEL, { ruta: '/p/AAAAAAAAAAAAAAAAAAA1', cabeceras: chrome })).toEqual({ destino: '/app' });
  });

  it('las páginas sueltas siguen como están', () => {
    expect(ir('/terminos')).toBeNull();
    expect(ir('/privacidad')).toBeNull();
  });
});

describe('rutas de la página profesional (/<slug>)', () => {
  const ARCHIVOS = new Set(['/app', '/inicio', '/terminos', '/privacidad']);
  const esArchivo = ruta => ARCHIVOS.has(ruta);
  const ir2 = (ruta, cabeceras = {}) => resolverRuta(VERCEL, { ruta, cabeceras, esArchivo });

  it('una dirección va a la app (con mayúsculas también: la app la corrige)', () => {
    expect(ir2('/pablo-guanca')).toEqual({ destino: '/app' });
    expect(ir2('/Pablo-Guanca')).toEqual({ destino: '/app' });
  });

  it('las páginas sueltas y las rutas de la app no cambian', () => {
    expect(ir2('/inicio')).toBeNull();
    expect(ir2('/terminos')).toBeNull();
    expect(ir2('/instalar')).toEqual({ destino: '/inicio' });
    expect(ir2('/')).toEqual({ destino: '/inicio' });
  });

  it('lo que no puede ser una dirección no se reescribe', () => {
    expect(ir2('/favicon.ico')).toBeNull();
    expect(ir2('/ab')).toBeNull();
    expect(ir2('/a/b/c')).toBeNull();
    expect(ir2(`/${'a'.repeat(41)}`)).toBeNull();
  });

  it('los buscadores y los lectores de vista previa reciben el HTML del servidor', () => {
    for (const ua of ['Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)', 'WhatsApp/2.24.1.6 A', 'Mozilla/5.0 (compatible; bingbot/2.0)']) {
      expect(ir2('/pablo-guanca', { 'user-agent': ua })).toEqual({ destino: '/api/vista-previa?tipo=perfil&slug=pablo-guanca' });
    }
    // Las rutas de la app no: van antes.
    expect(ir2('/empezar', { 'user-agent': 'Googlebot/2.1' })).toEqual({ destino: '/app' });
  });

  it('el sitemap de las páginas va a la función', () => {
    expect(ir2('/sitemap-perfiles.xml')).toEqual({ destino: '/api/vista-previa?tipo=sitemap' });
  });
});
