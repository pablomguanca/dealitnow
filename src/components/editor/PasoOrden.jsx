// Paso «Orden de las secciones» del editor (propuesta y portfolio): subir, bajar y ocultar.
// El título y las etiquetas de cada sección se cambian en su propio paso (CamposSeccion.jsx).
// La lista la arma controlador/secciones.js (src/secciones.js tiene las reglas).

export function PasoOrden({ portafolio = false, numero }) {
  const tipo = portafolio ? 'portafolio' : 'propuesta';
  return (
    <details className="paso" data-corto="Orden" {...(portafolio ? {} : { 'data-solo-propuesta': '' })}>
      <summary className="paso__resumen">
        <span className="paso__num">{numero}</span>
        <span className="paso__titulo">Orden de las secciones</span>
        <span className="paso__desc">Qué va primero y qué se muestra</span>
      </summary>
      <div className="paso__contenido">
        <p className="campo__ayuda orden__ayuda">
          {portafolio
            ? 'Elegí qué va primero en tu página. Escondé una sección sin borrar lo que cargaste. El título y los textos de cada una se cambian en su propio paso, o tocándolos en el documento.'
            : 'Poné primero lo que más vende: por ejemplo, tus casos después de los servicios. Escondé una sección sin borrar lo que cargaste. El título y los textos de cada una se cambian en su propio paso, o tocándolos en el documento.'}
        </p>
        <ol className="orden-secciones" data-orden-secciones={tipo} aria-label="Secciones, en el orden en que se ven"></ol>
      </div>
    </details>
  );
}
