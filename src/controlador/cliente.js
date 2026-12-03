// Vista del cliente: abre la propuesta o el portfolio que le compartieron, por link
// corto (/p/<id>, /portafolio/<id>), leído de la cuenta de quien lo mandó.
// Los links largos de las primeras versiones (#p=…, #f=…, con el contenido comprimido
// dentro del link) ya no se abren: cualquiera podía armar uno a mano, sin cuenta, sin el
// límite del plan y sin la marca de Dealit.

import { $, esc } from '../lib/formato.js';
import {
  ctx,
  AteneaDB,
  RUTA_LINK,
  RUTA_PORTAFOLIO,
  normalizar,
  normalizarPf
} from './contexto.js';
import { renderDocumento, renderPortafolio } from './vista.js';
import { registrarVisita, verificarVueltaDePago } from './aceptar.js';
import { slugDeRuta } from '../slug.js';
import { descripcionPerfil, tituloPerfil } from '../perfiles.js';

const LINK_INCOMPLETO = 'El link llegó incompleto o se cortó al copiarlo. Pedile a quien te lo mandó que lo comparta de nuevo.';
const SIN_CONEXION = 'Hubo un problema al conectar. Revisá tu conexión y recargá la página.';

const errorCliente = (titulo, mensaje, { enlace = null } = {}) => {
  $('#documento').innerHTML = `
    <div class="doc-error">
      <div>
        <h1>${esc(titulo)}</h1>
        <p>${esc(mensaje)}</p>
        ${enlace ? `<p><a class="boton boton--secundario" href="${esc(enlace.href)}">${esc(enlace.texto)}</a></p>` : ''}
      </div>
    </div>`;
};

