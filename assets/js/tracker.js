/**
 * ══════════════════════════════════════════════════════════════════════════════
 * Fundación Sarita Moya — Sistema Integral de Trazado y Analítica Web (SEO & Analytics)
 * ══════════════════════════════════════════════════════════════════════════════
 *
 * Características:
 *  - Compatible de forma nativa con Google Analytics 4 (GA4) y Google Tag Manager (GTM).
 *  - Trazado de conversiones clave: WhatsApp (leads), llamadas (tel:), correos (mailto:),
 *    descargas de documentos institucionales, interacciones con FAQ, clics en CTAs,
 *    profundidad de scroll (25%, 50%, 75%, 90%) y tiempo de lectura activo.
 *  - Modo de depuración / desarrollo con logs enriquecidos en consola.
 *  - Respeta la privacidad y no almacena datos sensibles.
 */

(function () {
  'use strict';

  // Configuración base
  var CONFIG = {
    debug: true, // Muestra logs en consola cuando no hay GA4 configurado
    gaMeasurementId: window.SM_GA_ID || null, // Opcional: 'G-XXXXXXXXXX'
    autoInitGA: false
  };

  // Dispatcher central de eventos de analítica
  var Tracker = {
    /**
     * Envía un evento a GA4 (gtag), GTM (dataLayer) y consola de desarrollo.
     * @param {string} eventName - Nombre del evento (estándar GA4)
     * @param {Object} params - Parámetros descriptivos del evento
     */
    trackEvent: function (eventName, params) {
      params = params || {};
      params.page_location = window.location.href;
      params.page_path = window.location.pathname;
      params.page_title = document.title;
      params.timestamp = new Date().toISOString();

      // 1. Google Analytics 4 (gtag.js)
      if (typeof window.gtag === 'function') {
        window.gtag('event', eventName, params);
      }

      // 2. Google Tag Manager (dataLayer)
      if (window.dataLayer && Array.isArray(window.dataLayer)) {
        window.dataLayer.push(Object.assign({ event: eventName }, params));
      }

      // 3. Fallback de desarrollo / Depuración
      if (CONFIG.debug) {
        var estiloBadge = 'background: #8C1D4E; color: #FFFFFF; font-weight: bold; padding: 2px 6px; border-radius: 3px;';
        var estiloEvento = 'color: #C2603F; font-weight: bold;';
        console.log('%c[Trazado SEO]%c ' + eventName, estiloBadge, estiloEvento, params);
      }

      // 4. Disparar CustomEvent en el DOM para otros módulos
      try {
        var customEv = new CustomEvent('sm:track', { detail: { event: eventName, params: params } });
        document.dispatchEvent(customEv);
      } catch (e) {
        // Soporte navegadores legacy
      }
    },

    /**
     * Inicializa observadores automáticos de interacciones de usuario.
     */
    init: function () {
      this.initClickTracking();
      this.initScrollTracking();
      this.initTimeTracking();
      this.initFaqTracking();
      this.initDownloadTracking();
    },

    /**
     * Trazado de clics en WhatsApp, teléfonos, correos y botones de llamada a la acción (CTA).
     */
    initClickTracking: function () {
      var self = this;

      document.addEventListener('click', function (e) {
        var target = e.target;
        if (!target) return;

        // Buscar el enlace o botón interactivo más cercano
        var element = target.closest('a, button');
        if (!element) return;

        var href = element.getAttribute('href') || '';
        var texto = (element.textContent || '').trim().replace(/\s+/g, ' ');

        // 1. Conversión de WhatsApp (Lead / Contacto)
        if (href.indexOf('wa.me') !== -1 || href.indexOf('whatsapp.com') !== -1 || element.hasAttribute('data-whatsapp')) {
          var tema = element.getAttribute('data-whatsapp') || href;
          self.trackEvent('generate_lead', {
            channel: 'whatsapp',
            theme: tema,
            button_text: texto,
            cta_location: self.getSectionContext(element)
          });
          return;
        }

        // 2. Clic en Teléfono oficial (Llamada telefónica)
        if (href.indexOf('tel:') === 0) {
          self.trackEvent('contact_phone_click', {
            channel: 'phone',
            phone_number: href.replace('tel:', ''),
            button_text: texto,
            cta_location: self.getSectionContext(element)
          });
          return;
        }

        // 3. Clic en Correo Electrónico oficial (Email)
        if (href.indexOf('mailto:') === 0) {
          self.trackEvent('contact_email_click', {
            channel: 'email',
            email_address: href.replace('mailto:', '').split('?')[0],
            button_text: texto,
            cta_location: self.getSectionContext(element)
          });
          return;
        }

        // 4. Botones principales y CTAs
        if (element.classList.contains('boton') || element.classList.contains('nav__cta') || element.hasAttribute('data-iman')) {
          self.trackEvent('cta_click', {
            cta_text: texto,
            cta_destination: href,
            cta_location: self.getSectionContext(element)
          });
        }
      }, { passive: true });
    },

    /**
     * Trazado de descargas de documentos (PDFs, estatutos, informes de transparencia).
     */
    initDownloadTracking: function () {
      var self = this;
      document.addEventListener('click', function (e) {
        var el = e.target ? e.target.closest('a[href$=".pdf"], a[download]') : null;
        if (!el) return;

        var href = el.getAttribute('href') || '';
        var nombreDoc = (el.textContent || '').trim();
        self.trackEvent('file_download', {
          file_name: nombreDoc,
          file_url: href,
          file_extension: 'pdf',
          section: self.getSectionContext(el)
        });
      }, { passive: true });
    },

    /**
     * Trazado de lectura de preguntas frecuentes (FAQ).
     */
    initFaqTracking: function () {
      var self = this;
      var faqElements = document.querySelectorAll('details.faq-item');
      faqElements.forEach(function (faq) {
        faq.addEventListener('toggle', function () {
          if (faq.open) {
            var pregunta = faq.querySelector('.faq-pregunta span');
            var textoPregunta = pregunta ? pregunta.textContent.trim() : 'FAQ';
            self.trackEvent('faq_interaction', {
              question: textoPregunta,
              action: 'open'
            });
          }
        });
      });
    },

    /**
     * Trazado de profundidad de scroll (25%, 50%, 75%, 90%).
     */
    initScrollTracking: function () {
      var self = this;
      var hitos = [25, 50, 75, 90];
      var alcanzados = {};

      var onScroll = function () {
        var scrollActual = window.scrollY || window.pageYOffset;
        var altoVentana = window.innerHeight;
        var altoDocumento = document.documentElement.scrollHeight;
        var scrollMaximo = altoDocumento - altoVentana;

        if (scrollMaximo <= 0) return;

        var porcentaje = Math.round((scrollActual / scrollMaximo) * 100);

        hitos.forEach(function (hito) {
          if (porcentaje >= hito && !alcanzados[hito]) {
            alcanzados[hito] = true;
            self.trackEvent('scroll_depth', {
              percent_scrolled: hito
            });
          }
        });
      };

      window.addEventListener('scroll', onScroll, { passive: true });
    },

    /**
     * Trazado de permanencia y retención de lectura activa.
     */
    initTimeTracking: function () {
      var self = this;
      var intervalos = [15, 30, 60, 120];

      intervalos.forEach(function (segundos) {
        setTimeout(function () {
          if (!document.hidden) {
            self.trackEvent('engagement_time', {
              seconds_elapsed: segundos
            });
          }
        }, segundos * 1000);
      });
    },

    /**
     * Identifica en qué sección o contenedor vive un elemento para dar contexto semántico al evento.
     */
    getSectionContext: function (el) {
      var seccion = el.closest('header, footer, section, nav, main, article');
      if (!seccion) return 'cuerpo';
      if (seccion.tagName.toLowerCase() === 'header') return 'encabezado';
      if (seccion.tagName.toLowerCase() === 'footer') return 'pie_pagina';
      if (seccion.tagName.toLowerCase() === 'nav') return 'navegacion';
      if (seccion.id) return seccion.id;
      if (seccion.className) return seccion.className.split(' ')[0];
      return seccion.tagName.toLowerCase();
    }
  };

  // Exponer API en el objeto global
  window.SMTracker = Tracker;

  // Iniciar automáticamente cuando el DOM esté listo
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      Tracker.init();
    });
  } else {
    Tracker.init();
  }
})();
