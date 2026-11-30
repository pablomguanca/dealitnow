// Carrusel de fotos de un proyecto (disposición «Tira deslizable horizontal»), en el editor
// y en el link. Se desliza con el dedo; la barra de scroll del sistema no se ve nunca, así
// que lleva flechas y un punto por foto. El documento se vuelve a dibujar seguido, así que
// no se guarda estado: todo sale de la posición del scroll, con eventos delegados.

const reducido = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

const pistaDe = carrusel => carrusel.querySelector('[data-carrusel-pista]');
const fotos = pista => [...pista.children];

// La foto activa es la que tiene el borde izquierdo más cerca del inicio de la pista; al
// llegar al final, la última (las fotos no ocupan el 100 % y la última no llega al inicio).
const indiceActual = pista => {
  const items = fotos(pista);
  if (!items.length) return 0;
  if (pista.scrollLeft + pista.clientWidth >= pista.scrollWidth - 2) return items.length - 1;
  const base = pista.getBoundingClientRect().left;
  let mejor = 0;
  let distancia = Infinity;
  items.forEach((el, i) => {
    const d = Math.abs(el.getBoundingClientRect().left - base);
    if (d < distancia) { distancia = d; mejor = i; }
  });
  return mejor;
};

const pintar = carrusel => {
  const pista = pistaDe(carrusel);
  if (!pista) return;
  const actual = indiceActual(pista);
  const total = fotos(pista).length;
  carrusel.querySelectorAll('[data-carrusel-ir]').forEach((punto, i) => {
    if (i === actual) punto.setAttribute('aria-current', 'true');
    else punto.removeAttribute('aria-current');
  });
  const [antes, despues] = carrusel.querySelectorAll('[data-carrusel-mover]');
  // En una tira de a pantallas, las flechas dependen de si queda algo a cada lado.
  const paginas = carrusel.hasAttribute('data-carrusel-paginas');
  const alInicio = pista.scrollLeft <= 2;
  const alFinal = pista.scrollLeft + pista.clientWidth >= pista.scrollWidth - 2;
  if (antes) antes.disabled = paginas ? alInicio : actual <= 0;
  if (despues) despues.disabled = paginas ? alFinal : actual >= total - 1;
};

const irA = (carrusel, indice) => {
  const pista = pistaDe(carrusel);
  const items = pista ? fotos(pista) : [];
  const destino = items[Math.max(0, Math.min(indice, items.length - 1))];
  if (!destino) return;
  const izquierda = destino.getBoundingClientRect().left - pista.getBoundingClientRect().left + pista.scrollLeft;
  pista.scrollTo({ left: izquierda, behavior: reducido() ? 'auto' : 'smooth' });
};

export const instalarCarruseles = () => {
  let quieto = null;
  const olvidarDestino = (carrusel, ms) => {
    clearTimeout(quieto);
    quieto = setTimeout(() => {
      delete carrusel.dataset.carruselDestino;
      pintar(carrusel);
    }, ms);
  };
  document.addEventListener('click', ev => {
    const boton = ev.target.closest?.('[data-carrusel-mover], [data-carrusel-ir]');
    const carrusel = boton?.closest('[data-carrusel]');
    if (!carrusel) return;
    ev.preventDefault();
    const pista = pistaDe(carrusel);
    if (!pista) return;
    if (carrusel.hasAttribute('data-carrusel-paginas')) {
      pista.scrollBy({ left: Number(boton.dataset.carruselMover) * pista.clientWidth * 0.8, behavior: reducido() ? 'auto' : 'smooth' });
      return;
    }
    // Mientras se desliza hacia una foto, la flecha cuenta desde esa (dos toques
    // seguidos avanzan dos fotos).
    const desde = carrusel.dataset.carruselDestino !== undefined
      ? Number(carrusel.dataset.carruselDestino)
      : indiceActual(pista);
    const total = fotos(pista).length;
    const destino = Math.max(0, Math.min(total - 1, boton.dataset.carruselIr !== undefined
      ? Number(boton.dataset.carruselIr)
      : desde + Number(boton.dataset.carruselMover)));
    carrusel.dataset.carruselDestino = destino;
    irA(carrusel, destino);
    olvidarDestino(carrusel, 900);
  });
  // El scroll no burbujea: se escucha en la captura. Un cuadro por vez; cuando para,
  // se olvida el destino de las flechas.
  // Al llegar el mouse o el foco, las flechas se ponen al día (si la tira entra entera,
  // no se ofrece ninguna).
  const alEntrar = ev => {
    const carrusel = ev.target.closest?.('[data-carrusel]');
    if (carrusel && !carrusel.contains(ev.relatedTarget)) pintar(carrusel);
  };
  document.addEventListener('mouseover', alEntrar);
  document.addEventListener('focusin', alEntrar);
  let pendiente = null;
  document.addEventListener('scroll', ev => {
    const carrusel = ev.target?.closest?.('[data-carrusel]');
    if (!carrusel) return;
    olvidarDestino(carrusel, 160);
    if (pendiente) return;
    pendiente = requestAnimationFrame(() => {
      pendiente = null;
      pintar(carrusel);
    });
  }, true);
};
