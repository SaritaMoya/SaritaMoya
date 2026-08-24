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
    return window.matchMedia('(max-width: 900px)').matches;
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
    window.matchMedia('(min-width: 901px)').addEventListener('change', function (e) {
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
})();
