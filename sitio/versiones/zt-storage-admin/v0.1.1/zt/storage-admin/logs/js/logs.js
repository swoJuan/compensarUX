/* ============================================================
 * Logs de módulos (ZT · Administración de Storage · HU 04)
 * Comportamiento del prototipo: vista de SOLO LECTURA, datos ficticios generados en memoria,
 * sin backend, sin autenticación ni permisos reales. Estados según Figma «Fase 04 · Logs · Kiro»
 * (17613:153975): principal, detalle (drawer), cargando, log sin registros, sin resultados, error.
 * El panel «Estados (demo)» no es parte del producto. Reutiliza ZTAlert, ZTDropdown y ZTDatePicker.
 * ============================================================ */
(function () {
  'use strict';

  /* ───────── Datos modelo (ficticios) ───────── */
  var LOGS = [1240, 86, 3210, 0, 540, 27, 1893];                 // «Log de módulo 1…7» (nombres por confirmar); el 4 no tiene registros
  var TYPES = { info: 'Información', warn: 'Advertencia', error: 'Error' };
  var BADGE = { info: 'mp-badge--info', warn: 'mp-badge--warning', error: 'mp-badge--error' };
  var PATTERN = ['error', 'warn', 'info', 'info', 'warn', 'info', 'info', 'error', 'info', 'info'];
  var FIRST = [21, 92, 83, 169, 203, 209, 215, 307, 271];                       // segundos entre los 10 primeros (Figma)
  var REST = [18, 41, 33, 52, 29, 47, 38, 60, 25, 44];                          // segundos entre el resto (ilustrativo)
  var BASE = new Date(2026, 11, 2, 14, 32, 8).getTime();
  var DEF_FROM = '2026-12-01', DEF_TO = '2026-12-02', PAGE = 10;
  var cache = {};
  function logData(k) {
    if (cache[k]) return cache[k];
    var n = LOGS[k], out = [], t = BASE - k * 37000;
    for (var i = 0; i < n; i++) {
      if (i > 0) t -= (i <= FIRST.length ? FIRST[i - 1] : REST[(i + k) % REST.length]) * 1000;
      out.push({ i: i, ts: t, type: PATTERN[(i + k) % PATTERN.length] });
    }
    return (cache[k] = out);
  }
  function pad(n, l) { n = String(n); while (n.length < (l || 2)) n = '0' + n; return n; }
  function fmt(ts) {
    var d = new Date(ts);
    return pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '/' + d.getFullYear() + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds());
  }
  function desc(r) { return 'Descripción ilustrativa del evento ' + (r.i + 1); }
  function num(n) { return n.toLocaleString('es-CO'); }

  /* ───────── Estado ───────── */
  var S;
  function fresh() { return { log: 0, from: DEF_FROM, to: DEF_TO, type: 'all', q: '', page: 1, mode: 'ok', open: null }; }
  var timers = [];
  function later(fn, ms) { var t = setTimeout(fn, ms); timers.push(t); return t; }
  function clearTimers() { timers.forEach(clearTimeout); timers = []; }
  var $ = function (id) { return document.getElementById(id); };
  function h(tag, cls, attrs, kids) {
    var e = document.createElement(tag); if (cls) e.className = cls;
    if (attrs) Object.keys(attrs).forEach(function (k) { if (attrs[k] == null || attrs[k] === false) return; if (k === 'text') e.textContent = attrs[k]; else e.setAttribute(k, attrs[k] === true ? '' : attrs[k]); });
    (kids || []).forEach(function (c) { if (c) e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return e;
  }
  function ico(name, size) { return h('span', 'icon icon-' + name + ' icon-' + (size || 24), { 'aria-hidden': 'true' }); }
  function say(t) { var l = $('lg-live'); l.textContent = ''; later(function () { l.textContent = t; }, 30); }
  function logName(k) { return 'Log de módulo ' + (k + 1); }

  function filtered() {
    var from = S.from ? new Date(S.from + 'T00:00:00').getTime() : -Infinity;
    var to = S.to ? new Date(S.to + 'T23:59:59').getTime() : Infinity;
    var q = S.q.trim().toLowerCase();
    return logData(S.log).filter(function (r) {
      if (r.ts < from || r.ts > to) return false;
      if (S.type !== 'all' && r.type !== S.type) return false;
      if (q && (desc(r).toLowerCase().indexOf(q) < 0 && fmt(r.ts).indexOf(q) < 0)) return false;
      return true;
    });
  }

  /* ───────── Toasts ───────── */
  function toast(type, msg) {
    var box = $('lg-toasts');
    while (box.children.length >= 3) box.removeChild(box.firstChild);
    var a = window.ZTAlert.create({ type: type, description: msg });
    a.classList.add('mp-alert--dismissible');
    var x = h('button', 'lg-iconbtn mp-alert__close', { type: 'button', 'aria-label': 'Cerrar notificación' }, [ico('x', 24)]);
    a.appendChild(x); box.appendChild(a);
    var t;
    function close() { clearTimeout(t); if (a.parentNode) a.parentNode.removeChild(a); }
    function arm() { clearTimeout(t); t = setTimeout(close, 6000); }
    a.addEventListener('mouseenter', function () { clearTimeout(t); }); a.addEventListener('focusin', function () { clearTimeout(t); });
    a.addEventListener('mouseleave', arm); a.addEventListener('focusout', arm);
    x.addEventListener('click', close); arm();
  }
  function copy(text, label) {
    function ok() { toast('success', label + ' copiado.'); }
    function ko() { toast('error', 'No pudimos copiar. Intenta nuevamente.'); }
    try {
      if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(text).then(ok, ko); return; }
      var t = document.createElement('textarea'); t.value = text; t.style.position = 'fixed'; t.style.opacity = '0'; document.body.appendChild(t); t.select();
      var done = document.execCommand('copy'); document.body.removeChild(t); done ? ok() : ko();
    } catch (e) { ko(); }
  }

  /* ───────── Render ───────── */
  function stateBox(kind) {
    var d = {
      empty: ['receipt', 'Este log aún no tiene registros', 'Cuando haya actividad en este módulo, los registros aparecerán aquí.', 'Sin registros'],
      none: ['magnifying-glass', 'No encontramos registros con esos filtros', 'Prueba con otro rango de fechas, otro tipo de registro o un término de búsqueda distinto.', '0 resultados', 'Limpiar filtros'],
      error: ['warning-circle', 'No pudimos cargar los registros', 'Ocurrió un problema al consultar este log. Intenta de nuevo en unos minutos.', 'No disponible', 'Reintentar']
    }[kind];
    var box = h('div', null, null, [
      h('span', 'lg-state__ico', { 'aria-hidden': 'true' }, [ico(d[0], 32)]),
      h('p', 'lg-state__t', { text: d[1], role: kind === 'error' ? 'alert' : 'status' }),
      h('p', 'lg-state__d', { text: d[2] })]);
    box.style.cssText = 'display:contents';
    if (d[4]) {
      var b = h('button', 'mp-btn mp-btn--secundario', { type: 'button', text: d[4] });
      b.addEventListener('click', kind === 'error' ? retry : clearFilters); box.appendChild(b);
    }
    return { el: box, sum: d[3] };
  }
  function render() {
    var table = $('lg-table'), rows = $('lg-rows'), st = $('lg-state'), foot = $('lg-tfoot');
    $('lg-sum-log').textContent = logName(S.log);
    rows.innerHTML = ''; st.innerHTML = ''; st.hidden = true; table.hidden = false; foot.hidden = true;
    table.setAttribute('aria-busy', S.mode === 'loading' ? 'true' : 'false');
    var ord = $('lg-sum-ord');
    if (S.mode === 'loading') {
      ord.textContent = 'Cargando registros…';
      var sk = h('div', 'lg-skel', { role: 'status' }, [h('span', 'lg-sr', { text: 'Cargando registros' })]);
      for (var i = 0; i < 6; i++) sk.appendChild(h('div', 'lg-skel__row', { 'aria-hidden': 'true' }, [h('div', 'lg-skel__b'), h('div', 'lg-skel__b lg-skel__b--s'), h('div', 'lg-skel__b'), h('div', 'lg-skel__b lg-skel__b--s')]));
      rows.appendChild(sk); return;
    }
    if (S.mode === 'error') { var e = stateBox('error'); ord.textContent = e.sum; table.hidden = true; st.hidden = false; st.appendChild(e.el); say('No pudimos cargar los registros'); return; }
    var total = LOGS[S.log];
    if (total === 0) { var m = stateBox('empty'); ord.textContent = m.sum; table.hidden = true; st.hidden = false; st.appendChild(m.el); say('Este log aún no tiene registros'); return; }
    var list = filtered();
    if (!list.length) { var n = stateBox('none'); ord.textContent = n.sum; table.hidden = true; st.hidden = false; st.appendChild(n.el); say('No encontramos registros con esos filtros'); return; }
    ord.textContent = 'Más recientes primero';
    var pages = Math.ceil(list.length / PAGE); if (S.page > pages) S.page = pages;
    var start = (S.page - 1) * PAGE, view = list.slice(start, start + PAGE);
    view.forEach(function (r) {
      var btn = h('button', 'lg-link', { type: 'button', text: 'Ver detalle', 'aria-label': 'Ver detalle del registro del ' + fmt(r.ts) });
      btn.addEventListener('click', function () { openDrawer(r, btn); });
      rows.appendChild(h('div', 'lg-row', { role: 'row' }, [
        h('span', 'lg-cell lg-cell--date', { role: 'cell', text: fmt(r.ts) }),
        h('span', 'lg-cell lg-cell--type', { role: 'cell' }, [h('span', 'mp-badge ' + BADGE[r.type], { text: TYPES[r.type] })]),
        h('span', 'lg-cell lg-cell--desc', { role: 'cell', text: desc(r) }),
        h('span', 'lg-cell lg-cell--act', { role: 'cell' }, [btn])]));
    });
    foot.hidden = false;
    $('lg-showing').textContent = 'Mostrando ' + num(start + 1) + '–' + num(start + view.length) + ' de ' + num(list.length) + ' registros (dato ilustrativo)';
    $('lg-prev').disabled = S.page <= 1; $('lg-next').disabled = S.page >= pages;
  }
  function setSelect(sel, v) { sel.value = v; sel.dispatchEvent(new Event('change', { bubbles: true })); }
  function syncInputs() {
    setSelect($('lg-log'), String(S.log)); $('lg-from').value = S.from; $('lg-from').dispatchEvent(new Event('change', { bubbles: true }));
    $('lg-to').value = S.to; $('lg-to').dispatchEvent(new Event('change', { bubbles: true })); setSelect($('lg-type'), S.type); $('lg-q').value = S.q;
  }
  function flashLoading() { S.mode = 'loading'; render(); later(function () { S.mode = 'ok'; render(); }, 500); }
  function retry() { S.mode = 'loading'; render(); later(function () { S.mode = 'ok'; render(); }, 700); }
  function clearFilters() { S.from = DEF_FROM; S.to = DEF_TO; S.type = 'all'; S.q = ''; S.page = 1; syncInputs(); flashLoading(); }

  /* ───────── Drawer de detalle (solo lectura) ───────── */
  var opener = null;
  function techFields(r) { return [1, 2, 3].map(function (j) { return ['Campo técnico ' + j + ' (por confirmar)', 'valor-ilustrativo-' + pad(r.i * 3 + j, 4)]; }); }
  function openDrawer(r, from) {
    opener = from || document.activeElement; S.open = r;
    $('lg-dr-sub').textContent = logName(S.log) + ' · Solo lectura';
    $('lg-dr-date').textContent = fmt(r.ts);
    $('lg-dr-type').innerHTML = ''; $('lg-dr-type').appendChild(h('span', 'mp-badge ' + BADGE[r.type], { text: TYPES[r.type] }));
    $('lg-dr-log').textContent = logName(S.log) + ' (nombre por confirmar)';
    $('lg-dr-desc').textContent = desc(r) + '. Aquí se mostrará el texto completo del registro.';
    var ul = $('lg-tech'); ul.innerHTML = '';
    techFields(r).forEach(function (f) {
      var b = h('button', 'lg-link', { type: 'button', text: 'Copiar', 'aria-label': 'Copiar ' + f[0] }); b.addEventListener('click', function () { copy(f[1], 'Campo'); });
      ul.appendChild(h('li', null, null, [h('span', 'lg-tech__t', null, [h('span', 'lg-tech__k', { text: f[0] }), h('span', 'lg-tech__v', { text: f[1] })]), b]));
    });
    $('lg-scrim').hidden = false; $('lg-drawer').hidden = false;
    later(function () { $('lg-dr-close').focus(); }, 30);
  }
  function closeDrawer() {
    if ($('lg-drawer').hidden) return;
    $('lg-scrim').hidden = true; $('lg-drawer').hidden = true; S.open = null;
    if (opener && document.contains(opener) && opener.focus) opener.focus(); opener = null;
  }

  /* ───────── Panel de demostración ───────── */
  function runState(id) {
    clearTimers(); closeDrawer(); $('lg-toasts').innerHTML = '';
    S = fresh();
    if (id === 'loading') S.mode = 'loading';
    if (id === 'empty') S.log = 3;
    if (id === 'noresults') S.q = 'zzz';
    if (id === 'error') S.mode = 'error';
    syncInputs(); render();
    if (id === 'drawer') { var r = filtered()[0]; openDrawer(r, null); }
    $('lg-demo-sel').value = id;
  }
  function buildDemo() {
    var sel = $('lg-demo-sel');
    sel.addEventListener('change', function () { runState(sel.value); });
    $('lg-demo-replay').addEventListener('click', function () { runState(sel.value); toast('info', 'Estado recreado.'); });
    $('lg-demo-model').addEventListener('click', function () { cache = {}; runState('main'); toast('success', 'Información modelo creada: 7 logs de demostración.'); });
    var tg = $('lg-demo-toggle'), body = $('lg-demo-body');
    tg.addEventListener('click', function () { var open = body.hidden; body.hidden = !open; tg.setAttribute('aria-expanded', open ? 'true' : 'false'); });
  }

  /* ───────── Inicio y eventos ───────── */
  function init() {
    LOGS.forEach(function (n, k) { $('lg-log').appendChild(h('option', null, { value: String(k), text: logName(k) })); });
    $('lg-from').value = DEF_FROM; $('lg-to').value = DEF_TO;
    S = fresh(); buildDemo();
    $('lg-log').addEventListener('change', function (e) { var v = parseInt(e.target.value, 10); if (v === S.log) return; S.log = v; S.page = 1; flashLoading(); });
    $('lg-from').addEventListener('change', function (e) { if (S.from === e.target.value) return; S.from = e.target.value; S.page = 1; render(); });
    $('lg-to').addEventListener('change', function (e) { if (S.to === e.target.value) return; S.to = e.target.value; S.page = 1; render(); });
    $('lg-type').addEventListener('change', function (e) { if (S.type === e.target.value) return; S.type = e.target.value; S.page = 1; render(); });
    $('lg-q').addEventListener('input', function (e) { S.q = e.target.value; S.page = 1; render(); });
    $('lg-clear').addEventListener('click', clearFilters);
    $('lg-prev').addEventListener('click', function () { if (S.page > 1) { S.page--; render(); $('lg-table').scrollIntoView({ block: 'nearest' }); } });
    $('lg-next').addEventListener('click', function () { S.page++; render(); $('lg-table').scrollIntoView({ block: 'nearest' }); });
    $('lg-dr-close').addEventListener('click', closeDrawer);
    $('lg-scrim').addEventListener('mousedown', closeDrawer);
    $('lg-dr-copyall').addEventListener('click', function () { if (S.open) copy(techFields(S.open).map(function (f) { return f[0] + ': ' + f[1]; }).join('\n'), 'Datos técnicos'); });
    document.addEventListener('keydown', function (e) {
      if ($('lg-drawer').hidden) return;
      if (e.key === 'Escape') { e.preventDefault(); closeDrawer(); return; }
      if (e.key === 'Tab') {
        var f = Array.prototype.slice.call($('lg-drawer').querySelectorAll('button:not([disabled])'));
        if (!f.length) return; var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    document.addEventListener('click', function (e) {
      var out = e.target.closest('[data-sa-logout]'); if (out) { e.preventDefault(); toast('info', 'Cierre de sesión simulado.'); return; }
      var pend = e.target.closest('.sidebar button.nav-item');
      if (pend) { e.preventDefault(); toast('info', '«' + pend.textContent.trim() + '» es una pantalla de una fase posterior. Este prototipo solo muestra Logs de módulos.'); }
    }, true);
    var btn = document.querySelector('[data-ini-top]');
    if (btn) {
      var reducir = window.matchMedia('(prefers-reduced-motion: reduce)');
      var upd = function () { btn.classList.toggle('is-visible', window.scrollY > 300); };
      window.addEventListener('scroll', upd, { passive: true }); upd();
      btn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reducir.matches ? 'auto' : 'smooth' }); $('contenido').focus({ preventScroll: true }); });
    }
    var m = /[?&]estado=([a-z]+)/.exec(location.search), first = (m && ['main', 'drawer', 'loading', 'empty', 'noresults', 'error'].indexOf(m[1]) >= 0) ? m[1] : 'main';
    document.addEventListener('DOMContentLoaded', function () { runState(first); });
    if (document.readyState !== 'loading') runState(first);
  }
  init();
})();
