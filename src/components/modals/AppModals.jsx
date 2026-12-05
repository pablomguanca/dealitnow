// Diálogos modales (confirmación, compartir, aceptar propuesta, eliminar cuenta, visor Lightbox), notificaciones y plantillas de listas dinámicas.

import { DialogoAceptar, DialogoResponder, DialogoConfirmacion, Aviso, VisorLightbox } from './ModalesComunes.jsx';
import { DialogoIA } from './DialogoIA.jsx';

const TPL_CONTROLES = `<button type="button" class="icono-boton" data-accion="subir"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 10l4-4 4 4"/></svg></button>
  <button type="button" class="icono-boton" data-accion="bajar"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 6l4 4 4-4"/></svg></button>
  <button type="button" class="icono-boton" data-accion="quitar"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 4.5l7 7M11.5 4.5l-7 7"/></svg></button>`;
const TPL_OBJETIVOS = `<div class="item item--fila">
    <label class="campo">
      <span class="visualmente-oculto">Objetivo</span>
      <input class="control" type="text" data-item="texto" placeholder="Ej.: Recibir más consultas desde el sitio">
    </label>
    <div class="item__controles" data-controles></div>
  </div>`;
const TPL_SERVICIOS = `<div class="item">
    <div class="item__cabecera">
      <span class="item__titulo">Servicio <span data-orden></span></span>
      <div class="item__controles" data-controles></div>
    </div>
    <div class="grilla">
      <label class="campo campo--ancho">
        <span class="campo__etiqueta">Nombre del servicio</span>
        <input class="control" type="text" data-item="nombre" placeholder="Ej.: Diseño del sitio web">
      </label>
      <label class="campo campo--ancho">
        <span class="campo__etiqueta">Modalidad de cobro</span>
        <select class="control" data-item="modalidad">
          <option value="incluido">Incluido en el fee / abono (sin precio individual)</option>
          <option value="unico">Pago único</option>
          <option value="mensual">Mensual (con precio individual)</option>
          <option value="hora">Por hora</option>
        </select>
      </label>
      <label class="campo" data-campo-cantidad>
        <span class="campo__etiqueta" data-etiqueta-cantidad>Cantidad</span>
        <input class="control" type="number" min="0" step="any" inputmode="decimal" data-item="cantidad" data-tipo="numero">
      </label>
      <label class="campo" data-campo-precio>
        <span class="campo__etiqueta" data-etiqueta-precio>Precio</span>
        <input class="control" type="number" min="0" step="any" inputmode="decimal" data-item="precio" data-tipo="numero">
      </label>
      <label class="campo campo--ancho">
        <span class="campo__etiqueta">Descripción</span>
        <textarea class="control" rows="3" data-item="descripcion" placeholder="Qué resuelve este servicio para tu cliente."></textarea>
      </label>
      <label class="campo campo--ancho" data-solo-propuesta>
        <span class="campo__etiqueta">Entregables, uno por línea</span>
        <textarea class="control" rows="3" data-item="entregables" placeholder="Ej.: Diseño de cinco páginas"></textarea>
      </label>
      <div class="campo campo--ancho" data-solo-propuesta>
        <span class="campo__etiqueta">Foto o imagen del servicio (opcional)</span>
        <div class="logo">
          <img class="logo__vista proyecto-imagen__vista" data-srv-img-vista alt="Foto del servicio" hidden>
          <label class="boton boton--secundario boton--chico">
            <span data-srv-img-texto>Subir foto</span>
            <input class="visualmente-oculto" type="file" data-srv-img-input accept="image/png,image/jpeg,image/webp">
          </label>
          <button type="button" class="boton boton--texto boton--chico" data-accion="quitar-img-servicio" data-srv-img-quitar hidden>Quitar</button>
        </div>
      </div>
      <label class="casilla campo--ancho">
        <input type="checkbox" data-item="opcional">
        <span>Opcional: tu cliente decide si lo suma</span>
      </label>
    </div>
    <p class="item__subtotal">Subtotal <strong data-subtotal></strong></p>
  </div>`;
