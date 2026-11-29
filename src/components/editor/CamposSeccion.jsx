// Recuadro «Así se ve en el documento» dentro de cada paso del editor: el título de la
// sección, sus etiquetas fijas («Opcional», «Forma de pago», «¿Avanzamos?»…) y si se muestra.
// Así cada sección se maneja desde su propio paso. Los campos son comunes (data-campo o
// data-campo-pf con secciones.titulos.<id> / secciones.textos.<clave>); «Se muestra» lo
// maneja controlador/secciones.js. Reglas y textos por defecto en src/secciones.js.

import {
  SECCIONES_PROPUESTA,
  SECCIONES_PORTAFOLIO,
  TEXTOS_PROPUESTA,
  TEXTOS_PORTAFOLIO,
  LARGO_TITULO,
  LARGO_TEXTO
} from '../../secciones.js';

// Etiqueta de cada texto fijo en el editor: el texto de siempre, corto.
const corto = t => (t.length > 34 ? `${t.slice(0, 32).trim()}…` : t);

export function CamposSeccion({ seccion = '', textos = [], portafolio = false, conTitulo = true, titulo = '' }) {
  const catalogo = portafolio ? SECCIONES_PORTAFOLIO : SECCIONES_PROPUESTA;
  const catTextos = portafolio ? TEXTOS_PORTAFOLIO : TEXTOS_PROPUESTA;
  const s = seccion ? catalogo.find(x => x.id === seccion) : null;
  const atributo = portafolio ? 'data-campo-pf' : 'data-campo';
  const modo = portafolio ? 'portafolio' : 'propuesta';
  return (
    <div className="campos-seccion campo--ancho" data-modo={modo}>
      <div className="campos-seccion__cabecera">
        <span className="campos-seccion__titulo">{titulo || 'Así se ve en el documento'}</span>
        {s && !s.fija && (
          <label className="campos-seccion__mostrar">
            <input type="checkbox" data-mostrar-seccion={seccion} data-modo={modo} />
            <span>Se muestra</span>
          </label>
        )}
      </div>
      {(s && conTitulo) || textos.length ? (
        <div className="campos-seccion__campos">
          {s && conTitulo && (
            <label className="campo">
              <span className="campo__etiqueta">Título de la sección</span>
              <input className="control" type="text" maxLength={LARGO_TITULO} {...{ [atributo]: `secciones.titulos.${seccion}` }} placeholder={s.titulo} />
            </label>
          )}
          {textos.map(clave => {
            const def = catTextos[clave]?.texto || '';
            const props = { className: 'control', maxLength: LARGO_TEXTO, placeholder: def, [atributo]: `secciones.textos.${clave}` };
            return (
              <label className={`campo${def.length > 60 ? ' campos-seccion__ancho' : ''}`} key={clave}>
                <span className="campo__etiqueta">Texto «{corto(def)}»</span>
                {def.length > 60 ? <textarea rows="2" {...props}></textarea> : <input type="text" {...props} />}
              </label>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