// Título, descripción, canonical, robots y Open Graph de la página que se está viendo. Los
// buscadores y WhatsApp reciben estas mismas etiquetas desde el servidor (api/vista-previa);
// estas son para quien comparte desde el navegador y para los buscadores que ejecutan JS.
const ponerMeta = (atributo, clave, valor) => {
  let el = document.head.querySelector(`meta[${atributo}="${clave}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(atributo, clave);
    document.head.append(el);
  }
  el.setAttribute('content', valor);
};
const ponerMetadatos = ({ titulo, descripcion = '', url = '', indexable = false }) => {
  document.title = titulo;
  ponerMeta('name', 'robots', indexable ? 'index, follow' : 'noindex');
  if (descripcion) {
    ponerMeta('name', 'description', descripcion);
    ponerMeta('property', 'og:description', descripcion);
  }
  ponerMeta('property', 'og:title', titulo);
  if (url) {
    ponerMeta('property', 'og:url', url);
    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.append(canonical);
    }
    canonical.href = url;
  }
};

const entrarComoCliente = modo => {
  ctx.esCliente = true;
  ctx.modoEditor = modo;
  document.body.classList.add('modo-cliente');
};

const mostrarCliente = datos => {
  ctx.estado = normalizar(datos);
  const { estado } = ctx;
  const destinatario = estado.cliente.empresa.trim() || estado.cliente.nombre.trim();
  document.title = [estado.propuesta.titulo.trim() || 'Propuesta', destinatario ? `para ${destinatario}` : ''].filter(Boolean).join(' ');
  renderDocumento();
};

const mostrarClientePortafolio = datos => {
  ctx.modoEditor = 'portafolio';
  ctx.estadoPortafolio = normalizarPf(datos);
  const { portafolio, emisor } = ctx.estadoPortafolio;
  document.title = [portafolio.titulo.trim() || 'Portfolio', emisor.nombre.trim()].filter(Boolean).join(' · ');
  renderPortafolio();
};

const LINK_VIEJO = 'Este link es de una versión anterior de Dealit y ya no funciona. Pedile a quien te lo mandó que te comparta el link nuevo.';

// Link largo (#p=…, #f=…): ya no se abre.
const iniciarClienteLinkViejo = modo => {
  entrarComoCliente(modo);
  errorCliente(modo === 'portafolio' ? 'Este portfolio ya no está disponible' : 'Esta propuesta ya no está disponible', LINK_VIEJO);
};

// Link corto (/p/<id>): la propuesta se lee de la cuenta de quien la mandó,
// siempre en su última versión, mientras el link esté activo.
const iniciarClienteCorto = async id => {
  entrarComoCliente('propuesta');
  if (!id) {
    errorCliente('No pudimos abrir esta propuesta', LINK_INCOMPLETO);
    return;
  }
  if (!AteneaDB) {
    errorCliente('No pudimos abrir esta propuesta', SIN_CONEXION);
    return;
  }
  try {
    const datos = await AteneaDB.proposals.obtenerPublica(id);
    if (datos) {
      ctx.compartida = { id, aceptacion: datos.aceptacion, marca: datos.marca === true, respuesta: datos.respuesta || null, pago: datos.pago || null, perfil: datos.perfil || null };
      // Aceptada: se muestra la versión que se aceptó, con los opcionales elegidos.
      if (datos.aceptacion) ctx.seleccion = new Set((datos.aceptacion.opcionales || []).map(o => o.id));
      mostrarCliente(datos.aceptacion?.contenido || datos.payload);
      registrarVisita(id);
      verificarVueltaDePago();
    } else errorCliente('Esta propuesta ya no está disponible', 'Puede que el link se haya desactivado. Pedile a quien te la mandó que te comparta uno nuevo.');
  } catch (e) {
    console.error('No se pudo abrir la propuesta compartida:', e);
    errorCliente('No pudimos abrir esta propuesta', SIN_CONEXION);
  }
};

const iniciarClientePortafolioCorto = async id => {
  entrarComoCliente('portafolio');
  if (!id || !AteneaDB?.portfolios) {
    errorCliente('No pudimos abrir este portfolio', 'Revisá el link o tu conexión y recargá la página.');
    return;
  }
  try {
    const datos = await AteneaDB.portfolios.obtenerPublico(id);
    if (datos && datos.payload) {
      ctx.marcaLink = datos.marca === true;
      mostrarClientePortafolio(datos.payload);
    } else {
      errorCliente('Este portfolio ya no está disponible', 'Puede que el link se haya desactivado.');
    }
  } catch {
    errorCliente('No pudimos abrir este portfolio', SIN_CONEXION);
  }
};

const PERFIL_NO_EXISTE = 'Puede que la dirección esté mal escrita o que su dueño la haya despublicado.';

// Página profesional (dealit.com.ar/<slug>): la copia publicada del portfolio, que arma el
// servidor solo con lo que el dueño habilitó (src/perfiles.js).
const iniciarClientePerfil = async slugPedido => {
  entrarComoCliente('portafolio');
  document.body.classList.add('pagina-perfil');
  const slug = slugDeRuta(location.pathname) || slugPedido;
  // Una sola dirección por página: sin mayúsculas ni barra al final.
  if (slug && location.pathname !== `/${slug}`) history.replaceState(null, '', `/${slug}${location.search}${location.hash}`);
  const noExiste = () => {
    ponerMetadatos({ titulo: 'Página no encontrada · Dealit' });
    errorCliente('No encontramos esta página', PERFIL_NO_EXISTE, { enlace: { href: '/inicio', texto: 'Conocé Dealit' } });
  };
  if (!slug || !AteneaDB?.perfiles) {
    noExiste();
    return;
  }
  try {
    const datos = await AteneaDB.perfiles.obtener(slug);
    if (datos?.redirige && slugDeRuta(`/${datos.redirige}`) && datos.redirige !== slug) {
      location.replace(`/${datos.redirige}${location.search}${location.hash}`);
      return;
    }
    if (!datos?.contenido) {
      noExiste();
      return;
    }
    ctx.marcaLink = datos.marca === true;
    mostrarClientePortafolio(datos.contenido);
    ponerMetadatos({
      titulo: tituloPerfil(datos.contenido),
      descripcion: descripcionPerfil(datos.contenido),
      url: `${location.origin}/${slug}`,
      indexable: datos.indexable
    });
  } catch {
    ponerMetadatos({ titulo: 'Dealit' });
    errorCliente('No pudimos abrir esta página', SIN_CONEXION);
  }
};

export const iniciarVistaCliente = tipo => {
  if (tipo === 'perfil') iniciarClientePerfil(slugDeRuta(location.pathname));
  else if (tipo === 'portafolio-corto') iniciarClientePortafolioCorto((location.pathname.match(RUTA_PORTAFOLIO) || [])[1]);
  else if (tipo === 'portafolio-largo') iniciarClienteLinkViejo('portafolio');
  else if (tipo === 'propuesta-corto') iniciarClienteCorto((location.pathname.match(RUTA_LINK) || [])[1]);
  else iniciarClienteLinkViejo('propuesta');
};