const TPL_ETAPAS = `<div class="item">
    <div class="item__cabecera">
      <span class="item__titulo">Etapa <span data-orden></span></span>
      <div class="item__controles" data-controles></div>
    </div>
    <div class="grilla">
      <label class="campo">
        <span class="campo__etiqueta">Nombre</span>
        <input class="control" type="text" data-item="nombre" placeholder="Ej.: Diseño">
      </label>
      <label class="campo">
        <span class="campo__etiqueta">Duración</span>
        <input class="control" type="text" data-item="duracion" placeholder="Ej.: 2 semanas">
      </label>
      <label class="campo campo--ancho">
        <span class="campo__etiqueta">Qué pasa en esta etapa</span>
        <textarea class="control" rows="2" data-item="descripcion" placeholder="Ej.: Presentamos dos propuestas y ajustamos la elegida."></textarea>
      </label>
    </div>
  </div>`;
const TPL_PAGOS = `<div class="item item--fila item--pago">
    <label class="campo">
      <span class="visualmente-oculto">Momento del pago</span>
      <input class="control" type="text" data-item="concepto" placeholder="Ej.: Al aprobar la propuesta">
    </label>
    <label class="campo">
      <span class="visualmente-oculto">Porcentaje</span>
      <span class="porcentaje"><input class="control" type="number" min="0" max="100" step="any" inputmode="decimal" data-item="porcentaje" data-tipo="numero"></span>
    </label>
    <div class="item__controles" data-controles></div>
  </div>`;
const TPL_ESPECIALIDADES = `<div class="item item--fila">
    <label class="campo">
      <span class="visualmente-oculto">Especialidad</span>
      <input class="control" type="text" data-item-pf="texto" placeholder="Ej.: Diseño UX/UI en Figma">
    </label>
    <div class="item__controles" data-controles></div>
  </div>`;
