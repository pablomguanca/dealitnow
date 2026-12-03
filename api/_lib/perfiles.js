// Página profesional (dealit.com.ar/<slug>): lo que hace el servidor. Lo usa api/activar con
// { tipo: 'perfil', accion }. Reglas compartidas en src/slug.js y src/perfiles.js.
//
// perfiles/{slug} (solo lo escribe el servidor; cualquiera lo lee si `publico`):
//   userId, portafolioId, publico, indexable (que la indexen los buscadores), enPropuestas (el
//   link va en las propuestas que comparte), marca (Gratis), contenido (la copia publicada del
//   portfolio, src/perfiles.js), publicadoEn, creado, actualizado.
//   Una dirección vieja, después de cambiarla: { userId, redirige: '<nueva>', publico: true }.
// Una sola página por cuenta (la que no tiene `redirige`). Una dirección tomada no se libera
// al cambiarla: queda llevando a la nueva (hasta MAX_REDIRECCIONES), para que los links ya
// compartidos sigan andando y nadie más la use para hacerse pasar por el dueño.
import { ID_PROPUESTA } from '../../src/aceptacion.js';
import { usosPro } from '../../src/planes.js';
import { MAX_REDIRECCIONES, contenidoPublico } from '../../src/perfiles.js';
import { sugerirSlugs, validarSlug } from '../../src/slug.js';
import { ErrorHttp } from './http.js';

const fechaISO = v => {
  const d = v?.toDate ? v.toDate() : v instanceof Date ? v : null;
  return d && !Number.isNaN(d.getTime()) ? d.toISOString() : null;
};
const milis = v => (v?.toMillis ? v.toMillis() : v instanceof Date ? v.getTime() : 0);

// Lo que la app del dueño sabe de su página.
const resumen = snap => {
  const d = snap.data();
  return {
    slug: snap.id,
    portafolioId: d.portafolioId || '',
    publico: d.publico === true,
    indexable: d.indexable !== false,
    enPropuestas: d.enPropuestas !== false,
    marca: d.marca === true,
    publicadoEn: fechaISO(d.publicadoEn)
  };
};

export const crearPerfiles = ({ db, marcaTiempo }) => {
  const coleccion = () => db().collection('perfiles');

  // Las direcciones de la cuenta: la página (sin `redirige`) y las viejas.
  const propios = async uid => (await coleccion().where('userId', '==', uid).get())
    .docs.filter(s => s.exists && s.get('userId') === uid);
  const principalDe = docs => docs.find(s => !s.get('redirige')) || null;

  // La dirección para las propuestas que comparte (api/activar), o null.
  const slugParaPropuestas = async uid => {
    const p = principalDe(await propios(uid));
    return p && p.get('publico') === true && p.get('enPropuestas') !== false ? p.id : null;
  };

  // Escribe (o saca) el link de la página en las propuestas con el link activo.
  const marcarPropuestas = async (uid, slug) => {
    try {
      const snap = await db().collection('proposals').where('userId', '==', uid).where('publico', '==', true).get();
      await Promise.all(snap.docs
        .filter(d => d.get('userId') === uid && d.get('publico') === true && (d.get('perfil') || null) !== slug)
        .slice(0, 300)
        .map(d => d.ref.update({ perfil: slug })));
    } catch (e) {
      console.error('No se pudo actualizar el link de la página en las propuestas:', e?.message);
    }
  };

  const estado = async uid => {
    const p = principalDe(await propios(uid));
    return { perfil: p ? resumen(p) : null };
  };

  const disponible = async (uid, slug) => {
    const motivo = validarSlug(slug);
    if (motivo) return { disponible: false, motivo };
    const libre = async s => {
      const snap = await coleccion().doc(s).get();
      return !snap.exists || snap.get('userId') === uid;
    };
    if (await libre(slug)) return { disponible: true };
    const opciones = sugerirSlugs(slug);
    const libres = (await Promise.all(opciones.map(async s => ((await libre(s)) ? s : null)))).filter(Boolean);
    return { disponible: false, motivo: 'ocupada', sugerencias: libres.slice(0, 3) };
  };

  const publicar = async ({ uid, pro, slug, portafolioId, indexable = true, enPropuestas = true }) => {
    const motivo = validarSlug(slug);
    if (motivo) throw new ErrorHttp(400, 'slug-invalido', motivo);
    if (typeof portafolioId !== 'string' || !ID_PROPUESTA.test(portafolioId)) throw new ErrorHttp(400, 'id-invalido');
    const anteriores = await propios(uid);
    const refNueva = coleccion().doc(slug);
    const refPf = db().collection('portfolios').doc(portafolioId);

    const resultado = await db().runTransaction(async tx => {
      const [snapNueva, snapPf] = [await tx.get(refNueva), await tx.get(refPf)];
      if (snapNueva.exists && snapNueva.get('userId') !== uid) throw new ErrorHttp(409, 'slug-ocupado', 'ocupada');
      const pf = snapPf.exists ? snapPf.data() : null;
      if (!pf) throw new ErrorHttp(404, 'no-existe');
      if (pf.userId !== uid) throw new ErrorHttp(403, 'ajena');
      if (!pro && usosPro(pf.payload, { esPortafolio: true }).length) throw new ErrorHttp(403, 'diseno-pro');

      const ahora = marcaTiempo();
      const datos = {
        userId: uid,
        portafolioId,
        publico: true,
        indexable: indexable !== false,
        enPropuestas: enPropuestas !== false,
        marca: !pro,
        contenido: contenidoPublico(pf.payload),
        publicadoEn: ahora,
        actualizado: ahora,
        creado: snapNueva.exists ? (snapNueva.get('creado') || ahora) : ahora
      };
      tx.set(refNueva, datos);

      // Cambió de dirección: la anterior y las viejas llevan a la nueva; las de más se liberan.
      const viejas = anteriores.filter(s => s.id !== slug);
      const principal = principalDe(viejas);
      // `desde`: cuándo dejó de ser la página (se conserva, para saber cuál es la más vieja).
      const redirecciones = viejas
        .map(s => ({ ref: s.ref, desde: s === principal ? ahora : (s.get('desde') || ahora), orden: s === principal ? Infinity : milis(s.get('desde')) }))
        .sort((a, b) => b.orden - a.orden);
      redirecciones.forEach(({ ref, desde }, i) => {
        if (i < MAX_REDIRECCIONES) tx.set(ref, { userId: uid, redirige: slug, publico: true, desde, actualizado: ahora });
        else tx.delete(ref);
      });
      return { perfil: { ...resumen({ id: slug, data: () => datos }), publicadoEn: new Date().toISOString() } };
    });
    await marcarPropuestas(uid, resultado.perfil.enPropuestas ? slug : null);
    return resultado;
  };

  const despublicar = async uid => {
    const p = principalDe(await propios(uid));
    if (!p) return { perfil: null };
    const { contenido, ...resto } = p.data();
    const datos = { ...resto, publico: false, actualizado: marcaTiempo() };
    await p.ref.set(datos);
    await marcarPropuestas(uid, null);
    return { perfil: resumen({ id: p.id, data: () => datos }) };
  };

  // Al borrar la cuenta: se liberan todas sus direcciones.
  const borrar = async uid => {
    const docs = await propios(uid);
    await Promise.all(docs.map(s => s.ref.delete()));
    return { borrados: docs.length };
  };

  return { estado, disponible, publicar, despublicar, borrar, slugParaPropuestas };
};
