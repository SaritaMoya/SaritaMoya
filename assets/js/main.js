/**
 * Fundación Sarita Moya — comportamiento base de la interfaz.
 *
 * Este archivo NO depende de anime.js: se encarga del estado (menú, barra fija,
 * año del pie, formularios y acordeones interactivos). Las animaciones viven
 * en animations.js y reaccionan a los eventos que se emiten aquí.
 */
(function () {
  'use strict';

  /* ══════════════════════════════════════════════════════════════════════
     TELÉFONO DE WHATSAPP — contacto oficial de la fundación.
     ══════════════════════════════════════════════════════════════════════ */
  var WHATSAPP = '593987654321';

  var nav = document.querySelector('[data-nav]');
  var toggle = document.querySelector('[data-toggle]');
  var menu = document.getElementById('menu-principal');

  /* ── Menú móvil ─────────────────────────────────────────────────────── */
  function esPantallaMovil() {
    return window.matchMedia('(max-width: 1020px)').matches;
  }

  function cambiarMenu(abrir) {
    if (!menu || !toggle) return;
    if (!esPantallaMovil()) {
      menu.classList.remove('esta-abierto');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      return;
    }
    menu.classList.toggle('esta-abierto', abrir);
    toggle.setAttribute('aria-expanded', String(abrir));
    toggle.setAttribute('aria-label', abrir ? 'Cerrar menú' : 'Abrir menú');
    document.body.style.overflow = abrir ? 'hidden' : '';
    document.dispatchEvent(new CustomEvent('menu:cambio', { detail: { abierto: abrir } }));
  }

  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      cambiarMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });

    menu.querySelectorAll('a').forEach(function (enlace) {
      enlace.addEventListener('click', function () {
        if (esPantallaMovil() && toggle.getAttribute('aria-expanded') === 'true') {
          cambiarMenu(false);
        }
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && esPantallaMovil() && toggle.getAttribute('aria-expanded') === 'true') {
        cambiarMenu(false);
        toggle.focus();
      }
    });

    // Al volver a escritorio (arriba de 900px) el panel se cierra y se limpian estilos inline.
    window.matchMedia('(min-width: 1021px)').addEventListener('change', function (e) {
      if (e.matches) {
        cambiarMenu(false);
        menu.style.opacity = '';
        menu.style.transform = '';
        menu.querySelectorAll('a').forEach(function (a) {
          a.style.opacity = '';
          a.style.transform = '';
        });
      }
    });
  }

  /* ── Barra de navegación al hacer scroll ────────────────────────────── */
  if (nav) {
    var fija = null;
    var actualizarNav = function () {
      var deberia = window.scrollY > 20;
      if (deberia !== fija) {
        fija = deberia;
        nav.classList.toggle('esta-fija', fija);
      }
    };
    actualizarNav();
    window.addEventListener('scroll', actualizarNav, { passive: true });
    window.addEventListener('resize', actualizarNav, { passive: true });
  }

  /* ── Botones de WhatsApp ────────────────────────────────────────────── */
  var numero = WHATSAPP.replace(/\D/g, '');

  document.querySelectorAll('[data-whatsapp]').forEach(function (boton) {
    if (!numero) return;

    boton.href = 'https://wa.me/' + numero +
                 '?text=' + encodeURIComponent(boton.dataset.whatsapp);
    boton.target = '_blank';
    boton.rel = 'noopener';
    boton.classList.remove('boton--pendiente');
    boton.removeAttribute('aria-disabled');
    if (boton.dataset.textoActivo) boton.textContent = boton.dataset.textoActivo;
  });

  /* ── Acordeón de Preguntas Frecuentes (FAQ) ─────────────────────────── */
  var faqItems = document.querySelectorAll('details.faq-item');
  if (faqItems.length) {
    faqItems.forEach(function (item) {
      item.addEventListener('toggle', function () {
        if (item.open) {
          faqItems.forEach(function (otro) {
            if (otro !== item && otro.open) otro.open = false;
          });
        }
      });
    });
  }

  /* ── Año actual en el pie ───────────────────────────────────────────── */
  var anio = document.querySelector('[data-anio]');
  if (anio) anio.textContent = String(new Date().getFullYear());

  /* ── Galería de fotografías: filtros, carrusel y visor Lightbox ─────── */
  var itemsGaleria = Array.prototype.slice.call(document.querySelectorAll('[data-galeria-item]'));
  var botonesFiltro = document.querySelectorAll('[data-filtro]');
  var visor = document.getElementById('visorFoto');
  var pista = document.getElementById('galeriaPista');
  var btnCarruselPrev = document.getElementById('galeriaPrev');
  var btnCarruselNext = document.getElementById('galeriaNext');
  var contenedorPuntos = document.getElementById('galeriaPuntos');

  function obtenerVisibles() {
    return itemsGaleria.filter(function (el) {
      return !el.classList.contains('esta-oculto');
    });
  }

  /* ── Controles del carrusel horizontal (cíclico / loop) ────────────── */
  if (pista && itemsGaleria.length) {
    function pasoDesplazamiento() {
      var visibles = obtenerVisibles();
      if (!visibles.length) return 300;
      var estilo = window.getComputedStyle(pista);
      var gap = parseFloat(estilo.columnGap || estilo.gap) || 24;
      return visibles[0].getBoundingClientRect().width + gap;
    }

    function totalPaginas() {
      var visibles = obtenerVisibles();
      if (!visibles.length) return 1;
      var paso = pasoDesplazamiento();
      var visiblesEnPantalla = Math.max(1, Math.round((pista.clientWidth + 24) / paso));
      return Math.max(1, visibles.length - visiblesEnPantalla + 1);
    }

    function actualizarControlesCarrusel() {
      var paginas = totalPaginas();
      var sinDesplazamiento = paginas <= 1;

      if (btnCarruselPrev) btnCarruselPrev.disabled = sinDesplazamiento;
      if (btnCarruselNext) btnCarruselNext.disabled = sinDesplazamiento;

      var puntos = contenedorPuntos ? contenedorPuntos.querySelectorAll('.carrusel__punto') : [];
      if (puntos.length) {
        var indice = Math.round(pista.scrollLeft / pasoDesplazamiento());
        puntos.forEach(function (p, i) {
          p.classList.toggle('esta-activo', i === Math.min(indice, puntos.length - 1));
        });
      }
    }

    function regenerarPuntos() {
      if (!contenedorPuntos) return;
      contenedorPuntos.innerHTML = '';
      var paginas = totalPaginas();
      for (var idx = 0; idx < paginas; idx++) {
        (function (i) {
          var punto = document.createElement('button');
          punto.type = 'button';
          punto.className = 'carrusel__punto' + (i === 0 ? ' esta-activo' : '');
          punto.setAttribute('aria-label', 'Ir a posición ' + (i + 1));
          punto.addEventListener('click', function () {
            pista.scrollTo({ left: i * pasoDesplazamiento(), behavior: 'smooth' });
          });
          contenedorPuntos.appendChild(punto);
        })(idx);
      }
      actualizarControlesCarrusel();
    }

    if (btnCarruselPrev) {
      btnCarruselPrev.addEventListener('click', function () {
        var maxScroll = pista.scrollWidth - pista.clientWidth;
        if (pista.scrollLeft <= 10) {
          // Si está en el inicio, salta al final
          pista.scrollTo({ left: maxScroll, behavior: 'smooth' });
        } else {
          pista.scrollBy({ left: -pasoDesplazamiento(), behavior: 'smooth' });
        }
      });
    }

    if (btnCarruselNext) {
      btnCarruselNext.addEventListener('click', function () {
        var maxScroll = pista.scrollWidth - pista.clientWidth;
        if (pista.scrollLeft >= maxScroll - 10) {
          // Si llegó al final, vuelve al inicio
          pista.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          pista.scrollBy({ left: pasoDesplazamiento(), behavior: 'smooth' });
        }
      });
    }

    pista.addEventListener('scroll', actualizarControlesCarrusel, { passive: true });
    window.addEventListener('resize', regenerarPuntos, { passive: true });
    regenerarPuntos();
  }

  /* ── Filtros por categoría ──────────────────────────────────────────── */
  if (botonesFiltro.length && itemsGaleria.length) {
    botonesFiltro.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var categoria = btn.dataset.filtro;
        botonesFiltro.forEach(function (b) {
          var activo = b === btn;
          b.classList.toggle('esta-activo', activo);
          b.setAttribute('aria-selected', String(activo));
        });

        itemsGaleria.forEach(function (item) {
          var coincide = categoria === 'todas' || item.dataset.categoria === categoria;
          item.classList.toggle('esta-oculto', !coincide);
        });

        if (pista) {
          pista.scrollTo({ left: 0, behavior: 'smooth' });
          setTimeout(function () {
            if (typeof regenerarPuntos === 'function') regenerarPuntos();
          }, 50);
        }
      });
    });
  }

  /* ── Visor ampliado (Lightbox) ──────────────────────────────────────── */
  if (visor && itemsGaleria.length) {
    var visorImg = document.getElementById('visorFotoImg');
    var visorTexto = document.getElementById('visorFotoTexto');
    var visorContador = document.getElementById('visorFotoContador');
    var btnCerrar = document.getElementById('visorFotoCerrar');
    var btnPrev = document.getElementById('visorFotoPrev');
    var btnNext = document.getElementById('visorFotoNext');
    var indiceActual = 0;

    function mostrarFoto(indice) {
      var lista = obtenerVisibles();
      if (!lista.length) return;
      indiceActual = (indice + lista.length) % lista.length;
      var item = lista[indiceActual];
      var img = item.querySelector('img');
      if (!img) return;

      visorImg.src = img.currentSrc || img.src;
      visorImg.alt = img.alt;
      visorTexto.textContent = item.dataset.caption || img.alt;
      if (visorContador) {
        visorContador.textContent = (indiceActual + 1) + ' / ' + lista.length;
      }
      visor.classList.add('abierto');
      visor.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }

    function cerrarVisor() {
      visor.classList.remove('abierto');
      visor.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    itemsGaleria.forEach(function (item) {
      item.setAttribute('tabindex', '0');
      item.addEventListener('click', function () {
        var lista = obtenerVisibles();
        mostrarFoto(lista.indexOf(item));
      });
      item.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          var lista = obtenerVisibles();
          mostrarFoto(lista.indexOf(item));
        }
      });
    });

    if (btnPrev) btnPrev.addEventListener('click', function () { mostrarFoto(indiceActual - 1); });
    if (btnNext) btnNext.addEventListener('click', function () { mostrarFoto(indiceActual + 1); });
    if (btnCerrar) btnCerrar.addEventListener('click', cerrarVisor);

    visor.addEventListener('click', function (e) {
      if (e.target === visor) cerrarVisor();
    });

    document.addEventListener('keydown', function (e) {
      if (!visor.classList.contains('abierto')) return;
      if (e.key === 'Escape') cerrarVisor();
      if (e.key === 'ArrowLeft') mostrarFoto(indiceActual - 1);
      if (e.key === 'ArrowRight') mostrarFoto(indiceActual + 1);
    });
  }
})();