const TPL_PROYECTOS = `<div class="item">
    <div class="item__cabecera">
      <span class="item__titulo">Proyecto <span data-orden></span></span>
      <div class="item__controles" data-controles></div>
    </div>
    <div class="grilla">
      <label class="campo campo--ancho">
        <span class="campo__etiqueta">Nombre del proyecto o caso</span>
        <input class="control" type="text" data-item-pf="titulo" placeholder="Ej.: Rediseño de tienda online / App Fintech (Concepto)">
      </label>
      <label class="casilla campo--ancho">
        <input type="checkbox" data-item-pf="oculto">
        <span>Ocultar en la página pública (lo podés seguir sumando a tus propuestas)</span>
      </label>
      <label class="campo">
        <span class="campo__etiqueta">Categoría o rol</span>
        <input class="control" type="text" data-item-pf="categoria" placeholder="Ej.: UX/UI &amp; Desarrollo">
      </label>
      <label class="campo">
        <span class="campo__etiqueta">Cliente o contexto (opcional)</span>
        <input class="control" type="text" data-item-pf="subtitulo" placeholder="Ej.: Almacén Botánico o Caso propio">
      </label>
      <label class="campo campo--ancho">
        <span class="campo__etiqueta">Resultado, métrica o foco destacado (opcional)</span>
        <input class="control" type="text" data-item-pf="destacado" placeholder="Ej.: +140% conversión online / Sistema de 24 pantallas">
      </label>
      <label class="campo campo--ancho">
        <span class="campo__etiqueta">Descripción del proyecto</span>
        <textarea class="control" rows="3" data-item-pf="descripcion" placeholder="Qué problema resolviste, cómo lo trabajaste o qué demuestra este proyecto."></textarea>
      </label>
      <label class="campo campo--ancho">
        <span class="campo__etiqueta">Herramientas o entregables (separados por coma)</span>
        <input class="control" type="text" data-item-pf="tags" placeholder="Ej.: Figma, React, Identidad visual, Fotografía">
      </label>
      <label class="campo">
        <span class="campo__etiqueta">Link al proyecto (opcional)</span>
        <input class="control" type="url" data-item-pf="enlace" placeholder="https://...">
      </label>
      <label class="campo">
        <span class="campo__etiqueta">Texto del botón</span>
        <input class="control" type="text" data-item-pf="textoEnlace" placeholder="Ver proyecto">
      </label>
      <label class="campo">
        <span class="campo__etiqueta">Tamaño y formato de las fotos</span>
        <select class="control" data-item-pf="proporcion">
          <option value="panoramica">Panorámica (16:9)</option>
          <option value="cuadrada">Cuadrada (1:1)</option>
          <option value="vertical">Vertical (4:5)</option>
          <option value="natural">Proporción original</option>
        </select>
      </label>
      <label class="campo">
        <span class="campo__etiqueta">Cómo se muestran si hay varias</span>
        <select class="control" data-item-pf="disposicionFotos">
          <option value="grilla">Grilla pareja (todas del mismo tamaño)</option>
          <option value="mosaico">Mosaico</option>
          <option value="carrusel">Carrusel deslizable</option>
          <option value="destacada">Una destacada y miniaturas</option>
        </select>
      </label>
      <label class="campo">
        <span class="campo__etiqueta">Encuadre (qué parte se ve)</span>
        <select class="control" data-item-pf="encuadre">
          <option value="centro">Centro</option>
          <option value="arriba">Arriba</option>
          <option value="abajo">Abajo</option>
          <option value="izquierda">Izquierda</option>
          <option value="derecha">Derecha</option>
        </select>
      </label>
      <div class="campo">
        <span class="campo__etiqueta">Foto principal del proyecto</span>
        <div class="logo proyecto-imagen-control">
          <img class="logo__vista proyecto-imagen__vista" data-pf-img-vista alt="Portada del proyecto" hidden>
          <label class="boton boton--secundario boton--chico">
            <span data-pf-img-texto>Subir portada</span>
            <input class="visualmente-oculto" type="file" data-pf-img-input accept="image/png,image/jpeg,image/webp">
          </label>
          <button type="button" class="boton boton--texto boton--chico" data-accion="quitar-img-proyecto" data-pf-img-quitar hidden>Quitar</button>
        </div>
      </div>
      <div class="campo campo--ancho">
        <span class="campo__etiqueta">Galería adicional del proyecto (hasta 8 fotos)</span>
        <div class="proyecto-galeria-mini" data-pf-galeria-lista></div>
        <div class="logo">
          <label class="boton boton--secundario boton--chico">
            <span>+ Sumar fotos al proyecto</span>
            <input class="visualmente-oculto" type="file" data-pf-galeria-input accept="image/png,image/jpeg,image/webp" multiple>
          </label>
        </div>
        <p class="campo__ayuda">Si subís varias fotos, el visitante puede recorrerlas en un carrusel interactivo a pantalla completa.</p>
      </div>
    </div>
  </div>`;
