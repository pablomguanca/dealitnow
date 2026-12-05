// Dirección de arte del portfolio (solo en modo portfolio): la experiencia de la página y
// cuánto se mueve. Cada tarjeta lleva un boceto de su composición; el controlador
// (controlador/diseno.js) aplica la elección y marca la activa.

import { experienciasPorDireccion, MOVIMIENTOS } from '../../experiencias-portafolio.js';

export function DireccionArte() {
  return (
    <div data-solo-portafolio className="direccion-arte">
      <div className="estudio-cabecera">
        <h3 className="separador-campos">Dirección de arte</h3>
        <p className="campo__ayuda">Cada experiencia cambia la composición completa de tu página: la portada, cómo se presentan tus proyectos, la tipografía y el movimiento. Tus textos y fotos no cambian; después podés elegir otros colores en «Tema visual».</p>
      </div>
      <div className="experiencias" id="experiencias-grid">
        <button type="button" className="experiencia-card" data-experiencia="" aria-pressed="false">
          <span className="experiencia-card__boceto" data-boceto="clasica" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
          <span className="experiencia-card__textos">
            <span className="experiencia-card__direccion">La de siempre</span>
            <span className="experiencia-card__nombre">Clásica</span>
          </span>
        </button>
        {experienciasPorDireccion().map(d => d.experiencias.map(x => (
          <button key={x.id} type="button" className="experiencia-card" data-experiencia={x.id} aria-pressed="false" title={x.desc}>
            <span className="experiencia-card__boceto" data-boceto={x.hero} aria-hidden="true"><i></i><i></i><i></i><i></i></span>
            <span className="experiencia-card__textos">
              <span className="experiencia-card__direccion">{d.nombre} {x.plan === 'pro' && <em className="insignia-pro">PRO</em>}</span>
              <span className="experiencia-card__nombre">{x.nombre}</span>
              <span className="experiencia-card__desc">{x.desc}</span>
            </span>
          </button>
        )))}
      </div>
      <label className="campo campo--ancho">
        <span className="campo__etiqueta">Movimiento de la página</span>
        <select className="control" data-campo-pf="tema.movimiento">
          {Object.entries(MOVIMIENTOS).map(([id, texto]) => <option key={id} value={id}>{texto}</option>)}
        </select>
        <span className="campo__ayuda">Se ve en el link y en «Vista previa». Mientras editás, la página queda quieta. Quien pidió menos movimiento en su dispositivo la ve siempre quieta.</span>
      </label>
    </div>
  );
}
