// «Contale tu propuesta»: dictado por voz (o texto) y la IA arma la propuesta.
// El mismo diálogo sirve para «Editar con IA» (pedir un cambio sobre la propuesta abierta), y
// la vista previa de esos cambios va en #dialogo-ia-cambios. Lo maneja controlador/ia.js.
// El diálogo del dictado ocupa toda la pantalla (.ia-inmersiva): fondo oscuro con luces en
// movimiento, lo que se dicta en grande al medio y los controles fijos abajo. Mientras la IA
// trabaja, el medio muestra los pasos (no quedan escondidos debajo de un scroll).

const BARRAS_ONDA = 28;

export function DialogoIA() {
  return (
    <>
    <dialog className="dialogo-ia ia-inmersiva" id="dialogo-ia" aria-labelledby="ia-titulo">
      <div className="ia-inmersiva__fondo" aria-hidden="true">
        <span className="ia-inmersiva__luz ia-inmersiva__luz--1"></span>
        <span className="ia-inmersiva__luz ia-inmersiva__luz--2"></span>
        <span className="ia-inmersiva__luz ia-inmersiva__luz--3"></span>
      </div>

      <form method="dialog" id="ia-form" className="ia-inmersiva__marco">
        <header className="ia-inmersiva__cabecera">
          <p className="dialogo-ia__marca">
            <span className="insignia-ia">IA</span> <span id="ia-marca-texto">Nuevo en Dealit</span>
          </p>
          <button type="button" className="ia-inmersiva__cerrar" data-accion="ia-cerrar" aria-label="Cerrar">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </header>

        <div className="ia-inmersiva__escena" id="ia-escena">
          <div className="ia-inmersiva__saludo">
            <h2 className="ia-inmersiva__titulo" id="ia-titulo">Contale tu propuesta</h2>
            <p className="ia-inmersiva__bajada" id="ia-bajada">Hablá como si se lo contaras a un colega: qué trabajo es, para quién, qué incluye, cuánto cobrás y en qué plazo. Armamos la propuesta completa y vos la revisás antes de enviarla.</p>
          </div>

          <label className="ia-inmersiva__campo">
            <span className="visualmente-oculto" id="ia-etiqueta">Lo que contaste</span>
            <textarea className="dialogo-ia__texto" id="ia-texto" rows="2" maxLength="4000"
              placeholder="Ej.: Reforma del baño de Javier Ruiz en Palermo. Demolición, cerámica nueva en piso y paredes, sanitarios y grifería. Unos 15 días. Mano de obra 1.200.000 pesos, materiales aparte. 50 % de seña. Ofrecele también cambiar el termotanque."></textarea>
          </label>

          <div className="dialogo-ia__progreso" id="ia-progreso" role="status" aria-live="polite" hidden>
            <div className="ia-inmersiva__orbe" aria-hidden="true"><span></span><span></span><span></span></div>
            <p className="ia-inmersiva__progreso-titulo" id="ia-progreso-texto">Leyendo lo que contaste…</p>
            <ol className="ia-pasos" id="ia-pasos" aria-hidden="true"></ol>
          </div>
        </div>

        <div className="ia-inmersiva__dock">
          <div className="dialogo-ia__estado-voz">
            <strong id="ia-voz-titulo">Tocá el micrófono y contá el trabajo</strong>
            <span id="ia-voz-detalle">O escribilo. Podés corregir el texto antes de armar la propuesta.</span>
          </div>
          <div className="ia-inmersiva__ondas" aria-hidden="true">
            {Array.from({ length: BARRAS_ONDA }, (_, i) => (
              <span key={i} style={{ '--i': i, '--h': `${8 + Math.round(22 * (0.5 + 0.5 * Math.sin(i * 1.7)))}px` }}></span>
            ))}
          </div>

          <div className="ia-inmersiva__controles">
            <button type="button" className="ia-inmersiva__chip" data-accion="ia-ejemplo">Usar un ejemplo</button>
            <button type="button" className="dialogo-ia__microfono" id="ia-microfono" data-accion="ia-dictar" aria-pressed="false">
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7" /></svg>
              <span className="visualmente-oculto" id="ia-microfono-texto">Empezar a dictar</span>
            </button>
          </div>

          <button type="button" className="ia-inmersiva__enviar" id="ia-generar" data-accion="ia-generar">
            <span id="ia-generar-texto">Armar mi propuesta</span>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </button>

          <p className="dialogo-ia__cupo" id="ia-cupo" hidden></p>
          <span className="dialogo-ia__contador" id="ia-contador" aria-live="polite"></span>
        </div>
      </form>
    </dialog>

    <dialog className="dialogo dialogo--ancho dialogo-ia dialogo-ia-cambios" id="dialogo-ia-cambios" aria-labelledby="ia-cambios-titulo">
      <form method="dialog">
        <p className="dialogo-ia__marca"><span className="insignia-ia">IA</span> Editar con IA</p>
        <h2 className="dialogo__titulo" id="ia-cambios-titulo">Revisá los cambios</h2>
        <p className="dialogo__texto" id="ia-cambios-respuesta"></p>
        <ul className="ia-cambios" id="ia-cambios-lista" aria-label="Cambios propuestos"></ul>
        <ul className="ia-cambios__avisos" id="ia-cambios-avisos" aria-label="Para revisar" hidden></ul>
        <p className="ia-cambios__nota" id="ia-cambios-nota">Antes de aplicar guardamos una versión de la propuesta, así podés volver atrás.</p>
        <div className="dialogo__acciones">
          <button type="button" className="boton boton--texto" data-accion="ia-cambios-otro">Pedir otro cambio</button>
          <button type="button" className="boton boton--texto" data-accion="ia-cambios-descartar">Descartar</button>
          <button type="button" className="boton boton--primario" id="ia-cambios-aplicar" data-accion="ia-cambios-aplicar">Aplicar cambios</button>
        </div>
      </form>
    </dialog>
    </>
  );
}