const TPL_GALERIA = `<div class="item">
    <div class="item__cabecera">
      <span class="item__titulo">Foto <span data-orden></span></span>
      <div class="item__controles" data-controles></div>
    </div>
    <div class="grilla">
      <div class="campo">
        <span class="campo__etiqueta">Imagen</span>
        <div class="logo">
          <img class="logo__vista proyecto-imagen__vista" data-gal-img-vista alt="Foto de galería" hidden>
          <label class="boton boton--secundario boton--chico">
            <span data-gal-img-texto>Subir foto</span>
            <input class="visualmente-oculto" type="file" data-gal-img-input accept="image/png,image/jpeg,image/webp">
          </label>
          <button type="button" class="boton boton--texto boton--chico" data-accion="quitar-img-galeria" data-gal-img-quitar hidden>Quitar</button>
        </div>
      </div>
      <label class="campo">
        <span class="campo__etiqueta">Recorte / Proporción</span>
        <select class="control" data-item="proporcion" data-item-pf="proporcion">
          <option value="panoramica">Panorámica (16:9)</option>
          <option value="cuadrada">Cuadrada (1:1)</option>
          <option value="vertical">Vertical (4:5)</option>
          <option value="natural">Original</option>
        </select>
      </label>
      <label class="campo">
        <span class="campo__etiqueta">Encuadre (qué parte se ve)</span>
        <select class="control" data-item="encuadre" data-item-pf="encuadre">
          <option value="centro">Centro</option>
          <option value="arriba">Arriba</option>
          <option value="abajo">Abajo</option>
          <option value="izquierda">Izquierda</option>
          <option value="derecha">Derecha</option>
        </select>
      </label>
      <label class="campo">
        <span class="campo__etiqueta">Título o epígrafe (opcional)</span>
        <input class="control" type="text" data-item="titulo" data-item-pf="titulo" placeholder="Ej.: Detalle de packaging / Vista del salón">
      </label>
      <label class="campo">
        <span class="campo__etiqueta">Descripción breve (opcional)</span>
        <input class="control" type="text" data-item="descripcion" data-item-pf="descripcion" placeholder="Ej.: Producción 2026">
      </label>
    </div>
  </div>`;
const TPL_SERVICIOSWEB = `<div class="item">
    <div class="item__cabecera">
      <span class="item__titulo">Servicio / Pack <span data-orden></span></span>
      <div class="item__controles" data-controles></div>
    </div>
    <div class="grilla">
      <label class="campo">
        <span class="campo__etiqueta">Nombre del servicio o pack</span>
        <input class="control" type="text" data-item-pf="titulo" placeholder="Ej.: Identidad Visual &amp; Manual de Marca">
      </label>
      <label class="campo">
        <span class="campo__etiqueta">Precio o referencia (opcional)</span>
        <input class="control" type="text" data-item-pf="precio" placeholder="Ej.: Desde USD 950 / A cotizar">
      </label>
      <label class="campo campo--ancho">
        <span class="campo__etiqueta">Descripción</span>
        <textarea class="control" rows="2" data-item-pf="descripcion" placeholder="Qué incluye este servicio y para quién está pensado."></textarea>
      </label>
      <div class="campo">
        <span class="campo__etiqueta">Foto del servicio (opcional)</span>
        <div class="logo">
          <img class="logo__vista proyecto-imagen__vista" data-sweb-img-vista alt="Foto del servicio" hidden>
          <label class="boton boton--secundario boton--chico">
            <span data-sweb-img-texto>Subir foto</span>
            <input class="visualmente-oculto" type="file" data-sweb-img-input accept="image/png,image/jpeg,image/webp">
          </label>
          <button type="button" class="boton boton--texto boton--chico" data-accion="quitar-img-sweb" data-sweb-img-quitar hidden>Quitar</button>
        </div>
      </div>
      <label class="campo">
        <span class="campo__etiqueta">Texto del botón</span>
        <input class="control" type="text" data-item-pf="cta" placeholder="Consultar">
      </label>
    </div>
  </div>`;
const TPL_TESTIMONIOS = `<div class="item">
    <div class="item__cabecera">
      <span class="item__titulo">Testimonio <span data-orden></span></span>
      <div class="item__controles" data-controles></div>
    </div>
    <div class="grilla">
      <label class="campo campo--ancho">
        <span class="campo__etiqueta">Comentario del cliente</span>
        <textarea class="control" rows="2" data-item="texto" data-item-pf="texto" placeholder="Ej.: El nuevo sitio duplicó las consultas en el primer mes."></textarea>
      </label>
      <label class="campo">
        <span class="campo__etiqueta">Nombre</span>
        <input class="control" type="text" data-item="autor" data-item-pf="autor" placeholder="Ej.: Gastón Peralta">
      </label>
      <label class="campo">
        <span class="campo__etiqueta">Cargo o empresa</span>
        <input class="control" type="text" data-item="rol" data-item-pf="rol" placeholder="Ej.: Fundador de Almacén Botánico">
      </label>
      <div class="campo campo--ancho">
        <span class="campo__etiqueta">Foto de la persona o logo (opcional)</span>
        <div class="logo">
          <img class="logo__vista logo__vista--avatar" data-test-img-vista alt="Foto testimonio" hidden>
          <label class="boton boton--secundario boton--chico">
            <span data-test-img-texto>Subir foto</span>
            <input class="visualmente-oculto" type="file" data-test-img-input accept="image/png,image/jpeg,image/webp">
          </label>
          <button type="button" class="boton boton--texto boton--chico" data-accion="quitar-img-testimonio" data-test-img-quitar hidden>Quitar</button>
        </div>
      </div>
    </div>
  </div>`;
