// Movimiento de las experiencias del portfolio (link, página profesional y vista previa del
// editor; nunca mientras se edita, porque el documento se vuelve a dibujar con cada tecla).
//
// Sin librerías: IntersectionObserver para las apariciones, un solo requestAnimationFrame
// para parallax y lo que sigue al cursor, y CSS para el resto. Solo se animan transform y
// opacity (no fuerzan a recalcular el diseño). Todo se limpia al volver a dibujar.
//
// Niveles (tema.movimiento): «completo», «sutil» (solo apariciones) y «ninguno». Con
// prefers-reduced-motion la página queda quieta, sin importar el nivel. Lo táctil no tiene
// efectos de cursor: los textos y fotos se ven completos sin pasar el mouse.

let limpiarAnterior = null;

const reducido = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const punteroFino = () => typeof matchMedia === 'function' && matchMedia('(hover: hover) and (pointer: fine)').matches;

// Lo que aparece al bajar: además de lo marcado con data-revelar en el HTML.
const REVELAR = [
  '.pf-sec__cab',
  '.pf-sobre__foto',
  '.pf-sobre__texto > *',
  '.pf-numeros__item',
  '.pf-trayecto__item',
  '.pf-herramientas',
  '.pf-contacto > *'
].join(', ');

// «+1.200», «4,9», «98%», «x3»: anima solo el número, con el mismo formato que escribió el dueño.
export const partirNumero = texto => {
  const m = /^(\D*?)(\d{1,3}(?:\.\d{3})+|\d+)(?:,(\d+))?(.*)$/s.exec(String(texto || '').trim());
  if (!m) return null;
  const [, antes, entero, decimales = '', despues] = m;
  const agrupado = entero.includes('.');
  const valor = Number(entero.replace(/\./g, '')) + (decimales ? Number(`0.${decimales}`) : 0);
  if (!Number.isFinite(valor) || valor === 0) return null;
  const formato = v => {
    const fijo = v.toFixed(decimales.length);
    const [e, d] = fijo.split('.');
    const ent = agrupado ? e.replace(/\B(?=(\d{3})+(?!\d))/g, '.') : e;
    return `${antes}${ent}${d ? `,${d}` : ''}${despues}`;
  };
  return { valor, formato };
};

/**
 * Prende el movimiento en el documento del portfolio.
 * `raizScroll`: el elemento que se desplaza (el visor del editor) o null (la ventana).
 */
