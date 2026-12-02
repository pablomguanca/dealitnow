// Arranque de la app del dueño: conecta cada módulo con la interfaz ya renderizada por
// React y decide qué mostrar (panel, editor o editor sin cuenta). Los links de cliente
// arrancan por iniciar-cliente.js (ver src/main.jsx).

import { AteneaDB, AteneaDBError } from '../firebase.js';
import { usarBase, PREFIJO, PREFIJO_PORTAFOLIO } from './contexto.js';
import { instalarAcciones } from './acciones.js';
import { instalarNavegacion } from './navegacion.js';
import { instalarDesplegables } from './desplegables.js';
import { instalarLateral } from './lateral.js';
import { instalarHoja } from './hoja.js';
import { instalarTocarDocumento } from './tocar-documento.js';
import { instalarGestos } from './gestos.js';
import { instalarNativo } from '../nativo.js';
import { instalarBienvenida } from './bienvenida.js';
import { instalarGuia } from './guia.js';
import { instalarArranque } from './arranque.js';
import { instalarCobro } from './cobro.js';
import { instalarVista } from './vista.js';
import { instalarVideos } from './video.js';
import { instalarCarruseles } from './carrusel.js';
import { instalarGuardado } from './guardado.js';
import { instalarFormulario } from './formulario.js';
import { instalarHistorial } from './historial.js';
import { instalarDiseno } from './diseno.js';
import { instalarExplorador } from './explorador-plantillas.js';
import { instalarSubidas } from './subidas.js';
import { instalarVersiones } from './versiones.js';
import { instalarDocumento } from './documento.js';
import { instalarVistaPrevia } from './vista-previa.js';
import { instalarSecciones } from './secciones.js';
import { instalarCompartir } from './compartir.js';
import { instalarAceptar } from './aceptar.js';
import { instalarPropuestas } from './propuestas.js';
import { instalarGaleriaPlantillas } from './galeria-plantillas.js';
import { instalarGaleriaPortafolios } from './galeria-portafolios.js';
import { instalarPortafolios } from './portafolios.js';
import { instalarCuenta } from './cuenta.js';
import { instalarPlan } from './plan.js';
import { instalarPush } from './push.js';
import { instalarResultados } from './resultados.js';
import { instalarIA } from './ia.js';
import { instalarSesion, arrancarSesion } from './sesion.js';
import { resolverAccionEmail, avisarAccionEmail } from './accion-email.js';

export { registrarNavegadorReact } from './navegacion.js';

let controladorIniciado = false;

export const inicializarControladorDealit = () => {
  if (controladorIniciado) return;
  controladorIniciado = true;
  usarBase(AteneaDB, AteneaDBError);

  // El orden importa solo entre oyentes del mismo evento: la navegación cierra el
  // menú antes de que se despache la acción del clic.
  instalarGuardado();
  instalarDiseno();
  instalarExplorador();
  instalarFormulario();
  instalarHistorial();
  instalarSubidas();
  instalarVersiones();
  instalarDocumento();
  instalarResultados();
  instalarIA();
  instalarCompartir();
  instalarAceptar();
  instalarNavegacion();
  instalarDesplegables();
  instalarLateral();
  instalarHoja();
  instalarTocarDocumento();
  instalarGestos();
  instalarVista();
  instalarVistaPrevia();
  instalarSecciones();
  instalarVideos();
  instalarCarruseles();
  instalarAcciones();
  instalarPropuestas();
  instalarGaleriaPlantillas();
  instalarGaleriaPortafolios();
  instalarPortafolios();
  instalarCuenta();
  instalarPlan();
  instalarPush();
  instalarBienvenida();
  instalarGuia();
  instalarArranque();
  instalarCobro();
  instalarSesion();
  instalarNativo();

  if (!AteneaDB) document.body.classList.remove('auth-cargando');
  // Si se llega desde el link de verificación del email (/accion), primero se resuelve eso.
  resolverAccionEmail().then(seguir => {
    if (!seguir) return;
    arrancarSesion();
    avisarAccionEmail();
  });

  // Si pegan un link largo de cliente en esta pestaña, se recarga para abrirlo como cliente.
  window.addEventListener('hashchange', () => {
    if (location.hash.startsWith(PREFIJO) || location.hash.startsWith(PREFIJO_PORTAFOLIO)) location.reload();
  });
};