const TPL_FAQS = `<div class="item">
    <div class="item__cabecera">
      <span class="item__titulo">Pregunta <span data-orden></span></span>
      <div class="item__controles" data-controles></div>
    </div>
    <div class="grilla">
      <label class="campo campo--ancho">
        <span class="campo__etiqueta">Pregunta</span>
        <input class="control" type="text" data-item="pregunta" data-item-pf="pregunta" placeholder="Ej.: ¿Cuáles son los plazos y formas de pago?">
      </label>
      <label class="campo campo--ancho">
        <span class="campo__etiqueta">Respuesta</span>
        <textarea class="control" rows="2" data-item="respuesta" data-item-pf="respuesta" placeholder="Ej.: Trabajamos por etapas con un anticipo del 40% y saldo contra entregas."></textarea>
      </label>
    </div>
  </div>`;

const TPL_METRICAS = `<div class="item item--fila">
    <label class="campo">
      <span class="visualmente-oculto">Número</span>
      <input class="control" type="text" maxlength="24" data-item-pf="valor" placeholder="Ej.: +120">
    </label>
    <label class="campo">
      <span class="visualmente-oculto">Qué significa</span>
      <input class="control" type="text" maxlength="80" data-item-pf="etiqueta" placeholder="Ej.: proyectos entregados">
    </label>
    <div class="item__controles" data-controles></div>
  </div>`;
const TPL_TRAYECTORIA = `<div class="item">
    <div class="item__cabecera">
      <span class="item__titulo">Etapa <span data-orden></span></span>
      <div class="item__controles" data-controles></div>
    </div>
    <div class="grilla">
      <label class="campo">
        <span class="campo__etiqueta">Período</span>
        <input class="control" type="text" maxlength="120" data-item-pf="periodo" placeholder="Ej.: 2021 — hoy">
      </label>
      <label class="campo">
        <span class="campo__etiqueta">Rol o título</span>
        <input class="control" type="text" maxlength="120" data-item-pf="rol" placeholder="Ej.: Directora de arte">
      </label>
      <label class="campo campo--ancho">
        <span class="campo__etiqueta">Dónde</span>
        <input class="control" type="text" maxlength="120" data-item-pf="lugar" placeholder="Ej.: Estudio Norte · Buenos Aires">
      </label>
      <label class="campo campo--ancho">
        <span class="campo__etiqueta">Qué hiciste (opcional)</span>
        <textarea class="control" rows="2" maxlength="600" data-item-pf="descripcion" placeholder="Ej.: Lideré el rediseño de marca de 12 clientes gastronómicos."></textarea>
      </label>
    </div>
  </div>`;
const TPL_HERRAMIENTAS = `<div class="item item--fila">
    <label class="campo">
      <span class="visualmente-oculto">Herramienta</span>
      <input class="control" type="text" maxlength="60" data-item-pf="texto" placeholder="Ej.: Figma">
    </label>
    <div class="item__controles" data-controles></div>
  </div>`;