export const montarMovimiento = (doc, { raizScroll = null } = {}) => {
  limpiarAnterior?.();
  limpiarAnterior = null;
  const pfx = doc?.querySelector('.pfx');
  if (!pfx) return;
  const nivel = reducido() ? 'ninguno' : pfx.dataset.movimiento || 'completo';
  pfx.classList.remove('pf-mov', 'pf-mov--sutil');
  if (nivel === 'ninguno' || typeof IntersectionObserver === 'undefined') return;

  const corte = new AbortController();
  const { signal } = corte;
  const completo = nivel === 'completo';
  const fino = completo && punteroFino();
  pfx.classList.add('pf-mov');
  if (!completo) pfx.classList.add('pf-mov--sutil');

  // ---------- Apariciones ----------
  pfx.querySelectorAll(REVELAR).forEach(el => { if (!el.hasAttribute('data-revelar')) el.setAttribute('data-revelar', ''); });
  const contar = el => {
    const n = partirNumero(el.textContent);
    if (!n || !completo) return;
    const inicio = performance.now();
    const dur = 1400;
    const paso = ahora => {
      if (signal.aborted) return;
      const t = Math.min(1, (ahora - inicio) / dur);
      const curva = 1 - Math.pow(1 - t, 4);
      el.textContent = n.formato(n.valor * curva);
      if (t < 1) requestAnimationFrame(paso);
      else el.textContent = n.formato(n.valor);
    };
    requestAnimationFrame(paso);
  };
  // Las fotos con máscara arrancan recortadas del todo (clip-path), y así el navegador las da
  // por invisibles: se observa su contenedor y, cuando aparece, se descubren.
  const mascaras = new Map();
  pfx.querySelectorAll('[data-revelar="mascara"]').forEach(el => {
    const padre = el.parentElement;
    if (!mascaras.has(padre)) mascaras.set(padre, []);
    mascaras.get(padre).push(el);
  });
  const observador = new IntersectionObserver(entradas => {
    entradas.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target;
      if (el.matches('[data-revelar]:not([data-revelar="mascara"]), .pf-h__datos')) el.classList.add('pf-visto');
      mascaras.get(el)?.forEach(m => m.classList.add('pf-visto'));
      el.querySelectorAll('[data-contar]').forEach(contar);
      if (el.matches('[data-contar]')) contar(el);
      observador.unobserve(el);
    });
  }, { root: raizScroll, rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
  const observados = new Set([...pfx.querySelectorAll('[data-revelar]:not([data-revelar="mascara"]), .pf-h__datos'), ...mascaras.keys()]);
  observados.forEach(el => observador.observe(el));

  // ---------- Barra de progreso de lectura ----------
  const progreso = document.createElement('div');
  progreso.className = 'pf-progreso';
  progreso.setAttribute('aria-hidden', 'true');
  pfx.prepend(progreso);

  // ---------- Parallax, cursor y progreso: un solo cuadro por vez ----------
  const scroller = raizScroll || window;
  const altoVista = () => (raizScroll ? raizScroll.clientHeight : window.innerHeight);
  // En táctil no hay parallax: en el celular las fotos se corrían dentro de su máscara y el
  // scroll con el dedo ya mueve todo.
  const paralajes = fino ? [...pfx.querySelectorAll('[data-parallax]')] : [];
  let pendiente = false;
  const cuadro = () => {
    pendiente = false;
    const vh = altoVista();
    const arriba = raizScroll ? raizScroll.getBoundingClientRect().top : 0;
    const caja = pfx.getBoundingClientRect();
    const recorrido = Math.max(1, caja.height - vh);
    progreso.style.transform = `scaleX(${Math.min(1, Math.max(0, (arriba - caja.top) / recorrido)).toFixed(4)})`;
    paralajes.forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.bottom < arriba - 200 || r.top > arriba + vh + 200) return;
      const centro = r.top + r.height / 2 - arriba - vh / 2;
      const f = Number(el.dataset.parallax) || 0.1;
      el.style.setProperty('--pf-py', `${(-centro * f).toFixed(1)}px`);
    });
  };
  const pedirCuadro = () => {
    if (pendiente) return;
    pendiente = true;
    requestAnimationFrame(cuadro);
  };
  scroller.addEventListener('scroll', pedirCuadro, { passive: true, signal });
  window.addEventListener('resize', pedirCuadro, { passive: true, signal });
  pedirCuadro();

  if (fino) {
    // Formas de la portada (Collage): se corren según la posición del cursor, cada una a su
    // profundidad.
    const hero = pfx.querySelector('.pf-h');
    const formas = [...pfx.querySelectorAll('[data-flotar]')];
    hero?.addEventListener('pointermove', ev => {
      const r = hero.getBoundingClientRect();
      const dx = (ev.clientX - r.left) / r.width - 0.5;
      const dy = (ev.clientY - r.top) / r.height - 0.5;
      formas.forEach(f => {
        const k = Number(f.dataset.flotar) || 0.5;
        f.style.setProperty('--pf-fx', `${(dx * 60 * k).toFixed(1)}px`);
        f.style.setProperty('--pf-fy', `${(dy * 60 * k).toFixed(1)}px`);
      });
    }, { signal });

    // Luz que sigue al cursor (Terminal, Blueprint y la grilla bento).
    pfx.querySelectorAll('[data-foco]').forEach(el => {
      el.addEventListener('pointermove', ev => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--pf-mx', `${((ev.clientX - r.left) / r.width * 100).toFixed(1)}%`);
        el.style.setProperty('--pf-my', `${((ev.clientY - r.top) / r.height * 100).toFixed(1)}%`);
      }, { signal });
    });

    // Tarjetas que se inclinan apenas hacia el cursor (Pulso y Blueprint).
    pfx.querySelectorAll('[data-inclinar]').forEach(el => {
      el.addEventListener('pointermove', ev => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--pf-rx', `${(((ev.clientY - r.top) / r.height - 0.5) * -6).toFixed(2)}deg`);
        el.style.setProperty('--pf-ry', `${(((ev.clientX - r.left) / r.width - 0.5) * 6).toFixed(2)}deg`);
      }, { signal });
      el.addEventListener('pointerleave', () => {
        el.style.removeProperty('--pf-rx');
        el.style.removeProperty('--pf-ry');
      }, { signal });
    });

    // Botones magnéticos: se acercan unos píxeles al cursor.
    pfx.querySelectorAll('[data-magnetico]').forEach(el => {
      el.addEventListener('pointermove', ev => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--pf-bx', `${((ev.clientX - r.left - r.width / 2) * 0.18).toFixed(1)}px`);
        el.style.setProperty('--pf-by', `${((ev.clientY - r.top - r.height / 2) * 0.3).toFixed(1)}px`);
      }, { signal });
      el.addEventListener('pointerleave', () => {
        el.style.removeProperty('--pf-bx');
        el.style.removeProperty('--pf-by');
      }, { signal });
    });

    // Índice de proyectos (Monografía): la foto del proyecto sigue al cursor sobre su fila.
    const filas = [...pfx.querySelectorAll('[data-vista-src]')];
    if (filas.length) {
      const vista = document.createElement('div');
      vista.className = 'pf-cursor-vista';
      vista.setAttribute('aria-hidden', 'true');
      vista.innerHTML = '<img alt="">';
      pfx.append(vista);
      const img = vista.firstElementChild;
      let x = 0, y = 0, ax = 0, ay = 0, activo = false, girando = false;
      const seguir = () => {
        ax += (x - ax) * 0.18;
        ay += (y - ay) * 0.18;
        vista.style.transform = `translate3d(${ax.toFixed(1)}px, ${ay.toFixed(1)}px, 0) translate(-50%, -50%)`;
        if ((activo || Math.abs(x - ax) > 0.5) && !signal.aborted) requestAnimationFrame(seguir);
        else girando = false;
      };
      filas.forEach(fila => {
        fila.addEventListener('pointerenter', () => {
          if (fila.closest('details')?.open) return;
          img.src = fila.dataset.vistaSrc;
          activo = true;
          vista.classList.add('pf-cursor-vista--activa');
          if (!girando) { girando = true; requestAnimationFrame(seguir); }
        }, { signal });
        fila.addEventListener('pointermove', ev => {
          const r = pfx.getBoundingClientRect();
          x = ev.clientX - r.left;
          y = ev.clientY - r.top;
        }, { signal });
        const salir = () => { activo = false; vista.classList.remove('pf-cursor-vista--activa'); };
        fila.addEventListener('pointerleave', salir, { signal });
        fila.addEventListener('click', salir, { signal });
      });
    }
  }

  limpiarAnterior = () => {
    corte.abort();
    observador.disconnect();
    progreso.remove();
    pfx.querySelector('.pf-cursor-vista')?.remove();
  };
};

// Para cuando se sale del portfolio (el editor pasa a una propuesta).
export const desmontarMovimiento = () => {
  limpiarAnterior?.();
  limpiarAnterior = null;
};
