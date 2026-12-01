/**
 * NAV-MEGAMENU.JS — Megamenú de escritorio "Servicios de salud" (menu-3).
 * Patrón disclosure: botón con aria-expanded/aria-controls; el panel va
 * dentro del mismo nav-item (orden de Tab correcto) y se posiciona con
 * position:fixed para no ser recortado por el scroll del nav.
 * Abre con clic/Enter/Espacio/ArrowDown y con hover de mouse (extra, no
 * requerido). Cierra con Escape (devuelve foco al botón), clic fuera,
 * salida del foco o resize. Requiere nav-megamenu-data.js.
 */
(function () {
  function esc(v) {
    return String(v == null ? '' : v).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#039;');
  }
  function renderItem(it) {
    if (it.children) {
      return '<li class="mm-item mm-item--parent"><span class="mm-parent">' + esc(it.label) + '</span>' +
        '<ul class="mm-sublist">' + it.children.map(function (c) {
          return '<li><a class="mm-link mm-link--sub" href="' + esc(c.href) + '">' + esc(c.label) + '</a></li>';
        }).join('') + '</ul></li>';
    }
    return '<li class="mm-item"><a class="mm-link" href="' + esc(it.href) + '">' + esc(it.label) + '</a></li>';
  }
  function renderPanel(data) {
    return data.groups.map(function (g) {
      return '<section class="mm-group" aria-labelledby="mm-h-' + g.id + '">' +
        '<h2 class="mm-heading" id="mm-h-' + g.id + '"><span class="mm-heading__icon" aria-hidden="true"><i class="icon ' + esc(g.icon) + ' icon-24"></i></span>' + esc(g.title) + '</h2>' +
        '<ul class="mm-list">' + g.items.map(renderItem).join('') + '</ul></section>';
    }).join('');
  }
  function init() {
    var data = window.MEGAMENU_SERVICIOS;
    var button = document.querySelector('[data-megamenu-id]');
    if (!data || !button) return;
    var wrapper = button.closest('.mp-web-header__nav-item');
    var navEl = button.closest('.mp-web-header__nav');
    if (!wrapper || !navEl) return;
    var panel = document.createElement('div');
    panel.className = 'mm-panel';
    panel.id = 'megamenu-' + data.id;
    panel.setAttribute('role', 'group');
    panel.setAttribute('aria-label', data.label);
    panel.innerHTML = renderPanel(data);
    wrapper.appendChild(panel);
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-controls', panel.id);
    var timer = null;
    function position() {
      var nav = navEl.getBoundingClientRect();
      var btn = button.getBoundingClientRect();
      var w = panel.offsetWidth;
      var left = Math.min(btn.left, window.innerWidth - w - 16);
      panel.style.top = nav.bottom + 'px';
      panel.style.left = Math.max(16, left) + 'px';
    }
    function isOpen() { return panel.classList.contains('is-open'); }
    function open() {
      clearTimeout(timer);
      position();
      panel.classList.add('is-open');
      button.setAttribute('aria-expanded', 'true');
      button.classList.add('mp-web-header__nav-link--is-hover');
    }
    function close(returnFocus) {
      clearTimeout(timer);
      panel.classList.remove('is-open');
      button.setAttribute('aria-expanded', 'false');
      button.classList.remove('mp-web-header__nav-link--is-hover');
      if (returnFocus) button.focus();
    }
    button.addEventListener('click', function () { isOpen() ? close(false) : open(); });
    button.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        open();
        var first = panel.querySelector('a');
        if (first) first.focus();
      }
    });
    wrapper.addEventListener('pointerenter', function (e) {
      if (e.pointerType === 'mouse') open();
    });
    wrapper.addEventListener('pointerleave', function (e) {
      if (e.pointerType !== 'mouse') return;
      clearTimeout(timer);
      timer = setTimeout(function () { close(false); }, 160);
    });
    wrapper.addEventListener('focusout', function (e) {
      if (isOpen() && !wrapper.contains(e.relatedTarget)) close(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isOpen()) {
        var inside = panel.contains(document.activeElement);
        close(inside || document.activeElement === button);
      }
    });
    document.addEventListener('click', function (e) {
      if (isOpen() && !wrapper.contains(e.target)) close(false);
    });
    var lastW = window.innerWidth;
    window.addEventListener('resize', function () {
      if (window.innerWidth !== lastW) { lastW = window.innerWidth; close(false); }
    });
    var inner = document.querySelector('.proto-header__nav-inner');
    if (inner) inner.addEventListener('scroll', function () { close(false); }, { passive: true });
    if (/[?&]abrir=servicios/.test(location.search)) open();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
