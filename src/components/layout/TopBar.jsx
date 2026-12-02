import { Link } from 'react-router-dom';
import { IconoIA } from '../IconoIA.jsx';
import { SelectorModo } from '../SelectorModo.jsx';
// Barra superior de navegación, selector de secciones, acciones de compartir/PDF y menú hamburguesa.

export function TopBar() {
  return (
    <>
      <header className="barra">
        <div className="barra__marca">
          <Link className="barra__logo" to="/" data-accion="ir-panel" aria-label="Dealit, ir a Mis propuestas">Dealit</Link>
          {/* En el editor: de dónde viene y qué se está editando (controlador/vista-previa.js). */}
          <nav className="barra__migas solo-editor" aria-label="Ubicación">
            <a className="barra__migas-volver solo-cuenta" id="barra-volver" href="/" data-accion="ir-panel">
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3.5L5.5 8l4.5 4.5" /></svg>
              <span id="barra-volver-texto">Mis propuestas</span>
            </a>
            <span className="barra__migas-separador solo-cuenta" aria-hidden="true">/</span>
            <span className="barra__migas-actual" id="barra-documento" aria-current="page"></span>
          </nav>
        </div>
        <nav className="barra__nav solo-inicio" aria-label="Secciones">
          <Link className="barra__nav-link" to="/" data-accion="ir-panel" data-seccion="panel">Propuestas</Link>
          <Link className="barra__nav-link solo-cuenta" to="/resultados" data-accion="ir-resultados" data-seccion="resultados">Resultados</Link>
          <Link className="barra__nav-link" to="/portafolios" data-accion="ir-portafolios" data-seccion="portafolios">Portfolios</Link>
          <Link className="barra__nav-link solo-cuenta" to="/plantillas" data-accion="panel-pestana" data-pestana="plantillas" data-seccion="plantillas">Plantillas</Link>
          {/* Mi cuenta: el avatar de la derecha. */}
        </nav>
        <div className="barra__acciones">
          <button type="button" className="boton boton--secundario boton--ia solo-invitado" data-accion="abrir-ia" title="Armá tu propuesta con IA">
            <span className="boton__extra">Armá tu propuesta con IA</span>
            <IconoIA />
          </button>
          <button type="button" className="boton boton--secundario solo-invitado" data-accion="ingresar">Iniciar sesión</button>
          {/* Deshacer y rehacer del editor (controlador/historial.js pone el atajo en el title). */}
          <div className="barra__historial solo-editor" role="group" aria-label="Historial de cambios">
            <button type="button" className="barra__historial-boton" data-accion="deshacer" aria-label="Deshacer" aria-keyshortcuts="Control+Z Meta+Z" title="Deshacer" disabled>
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5.75 3.5 2.5 6.75 5.75 10" /><path d="M2.75 6.75h6.5a3.75 3.75 0 0 1 0 7.5H7.5" /></svg>
            </button>
            <button type="button" className="barra__historial-boton" data-accion="rehacer" aria-label="Rehacer" aria-keyshortcuts="Control+Y Control+Shift+Z Meta+Shift+Z" title="Rehacer" disabled>
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10.25 3.5 13.5 6.75 10.25 10" /><path d="M13.25 6.75h-6.5a3.75 3.75 0 0 0 0 7.5H8.5" /></svg>
            </button>
          </div>
          {/* Vista previa: el documento a pantalla completa, como lo ve el cliente (controlador/vista-previa.js). */}
          <button type="button" className="barra__ver solo-editor" data-accion="vista-previa" aria-label="Vista previa: verla como tu cliente" title="Vista previa">
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1.6 8.35a.9.9 0 0 1 0-.7C2.75 5.2 5.2 3.5 8 3.5s5.25 1.7 6.4 4.15a.9.9 0 0 1 0 .7C13.25 10.8 10.8 12.5 8 12.5S2.75 10.8 1.6 8.35z" /><circle cx="8" cy="8" r="2.1" /></svg>
            <span className="barra__ver-texto">Vista previa</span>
          </button>
          <button type="button" className="boton boton--secundario barra__pdf solo-editor" data-accion="pdf" title="Descargar PDF">
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2.5v7.5M5 7.5l3 3 3-3M3 12.5h10" /></svg>
            <span className="boton__extra">Descargar</span><span>PDF</span>
          </button>
          {/* «⋯» de la propuesta o el portfolio abierto (computadora; en el celular es la hoja de
              acciones del botón de menú). controlador/desplegables.js */}
          <div className="desplegable barra__mas solo-editor">
            <button type="button" className="barra__mas-boton" data-accion="desplegable" aria-expanded="false" aria-controls="desplegable-documento" aria-haspopup="menu" aria-label="Más acciones" title="Más acciones">
              <svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="3.2" cy="8" r="1.25" /><circle cx="8" cy="8" r="1.25" /><circle cx="12.8" cy="8" r="1.25" /></svg>
            </button>
            <div className="desplegable__panel" id="desplegable-documento" role="menu" hidden>
              <span className="desplegable__titulo" id="menu-grupo-actual">Propuesta actual</span>
              <button type="button" className="boton boton--texto menu__opcion menu__opcion--ia solo-cuenta" id="menu-editar-ia" role="menuitem" data-accion="editar-con-ia">
                <IconoIA />
                <span>Editar con IA</span>
              </button>
              <button type="button" className="boton boton--texto menu__opcion" role="menuitem" data-accion="guardar-version">
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 2.5h7.2l2.3 2.3v8.2a1 1 0 0 1-1 1h-8.5a1 1 0 0 1-1-1v-9.5a1 1 0 0 1 1-1z" /><path d="M5.5 2.5v3.5h5V2.5M5.5 13.5v-4h5v4" /></svg>
                <span>Guardar versión</span>
              </button>
              <button type="button" className="boton boton--texto menu__opcion solo-cuenta" role="menuitem" data-accion="ver-versiones">
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.8 8a5.2 5.2 0 1 0 1.5-3.7M2.5 2.8v2.6h2.6" /><path d="M8 5.3V8l1.9 1.4" /></svg>
                <span>Versiones anteriores</span>
              </button>
            </div>
          </div>
          <button type="button" className="boton boton--primario solo-editor" data-accion="compartir">
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6.8 9.2a3 3 0 0 0 4.3 0l2-2a3 3 0 0 0-4.3-4.3l-.9.9M9.2 6.8a3 3 0 0 0-4.3 0l-2 2a3 3 0 0 0 4.3 4.3l.9-.9" /></svg>
            <span className="boton__extra">Compartir</span><span>link</span>
          </button>
          {/* La cuenta, como en Claude: el avatar abre Mi cuenta, la apariencia y cerrar sesión.
              En el celular va directo a Mi cuenta, que ya tiene todo eso. */}
          <div className="desplegable desplegable--cuenta solo-cuenta">
            <button type="button" className="barra__avatar" id="barra-avatar" data-accion="menu-cuenta" aria-expanded="false" aria-controls="desplegable-cuenta" aria-haspopup="menu" aria-label="Tu cuenta" title="Tu cuenta"></button>
            <div className="desplegable__panel" id="desplegable-cuenta" role="menu" hidden>
              <span className="desplegable__usuario menu__usuario" id="menu-usuario"></span>
              <button type="button" className="boton boton--texto menu__opcion" role="menuitem" data-accion="ir-cuenta" data-seccion="cuenta">
                <svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.25" /><circle cx="8" cy="6.6" r="2.1" /><path d="M4.1 12.85a4.4 4.4 0 0 1 7.8 0" /></svg>
                <span>Mi cuenta</span>
              </button>
              <div className="desplegable__ajuste">
                <span className="desplegable__ajuste-titulo" aria-hidden="true">Apariencia</span>
                <SelectorModo compacto />
              </div>
              <button type="button" className="boton boton--texto menu__opcion menu__opcion--salir" role="menuitem" data-accion="cerrar-sesion">
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 2.5H3.8A1.3 1.3 0 0 0 2.5 3.8v8.4a1.3 1.3 0 0 0 1.3 1.3H6M10.5 5.2L13.5 8l-3 2.8M6.5 8h7" /></svg>
                <span>Cerrar sesión</span>
              </button>
            </div>
          </div>
          <div className="menu" id="menu">
            <button type="button" className="boton boton--secundario menu__alternar" data-accion="menu" aria-expanded="false" aria-controls="menu-panel" aria-label="Abrir menú principal">
              <svg className="menu__icono-lista" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 4h11M2.5 8h11M2.5 12h11" /></svg>
              <svg className="menu__icono-acciones" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3.2" cy="8" r="1.25" /><circle cx="8" cy="8" r="1.25" /><circle cx="12.8" cy="8" r="1.25" /></svg>
              <span className="menu__alternar-texto">Menú</span>
            </button>
            <div className="menu__velo" id="menu-velo" data-accion="cerrar-menu" hidden></div>
            <aside className="menu__panel" id="menu-panel" aria-label="Menú principal" hidden>
              <div className="menu__cabecera">
                <div className="menu__identidad">
                  <span className="menu__marca">Dealit</span>
                </div>
                <button type="button" className="icono-boton menu__cerrar" data-accion="cerrar-menu" aria-label="Cerrar menú">
                  <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 4.5l7 7M11.5 4.5l-7 7" /></svg>
                </button>
              </div>
              {/* Solo navegar y crear: las acciones de la propuesta van en el «⋯» de la barra y la
                  cuenta (Mi cuenta, apariencia, cerrar sesión) en el avatar. */}
              <div className="menu__cuerpo">
                <div className="menu__grupo">
                  <span className="menu__grupo-titulo">Secciones</span>
                  <button type="button" className="boton boton--texto menu__opcion" data-accion="ir-panel" data-seccion="panel">
                    <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M9.5 2H4.5A1.5 1.5 0 0 0 3 3.5v9A1.5 1.5 0 0 0 4.5 14h7a1.5 1.5 0 0 0 1.5-1.5V5.5z" /><path d="M9.5 2v3.5H13M5.75 8.75h4.5M5.75 11.25h3" /></svg>
                    <span>Propuestas</span>
                  </button>
                  <button type="button" className="boton boton--texto menu__opcion solo-cuenta" data-accion="panel-pestana" data-pestana="clientes" data-seccion="clientes">
                    <svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="6" cy="5.75" r="2.25" /><path d="M2 13.25a4 4 0 0 1 8 0" /><path d="M10.25 3.6a2.25 2.25 0 0 1 0 4.3M11.5 9.6a4 4 0 0 1 2.5 3.65" /></svg>
                    <span>Clientes</span>
                  </button>
                  <button type="button" className="boton boton--texto menu__opcion solo-cuenta" data-accion="ir-resultados" data-seccion="resultados">
                    <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.25 2.25v10A1.5 1.5 0 0 0 3.75 13.75h10" /><path d="M5 10.25l2.5-3 2 2 3.75-4.5" /><path d="M10.75 4.75h2.5v2.5" /></svg>
                    <span>Resultados</span>
                  </button>
                  <button type="button" className="boton boton--texto menu__opcion" data-accion="ir-portafolios" data-seccion="portafolios">
                    <svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2" y="4.75" width="12" height="9" rx="1.75" /><path d="M5.75 4.75v-1A1.5 1.5 0 0 1 7.25 2.25h1.5a1.5 1.5 0 0 1 1.5 1.5v1M2 9h12M7 9v1.25h2V9" /></svg>
                    <span>Portfolios</span>
                  </button>
                  <button type="button" className="boton boton--texto menu__opcion solo-cuenta" data-accion="panel-pestana" data-pestana="plantillas" data-seccion="plantillas">
                    <svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2.25" y="2.25" width="4.75" height="4.75" rx="1" /><rect x="9" y="2.25" width="4.75" height="4.75" rx="1" /><rect x="2.25" y="9" width="4.75" height="4.75" rx="1" /><rect x="9" y="9" width="4.75" height="4.75" rx="1" /></svg>
                    <span>Plantillas</span>
                  </button>
                </div>
                <div className="menu__grupo">
                  <span className="menu__grupo-titulo">Crear nuevo</span>
                  <button type="button" className="boton boton--texto menu__opcion menu__opcion--ia" data-accion="abrir-ia">
                    <span>Armá tu propuesta con IA</span>
                    <IconoIA />
                  </button>
                  <button type="button" className="boton boton--texto menu__opcion" data-accion="nueva">
                    <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3.5v9M3.5 8h9" /></svg>
                    <span>Nueva propuesta</span>
                  </button>
                  <button type="button" className="boton boton--texto menu__opcion" data-accion="nuevo-portafolio">
                    <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3.5v9M3.5 8h9" /></svg>
                    <span>Nuevo portfolio</span>
                  </button>
                </div>
              </div>
              {/* Sin cuenta no hay avatar: la apariencia se elige acá. */}
              <div className="menu__grupo menu__grupo--ajustes">
                <span className="menu__ajuste-titulo" aria-hidden="true">Apariencia</span>
                <SelectorModo compacto />
              </div>
            </aside>
          </div>
        </div>
      </header>

    </>
  );
}
