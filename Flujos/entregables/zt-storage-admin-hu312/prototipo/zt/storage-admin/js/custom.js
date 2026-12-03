/* Home de Administración de Storage · comportamiento del prototipo (sin backend). */
(function () {
  'use strict';
  var notice = document.querySelector('.sa-notice');
  var timer;
  function avisar(texto) {
    if (!notice) return;
    notice.textContent = texto;
    notice.hidden = false;
    window.clearTimeout(timer);
    timer = window.setTimeout(function () { notice.hidden = true; }, 6000);
  }
  function pendiente(nombre) {
    avisar('«' + nombre + '» es una pantalla de una fase posterior. Este prototipo solo muestra la página inicial del módulo.');
  }
  // Ítems del menú lateral sin pantalla en esta fase (zt-sidebar.js los genera en DOMContentLoaded)
  function enlazarMenu() {
    var nav = document.querySelector('nav.sidebar');
    (window.ZT_MENU_LOCAL || []).forEach(function (item) {
      if (!nav || item.href) return;
      var el = nav.querySelector('[data-nav="' + item.id + '"]');
      if (el) el.addEventListener('click', function (e) { e.preventDefault(); pendiente(item.label); });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', enlazarMenu); else enlazarMenu();
  document.querySelectorAll('.sa-pending').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      pendiente(el.getAttribute('data-pending') || el.textContent.trim());
    });
  });
  document.querySelectorAll('[data-sa-logout]').forEach(function (b) {
    b.addEventListener('click', function () { avisar('Cierre de sesión simulado.'); });
  });
  var btn = document.querySelector('[data-ini-top]');
  if (btn) {
    var reducir = window.matchMedia('(prefers-reduced-motion: reduce)');
    var actualizar = function () { btn.classList.toggle('is-visible', window.scrollY > 300); };
    window.addEventListener('scroll', actualizar, { passive: true });
    actualizar();
    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reducir.matches ? 'auto' : 'smooth' });
      document.getElementById('contenido').focus({ preventScroll: true });
    });
  }
})();
