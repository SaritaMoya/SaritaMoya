/**
 * Fundación Sarita Moya — capa de animación (anime.js v4).
 *
 * Se carga como módulo ES desde CDN. Si la librería no está disponible
 * (sin conexión, CDN bloqueado) o la persona pidió reducir el movimiento,
 * `mostrarTodo()` deja la página en su estado final y visible: la animación
 * es un realce, nunca un requisito para leer el contenido.
 */

const CDN = 'https://cdn.jsdelivr.net/npm/animejs@4.5.0/+esm';

const OCULTOS = '[data-revelar], [data-hero], [data-hero-img], [data-split], [data-split-cita]';

const menosMovimiento = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Deja visible todo lo que la hoja de estilos oculta a la espera de animación. */
function mostrarTodo() {
  document.documentElement.classList.remove('animar');
  document.querySelectorAll(OCULTOS).forEach((el) => {
    el.style.opacity = '1';
    el.style.transform = 'none';
  });
  document.querySelectorAll('[data-regla], [data-hero-rule]').forEach((el) => {
    el.style.transform = 'none';
  });
}

/** Envuelve cada palabra en `<span class="palabra"><span>…</span></span>`. */
function partirEnPalabras(el) {
  const palabras = el.textContent.trim().split(/\s+/);
  el.textContent = '';
  return palabras.map((palabra, i) => {
    const envoltura = document.createElement('span');
    envoltura.className = 'palabra';
    const interior = document.createElement('span');
    interior.textContent = palabra;
    envoltura.appendChild(interior);
    el.appendChild(envoltura);
    if (i < palabras.length - 1) el.appendChild(document.createTextNode(' '));
    return interior;
  });
}

if (menosMovimiento) {
  mostrarTodo();
} else {
  arrancar();
}

