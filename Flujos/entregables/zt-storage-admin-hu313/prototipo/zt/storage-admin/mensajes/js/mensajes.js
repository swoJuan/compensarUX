/* ============================================================
 * Consultar y administrar mensajes (ZT · Administración de Storage · HU 03)
 * Comportamiento del prototipo: todo en memoria, datos ficticios, sin backend,
 * sin autenticación ni permisos reales. Estados y textos según Figma
 * «Storage · Estados y escenarios UX» (17635:4820): toasts T01–T09, filas C01–C08,
 * modales M01–M06, validaciones V, vacíos E, loading L, banners B, barra de guardado S.
 * El panel «Escenarios (demo)» recrea los escenarios P01–P18 (no es parte del producto).
 * Reutiliza ZTAlert, ZTModal y ZTDropdown (zt/shared/components).
 * ============================================================ */
(function () {
  'use strict';

  /* ───────── Datos modelo (ficticios) ───────── */
  var MODS = ['Citas médicas', 'Autorizaciones', 'Información clínica', 'Errores generales', 'Pagos'];
  var SEED = {
    'Citas médicas': [
      ['citas.sin_disponibilidad', 'No encontramos citas disponibles para la fecha que elegiste. Prueba con otra fecha.'],
      ['citas.cita_confirmada', 'Tu cita quedó confirmada. Te enviaremos un recordatorio.'],
      ['citas.cita_cancelada', 'Tu cita fue cancelada. Puedes agendar una nueva cuando quieras.'],
      ['citas.recordatorio', 'Recuerda tu cita de mañana. Llega 15 minutos antes.'],
      ['citas.horario_no_valido', 'El horario que elegiste ya no está disponible. Elige otro horario.'],
      ['citas.sin_beneficiarios', 'No tienes beneficiarios para agendar una cita.']
    ],
    'Autorizaciones': [
      ['autorizaciones.en_revision', 'Tu autorización está en revisión. Recibirás una respuesta en 3 días hábiles.'],
      ['autorizaciones.aprobada', 'Tu autorización fue aprobada. Puedes agendar tu servicio.'],
      ['autorizaciones.rechazada', 'Tu autorización no fue aprobada. Consulta el motivo en el detalle.'],
      ['autorizaciones.documento_faltante', 'Falta un documento para continuar. Adjúntalo para seguir con el trámite.'],
      ['autorizaciones.vencida', 'Tu autorización venció. Solicita una nueva para continuar.'],
      ['autorizaciones.sin_pendientes', 'No tienes autorizaciones pendientes.']
    ],
    'Información clínica': [
      ['clinica.sin_datos', 'No encontramos información clínica para mostrar.'],
      ['clinica.resultado_disponible', 'Tu resultado ya está disponible para descargar.'],
      ['clinica.resultado_en_proceso', 'Tu resultado aún está en proceso. Vuelve a consultar más tarde.'],
      ['clinica.descarga_fallida', 'No pudimos descargar el documento. Intenta nuevamente.'],
      ['clinica.consentimiento', 'Para ver tu información debes aceptar el tratamiento de datos.'],
      ['clinica.historial_vacio', 'Aún no tienes registros en tu historia clínica.']
    ],
    'Errores generales': [
      ['errores.operacion_fallida', 'No pudimos completar la operación. Intenta nuevamente en unos minutos.'],
      ['errores.sesion_expirada', 'Tu sesión ha finalizado. Inicia sesión nuevamente para continuar.'],
      ['errores.servicio_no_disponible', 'El servicio no está disponible por el momento. Intenta más tarde.'],
      ['errores.dato_invalido', 'Revisa la información ingresada e intenta de nuevo.'],
      ['errores.sin_conexion', 'Parece que no tienes conexión a internet.'],
      ['errores.pagina_no_encontrada', 'No encontramos la página que buscas.']
    ],
    'Pagos': [
      ['pagos.pago_exitoso', 'Recibimos tu pago correctamente.'],
      ['pagos.recibido', 'Recibimos tu pago. En unos minutos verás reflejado el saldo.'],
      ['pagos.pago_rechazado', 'Tu pago fue rechazado. Verifica los datos o usa otro medio de pago.'],
      ['pagos.pago_pendiente', 'Tu pago está pendiente de confirmación.'],
      ['pagos.sin_saldo_pendiente', 'No tienes saldo pendiente por pagar.'],
      ['pagos.comprobante', 'Descarga aquí tu comprobante de pago.']
    ]
  };
  var PROTECTED = { 'errores.operacion_fallida': true };   // C08 (dependencia por confirmar)
  var PAGE = 6;

  /* ───────── Estado ───────── */
  var S, timers = [];
  function model() {
    var out = [];
    MODS.forEach(function (m) {
      SEED[m].forEach(function (p) {
        out.push({ id: p[0], mod: m, orig: p[1], text: p[1], isNew: false, del: false, err: null, showOrig: false, prot: !!PROTECTED[p[0]], ts: null });
      });
    });
    // orden de la demo: las filas de los escenarios aparecen primero
    var first = ['citas.sin_disponibilidad', 'citas.cita_confirmada', 'autorizaciones.en_revision', 'autorizaciones.aprobada', 'pagos.pago_exitoso'];
    out.sort(function (a, b) {
      var ia = first.indexOf(a.id), ib = first.indexOf(b.id);
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
    });
    // Timestamp ilustrativo y determinista de la última modificación (no son datos reales)
    var base = new Date(2026, 10, 30, 16, 42).getTime();
    out.forEach(function (r, i) { r.ts = new Date(base - i * (5 * 3600000 + 17 * 60000)); });
    return out;
  }
  function freshState() {
    return { recs: model(), tab: 'all', q: '', mod: 'all', page: 1, newOpen: false, saving: false, status: 'idle',
             offline: false, readonly: false, loading: false, loadError: false, listBusy: false, nextSave: 'ok', fast: false, banners: {}, leaving: false };
  }
  function later(fn, ms) { var t = setTimeout(fn, ms); timers.push(t); return t; }
  function clearTimers() { timers.forEach(clearTimeout); timers = []; }

  /* ───────── Utilidades DOM ───────── */
  var $ = function (id) { return document.getElementById(id); };
  function h(tag, cls, attrs, kids) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (attrs[k] === false || attrs[k] == null) return;
      if (k === 'text') e.textContent = attrs[k]; else e.setAttribute(k, attrs[k] === true ? '' : attrs[k]);
    });
    (kids || []).forEach(function (c) { if (c) e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return e;
  }
  function ico(name, size) { return h('span', 'icon icon-' + name + ' icon-' + (size || 24), { 'aria-hidden': 'true' }); }
  function say(t) { var l = $('msg-live'); l.textContent = ''; later(function () { l.textContent = t; }, 30); }
  function changed(r) { return r.isNew || r.del || (!r.isNew && r.text !== r.orig); }
  function modified(r) { return !r.isNew && r.text !== r.orig; }
  function changedList() { return S.recs.filter(changed); }
  function plural(n, one, many) { return n + ' ' + (n === 1 ? one : many); }

  /* ───────── Toasts (T01–T09) ───────── */
  function toast(type, msg) {
    var box = $('msg-toasts');
    while (box.children.length >= 3) box.removeChild(box.firstChild);
    var a = window.ZTAlert.create({ type: type, description: msg });
    a.classList.add('mp-alert--large', 'mp-alert--dismissible');
    var x = h('button', 'msg-iconbtn mp-alert__close', { type: 'button', 'aria-label': 'Cerrar notificación' }, [ico('x', 24)]);
    a.appendChild(x);
    box.appendChild(a);
    var t;
    function close() { clearTimeout(t); if (a.parentNode) a.parentNode.removeChild(a); }
    function arm() { clearTimeout(t); t = setTimeout(close, 6000); }
    a.addEventListener('mouseenter', function () { clearTimeout(t); });
    a.addEventListener('focusin', function () { clearTimeout(t); });
    a.addEventListener('mouseleave', arm);
    a.addEventListener('focusout', arm);
    x.addEventListener('click', close);
    arm();
  }

  /* ───────── Banners persistentes (B01–B05) ───────── */
  var BANNERS = {
    B01: { type: 'error', text: 'No pudimos guardar los cambios. Intenta nuevamente.', action: 'Reintentar' },
    B02: { type: 'warning', text: 'Se perdió la conexión. Tus cambios aún no se han guardado.' },
    B03: { type: 'warning', text: 'Algunos cambios no se guardaron. Revisa los mensajes señalados.', action: 'Revisar mensajes con errores' },
    B04: { type: 'warning', text: 'Este mensaje ya no está disponible. Actualiza el listado.', action: 'Actualizar listado' },
    B05: { type: 'error', text: 'Revisa los campos señalados antes de guardar.', action: 'Revisar mensajes con errores' }
  };
  function setBanner(k, on) { if (on) S.banners[k] = true; else delete S.banners[k]; renderBanners(); }
  function renderBanners() {
    var box = $('msg-banners'); box.innerHTML = '';
    Object.keys(S.banners).forEach(function (k) {
      var d = BANNERS[k];
      var a = window.ZTAlert.create({ type: d.type, title: d.text });
      a.classList.add('mp-alert--large');
      a.setAttribute('data-banner', k);
      if (d.action) {
        var b = h('button', 'mp-btn mp-btn--terciario', { type: 'button', text: d.action });
        b.addEventListener('click', function () { bannerAction(k, b); });
        a.appendChild(h('div', 'msg-banner__action', null, [b]));
      }
      box.appendChild(a);
    });
  }
  function bannerAction(k, btn) {
    if (k === 'B01') {                      // L04: el botón muestra spinner y queda deshabilitado
      btn.classList.add('mp-btn--loading', 'mp-btn--icon-left'); btn.setAttribute('aria-busy', 'true'); btn.setAttribute('disabled', '');
      btn.textContent = ''; btn.appendChild(ico('spinner-gap', 20)); btn.appendChild(document.createTextNode('Reintentando…'));
      S.nextSave = 'ok'; save();
    } else if (k === 'B03') { focusFirstError(); }
    else if (k === 'B04') {                 // L03: actualización del listado, conserva los cambios
      S.listBusy = true; renderList(); say('Actualizando listado…');
      later(function () { S.listBusy = false; setBanner('B04', false); renderAll(); say('Listado actualizado.'); }, 900);
    } else if (k === 'B05') { if (!focusFirstInvalidRow()) focusFirstInvalid(); }
  }
  function focusFirstInvalidRow() {
    var r = S.recs.filter(function (x) { return x.invalid; })[0]; if (!r) return false;
    S.tab = 'all'; S.q = ''; S.mod = 'all'; syncFilters();
    S.page = Math.floor(S.recs.indexOf(r) / PAGE) + 1; renderAll();
    var f = document.querySelector('[data-rid="' + r.id + '"] .msg-field'); if (f) f.focus();
    return true;
  }
  function focusFirstError() {
    var r = S.recs.filter(function (x) { return x.err; })[0]; if (!r) return;
    S.tab = 'all'; S.q = ''; S.mod = 'all'; syncFilters();
    var idx = S.recs.indexOf(r); S.page = Math.floor(idx / PAGE) + 1; renderAll();
    var f = document.querySelector('[data-rid="' + r.id + '"] .msg-field'); if (f) f.focus();
  }

  /* ───────── Listado ───────── */
  function filtered() {
    var q = S.q.trim().toLowerCase();
    return S.recs.filter(function (r) {
      if (S.tab === 'chg' && !changed(r)) return false;
      if (S.mod !== 'all' && r.mod !== S.mod) return false;
      if (q && r.id.toLowerCase().indexOf(q) < 0 && r.text.toLowerCase().indexOf(q) < 0) return false;
      return true;
    });
  }
  function autoGrow(t) { t.style.height = 'auto'; var min = parseFloat(getComputedStyle(t).minHeight) || 0; t.style.height = Math.max(min, t.scrollHeight + 2) + 'px'; }
  function link(label, fn, cls) { var b = h('button', 'mp-btn mp-btn--terciario' + (cls ? ' ' + cls : ''), { type: 'button', text: label }); b.addEventListener('click', fn); return b; }
  function stateLine(r) {
    var disabled = S.saving;
    if (S.readonly) return h('div', 'msg-state', null, [h('span', 'msg-state__label msg-state__label--ro', null, [ico('lock-simple', 20), 'No tienes permisos para modificar este mensaje.'])]);
    if (r.del) {
      return h('div', 'msg-state', null, [
        h('span', 'msg-state__label msg-state__label--err', null, [ico('delete', 20), 'Pendiente de eliminación']),
        disabled ? null : link('Deshacer eliminación', function () { undoDelete(r); }, 'msg-btn--err')]);
    }
    if (r.err) {
      return h('div', 'msg-state', null, [
        h('span', 'msg-state__label msg-state__label--err', { role: 'alert' }, [ico('warning-circle', 20), r.err]),
        disabled ? null : link('Reintentar al guardar', function () { r.err = null; renderAll(); say('El mensaje se reintentará al guardar.'); }, 'msg-btn--err')]);
    }
    if (r.isNew) {
      return h('div', 'msg-state', null, [
        h('span', 'msg-state__label msg-state__label--warn', null, [ico('pencil-simple', 18), 'Mensaje nuevo sin guardar']),
        disabled ? null : link('Quitar', function () { removeNew(r); })]);
    }
    if (modified(r)) {
      return h('div', 'msg-state', null, [
        h('span', 'msg-state__label msg-state__label--warn', null, [ico('pencil-simple', 18), 'Cambios sin guardar']),
        link(r.showOrig ? 'Ocultar original' : 'Ver original', function () { r.showOrig = !r.showOrig; refreshRow(r); }),
        disabled ? null : link('Restaurar original', function () { r.text = r.orig; r.invalid = null; r.showOrig = false; if (!S.recs.some(function (x) { return x.invalid; })) delete S.banners.B05; renderAll(); toast('success', 'Se restauró el mensaje original.'); })]);
    }
    if (r.prot) {
      return h('div', 'msg-state', null, [h('span', 'msg-state__label msg-state__label--ro', null, [ico('lock-simple', 20), 'No puedes eliminar este mensaje porque está siendo utilizado.'])]);
    }
    return null;
  }
  function origBlock(r) {
    if (!(modified(r) && r.showOrig && !r.del)) return null;
    return h('div', 'msg-orig', null, [h('p', 'msg-orig__t', { text: 'Original (guardado)' }), h('p', 'msg-orig__b', { text: r.orig })]);
  }
  function rowClass(r) { return 'msg-row' + (r.del ? ' is-deleted' : (r.err || r.invalid) ? ' is-error' : r.isNew ? ' is-new' : modified(r) ? ' is-modified' : ''); }
  function buildMeta(r) { var m = h('div', 'msg-meta'); var s = stateLine(r), o = origBlock(r); if (s) m.appendChild(s); if (o) m.appendChild(o); return m; }
  function refreshRow(r) {
    var row = document.querySelector('[data-rid="' + r.id + '"]'); if (!row) return;
    row.className = rowClass(r);
    var meta = row.querySelector('.msg-meta'); meta.parentNode.replaceChild(buildMeta(r), meta);
    var act = row.querySelector('.msg-act'); act.parentNode.replaceChild(buildAct(r), act);
    renderChrome();
  }
  function buildAct(r) {
    var act = h('div', 'msg-act', { role: 'cell' });
    if (S.readonly || S.saving) return act;
    if (r.del) {
      var u = h('button', 'msg-iconbtn', { type: 'button', 'aria-label': 'Deshacer eliminación de ' + r.id }, [ico('arrow-counter-clockwise', 24)]);
      u.addEventListener('click', function () { undoDelete(r); }); act.appendChild(u);
    } else if (r.isNew) {
      var q = h('button', 'msg-iconbtn', { type: 'button', 'aria-label': 'Quitar mensaje nuevo ' + r.id }, [h('span', 'msg-ico msg-ico--delete', { 'aria-hidden': 'true' })]);
      q.addEventListener('click', function () { removeNew(r); }); act.appendChild(q);
    } else if (!r.prot) {
      var d = h('button', 'msg-iconbtn', { type: 'button', 'aria-label': 'Eliminar mensaje ' + r.id }, [h('span', 'msg-ico msg-ico--delete', { 'aria-hidden': 'true' })]);
      d.addEventListener('click', function () { askDelete(r, d); }); act.appendChild(d);
    }
    return act;
  }
  /* Timestamp de la última modificación del registro */
  function two(n) { return (n < 10 ? '0' : '') + n; }
  function fmtTs(d) {
    var hh = d.getHours(), ap = hh < 12 ? 'a. m.' : 'p. m.'; hh = hh % 12 || 12;
    return two(d.getDate()) + '/' + two(d.getMonth() + 1) + '/' + d.getFullYear() + ', ' + hh + ':' + two(d.getMinutes()) + ' ' + ap;
  }
  function isoTs(d) {
    return d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate()) + 'T' + two(d.getHours()) + ':' + two(d.getMinutes());
  }
  function buildTs(r) {
    if (!r.ts) return h('span', 'msg-var__ts', { text: 'Última modificación: sin guardar' });
    return h('span', 'msg-var__ts', null, ['Última modificación: ', h('time', null, { datetime: isoTs(r.ts), text: fmtTs(r.ts) })]);
  }
  function buildRow(r) {
    var copy = h('button', 'msg-iconbtn', { type: 'button', 'aria-label': 'Copiar identificador ' + r.id }, [h('span', 'msg-ico msg-ico--copy', { 'aria-hidden': 'true' })]);
    copy.addEventListener('click', function () { copyId(r.id); });
    var ta = h('textarea', 'mp-input-field mp-input-field--textarea msg-field', { rows: 2, 'aria-label': 'Mensaje de ' + r.id });
    ta.value = r.text;
    if (r.invalid) { ta.setAttribute('aria-invalid', 'true'); ta.setAttribute('aria-describedby', 'inv-' + r.id.replace(/[^a-z0-9_-]/gi, '_')); }
    if (S.readonly || r.del || S.saving) { ta.setAttribute('readonly', ''); ta.setAttribute('aria-readonly', 'true'); }
    ta.addEventListener('input', function () {
      r.text = ta.value; r.err = null; autoGrow(ta);
      if (r.invalid && ta.value.trim()) { r.invalid = null; ta.removeAttribute('aria-invalid'); ta.removeAttribute('aria-describedby'); var ie = ta.parentNode.querySelector('.msg-err'); if (ie) ie.parentNode.removeChild(ie); if (!S.recs.some(function (x) { return x.invalid; })) { delete S.banners.B05; renderBanners(); } }
      var row = ta.closest('.msg-row'); row.className = rowClass(r);
      var meta = row.querySelector('.msg-meta'); meta.parentNode.replaceChild(buildMeta(r), meta);
      renderChrome();
    });
    var row = h('div', rowClass(r), { role: 'row', 'data-rid': r.id }, [
      h('div', 'msg-var', { role: 'cell' }, [
        h('div', 'msg-var__id', null, [h('span', 'msg-var__name', { text: r.id }), copy]),
        h('span', 'msg-var__mod', { text: r.mod }),
        buildTs(r)]),
      h('div', 'msg-content', { role: 'cell' }, [ta, r.invalid ? h('p', 'msg-err', { id: 'inv-' + r.id.replace(/[^a-z0-9_-]/gi, '_'), role: 'alert' }, [ico('warning-circle', 16), h('span', null, { text: r.invalid })]) : null, buildMeta(r)]),
      buildAct(r)]);
    later(function () { autoGrow(ta); }, 0);
    return row;
  }
  function empty(kind) {
    var d = {
      E01: ['magnifying-glass', 'No encontramos mensajes', 'Intenta con otra búsqueda o modifica los filtros.', 'Limpiar filtros', function () { S.q = ''; S.mod = 'all'; S.tab = 'all'; S.page = 1; syncFilters(); renderAll(); }],
      E02: ['chat-text', 'Aún no hay mensajes', 'Agrega un mensaje para comenzar.', 'Nuevo mensaje', function () { openNew(true); }],
      E03: ['chat-text', 'Este módulo aún no tiene mensajes', 'Agrega un mensaje para este módulo.', 'Nuevo mensaje', function () { openNew(true); }],
      E04: ['check-circle', 'No hay cambios pendientes', 'Todos los mensajes están actualizados.', 'Ver todos los mensajes', function () { S.tab = 'all'; S.page = 1; renderAll(); }],
      E05: ['warning-circle', 'No pudimos cargar los mensajes', 'Intenta nuevamente en unos momentos.', 'Reintentar', function () { S.loadError = false; S.loading = true; renderAll(); later(function () { S.loading = false; renderAll(); }, 900); }]
    }[kind];
    var box = h('div', 'msg-empty', null, [
      h('span', 'msg-empty__ico', { 'aria-hidden': 'true' }, [ico(d[0], 32)]),
      h('p', 'msg-empty__t', { text: d[1], role: kind === 'E05' ? 'alert' : 'status' }),
      h('p', 'msg-empty__d', { text: d[2] })]);
    if (!(S.readonly && d[3] === 'Nuevo mensaje')) { var b = h('button', 'mp-btn mp-btn--secundario', { type: 'button', text: d[3] }); b.addEventListener('click', d[4]); box.appendChild(b); }
    return box;
  }
  function renderList() {
    var table = $('msg-table'), rows = $('msg-rows'), em = $('msg-empty'), foot = $('msg-tfoot');
    rows.innerHTML = ''; em.innerHTML = ''; em.hidden = true;
    table.setAttribute('aria-busy', (S.loading || S.listBusy || S.saving) ? 'true' : 'false');
    $('msg-list').setAttribute('aria-busy', S.loading ? 'true' : 'false');
    if (S.loading) {                                         // L01 · skeleton
      var sk = h('div', 'msg-skel', { role: 'status' }, [h('span', 'msg-sr', { text: 'Cargando mensajes' })]);
      for (var i = 0; i < 4; i++) sk.appendChild(h('div', 'msg-skel__row', { 'aria-hidden': 'true' }, [h('div', 'msg-skel__b'), h('div', 'msg-skel__b msg-skel__b--lg')]));
      rows.appendChild(sk); foot.hidden = true; table.hidden = false; return;
    }
    var list = filtered(), total = S.recs.length;
    if (S.loadError) { table.hidden = true; foot.hidden = true; em.hidden = false; em.appendChild(empty('E05')); return; }
    if (!list.length) {
      table.hidden = true; foot.hidden = true; em.hidden = false;
      var k = total === 0 ? 'E02' : (S.tab === 'chg' && !S.q && S.mod === 'all') ? 'E04' : (S.mod !== 'all' && !S.q && S.tab === 'all' && !S.recs.some(function (r) { return r.mod === S.mod; })) ? 'E03' : 'E01';
      em.appendChild(empty(k)); say(em.querySelector('.msg-empty__t').textContent); return;
    }
    table.hidden = false; foot.hidden = false;
    var pages = Math.ceil(list.length / PAGE); if (S.page > pages) S.page = pages;
    var start = (S.page - 1) * PAGE, view = list.slice(start, start + PAGE);
    view.forEach(function (r) { rows.appendChild(buildRow(r)); });
    $('msg-showing').textContent = list.length <= PAGE ? 'Mostrando ' + list.length + ' de ' + list.length + ' mensajes'
      : 'Mostrando ' + (start + 1) + '–' + (start + view.length) + ' de ' + list.length + ' mensajes';
    var pg = $('msg-pager'); pg.innerHTML = '';
    $('msg-showing').textContent += ' · Página ' + S.page + ' de ' + pages;
    if (pages > 1) {
      var ul = h('ul', 'mp-pagination__list'); pg.appendChild(ul);
      function go(p) { S.page = p; renderList(); $('msg-list').scrollIntoView({ block: 'start' }); var cur = $('msg-pager').querySelector('[aria-current="page"]'); if (cur) cur.focus(); }
      function item(label, aria, icon, target, disabled) {
        var b = h('button', 'mp-pagination__link', { type: 'button', 'aria-label': aria, 'aria-disabled': disabled ? 'true' : null }, [icon ? h('i', 'icon icon-' + icon + ' mp-pagination__icon', { 'aria-hidden': 'true' }) : label]);
        if (disabled) b.setAttribute('disabled', ''); else b.addEventListener('click', function () { go(target); });
        ul.appendChild(h('li', 'mp-pagination__item', null, [b]));
      }
      function num(p) {
        var b = h('button', 'mp-pagination__link', { type: 'button', text: String(p), 'aria-label': p === S.page ? 'Página ' + p + ', página actual' : 'Ir a la página ' + p });
        if (p === S.page) b.setAttribute('aria-current', 'page'); else b.addEventListener('click', function () { go(p); });
        ul.appendChild(h('li', 'mp-pagination__item', null, [b]));
      }
      var first = S.page === 1, last = S.page === pages;
      item('', 'Primera página', 'caret-double-left', 1, first);
      item('', 'Página anterior', 'caret-left', S.page - 1, first);
      var set = [], from = Math.max(1, Math.min(S.page - 2, pages - 4)), to = Math.min(pages, from + 4);   // máximo 5 números visibles (ventana deslizante)
      for (var q = from; q <= to; q++) set.push(q);
      set.forEach(function (q) { num(q); });
      item('', 'Página siguiente', 'caret-right', S.page + 1, last);
      item('', 'Última página', 'caret-double-right', pages, last);
    }
  }

  /* ───────── Cabecera de tarjeta, pestañas y barra de guardado ───────── */
  function renderChrome() {
    var n = changedList().length;
    $('msg-total').textContent = plural(S.recs.length, 'mensaje', 'mensajes');
    $('msg-tab-all').querySelector('.mp-tab-xl__label').textContent = 'Todos (' + S.recs.length + ')';
    $('msg-tab-chg').querySelector('.mp-tab-xl__label').textContent = 'Con cambios (' + n + ')';
    [['all', 'msg-tab-all'], ['chg', 'msg-tab-chg']].forEach(function (t) {
      var b = $(t[1]), on = S.tab === t[0]; b.classList.toggle('is-active', on); b.setAttribute('aria-selected', on ? 'true' : 'false'); b.tabIndex = on ? 0 : -1;
    });
    var bar = $('msg-savebar'), st = $('msg-status'), sv = $('msg-save'), dc = $('msg-discard');
    bar.hidden = S.readonly;
    st.innerHTML = '';
    if (S.saving) st.appendChild(h('span', 'mp-badge mp-badge--white', { text: 'Guardando cambios…' }));
    else if (S.status === 'saved') st.appendChild(h('span', 'mp-badge mp-badge--success', { text: 'Cambios guardados' }));
    else if (S.status === 'error') st.appendChild(h('span', 'mp-badge mp-badge--error', { text: 'Error al guardar · ' + plural(n, 'cambio sin guardar', 'cambios sin guardar') }));
    else if (S.status === 'partial') st.appendChild(h('span', 'mp-badge mp-badge--warning', { text: 'Guardado parcial · ' + plural(n, 'cambio sin guardar', 'cambios sin guardar') }));
    else if (n > 0) st.appendChild(h('span', 'mp-badge mp-badge--warning', { text: plural(n, 'cambio sin guardar', 'cambios sin guardar') }));
    else st.appendChild(h('span', 'mp-badge mp-badge--white', { text: 'Sin cambios pendientes' }));
    var off = n === 0 || S.saving;
    dc.disabled = off; dc.setAttribute('aria-disabled', off ? 'true' : 'false');
    var sOff = off || S.offline; sv.disabled = sOff; sv.setAttribute('aria-disabled', sOff ? 'true' : 'false');
    sv.classList.toggle('mp-btn--loading', S.saving); sv.classList.toggle('mp-btn--icon-left', S.saving);
    sv.setAttribute('aria-busy', S.saving ? 'true' : 'false');
    sv.textContent = '';
    if (S.saving) { sv.appendChild(ico('spinner-gap', 20)); sv.appendChild(document.createTextNode('Guardando cambios…')); } else sv.textContent = 'Guardar cambios';
    var nb = $('msg-new-btn'); nb.hidden = S.readonly; nb.style.display = S.readonly ? 'none' : ''; nb.disabled = S.loading; nb.setAttribute('aria-disabled', nb.disabled ? 'true' : 'false');
  }
  /* ───────── Filtros activos (chips + Limpiar filtros) ───────── */
  function renderActive() {
    var box = $('msg-active'), items = [];
    if (S.q.trim()) items.push({ label: 'Búsqueda: «' + S.q.trim() + '»', clear: function () { S.q = ''; } });
    if (S.mod !== 'all') items.push({ label: 'Módulo: ' + S.mod, clear: function () { S.mod = 'all'; } });
    box.innerHTML = ''; box.hidden = !items.length;
    if (!items.length) return;
    box.appendChild(h('span', 'msg-active__label', { text: 'Filtros activos:' }));
    items.forEach(function (it) {
      var rm = h('button', 'mp-chip__remove', { type: 'button', 'aria-label': 'Quitar filtro ' + it.label }, [ico('x', 16)]);
      rm.addEventListener('click', function () { it.clear(); S.page = 1; syncFilters(); renderAll(); say('Filtro quitado.'); $('msg-q').focus(); });
      box.appendChild(h('span', 'mp-chip mp-chip--violet', null, [h('span', 'mp-chip__label', { text: it.label }), rm]));
    });
    var clr = h('button', 'mp-btn mp-btn--terciario', { type: 'button', text: 'Limpiar filtros' });
    clr.addEventListener('click', function () { S.q = ''; S.mod = 'all'; S.page = 1; syncFilters(); renderAll(); say('Se limpiaron los filtros.'); $('msg-q').focus(); });
    box.appendChild(clr);
  }
  function renderAll() { renderBanners(); renderChrome(); renderList(); renderNew(); renderActive(); }
  function syncFilters() { $('msg-q').value = S.q; setSelect($('msg-mod'), S.mod); }
  function setSelect(sel, v) { sel.value = v; sel.dispatchEvent(new Event('change', { bubbles: true })); }

  /* ───────── Acciones sobre registros ───────── */
  function copyId(id) {
    function ok() { toast('success', 'Identificador copiado.'); }
    function ko() { toast('error', 'No pudimos copiar el identificador. Intenta nuevamente.'); }
    try {
      if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(id).then(ok, ko); return; }
      var t = document.createElement('textarea'); t.value = id; t.style.position = 'fixed'; t.style.opacity = '0'; document.body.appendChild(t); t.select();
      var done = document.execCommand('copy'); document.body.removeChild(t); done ? ok() : ko();
    } catch (e) { ko(); }
  }
  function removeNew(r) { S.recs.splice(S.recs.indexOf(r), 1); renderAll(); toast('info', 'Se quitó el mensaje.'); }
  function undoDelete(r) { r.del = false; renderAll(); toast('success', 'Se restauró el mensaje.'); }
  function addAction(handle, label, cls, fn, afterSecondary) {
    var box = handle.el.querySelector('.mp-modal__actions'), b = h('button', 'mp-btn ' + cls, { type: 'button', text: label });
    b.addEventListener('click', fn);
    var sec = box.querySelector('.mp-btn--secundario');
    if (afterSecondary && sec && sec.nextSibling) box.insertBefore(b, sec.nextSibling); else box.appendChild(b);
  }
  function safeFocus(handle) { function f() { var s = handle.el.querySelector('.mp-btn--secundario') || handle.el.querySelector('.mp-btn'); if (s) s.focus(); } requestAnimationFrame(function () { requestAnimationFrame(f); }); later(f, 150); }
  function askDelete(r, opener) {                                     // M03
    var dl = h('dl', 'msg-meta-dl', null, [h('dt', null, { text: 'Identificador' }), h('dd', null, { text: r.id }), h('dt', null, { text: 'Módulo' }), h('dd', null, { text: r.mod })]);
    var m = window.ZTModal.open({ type: 'warning', title: '¿Eliminar este mensaje?',
      body: 'El mensaje dejará de estar disponible cuando guardes los cambios. Esta acción podría afectar las funcionalidades que utilizan esta variable.',
      content: dl,
      secondaryAction: { label: 'Cancelar', onClick: function () { window.ZTModal.close(); } },
      primaryAction: { label: 'Eliminar mensaje', onClick: function () { window.ZTModal.close(); r.del = true; r.showOrig = false; renderAll(); say('Mensaje pendiente de eliminación.'); } } });
    safeFocus(m);
  }
  function askDiscard() {                                             // M01
    var m = window.ZTModal.open({ type: 'warning', title: '¿Descartar los cambios?',
      body: 'Se perderán los cambios realizados desde el último guardado. Esta acción no se puede deshacer.',
      secondaryAction: { label: 'Cancelar', onClick: function () { window.ZTModal.close(); } },
      primaryAction: { label: 'Descartar cambios', onClick: function () { window.ZTModal.close(); discardAll(); $('msg-discard').focus(); } } });
    safeFocus(m); return m;
  }
  function discardAll() {
    S.recs = S.recs.filter(function (r) { return !r.isNew; });
    S.recs.forEach(function (r) { r.text = r.orig; r.del = false; r.err = null; r.invalid = null; r.showOrig = false; });
    S.status = 'idle'; delete S.banners.B01; delete S.banners.B03; delete S.banners.B05;
    renderAll(); toast('info', 'Se descartaron los cambios pendientes.');
  }
  function askExit(dest) {                                            // M02
    if (!changedList().length) {                                      // solo hay un alta sin agregar: no hay nada que guardar
      var m0 = window.ZTModal.open({ type: 'warning', title: 'Tienes cambios sin guardar',
        body: 'Si sales de esta página, perderás lo que escribiste en el formulario. ¿Qué deseas hacer?',
        secondaryAction: { label: 'Continuar editando', onClick: function () { window.ZTModal.close(); } },
        primaryAction: { label: 'Salir sin guardar', onClick: function () { window.ZTModal.close(); go(dest); } } });
      safeFocus(m0); return m0;
    }
    var m = window.ZTModal.open({ type: 'warning', title: 'Tienes cambios sin guardar',
      body: 'Si sales de esta página, perderás los cambios pendientes. ¿Qué deseas hacer?',
      secondaryAction: { label: 'Continuar editando', onClick: function () { window.ZTModal.close(); } },
      primaryAction: { label: 'Guardar y salir', onClick: function () {
        window.ZTModal.close();
        save(function (okSave) { if (okSave) go(dest); });
      } } });
    addAction(m, 'Salir sin guardar', 'mp-btn--terciario', function () { window.ZTModal.close(); go(dest); }, true);
    safeFocus(m); return m;
  }
  function go(dest) { if (dest) { S.leaving = true; location.href = dest; } else toast('info', 'Cierre de sesión simulado.'); }
  function askConflict(r) {                                           // M04 (propuesto)
    var box = h('div', 'msg-conflict', null, [
      h('div', 'msg-orig', null, [h('p', 'msg-orig__t', { text: 'Versión guardada actualmente' }), h('p', 'msg-orig__b', { text: r.orig })]),
      h('div', 'msg-orig msg-orig--mine', null, [h('p', 'msg-orig__t', { text: 'Tu versión' }), h('p', 'msg-orig__b', { text: r.text })])]);
    var m = window.ZTModal.open({ type: 'info', title: 'Este mensaje fue actualizado', align: 'left',
      body: 'Otro usuario modificó este mensaje mientras lo editabas. Revisa ambas versiones antes de continuar.', content: box,
      secondaryAction: { label: 'Usar versión guardada', onClick: function () { window.ZTModal.close(); r.text = r.orig; renderAll(); toast('success', 'Se restauró el mensaje original.'); } },
      primaryAction: { label: 'Conservar mi versión', onClick: function () { window.ZTModal.close(); } } });
    addAction(m, 'Cancelar', 'mp-btn--terciario', function () { window.ZTModal.close(); }, false);
    safeFocus(m); return m;
  }
  function askSession() {                                             // M05 (propuesto)
    window.ZTModal.open({ type: 'info', title: 'Tu sesión ha finalizado', body: 'Inicia sesión nuevamente para continuar.', dismissible: false,
      primaryAction: { label: 'Iniciar sesión', onClick: function () { window.ZTModal.close(); toast('info', 'Inicio de sesión simulado.'); } } });
  }
  function askPerms() {                                               // M06 (propuesto)
    var m = window.ZTModal.open({ type: 'warning', title: 'Tus permisos han cambiado', body: 'Ya no tienes permisos para guardar las modificaciones realizadas.',
      secondaryAction: { label: 'Cerrar', onClick: function () { window.ZTModal.close(); } },
      primaryAction: { label: 'Volver al listado', onClick: function () { window.ZTModal.close(); S.readonly = true; renderAll(); } } });
    safeFocus(m);
  }

  /* ───────── Guardado (L02, T05/T06, B01, B03) ───────── */
  function save(done) {
    var ch = changedList(); if (!ch.length || S.saving || S.offline) { if (done) done(false); return; }
    var vacios = ch.filter(function (r) { return !r.del && !r.text.trim(); });          // V05: mensaje obligatorio
    S.recs.forEach(function (r) { r.invalid = null; });
    if (vacios.length) {
      vacios.forEach(function (r) { r.invalid = 'Ingresa el mensaje.'; });
      S.banners.B05 = true; renderAll(); focusFirstInvalidRow(); say('Revisa los campos señalados antes de guardar.');
      if (done) done(false); return;
    }
    delete S.banners.B05;
    S.saving = true; S.status = 'idle'; delete S.banners.B01; delete S.banners.B03;
    renderAll(); say('Guardando cambios');
    later(function () { finishSave(ch, S.nextSave, done); S.nextSave = 'ok'; }, S.fast ? 600 : 1500);
  }
  function applyOk(list) {
    var now = new Date();
    list.forEach(function (r) { if (r.del) S.recs.splice(S.recs.indexOf(r), 1); else { r.orig = r.text; r.isNew = false; r.err = null; r.showOrig = false; r.ts = now; } });
  }
  function finishSave(ch, outcome, done) {
    S.saving = false;
    if (outcome === 'fail') {
      S.status = 'error'; ch[0].err = 'No pudimos guardar este mensaje. Tus cambios se conservan.'; S.banners.B01 = true;
      renderAll(); say('No pudimos guardar los cambios.'); if (done) done(false); return;
    }
    if (outcome === 'partial') {
      var nf = Math.max(1, Math.floor(ch.length / 2)), bad = ch.slice(ch.length - nf), good = ch.slice(0, ch.length - nf);
      applyOk(good); bad.forEach(function (r) { r.err = 'No pudimos guardar este mensaje. Tus cambios se conservan.'; });
      S.status = 'partial'; S.banners.B03 = true; renderAll(); say('Guardado parcial.'); if (done) done(false); return;
    }
    applyOk(ch); S.status = 'saved'; renderAll();
    toast('success', ch.length === 1 ? 'El cambio se guardó correctamente.' : 'Los cambios se guardaron correctamente.');
    say('Los cambios se guardaron');
    later(function () { if (S.status === 'saved') { S.status = 'idle'; renderChrome(); } }, 3500);
    if (done) done(true);
  }

  /* ───────── Alta de mensaje (propuesto) ───────── */
  function renderNew() {
    var p = $('msg-new'); p.hidden = !S.newOpen || S.readonly;
    var b = $('msg-new-btn'); b.setAttribute('aria-expanded', S.newOpen ? 'true' : 'false');
  }
  function openNew(focus) { S.newOpen = true; renderNew(); if (focus) $('msg-n-id').focus(); }
  function fieldErr(id, msg) {
    var g = $(id).closest('.msg-field-group'), e = $(id + '-err');
    g.classList.toggle('has-error', !!msg);
    if (msg) { $(id).setAttribute('aria-invalid', 'true'); e.hidden = false; e.querySelector('[data-t]').textContent = msg; }
    else { $(id).removeAttribute('aria-invalid'); e.hidden = true; }
  }
  var DUP_MSG = 'Ya existe un mensaje con este identificador en este módulo.';
  var FIELDS = ['msg-n-id', 'msg-n-mod', 'msg-n-msg'];
  function validateNew() {
    var id = $('msg-n-id').value.trim(), m = $('msg-n-mod').value, t = $('msg-n-msg').value.trim(), bad = false;
    var dup = !!m && S.recs.some(function (r) { return r.id === id && r.mod === m; });   // clave = identificador (PartitionKey) + módulo (RowKey)
    fieldErr('msg-n-id', !id ? 'Ingresa el identificador.' : dup ? DUP_MSG : '');
    fieldErr('msg-n-mod', !m ? 'Selecciona un módulo.' : '');
    fieldErr('msg-n-msg', !t ? 'Ingresa el mensaje.' : '');
    FIELDS.forEach(function (f) { if ($(f).getAttribute('aria-invalid')) bad = true; });
    return !bad;
  }
  function focusFirstInvalid() { for (var i = 0; i < FIELDS.length; i++) { var f = $(FIELDS[i]); if (f.getAttribute('aria-invalid')) { (f.tagName === 'SELECT' ? (f.nextSibling && f.parentNode.querySelector('.zt-dropdown__trigger')) || f : f).focus(); return; } } }
  function resetNewForm() { $('msg-n-id').value = ''; $('msg-n-msg').value = ''; setSelect($('msg-n-mod'), ''); FIELDS.forEach(function (f) { fieldErr(f, ''); }); }
  /* Formulario de alta con datos escritos y sin agregar (escenario 13) */
  function newFormDirty() { return S.newOpen && !!($('msg-n-id').value.trim() || $('msg-n-msg').value.trim() || $('msg-n-mod').value); }
  function hasPending() { return !S.readonly && (changedList().length > 0 || newFormDirty()); }
  function closeNewForm() { resetNewForm(); delete S.banners.B05; renderBanners(); S.newOpen = false; renderNew(); $('msg-new-btn').focus(); }
  function askCancelNew() {                                           // aviso al cancelar un alta modificada
    if (!newFormDirty()) { closeNewForm(); return; }
    var m = window.ZTModal.open({ type: 'warning', title: 'Tienes cambios sin guardar',
      body: 'Si cierras el formulario, perderás lo que escribiste. ¿Qué deseas hacer?',
      secondaryAction: { label: 'Continuar editando', onClick: function () { window.ZTModal.close(); } },
      primaryAction: { label: 'Salir sin guardar', onClick: function () { window.ZTModal.close(); closeNewForm(); } } });
    safeFocus(m);
  }
  function submitNew(e) {
    e.preventDefault();
    if (!validateNew()) { S.banners.B05 = true; renderBanners(); focusFirstInvalid(); say('Revisa los campos señalados antes de guardar.'); return; }
    delete S.banners.B05;
    S.recs.unshift({ id: $('msg-n-id').value.trim(), mod: $('msg-n-mod').value, orig: null, text: $('msg-n-msg').value.trim(), isNew: true, del: false, err: null, showOrig: false, prot: false, ts: null });
    resetNewForm(); S.newOpen = false; S.tab = 'all'; S.q = ''; S.mod = 'all'; S.page = 1; syncFilters(); renderAll();
    toast('info', 'Mensaje agregado. Guarda los cambios para aplicarlo.');
  }

  /* ───────── Escenarios de demostración (P01–P18 + complementarios) ───────── */
  function rec(id) { return S.recs.filter(function (r) { return r.id === id; })[0]; }
  function addNew(id, mod, text) { S.recs.unshift({ id: id, mod: mod, orig: null, text: text, isNew: true, del: false, err: null, showOrig: false, prot: false, ts: null }); }
  function three() {
    rec('citas.sin_disponibilidad').text = 'No encontramos citas disponibles para la fecha elegida. Prueba con otra fecha.';
    addNew('citas.nuevo_mensaje', 'Citas médicas', 'Tu cita fue reprogramada. Revisa los nuevos datos.');
    rec('autorizaciones.en_revision').del = true;
  }
  function fillNew(vals, errors) {
    S.newOpen = true; $('msg-n-id').value = vals[0]; setSelect($('msg-n-mod'), vals[1]); $('msg-n-msg').value = vals[2];
    if (errors) { validateNew(); S.banners.B05 = true; }
  }
  var SC = [
    ['P01', 'P01 · Listado inicial sin modificaciones', 'Estado base: todas las filas guardadas, contador sin cambios y Guardar cambios deshabilitado.', function () {}],
    ['P02', 'P02 · Listado con tres cambios pendientes', 'Una fila modificada, una nueva y una pendiente de eliminación. El contador de la barra suma las tres.', three],
    ['P03', 'P03 · Creación de un mensaje', 'PROPUESTO: panel en línea que se abre con Nuevo mensaje; al Agregar aparece la fila nueva y el toast T02.', function () { fillNew(['citas.nueva_cita', 'Citas médicas', 'Tu cita fue reprogramada. Revisa los nuevos datos.']); }],
    ['P04', 'P04 · Creación con errores de validación', 'Alerta general B05/V08 sobre el listado y errores debajo de cada campo (V01, V04, V05).', function () { fillNew(['', '', ''], true); }],
    ['P05', 'P05 · Mensaje modificado', 'Fila en estado C02 (Cambios sin guardar). La barra pasa a «1 cambio sin guardar».', function () { rec('citas.sin_disponibilidad').text = 'No encontramos citas disponibles para la fecha elegida. Prueba con otra fecha.'; }],
    ['P06', 'P06 · Comparación con el mensaje original', 'Estado C03: Ver original despliega la versión guardada (solo lectura) bajo el mensaje editado.', function () { var r = rec('citas.sin_disponibilidad'); r.text = 'No encontramos citas disponibles para esta fecha. Prueba con otra fecha.'; r.showOrig = true; }],
    ['P07', 'P07 · Mensaje pendiente de eliminación', 'Estado C05 tras confirmar M03: el registro queda pendiente hasta guardar. Deshacer eliminación lo recupera.', function () { rec('autorizaciones.en_revision').del = true; }],
    ['P08', 'P08 · Filtro de mensajes con cambios', 'Pestaña «Con cambios» activa: solo se listan los registros con cambios pendientes.', function () { three(); S.tab = 'chg'; }],
    ['P09', 'P09 · Búsqueda sin resultados', 'Estado vacío E01 dentro de la tarjeta. La búsqueda y los filtros se conservan; Limpiar filtros los restablece.', function () { S.q = 'xyz'; }],
    ['P10', 'P10 · Guardado en proceso', 'L02: el botón muestra spinner y «Guardando cambios…»; el listado queda atenuado y no editable. Sin modal.', function () { three(); S.saving = true; }],
    ['P11', 'P11 · Guardado exitoso', 'Toast T06 y barra en «Cambios guardados». Luego vuelve a «Sin cambios pendientes».', function () { three(); S.fast = true; later(save, 250); }],
    ['P12', 'P12 · Error al guardar', 'Banner B01 persistente con Reintentar; fila C06 con el error; los cambios pendientes se conservan.', function () { three(); S.fast = true; S.nextSave = 'fail'; later(save, 250); }],
    ['P13', 'P13 · Guardado parcial', 'PROPUESTO: banner B03 y fila C06 en los registros que fallaron; los guardados vuelven a estado C01.', function () { three(); S.fast = true; S.nextSave = 'partial'; later(save, 250); }],
    ['P14', 'P14 · Pérdida de conexión', 'Banner B02 persistente; los cambios se conservan y Guardar cambios se deshabilita hasta recuperar la conexión.', function () { three(); S.offline = true; S.banners.B02 = true; }],
    ['P15', 'P15 · Conflicto de edición simultánea', 'PROPUESTO: modal M04 sobre el listado; el foco queda dentro del modal y vuelve a la fila al cerrar.', function () { rec('autorizaciones.en_revision').text = 'Tu autorización está en revisión. Te responderemos en 2 días hábiles.'; later(function () { askConflict(rec('autorizaciones.en_revision')); }, 150); }],
    ['P16', 'P16 · Vista con permisos de solo lectura', 'PROPUESTO: filas C07 (solo Copiar), Nuevo mensaje deshabilitado y sin barra de guardado.', function () { S.readonly = true; }],
    ['P17', 'P17 · Salida con cambios pendientes', 'Modal M02 al navegar o cerrar la pestaña con cambios sin guardar.', function () { three(); later(function () { askExit('../index.html'); }, 150); }],
    ['P18', 'P18 · Descartar todos los cambios', 'Modal M01 tras pulsar Descartar todo. Al confirmar: toast T07 y el listado vuelve a su último guardado.', function () { three(); later(askDiscard, 150); }],
    ['X01', 'Carga inicial (L01)', 'Skeleton del listado con aria-busy. Se resuelve solo a los 3 s.', function () { S.loading = true; later(function () { S.loading = false; renderAll(); }, 3000); }],
    ['X02', 'Sin mensajes registrados (E02)', 'Estado vacío cuando aún no hay mensajes.', function () { S.recs = []; }],
    ['X03', 'Error de carga (E05)', 'No pudimos cargar los mensajes. Reintentar vuelve a cargar.', function () { S.loadError = true; }],
    ['X04', 'Registro eliminado por otro usuario (B04)', 'PROPUESTO: banner B04; Actualizar listado dispara L03 y conserva los demás cambios.', function () { three(); S.banners.B04 = true; }],
    ['X05', 'Sesión expirada (M05)', 'PROPUESTO: modal sin cierre; la única salida es iniciar sesión.', function () { later(askSession, 150); }],
    ['X06', 'Permisos modificados (M06)', 'PROPUESTO: modal M06 al guardar sin permisos.', function () { three(); later(askPerms, 150); }]
  ];
  var current = 'P01';
  function resetUI() {
    clearTimers(); try { window.ZTModal.close(); } catch (e) {}
    $('msg-toasts').innerHTML = '';
    resetNewForm();
  }
  function runScenario(id) {
    current = id; resetUI();
    S = freshState(); syncFilters();
    var sc = SC.filter(function (x) { return x[0] === id; })[0];
    sc[3](); syncFilters(); renderAll();
    $('msg-demo-desc').textContent = sc[2]; $('msg-demo-sel').value = id;
    say('Escenario ' + sc[1]);
  }
  function buildDemo() {
    var sel = $('msg-demo-sel'), g1 = h('optgroup', null, { label: 'Pantallas completas (Figma 09)' }), g2 = h('optgroup', null, { label: 'Complementarios (estados del diseño)' });
    SC.forEach(function (x) { (x[0][0] === 'P' ? g1 : g2).appendChild(h('option', null, { value: x[0], text: x[1] })); });
    sel.appendChild(g1); sel.appendChild(g2);
    sel.addEventListener('change', function () { runScenario(sel.value); });
    $('msg-demo-replay').addEventListener('click', function () { runScenario(sel.value); toast('info', 'Escenario recreado.'); });
    $('msg-demo-model').addEventListener('click', function () {
      resetUI(); S = freshState(); current = 'P01'; sel.value = 'P01'; $('msg-demo-desc').textContent = SC[0][2]; syncFilters(); renderAll();
      toast('success', 'Información modelo creada: ' + S.recs.length + ' mensajes de demostración.');
    });
    var tg = $('msg-demo-toggle'), body = $('msg-demo-body');
    tg.addEventListener('click', function () { var open = body.hidden; body.hidden = !open; tg.setAttribute('aria-expanded', open ? 'true' : 'false'); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !body.hidden && !document.querySelector('.zt-modal')) { body.hidden = true; tg.setAttribute('aria-expanded', 'false'); tg.focus(); } });
  }

  /* ───────── Inicio y eventos ───────── */
  function init() {
    // Opciones de módulos (antes de que ZTDropdown mejore los select)
    MODS.forEach(function (m) { $('msg-mod').appendChild(h('option', null, { value: m, text: m })); $('msg-n-mod').appendChild(h('option', null, { value: m, text: m })); });
    S = freshState();
    buildDemo();
    $('msg-q').addEventListener('input', function (e) { S.q = e.target.value; S.page = 1; renderList(); renderActive(); });
    $('msg-mod').addEventListener('change', function (e) { if (S.mod === e.target.value) return; S.mod = e.target.value; S.page = 1; renderList(); renderActive(); });
    [['all', 'msg-tab-all'], ['chg', 'msg-tab-chg']].forEach(function (t) {
      $(t[1]).addEventListener('click', function () { S.tab = t[0]; S.page = 1; renderChrome(); renderList(); });
    });
    $('msg-new-btn').addEventListener('click', function () { if (S.newOpen) askCancelNew(); else openNew(true); });
    $('msg-n-cancel').addEventListener('click', askCancelNew);
    $('msg-new-form').addEventListener('submit', submitNew);
    FIELDS.forEach(function (f) { $(f).addEventListener('input', function () { if ($(f).getAttribute('aria-invalid')) fieldErr(f, ''); }); $(f).addEventListener('change', function () { if ($(f).value && $(f).getAttribute('aria-invalid')) fieldErr(f, ''); }); });
    // Si cambia el módulo, el aviso de clave duplicada se vuelve a evaluar al guardar
    $('msg-n-mod').addEventListener('change', function () { var e = $('msg-n-id-err'); if (!e.hidden && e.textContent.indexOf(DUP_MSG) >= 0) fieldErr('msg-n-id', ''); });
    $('msg-discard').addEventListener('click', function () { if (!$('msg-discard').disabled) askDiscard(); });
    $('msg-save').addEventListener('click', function () { if (!$('msg-save').disabled) save(); });
    // Salida con cambios pendientes (M02) y enlaces a pantallas de fases posteriores
    document.addEventListener('click', function (e) {
      var out = e.target.closest('[data-sa-logout]');
      if (out) { e.preventDefault(); if (hasPending()) askExit(null); else toast('info', 'Cierre de sesión simulado.'); return; }
      var pend = e.target.closest('.sidebar button.nav-item');
      if (pend) { e.preventDefault(); toast('info', '«' + pend.textContent.trim() + '» es una pantalla de una fase posterior. Este prototipo solo muestra Mensajes.'); return; }
      var a = e.target.closest('a[href]'); if (!a || a.closest('.msg-demo')) return;
      var href = a.getAttribute('href');
      if (!href || href.charAt(0) === '#' || href.indexOf('javascript:') === 0) return;
      if (hasPending()) { e.preventDefault(); askExit(a.href); }
    }, true);
    window.addEventListener('beforeunload', function (e) { if (!S.leaving && hasPending()) { e.preventDefault(); e.returnValue = ''; } });
    // Volver arriba (igual que el Inicio)
    var btn = document.querySelector('[data-ini-top]');
    if (btn) {
      var reducir = window.matchMedia('(prefers-reduced-motion: reduce)');
      var upd = function () { btn.classList.toggle('is-visible', window.scrollY > 300); };
      window.addEventListener('scroll', upd, { passive: true }); upd();
      btn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reducir.matches ? 'auto' : 'smooth' }); $('contenido').focus({ preventScroll: true }); });
    }
    // Desde el principio con el escenario P01; el resto se elige en el panel
    var m = /[?&]escenario=([A-Za-z0-9]+)/.exec(location.search), first = (m && SC.some(function (x) { return x[0] === m[1].toUpperCase(); })) ? m[1].toUpperCase() : 'P01';
    document.addEventListener('DOMContentLoaded', function () { runScenario(first); });
    if (document.readyState !== 'loading') runScenario(first);
  }
  init();
})();
