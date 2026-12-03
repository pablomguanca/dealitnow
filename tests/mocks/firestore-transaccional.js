// Firestore en memoria para los tests del servidor, con transacciones que se comportan como
// las de verdad frente a la concurrencia: cada documento tiene una versión; cada `get` cede el
// turno (así las transacciones simultáneas se intercalan); al confirmar, si algún documento
// leído cambió desde la lectura, la transacción se descarta y se vuelve a ejecutar, hasta
// `intentos` veces (5, como Firebase Admin). Las escrituras de una transacción se aplican todas
// juntas o ninguna. Un mock que corriera las transacciones una detrás de otra no detectaría la
// carrera de leer y después escribir.
//
// Firestore real (Admin) usa bloqueos en lugar de reintentos optimistas, pero el resultado que
// se prueba es el mismo: las transacciones quedan en serie y ninguna escribe sobre una lectura
// vieja.

const esObjeto = v => v !== null && typeof v === 'object' && !Array.isArray(v) && !(v instanceof Date);

// set(…, { merge: true }): mezcla los mapas anidados campo por campo, como Firestore.
const mezclar = (base, valor) => {
  const r = { ...base };
  for (const [k, v] of Object.entries(valor)) r[k] = esObjeto(v) && esObjeto(r[k]) ? mezclar(r[k], v) : v;
  return r;
};

export const ceder = () => new Promise(listo => setTimeout(listo, 0));

export const crearFirestore = ({ docs = {}, intentos = 5 } = {}) => {
  const store = new Map(); // ruta → { datos, version }
  for (const [ruta, datos] of Object.entries(docs)) store.set(ruta, { datos: structuredClone(datos), version: 1 });

  // Para simular fallas: fallarTransaccion(n) tira antes de guardar la transacción n (nada se
  // aplica); fallarDespuesDeGuardar(n) la guarda y después tira (el cliente no sabe que se guardó).
  const control = { transacciones: 0, conflictos: 0, fallarTransaccion: null, fallarDespuesDeGuardar: null };

  const version = ruta => store.get(ruta)?.version ?? 0;
  const snap = ruta => {
    const e = store.get(ruta);
    return {
      exists: !!e,
      id: ruta.split('/').at(-1),
      ref: documento(ruta),
      data: () => (e ? structuredClone(e.datos) : undefined),
      get: campo => e?.datos?.[campo]
    };
  };
  const escribir = (ruta, valor, opciones = {}) => {
    const actual = store.get(ruta);
    const datos = opciones.merge && actual ? mezclar(actual.datos, valor) : structuredClone(valor);
    store.set(ruta, { datos, version: version(ruta) + 1 });
  };
  const actualizar = (ruta, valor) => {
    const actual = store.get(ruta);
    if (!actual) throw Object.assign(new Error(`No existe ${ruta}`), { code: 5 });
    store.set(ruta, { datos: { ...actual.datos, ...structuredClone(valor) }, version: actual.version + 1 });
  };

  const docsDe = ruta => [...store.keys()]
    .filter(r => r.startsWith(`${ruta}/`) && !r.slice(ruta.length + 1).includes('/'))
    .map(snap);

  // where('campo', '==', valor) filtra (los demás operadores no se usan en los tests).
  const coleccion = ruta => {
    const armar = (filtros = []) => {
      const consulta = {
        where: (campo, op, valor) => armar([...filtros, op === '==' ? d => d.get(campo) === valor : () => true]),
        orderBy: () => consulta,
        limit: () => consulta,
        get: async () => { await ceder(); return { docs: docsDe(ruta).filter(d => filtros.every(f => f(d))) }; }
      };
      return consulta;
    };
    return { ...armar(), doc: id => documento(`${ruta}/${id}`) };
  };
  const documento = ruta => ({
    ruta,
    id: ruta.split('/').at(-1),
    collection: nombre => coleccion(`${ruta}/${nombre}`),
    get: async () => { await ceder(); return snap(ruta); },
    set: async (valor, opciones) => { await ceder(); escribir(ruta, valor, opciones); },
    update: async valor => { await ceder(); actualizar(ruta, valor); },
    delete: async () => { await ceder(); store.delete(ruta); }
  });

  const runTransaction = async fn => {
    const n = ++control.transacciones;
    for (let intento = 1; intento <= intentos; intento++) {
      const lecturas = new Map();
      const escrituras = [];
      const tx = {
        get: async ref => {
          await ceder();
          if (!lecturas.has(ref.ruta)) lecturas.set(ref.ruta, version(ref.ruta));
          return snap(ref.ruta);
        },
        set: (ref, valor, opciones) => { escrituras.push(() => escribir(ref.ruta, valor, opciones)); },
        update: (ref, valor) => { escrituras.push(() => actualizar(ref.ruta, valor)); },
        delete: ref => { escrituras.push(() => store.delete(ref.ruta)); }
      };
      const resultado = await fn(tx);
      await ceder();
      if (control.fallarTransaccion?.(n)) throw new Error('Falla simulada de Firestore');
      // Desde acá hasta aplicar las escrituras no hay await: la confirmación es atómica.
      if ([...lecturas].some(([ruta, v]) => version(ruta) !== v)) {
        control.conflictos += 1;
        continue;
      }
      escrituras.forEach(aplicar => aplicar());
      if (control.fallarDespuesDeGuardar?.(n)) throw new Error('Falla simulada después de guardar');
      return resultado;
    }
    throw Object.assign(new Error('Transacción abortada: demasiada contención'), { code: 10 });
  };

  const db = { collection: nombre => coleccion(nombre), runTransaction };
  return {
    db: () => db,
    control,
    // Datos de un documento (o undefined) y los documentos de una colección como { id: datos }.
    leer: ruta => (store.has(ruta) ? structuredClone(store.get(ruta).datos) : undefined),
    coleccion: ruta => Object.fromEntries(docsDe(ruta).map(s => [s.id, s.data()]))
  };
};
