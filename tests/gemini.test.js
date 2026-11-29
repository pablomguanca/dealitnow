import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { generarJSON } from '../api/_lib/gemini.js';

const respuestaOk = (texto, finishReason = 'STOP') => ({
  ok: true,
  status: 200,
  json: async () => ({ candidates: [{ finishReason, content: { parts: [{ text: texto }] } }] })
});
const respuestaError = status => ({ ok: false, status, text: async () => 'error' });
const pedido = { sistema: 'reglas', mensaje: 'trabajo', esquema: { type: 'object' } };

describe('generarJSON (Gemini)', () => {
  beforeEach(() => {
    vi.stubEnv('GEMINI_API_KEY', 'clave-de-prueba');
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('sin clave avisa que la IA no está configurada', async () => {
    vi.stubEnv('GEMINI_API_KEY', '');
    await expect(generarJSON(pedido)).rejects.toMatchObject({ estado: 503, codigo: 'ia-no-configurada' });
  });

  it('manda el esquema y devuelve el JSON parseado', async () => {
    const fetch = vi.fn().mockResolvedValue(respuestaOk('{"titulo":"Web"}'));
    vi.stubGlobal('fetch', fetch);
    await expect(generarJSON(pedido)).resolves.toEqual({ titulo: 'Web' });
    const [url, opciones] = fetch.mock.calls[0];
    expect(url).toMatch(/:generateContent$/);
    expect(opciones.headers['x-goog-api-key']).toBe('clave-de-prueba');
    const cuerpo = JSON.parse(opciones.body);
    expect(cuerpo.generationConfig.responseJsonSchema).toEqual({ type: 'object' });
    expect(cuerpo.systemInstruction.parts[0].text).toBe('reglas');
  });

  it('reintenta una vez si está ocupada', async () => {
    const fetch = vi.fn().mockResolvedValueOnce(respuestaError(429)).mockResolvedValueOnce(respuestaOk('{}'));
    vi.stubGlobal('fetch', fetch);
    await expect(generarJSON(pedido)).resolves.toEqual({});
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it('ocupada dos veces → ia-ocupada', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(respuestaError(429)));
    await expect(generarJSON(pedido)).rejects.toMatchObject({ estado: 503, codigo: 'ia-ocupada' });
  });

  it('si se vence el tiempo no reintenta y avisa que está ocupada', async () => {
    // fetch que nunca responde: solo termina cuando se corta por tiempo.
    const fetch = vi.fn((url, { signal }) => new Promise((_, rechazar) => {
      signal.addEventListener('abort', () => rechazar(signal.reason));
    }));
    vi.stubGlobal('fetch', fetch);
    await expect(generarJSON({ ...pedido, tiempoTotalMs: 50 })).rejects.toMatchObject({ estado: 503, codigo: 'ia-ocupada' });
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it('no reintenta si no queda tiempo suficiente', async () => {
    const fetch = vi.fn().mockResolvedValue(respuestaError(429));
    vi.stubGlobal('fetch', fetch);
    await expect(generarJSON({ ...pedido, tiempoTotalMs: 5000 })).rejects.toMatchObject({ codigo: 'ia-ocupada' });
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it('error de la API → ia-error, sin reintentar', async () => {
    const fetch = vi.fn().mockResolvedValue(respuestaError(400));
    vi.stubGlobal('fetch', fetch);
    await expect(generarJSON(pedido)).rejects.toMatchObject({ estado: 502, codigo: 'ia-error' });
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it('corta si se queda sin espacio o bloquea la respuesta', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(respuestaOk('{"a":', 'MAX_TOKENS')));
    await expect(generarJSON(pedido)).rejects.toMatchObject({ codigo: 'ia-incompleta' });
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(respuestaOk('', 'SAFETY')));
    await expect(generarJSON(pedido)).rejects.toMatchObject({ codigo: 'ia-rechazo' });
  });
});

// La marca «ambiguo» le dice a api/ia-propuesta.js que Gemini pudo haber procesado el pedido,
// así que el uso reservado no se devuelve. No cambia ni el código ni el estado HTTP.
describe('generarJSON: errores ambiguos y confirmados', () => {
  beforeEach(() => {
    vi.stubEnv('GEMINI_API_KEY', 'clave-de-prueba');
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });
  const fallar = async promesa => promesa.then(() => { throw new Error('no falló'); }, e => e);
  const corteDeRed = () => Promise.reject(new TypeError('fetch failed'));

  it('timeout: ambiguo, mismo código y estado', async () => {
    vi.stubGlobal('fetch', vi.fn((url, { signal }) => new Promise((_, rechazar) => {
      signal.addEventListener('abort', () => rechazar(signal.reason));
    })));
    const e = await fallar(generarJSON({ ...pedido, tiempoTotalMs: 50 }));
    expect(e).toMatchObject({ estado: 503, codigo: 'ia-ocupada', ambiguo: true });
  });

  it('corte de red en los dos intentos: ambiguo', async () => {
    const fetch = vi.fn(corteDeRed);
    vi.stubGlobal('fetch', fetch);
    const e = await fallar(generarJSON(pedido));
    expect(e).toMatchObject({ estado: 503, codigo: 'ia-ocupada', ambiguo: true });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it('corte de red y después 503 confirmado: sigue siendo ambiguo', async () => {
    vi.stubGlobal('fetch', vi.fn().mockImplementationOnce(corteDeRed).mockResolvedValueOnce(respuestaError(503)));
    const e = await fallar(generarJSON(pedido));
    expect(e).toMatchObject({ estado: 503, codigo: 'ia-ocupada', ambiguo: true });
  });

  it('corte de red y después respuesta correcta: devuelve el resultado', async () => {
    vi.stubGlobal('fetch', vi.fn().mockImplementationOnce(corteDeRed).mockResolvedValueOnce(respuestaOk('{"ok":1}')));
    await expect(generarJSON(pedido)).resolves.toEqual({ ok: 1 });
  });

  it('respuesta cortada (el cuerpo no se pudo leer): ambiguo', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, status: 200, json: () => Promise.reject(new TypeError('terminated')) }));
    const e = await fallar(generarJSON(pedido));
    expect(e).toMatchObject({ codigo: 'ia-ocupada', ambiguo: true });
  });

  it('errores confirmados: no son ambiguos', async () => {
    const casos = [
      [vi.fn().mockResolvedValue(respuestaError(429)), 'ia-ocupada'],
      [vi.fn().mockResolvedValue(respuestaError(400)), 'ia-error'],
      [vi.fn().mockResolvedValue(respuestaOk('no es json')), 'ia-error'],
      [vi.fn().mockResolvedValue(respuestaOk('{"a":', 'MAX_TOKENS')), 'ia-incompleta'],
      [vi.fn().mockResolvedValue(respuestaOk('', 'SAFETY')), 'ia-rechazo']
    ];
    for (const [fetch, codigo] of casos) {
      vi.stubGlobal('fetch', fetch);
      const e = await fallar(generarJSON(pedido));
      expect(e.codigo).toBe(codigo);
      expect(e.ambiguo).toBeUndefined();
    }
  });
});
