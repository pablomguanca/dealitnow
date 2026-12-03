// Utilidades HTTP compartidas por las funciones de /api.

export const responder = (res, estado, cuerpo) => {
  res.setHeader('Cache-Control', 'no-store');
  if (cuerpo === undefined) return res.status(estado).end();
  return res.status(estado).json(cuerpo);
};

// Acepta solo POST con JSON. Devuelve el cuerpo, o null si ya respondió con un error.
export const leerPost = (req, res) => {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    responder(res, 405, { error: 'metodo-no-permitido' });
    return null;
  }
  if (!String(req.headers?.['content-type'] || '').includes('application/json')) {
    responder(res, 415, { error: 'se-espera-json' });
    return null;
  }
  const cuerpo = req.body;
  if (!cuerpo || typeof cuerpo !== 'object' || Array.isArray(cuerpo)) {
    responder(res, 400, { error: 'cuerpo-invalido' });
    return null;
  }
  return cuerpo;
};

// Un error con estado HTTP para cortar una transacción y responder ese estado.
export class ErrorHttp extends Error {
  // detalle (opcional): un dato para el mensaje de la app, por ejemplo qué portfolio está activo.
  constructor(estado, codigo, detalle) {
    super(codigo);
    this.estado = estado;
    this.codigo = codigo;
    this.detalle = detalle;
  }
}

export const fallar = (res, e) => {
  // Límite de frecuencia (api/_lib/limite-frecuencia.js): los segundos a esperar van también
  // en Retry-After.
  if (e instanceof ErrorHttp && e.estado === 429 && /^\d+$/.test(String(e.detalle || ''))) res.setHeader('Retry-After', String(e.detalle));
  if (e instanceof ErrorHttp) return responder(res, e.estado, { error: e.codigo, ...(e.detalle ? { detalle: e.detalle } : {}) });
  console.error(e);
  return responder(res, 500, { error: 'error-interno' });
};
