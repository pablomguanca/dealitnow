// Límite de frecuencia compartido entre todas las instancias de las funciones: los contadores
// viven en Firestore (limites/{hash}), no en memoria. Reglas y ventanas en src/limites.js.
//
// Cada pedido lee y suma sus contadores en UNA transacción: dos pedidos simultáneos no pueden
// pasar los dos con el último lugar de la ventana. Si se llenó alguno, el pedido no suma nada.
// Cada contador guarda `n` y `expira` (fin de su ventana): con una política TTL de Firestore
// sobre `expira`, los viejos se borran solos (sin ella, quedan pero no molestan).
//
// Variables (opcionales): LIMITES_SAL, la sal del hash de la IP (sin ella no hay límite por IP,
// para no guardar un hash de IP fácil de revertir); LIMITES_MODO=registrar cuenta y avisa en el
// log pero deja pasar (para medir antes de aplicar). Por defecto, «aplicar».
import { createHash } from 'node:crypto';
import { EN_PRUEBA, contadoresDe, evaluar } from '../../src/limites.js';
import { ErrorHttp } from './http.js';

const hash = texto => createHash('sha256').update(texto).digest('hex');

// recurso: el id de la propuesta, para las reglas por propuesta. siFalla: el error que se
// responde si Firestore no contesta (null = dejar pasar). Para la IA conviene cortar: es lo que
// cuesta; en los endpoints públicos, dejar pasar: nunca se le corta el link a un cliente por
// una falla nuestra. Los endpoints de EN_PRUEBA (src/limites.js) solo registran.
export const crearLimitador = ({ db, entorno = process.env, ahora = () => Date.now(), enPrueba = EN_PRUEBA }) =>
  async ({ endpoint, uid = null, ip = '', recurso = null, siFalla = new ErrorHttp(503, 'ia-ocupada') }) => {
    const sal = entorno.LIMITES_SAL || '';
    const modo = entorno.LIMITES_MODO === 'registrar' || enPrueba.has(endpoint) ? 'registrar' : 'aplicar';
    const momento = ahora();
    const ipHash = sal && ip ? hash(`${sal}|${ip}`) : null;
    const contadores = contadoresDe({ endpoint, uid, ipHash, recurso, ahora: momento });
    if (!contadores.length) return { pasa: true };
    const refs = contadores.map(c => db().collection('limites').doc(hash(c.clave)));

    let resultado;
    try {
      resultado = await db().runTransaction(async tx => {
        const usados = [];
        for (const ref of refs) {
          const snap = await tx.get(ref);
          usados.push(snap.exists ? Number(snap.data().n) || 0 : 0);
        }
        const r = evaluar(contadores, usados, momento);
        if (r.pasa || modo === 'registrar') {
          refs.forEach((ref, i) => tx.set(ref, { n: usados[i] + 1, expira: new Date(contadores[i].hasta) }));
        }
        return r;
      });
    } catch (e) {
      console.error('No se pudo verificar el límite de frecuencia:', endpoint, e?.message);
      if (siFalla) throw siFalla;
      return { pasa: true };
    }

    if (!resultado.pasa) {
      console.warn('Límite de frecuencia alcanzado:', JSON.stringify({ endpoint, uid, ip: !!ipHash, modo, esperar: resultado.esperar }));
      if (modo === 'aplicar') throw new ErrorHttp(429, 'muy-seguido', String(resultado.esperar));
    }
    return resultado;
  };
