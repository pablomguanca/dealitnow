// Lateral de la app del dueño (computadora, con cuenta): todo lo que no es el documento en un
// solo costado, como en Claude o Gemini. Arriba la marca y el botón para achicarlo, después
// «+ Nueva» y las secciones, y abajo, fija, la cuenta (abre Mi cuenta, apariencia y cerrar
// sesión). En el panel va ancho o angosto (lo elige el dueño); en el editor, siempre angosto,
// con el editor al lado. En el celular no está: ahí están la barra de pestañas y la hoja.
// Estilos en _lateral.scss; lógica en controlador/lateral.js y controlador/desplegables.js.

import { Link } from 'react-router-dom';
import { SelectorModo } from '../SelectorModo.jsx';

const Item = ({ to, accion, seccion, pestana, titulo, children }) => (
  <Link className="lateral__item" to={to} data-accion={accion} data-seccion={seccion} data-pestana={pestana} title={titulo}>
    {children}
    <span className="lateral__texto">{titulo}</span>
  </Link>
);

export function Lateral() {
  return (
    <aside className="lateral solo-cuenta" id="lateral" aria-label="Navegación">
      <div className="lateral__cabecera">
        <Link className="lateral__marca" to="/" data-accion="ir-panel" aria-label="Dealit, ir a Mis propuestas">
          <img className="lateral__logo" src="/iconos/icono-192.png" alt="" width="30" height="30" />
          <span className="lateral__marca-completa">Dealit</span>
        </Link>
        <button type="button" className="lateral__alternar" id="alternar-lateral" data-accion="alternar-lateral" aria-expanded="true" aria-controls="lateral" aria-label="Achicar el lateral" title="Achicar el lateral">
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <rect x="1.75" y="2.75" width="12.5" height="10.5" rx="2.25" />
            <path d="M6.25 2.75v10.5" />
          </svg>
        </button>
      </div>

      <button type="button" className="lateral__nueva" data-accion="crear-nuevo" title="Nueva propuesta o portfolio">
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3.5v9M3.5 8h9" /></svg>
        <span className="lateral__texto">Nueva</span>
      </button>

      <nav className="lateral__nav" aria-label="Secciones">
        <Item to="/" accion="ir-panel" seccion="panel" titulo="Propuestas">
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M9.5 2H4.5A1.5 1.5 0 0 0 3 3.5v9A1.5 1.5 0 0 0 4.5 14h7a1.5 1.5 0 0 0 1.5-1.5V5.5z" /><path d="M9.5 2v3.5H13M5.75 8.75h4.5M5.75 11.25h3" /></svg>
        </Item>
        <Item to="/clientes" accion="panel-pestana" seccion="clientes" pestana="clientes" titulo="Clientes">
          <svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="6" cy="5.75" r="2.25" /><path d="M2 13.25a4 4 0 0 1 8 0" /><path d="M10.25 3.6a2.25 2.25 0 0 1 0 4.3M11.5 9.6a4 4 0 0 1 2.5 3.65" /></svg>
        </Item>
        <Item to="/resultados" accion="ir-resultados" seccion="resultados" titulo="Resultados">
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.25 2.25v10A1.5 1.5 0 0 0 3.75 13.75h10" /><path d="M5 10.25l2.5-3 2 2 3.75-4.5" /><path d="M10.75 4.75h2.5v2.5" /></svg>
        </Item>
        <Item to="/portafolios" accion="ir-portafolios" seccion="portafolios" titulo="Portfolios">
          <svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2" y="4.75" width="12" height="9" rx="1.75" /><path d="M5.75 4.75v-1A1.5 1.5 0 0 1 7.25 2.25h1.5a1.5 1.5 0 0 1 1.5 1.5v1M2 9h12M7 9v1.25h2V9" /></svg>
        </Item>
        <Item to="/plantillas" accion="panel-pestana" seccion="plantillas" pestana="plantillas" titulo="Plantillas">
          <svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2.25" y="2.25" width="4.75" height="4.75" rx="1" /><rect x="9" y="2.25" width="4.75" height="4.75" rx="1" /><rect x="2.25" y="9" width="4.75" height="4.75" rx="1" /><rect x="9" y="9" width="4.75" height="4.75" rx="1" /></svg>
        </Item>
      </nav>

      {/* La cuenta, fija abajo: se abre hacia arriba (controlador/desplegables.js). */}
      <div className="lateral__pie desplegable desplegable--arriba">
        <button type="button" className="lateral__cuenta" data-accion="menu-cuenta" aria-expanded="false" aria-controls="desplegable-cuenta" aria-haspopup="menu" title="Tu cuenta">
          <span className="barra__avatar" id="barra-avatar" aria-hidden="true"></span>
          <span className="lateral__texto lateral__nombre menu__usuario" id="menu-usuario"></span>
          <svg className="lateral__texto lateral__flecha" viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 10 8 6.5l3.5 3.5" /></svg>
        </button>
        <div className="desplegable__panel" id="desplegable-cuenta" role="menu" hidden>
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
    </aside>
  );
}
