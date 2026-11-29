// Paso 1 del editor: datos de identidad del emisor, logo, foto de perfil, redes y vinculación de portfolio.

import { FOTO_PORTADA, ENCUADRES_IMAGEN } from '../../modelo.js';
import { CamposSeccion } from './CamposSeccion.jsx';

export function SenderStep() {
  return (
    <details className="paso" data-corto="Tus datos">
        <summary className="paso__resumen">
          <span className="paso__num">1</span>
          <span className="paso__titulo">Tus datos</span>
          <span className="paso__desc">Quién presenta la propuesta</span>
        </summary>
        <div className="paso__contenido grilla">
          <label className="campo campo--ancho">
            <span className="campo__etiqueta">Tu nombre o el de tu marca</span>
            <input className="control" type="text" data-campo="emisor.nombre" autoComplete="name" placeholder="Ej.: Estudio Norte" />
          </label>
          <label className="campo campo--ancho">
            <span className="campo__etiqueta">Qué hacés</span>
            <input className="control" type="text" data-campo="emisor.rol" placeholder="Ej.: Diseño y desarrollo web" />
          </label>
          <label className="campo">
            <span className="campo__etiqueta">Email</span>
            <input className="control" type="email" data-campo="emisor.email" autoComplete="email" placeholder="hola@tumarca.com" />
          </label>
          <label className="campo">
            <span className="campo__etiqueta">WhatsApp</span>
            <input className="control" type="tel" data-campo="emisor.telefono" autoComplete="tel" placeholder="+54 9 11 0000-0000" />
          </label>
          <p className="campo__ayuda campo--ancho">Tu cliente acepta la propuesta con un mensaje a tu WhatsApp o a tu email: cargá al menos uno. Para WhatsApp incluí el código de país.</p>
          <label data-solo-propuesta className="campo campo--ancho">
            <span className="campo__etiqueta">Sitio web o portfolio</span>
            <input className="control" type="text" data-campo="emisor.web" placeholder="tumarca.com" />
          </label>
          <label data-solo-propuesta className="campo campo--ancho">
            <span className="campo__etiqueta">Presentación breve</span>
            <textarea className="control" rows="4" data-campo="emisor.presentacion" placeholder="Contale a tu cliente quién sos, cómo trabajás y por qué sos la persona indicada para este proyecto."></textarea>
          </label>
          <CamposSeccion seccion="sobre" titulo="Sección «Sobre mí» en el documento" />
          <CamposSeccion portafolio seccion="sobre" titulo="Sección «Sobre mí» en tu página" textos={['sobre-etiqueta']} />
          <div className="campo">
            <span className="campo__etiqueta">Logo (opcional)</span>
            <div className="logo">
              <img className="logo__vista" id="logo-vista" alt="Logo cargado" hidden />
              <label className="boton boton--secundario boton--chico">
                <span id="logo-texto">Subir logo</span>
                <input className="visualmente-oculto" id="campo-logo" type="file" accept="image/png,image/jpeg,image/svg+xml,image/webp" />
              </label>
              <button type="button" className="boton boton--texto boton--chico" data-accion="quitar-logo" id="logo-quitar" hidden>Quitar</button>
            </div>
            <p className="campo__ayuda">Marca o logotipo para la cabecera.</p>
            <div className="campo" id="logo-escala-wrap" style={{ marginTop: '0.55rem' }}>
              <span className="campo__etiqueta campo__etiqueta--fila">
                <span>Tamaño del logo</span>
                <output className="campo__valor" id="logo-escala-valor" htmlFor="logo-escala-input">100%</output>
              </span>
              <input className="rango-input" type="range" id="logo-escala-input" min="50" max="250" step="5" defaultValue="100" />
            </div>
          </div>
          <div data-solo-propuesta className="campo">
            <span className="campo__etiqueta">Foto de perfil o equipo (opcional)</span>
            <div className="logo">
              <img className="logo__vista logo__vista--avatar" id="foto-emisor-vista" alt="Foto de perfil" hidden />
              <label className="boton boton--secundario boton--chico">
                <span id="foto-emisor-texto">Subir foto</span>
                <input className="visualmente-oculto" id="campo-foto-emisor" type="file" accept="image/png,image/jpeg,image/webp" />
              </label>
              <button type="button" className="boton boton--texto boton--chico" data-accion="quitar-foto-emisor" id="foto-emisor-quitar" hidden>Quitar</button>
            </div>
            <p className="campo__ayuda">Se luce en tu presentación «Sobre mí».</p>
          </div>
          {/* Cómo se ve la foto en el «Sobre mí» del portfolio (solo al editar un portfolio y
              con foto cargada; controlador/formulario.js). Mismas opciones que la portada. */}
          <div className="campo--ancho grilla foto-ajustes" id="foto-emisor-ajustes" data-solo-portafolio hidden>
            <p className="campo__ayuda campo--ancho foto-ajustes__intro">Ajustá cómo se ve tu foto en «Sobre mí». Si es un logo, elegí «Mostrar entera» para que no se corte.</p>
            <label className="campo">
              <span className="campo__etiqueta">Cómo se ve</span>
              <select className="control" data-campo-pf="portafolio.ajusteFotoSobre">
                {Object.entries(FOTO_PORTADA.ajuste).map(([v, n]) => <option key={v} value={v}>{n}</option>)}
              </select>
            </label>
            <label className="campo">
              <span className="campo__etiqueta">Forma del marco</span>
              <select className="control" data-campo-pf="portafolio.formaFotoSobre">
                {Object.entries(FOTO_PORTADA.forma).map(([v, n]) => <option key={v} value={v}>{n}</option>)}
              </select>
            </label>
            <label className="campo">
              <span className="campo__etiqueta">Máscara</span>
              <select className="control" data-campo-pf="portafolio.mascaraFotoSobre">
                {Object.entries(FOTO_PORTADA.mascara).map(([v, n]) => <option key={v} value={v}>{n}</option>)}
              </select>
            </label>
            <label className="campo">
              <span className="campo__etiqueta">Tamaño</span>
              <select className="control" data-campo-pf="portafolio.tamanoFotoSobre">
                {Object.entries(FOTO_PORTADA.tamano).map(([v, n]) => <option key={v} value={v}>{n}</option>)}
              </select>
            </label>
            <label className="campo">
              <span className="campo__etiqueta">Qué parte se ve</span>
              <select className="control" data-campo-pf="portafolio.encuadreFotoSobre">
                {Object.entries(ENCUADRES_IMAGEN).map(([v, o]) => <option key={v} value={v}>{o.nombre}</option>)}
              </select>
            </label>
            <label className="campo" id="foto-emisor-zoom-wrap">
              <span className="campo__etiqueta campo__etiqueta--fila">
                <span>Zoom</span>
                <output className="campo__valor" id="foto-emisor-zoom-val">100%</output>
              </span>
              <input className="rango-input" type="range" min="100" max="250" step="5" data-campo-pf="portafolio.zoomFotoSobre" data-tipo="numero" />
            </label>
          </div>
          <label data-solo-propuesta className="campo">
            <span className="campo__etiqueta">Ubicación / Modalidad (opcional)</span>
            <input className="control" type="text" data-campo="emisor.ubicacion" placeholder="Ej.: Buenos Aires · Remoto" />
          </label>
          <label data-solo-propuesta className="campo">
            <span className="campo__etiqueta">Instagram (opcional)</span>
            <input className="control" type="text" data-campo="emisor.instagram" placeholder="Ej.: @tumarca" />
          </label>
          <label data-solo-propuesta className="campo">
            <span className="campo__etiqueta">LinkedIn (opcional)</span>
            <input className="control" type="text" data-campo="emisor.linkedin" placeholder="linkedin.com/in/tuperfil" />
          </label>
          <label data-solo-propuesta className="campo">
            <span className="campo__etiqueta">Behance / Dribbble / GitHub</span>
            <input className="control" type="text" data-campo="emisor.behance" placeholder="behance.net/tuperfil o github.com/..." />
          </label>
          <div data-solo-propuesta className="campo campo--ancho portafolio-vincular" id="campo-vincular-portafolio">
            <div className="portafolio-vincular__cabecera">
              <span className="campo__etiqueta">Mostrar portfolio en esta propuesta</span>
              <div className="portafolio-vincular__links">
                <button type="button" className="boton boton--texto boton--chico" data-accion="nuevo-portafolio">+ Crear portfolio</button>
                <button type="button" className="boton boton--texto boton--chico" data-accion="ir-portafolios">Mis portfolios</button>
              </div>
            </div>
            <select className="control" id="propuesta-portafolio-select" data-campo="opciones.portafolioId">
              <option value="">No incluir portfolio en esta propuesta</option>
            </select>
            <div className="aviso-campo portafolio-vincular__aviso" id="portafolio-aviso" hidden>
              <span id="portafolio-aviso-texto"></span>
              <button type="button" className="boton boton--texto boton--chico" id="portafolio-aviso-boton" data-accion="actualizar-portafolio-propuesta">Traer los cambios</button>
            </div>
            <CamposSeccion seccion="casos" titulo="Sección del portfolio en la propuesta" />
            <div className="pf-elegir" id="portafolio-proyectos" hidden></div>
            <div className="pf-extra" id="portafolio-extra" hidden>
              <label className="campo campo--ancho">
                <span className="campo__etiqueta">Introducción (opcional)</span>
                <textarea className="control" rows="3" maxLength="800" data-campo="opciones.portafolioIntro" placeholder="Ej.: Estos son proyectos parecidos al tuyo: tiendas que pasaron a vender online con una identidad renovada."></textarea>
              </label>
              <label className="casilla campo--ancho" id="portafolio-galeria-casilla">
                <input type="checkbox" data-campo="opciones.portafolioSinGaleria" data-invertido />
                <span>Sumar también la galería de fotos del portfolio</span>
              </label>
            </div>
            <p className="campo__ayuda">Elegí qué portfolio querés mostrarle a este cliente dentro de la propuesta (por ejemplo, tu portfolio de diseño, de software o de casos conceptuales).</p>
          </div>
        </div>
      </details>
  );
}
