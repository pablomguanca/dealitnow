import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { RESERVADAS, normalizarSlug, slugDeRuta, sugerirSlugs, validarSlug } from '../src/slug.js';

const VERCEL = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));

describe('dirección de la página profesional', () => {
  it('arma una dirección a partir de un nombre', () => {
    expect(normalizarSlug('Pablo Guanca')).toBe('pablo-guanca');
    expect(normalizarSlug('  Estudio Peña & Asociados!! ')).toBe('estudio-pena-asociados');
    expect(normalizarSlug('Diseño___UX')).toBe('diseno-ux');
    expect(normalizarSlug('x'.repeat(60))).toHaveLength(40);
  });

  it('valida largo, caracteres, guiones y palabras reservadas', () => {
    expect(validarSlug('pablo-guanca')).toBeNull();
    expect(validarSlug('ana')).toBeNull();
    expect(validarSlug('')).toBe('vacio');
    expect(validarSlug('ab')).toBe('corto');
    expect(validarSlug('a'.repeat(41))).toBe('largo');
    expect(validarSlug('Pablo')).toBe('caracteres');
    expect(validarSlug('pablo_guanca')).toBe('caracteres');
    expect(validarSlug('pablo.guanca')).toBe('caracteres');
    expect(validarSlug('-pablo')).toBe('guiones');
    expect(validarSlug('pablo-')).toBe('guiones');
    expect(validarSlug('pablo--guanca')).toBe('guiones');
    expect(validarSlug('12345')).toBe('numeros');
    expect(validarSlug('cuenta')).toBe('reservada');
    expect(validarSlug('dealit')).toBe('reservada');
    expect(validarSlug(null)).toBe('vacio');
  });

  it('ninguna ruta de la app ni archivo de la raíz puede ser una página', () => {
    const primeros = VERCEL.rewrites
      .map(r => /^\/([a-z0-9-]+)(?:\/|$)/.exec(r.source)?.[1])
      .filter(Boolean);
    for (const ruta of new Set(primeros)) {
      if (ruta.length >= 3) expect(RESERVADAS.has(ruta), ruta).toBe(true);
    }
    for (const ruta of ['app', 'inicio', 'terminos', 'privacidad', 'api', 'assets', 'iconos']) expect(RESERVADAS.has(ruta)).toBe(true);
  });

  it('reconoce la ruta de una página (también con mayúsculas o barra final) y no las de la app', () => {
    expect(slugDeRuta('/pablo-guanca')).toBe('pablo-guanca');
    expect(slugDeRuta('/Pablo-Guanca/')).toBe('pablo-guanca');
    expect(slugDeRuta('/cuenta')).toBeNull();
    expect(slugDeRuta('/empezar')).toBeNull();
    expect(slugDeRuta('/')).toBeNull();
    expect(slugDeRuta('/p/AAAAAAAAAAAAAAAAAAA1')).toBeNull();
    expect(slugDeRuta('/favicon.ico')).toBeNull();
    expect(slugDeRuta('/a/b')).toBeNull();
  });

  it('sugiere alternativas válidas y distintas de la pedida', () => {
    const sugerencias = sugerirSlugs('pablo-guanca');
    expect(sugerencias.length).toBeGreaterThan(2);
    expect(sugerencias).not.toContain('pablo-guanca');
    sugerencias.forEach(s => expect(validarSlug(s)).toBeNull());
  });
});