async function arrancar() {
  let anime;
  try {
    anime = await import(/* @vite-ignore */ CDN);
  } catch (error) {
    console.warn('anime.js no pudo cargarse; se muestra la página sin animación.', error);
    mostrarTodo();
    return;
  }

  // Avisa al documento de que la animación arrancó con éxito
  document.documentElement.dataset.animando = '1';
  document.documentElement.classList.remove('animar');

  const { animate, createTimeline, stagger, onScroll, utils } = anime;
  const SUAVE = 'out(3)';

  const hay = (sel) => document.querySelector(sel) !== null;

  /* ── 1. Entrada de la cabecera ─────────────────────────────────────── */
  const titulo = document.querySelector('[data-split]');
  const palabras = titulo ? partirEnPalabras(titulo) : [];
  if (titulo) {
    titulo.style.opacity = '1';
    if (palabras.length) {
      utils.set(palabras, { y: '110%', opacity: 0 });
    }
  }

  const entrada = createTimeline({
    defaults: { duration: 900, ease: SUAVE },
  });

  if (hay('[data-hero-rule]')) {
    utils.set('[data-hero-rule]', { scaleX: 0 });
    entrada.add('[data-hero-rule]', { scaleX: [0, 1], duration: 700 }, 0);
  }

  if (hay('[data-hero="1"]')) {
    utils.set('[data-hero="1"]', { opacity: 0, y: 12 });
    entrada.add('[data-hero="1"]', { opacity: [0, 1], y: [12, 0] }, 100);
  }

  if (palabras.length) {
    entrada.add(palabras, {
      y: ['110%', '0%'],
      opacity: [0, 1],
      duration: 1100,
      ease: 'out(4)',
    }, stagger(70, { start: 180 }));
  }

  if (hay('[data-hero-img]')) {
    utils.set('[data-hero-img]', { opacity: 0, scale: 1.08, y: 24 });
    entrada.add('[data-hero-img]', {
      opacity: [0, 1],
      scale: [1.08, 1],
      y: [24, 0],
      duration: 1300,
    }, 240);
  }

  if (hay('[data-hero="2"]')) {
    utils.set('[data-hero="2"]', { opacity: 0, y: 16 });
    entrada.add('[data-hero="2"]', { opacity: [0, 1], y: [16, 0] }, 650);
  }

  if (hay('[data-hero="3"]')) {
    utils.set('[data-hero="3"]', { opacity: 0, y: 16 });
    entrada.add('[data-hero="3"]', { opacity: [0, 1], y: [16, 0] }, 780);
  }

  if (hay('[data-hero="4"]')) {
    utils.set('[data-hero="4"]', { opacity: 0 });
    entrada.add('[data-hero="4"]', { opacity: [0, 1] }, 920);
  }

  /* Latido continuo del indicador «Desplázate» */
  if (hay('[data-hero="4"]')) {
    animate('[data-hero="4"]', {
      y: [0, 6, 0],
      duration: 2600,
      ease: 'inOutSine',
      loop: true,
      delay: 1600,
    });
  }

  /* ── 2. Revelado por scroll ─────────────────────────────────────────── */
  document.querySelectorAll('[data-revelar]').forEach((el) => {
    const grupo = el.closest('[data-revelar-grupo]');
    const indice = grupo ? Array.prototype.indexOf.call(grupo.querySelectorAll('[data-revelar]'), el) : 0;

    utils.set(el, { opacity: 0, y: 24 });

    animate(el, {
      opacity: [0, 1],
      y: [24, 0],
      duration: 900,
      ease: SUAVE,
      delay: Math.min(indice, 5) * 80,
      autoplay: onScroll({ enter: 'bottom-=80 top', sync: 'play' }),
    });
  });

  /* ── 3. La cita, palabra por palabra ──────────────────────────────── */
  const cita = document.querySelector('[data-split-cita]');
  if (cita) {
    const palabrasCita = partirEnPalabras(cita);
    cita.style.opacity = '1';
    utils.set(palabrasCita, { y: '100%', opacity: 0 });
    animate(palabrasCita, {
      y: ['100%', '0%'],
      opacity: [0, 1],
      duration: 950,
      ease: 'out(4)',
      delay: stagger(40),
      autoplay: onScroll({ enter: 'bottom-=100 top', sync: 'play' }),
    });
  }

  /* ── 4. Reglas de los valores ───────────────────────────────────────── */
  document.querySelectorAll('[data-regla]').forEach((regla) => {
    utils.set(regla, { scaleX: 0 });
    animate(regla, {
      scaleX: [0, 1],
      duration: 850,
      ease: 'inOut(3)',
      autoplay: onScroll({ enter: 'bottom-=60 top', sync: 'play' }),
    });
  });

  /* ── 5. Paralaje suave del retrato ─────────────────────────────────── */
  if (hay('[data-hero-img] img')) {
    animate('[data-hero-img] img', {
      y: [0, -32],
      ease: 'linear',
      autoplay: onScroll({ sync: true }),
    });
  }

  /* ── 6. Botones imantados ───────────────────────────────────────────── */
  if (window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('[data-iman]').forEach((boton) => {
      boton.addEventListener('pointermove', (e) => {
        const caja = boton.getBoundingClientRect();
        animate(boton, {
          x: (e.clientX - caja.left - caja.width / 2) * 0.25,
          y: (e.clientY - caja.top - caja.height / 2) * 0.28,
          duration: 350,
          ease: 'out(3)',
        });
      });

      boton.addEventListener('pointerleave', () => {
        animate(boton, { x: 0, y: 0, duration: 650, ease: 'out(4)' });
      });
    });
  }

  /* ── 7. Tarjetas de programa e interactivas ─────────────────────────── */
  document.querySelectorAll('.programa, .pilar-card, .testimonio-card, .valor-detalle, .alianza-card').forEach((tarjeta) => {
    tarjeta.addEventListener('pointerenter', () => {
      animate(tarjeta, { y: -6, duration: 400, ease: 'out(3)' });
    });
    tarjeta.addEventListener('pointerleave', () => {
      animate(tarjeta, { y: 0, duration: 600, ease: 'out(4)' });
    });
  });

  /* ── 8. Menú móvil ──────────────────────────────────────────────────── */
  const panel = document.getElementById('menu-principal');
  if (panel) {
    const enlaces = panel.querySelectorAll('a');

    document.addEventListener('menu:cambio', (e) => {
      // Si estamos en pantalla de escritorio (>1020px), jamás animar ni ocultar el menú
      if (!window.matchMedia('(max-width: 1020px)').matches) {
        panel.style.opacity = '';
        panel.style.transform = '';
        enlaces.forEach((a) => { a.style.opacity = ''; a.style.transform = ''; });
        return;
      }

      const abierto = e.detail.abierto;

      animate(panel, {
        opacity: abierto ? [0, 1] : [1, 0],
        y: abierto ? [-14, 0] : [0, -10],
        duration: abierto ? 380 : 250,
        ease: abierto ? 'out(3)' : 'in(2)',
        onComplete: () => {
          if (!abierto) {
            panel.style.opacity = '';
            panel.style.transform = '';
            enlaces.forEach((a) => { a.style.opacity = ''; a.style.transform = ''; });
          }
        }
      });

      if (abierto) {
        utils.set(enlaces, { opacity: 0, y: 10 });
        animate(enlaces, {
          opacity: 1,
          y: 0,
          duration: 450,
          ease: 'out(3)',
          delay: stagger(45, { start: 100 }),
        });
      }
    });

    window.matchMedia('(min-width: 1021px)').addEventListener('change', (e) => {
      if (e.matches) {
        panel.style.opacity = '';
        panel.style.transform = '';
        enlaces.forEach((a) => { a.style.opacity = ''; a.style.transform = ''; });
      }
    });
  }

  /* ── 9. Red de seguridad con IntersectionObserver ───────────────────── */
  if ('IntersectionObserver' in window) {
    const observador = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            if (entry.target && parseFloat(getComputedStyle(entry.target).opacity) < 0.2) {
              entry.target.style.opacity = '1';
              entry.target.style.transform = 'none';
            }
          }, 1800);
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll(OCULTOS).forEach((el) => observador.observe(el));
  }
}