export function AppModals() {
  return (
    <>
      <DialogoConfirmacion />
      <dialog className="dialogo dialogo--ancho" id="dialogo-compartir" aria-labelledby="compartir-titulo">
  <form method="dialog">
    <h2 className="dialogo__titulo" id="compartir-titulo">Tu propuesta está lista para mandar</h2>
    <p className="dialogo__texto">Este link abre la propuesta completa. Tu cliente la recorre desde el celular, suma los opcionales que quiera y la acepta con un toque.</p>
    <div className="enlace">
      <label className="visualmente-oculto" htmlFor="enlace-propuesta">Link de la propuesta</label>
      <input className="control enlace__campo" id="enlace-propuesta" type="text" readOnly />
      <button type="button" className="boton boton--primario" data-accion="copiar-link">Copiar link</button>
    </div>
    <p className="aviso-campo" id="compartir-aviso" hidden></p>
    <div className="dialogo__acciones dialogo__acciones--izq">
      <a className="boton boton--secundario" id="compartir-abrir" target="_blank" rel="noopener">Ver como cliente</a>
      <a className="boton boton--secundario" id="compartir-whatsapp" target="_blank" rel="noopener">Enviar por WhatsApp</a>
      <button type="button" className="boton boton--secundario" data-accion="compartir-nativo" id="compartir-nativo" hidden>Compartir</button>
    </div>
    <p className="campo__ayuda dialogo__nota" id="compartir-nota">Cada link guarda la propuesta tal como está ahora. Si después cambiás algo, generá uno nuevo y mandá ese.</p>
    <div className="dialogo__acciones">
      <button type="button" className="boton boton--texto boton--peligro" data-accion="desactivar-link" id="compartir-desactivar" hidden>Desactivar link</button>
      <button className="boton boton--texto" value="cerrar">Cerrar</button>
    </div>
  </form>
</dialog>

<dialog className="dialogo" id="dialogo-eliminar" aria-labelledby="eliminar-titulo">
  <form method="dialog" id="eliminar-form">
    <h2 className="dialogo__titulo" id="eliminar-titulo">Eliminar tu cuenta</h2>
    <p className="dialogo__texto">Se borran tu cuenta, todas tus propuestas y tus logos. Los links que compartiste dejan de funcionar. <strong>No se puede deshacer.</strong></p>
    <label className="campo">
      <span className="campo__etiqueta">Para confirmar, escribí ELIMINAR</span>
      <input className="control" id="eliminar-confirmacion" type="text" autoComplete="off" autoCapitalize="characters" spellCheck="false" />
    </label>
    <label className="campo" id="eliminar-campo-pass" hidden>
      <span className="campo__etiqueta">Tu contraseña</span>
      <input className="control" id="eliminar-pass" type="password" autoComplete="current-password" />
    </label>
    <p className="campo__ayuda" id="eliminar-ayuda-google" hidden>Google te va a pedir que confirmes que sos vos.</p>
    <p className="auth__error" id="eliminar-error" role="alert" hidden></p>
    <div className="dialogo__acciones">
      <button className="boton boton--texto" value="cancelar" formNoValidate>Cancelar</button>
      <button type="button" className="boton boton--primario boton--destructivo" id="eliminar-confirmar" disabled>Eliminar cuenta</button>
    </div>
  </form>
</dialog>

      <DialogoAceptar />
      <DialogoResponder />

<dialog className="dialogo dialogo--vista" id="dialogo-plantilla-vista" aria-labelledby="plantilla-vista-titulo">
  <form method="dialog" className="dialogo--vista__marco">
    <div className="dialogo--vista__cabecera">
      <div>
        <p className="plantilla-card__rubro" id="plantilla-vista-rubro"></p>
        <h2 className="dialogo__titulo" id="plantilla-vista-titulo"></h2>
      </div>
      <div className="dialogo__acciones">
        <button className="boton boton--texto" value="cerrar">Cerrar</button>
        <button type="button" className="boton boton--primario" id="plantilla-vista-usar" data-accion="usar-plantilla">Usar esta plantilla</button>
      </div>
    </div>
    <div className="dialogo--vista__documento" id="plantilla-vista-documento">
      <article className="doc doc--web doc--estatico" inert=""></article>
    </div>
  </form>
</dialog>

<dialog className="dialogo dialogo--ancho" id="dialogo-versiones" aria-labelledby="versiones-titulo">
  <form method="dialog">
    <h2 className="dialogo__titulo" id="versiones-titulo">Versiones de la propuesta</h2>
    <p className="dialogo__texto">Todo se guarda solo en tu cuenta. Las versiones son copias a las que podés volver cuando quieras.</p>
    <p className="versiones__estado" id="versiones-estado" role="status" aria-live="polite"></p>
    <ul className="versiones" id="versiones-lista" aria-label="Versiones guardadas"></ul>
    <div className="dialogo__acciones">
      <button type="button" className="boton boton--secundario" data-accion="guardar-version">Guardar versión ahora</button>
      <button className="boton boton--texto" value="cerrar">Cerrar</button>
    </div>
  </form>
</dialog>

      <DialogoIA />
      <dialog className="dialogo dialogo-pago" id="dialogo-pago" aria-labelledby="pago-titulo">
        <form method="dialog" id="pago-form" noValidate>
          <h2 className="dialogo__titulo" id="pago-titulo">Dealit Pro</h2>
          <p className="dialogo-pago__precio" id="pago-precio"></p>
          <p className="dialogo__texto dialogo-pago__nota" id="pago-nota" hidden></p>
          <label className="campo">
            <span className="campo__etiqueta">¿Con qué email entrás a Mercado Pago?</span>
            <input className="control" id="pago-email" type="email" autoComplete="email" inputMode="email" maxLength="200" required />
          </label>
          <p className="dialogo__texto dialogo-pago__ayuda">Tiene que ser el de la cuenta con la que vas a pagar: si no coincide, Mercado Pago no te deja confirmar. Podés usar cualquier cuenta, aunque no sea la de Dealit.</p>
          <div className="dialogo__acciones">
            <button type="button" className="boton boton--texto" data-accion="pago-cancelar">Cancelar</button>
            <button type="submit" className="boton boton--primario" id="pago-ir">Ir a pagar a Mercado Pago</button>
          </div>
        </form>
      </dialog>
      <Aviso />
      <template id="tpl-controles" dangerouslySetInnerHTML={{ __html: TPL_CONTROLES }} />
      <template id="tpl-objetivos" dangerouslySetInnerHTML={{ __html: TPL_OBJETIVOS }} />
      <template id="tpl-servicios" dangerouslySetInnerHTML={{ __html: TPL_SERVICIOS }} />
      <template id="tpl-etapas" dangerouslySetInnerHTML={{ __html: TPL_ETAPAS }} />
      <template id="tpl-pagos" dangerouslySetInnerHTML={{ __html: TPL_PAGOS }} />
      <template id="tpl-especialidades" dangerouslySetInnerHTML={{ __html: TPL_ESPECIALIDADES }} />
      <template id="tpl-proyectos" dangerouslySetInnerHTML={{ __html: TPL_PROYECTOS }} />
      <template id="tpl-galeria" dangerouslySetInnerHTML={{ __html: TPL_GALERIA }} />
      <template id="tpl-serviciosWeb" dangerouslySetInnerHTML={{ __html: TPL_SERVICIOSWEB }} />
      <template id="tpl-testimonios" dangerouslySetInnerHTML={{ __html: TPL_TESTIMONIOS }} />
      <template id="tpl-faqs" dangerouslySetInnerHTML={{ __html: TPL_FAQS }} />
      <template id="tpl-metricas" dangerouslySetInnerHTML={{ __html: TPL_METRICAS }} />
      <template id="tpl-trayectoria" dangerouslySetInnerHTML={{ __html: TPL_TRAYECTORIA }} />
      <template id="tpl-herramientas" dangerouslySetInnerHTML={{ __html: TPL_HERRAMIENTAS }} />
      <VisorLightbox />
    </>
  );
}
