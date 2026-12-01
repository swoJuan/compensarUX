/**
 * ============================================================
 *  GESTANTES — Comportamiento de la landing (prototipo Drupal)
 *  - Programación de clases por modalidad (datos ficticios).
 *  - Inscripción: modal con formulario y modal de confirmación.
 *  - Modal "Capacitaciones disponibles".
 *  Todo es local: no se envía ninguna información.
 *  Estado vacío: abrir la página con ?estado=vacio
 * ============================================================
 */
(function () {
  'use strict';

  /* ── Datos ficticios ─────────────────────────────────────── */
  var MODALIDADES = {
    presencial: {
      nombre: 'Presencial',
      lugar: 'Calle 127 # 15A-55, Bogotá',
      icono: 'icon-map-pin',
      temas: ['Nuestro embarazo', 'Signos de alarma y vacunación', 'Nutrición para la gestación', 'Técnicas de respiración, relajación y pujo']
    },
    virtual: {
      nombre: 'Virtual',
      lugar: 'Microsoft Teams (recibirás el enlace por correo)',
      icono: 'icon-desktop',
      temas: ['Nuestro embarazo', 'Signos de alarma y vacunación', 'Nutrición para la gestación', 'Técnicas de respiración, relajación y pujo']
    },
    posparto: {
      nombre: 'Virtual posparto',
      lugar: 'Microsoft Teams (recibirás el enlace por correo)',
      icono: 'icon-desktop',
      temas: ['Cuidados postparto', 'Emociones', 'Cuidados del recién nacido']
    }
  };
  var DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  var DIAS_CAP = DIAS.map(function (d) { return d.charAt(0).toUpperCase() + d.slice(1); });
  var MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  var MES_ABR = ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'];
  var VACIO = /[?&]estado=vacio\b/.test(location.search);

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  /* Programación de diciembre de 2026 (datos ficticios).
     Los temas salen del modal "Capacitaciones disponibles". */
  var T = {
    embarazo: 'Nuestro embarazo',
    signos: 'Signos de alarma y vacunación',
    nutricion: 'Nutrición para la gestación',
    parto: 'Trabajo de parto: parto, cesárea y anestesia',
    postparto: 'Cuidados postparto',
    emociones: 'Emociones',
    recien: 'Cuidados del recién nacido',
    respiracion: 'Técnicas de respiración, relajación y pujo',
    actividad: 'Actividad física'
  };
  /* Cada modalidad tiene su propio calendario, horarios y duración. */
  var PLAN = {
    /* Presencial: miércoles 6:00 p. m. y sábados 9:00 a. m., 2 h */
    presencial: {
      dur: '2 h',
      horas: { 3: '6:00 p. m.', 6: '9:00 a. m.' },
      dias: [2, 5, 9, 12, 16, 19, 23, 26, 30],
      temas: [T.embarazo, T.signos, T.nutricion, T.respiracion, T.embarazo, T.parto, T.actividad, T.recien, T.postparto],
      cupos: [8, 6, 10, 4, 0, 9, 7, 5, 12]
    },
    /* Virtual: martes 9:00 a. m. (mañana) y jueves 2:00 p. m. (tarde), 1 h 30 min */
    virtual: {
      dur: '1 h 30 min',
      horas: { 2: '9:00 a. m.', 4: '2:00 p. m.' },
      dias: [1, 3, 8, 10, 15, 17, 22, 29, 31],
      temas: [T.embarazo, T.nutricion, T.signos, T.parto, T.embarazo, T.emociones, T.respiracion, T.recien, T.postparto],
      cupos: [30, 22, 25, 18, 30, 12, 20, 24, 16]
    },
    /* Virtual posparto: lunes 3:00 p. m. y viernes 10:00 a. m., 1 h 30 min */
    posparto: {
      dur: '1 h 30 min',
      horas: { 1: '3:00 p. m.', 5: '10:00 a. m.' },
      dias: [4, 7, 11, 14, 18, 21, 28],
      temas: [T.postparto, T.recien, T.emociones, T.postparto, T.recien, T.emociones, T.postparto],
      cupos: [15, 12, 18, 9, 14, 10, 8]
    }
  };
  function buildSessions(mod) {
    var plan = PLAN[mod];
    return plan.dias.map(function (dia, i) {
      var d = new Date(2026, 11, dia);
      return {
        id: mod + '-2026' + pad(12) + pad(dia),
        mod: mod,
        date: d,
        tema: plan.temas[i],
        hora: plan.horas[d.getDay()],
        dur: plan.dur,
        cupos: plan.cupos[i]
      };
    });
  }
  var SESIONES = {};
  Object.keys(MODALIDADES).forEach(function (m) { SESIONES[m] = VACIO ? [] : buildSessions(m); });

  function fechaLarga(dt) { return DIAS[dt.getDay()] + ' ' + dt.getDate() + ' de ' + MESES[dt.getMonth()] + ' de ' + dt.getFullYear(); }
  function ymd(dt) { return dt.getFullYear() + '-' + pad(dt.getMonth() + 1) + '-' + pad(dt.getDate()); }

  /* ── Programación: calendario + clases del día ───────────── */
  var MES_CAP = MESES.map(function (m) { return m.charAt(0).toUpperCase() + m.slice(1); });
  var DIA_ABR = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
  var ESTADO = {};
  Object.keys(MODALIDADES).forEach(function (m) {
    var first = SESIONES[m][0];
    ESTADO[m] = { y: 2026, m: 11, sel: first ? ymd(first.date) : null };
  });
  function sesionesDe(mod, key) { return SESIONES[mod].filter(function (s) { return ymd(s.date) === key; }); }
  function plazoTexto(s) {
    var ant = new Date(s.date.getFullYear(), s.date.getMonth(), s.date.getDate() - 1);
    var txtAnt = DIA_ABR[ant.getDay()] + ' ' + ant.getDate() + ' ' + MES_ABR[ant.getMonth()].toLowerCase();
    if (s.mod === 'presencial') return 'Inscríbete hasta el ' + txtAnt + ', 3:00 p. m., o hasta agotar cupos.';
    if (/a\. m\./.test(s.hora)) return 'Inscríbete hasta el ' + txtAnt + ', 6:00 p. m.';
    return 'Inscríbete hasta hoy a las 10:00 a. m., el mismo día de la clase.';
  }
  function tarjetaClase(s, abierta) {
    var m = MODALIDADES[s.mod], agotado = s.cupos === 0, id = 'gst-clase-' + s.id;
    var virtual = s.mod !== 'presencial';
    var conf = virtual ? 'Recibirás por correo la confirmación y el enlace de acceso.' : 'Debes recibir la confirmación por correo para asistir.';
    return '<article class="gst-clase' + (abierta ? ' is-open' : '') + '">' +
      '<h4 class="gst-clase__h"><button type="button" class="gst-clase__toggle" aria-expanded="' + abierta + '" aria-controls="' + id + '">' +
      '<span class="gst-clase__icon" aria-hidden="true"><i class="icon icon-calendar-blank icon-32"></i></span>' +
      '<span class="gst-clase__info">' + (s.tema === T.embarazo ? '<span class="gst-clase__eyebrow">Recomendada si es tu primera vez</span>' : '') +
      '<span class="gst-clase__title">' + esc(s.tema) + '</span>' +
      '<span class="gst-clase__time"><i class="icon icon-clock icon-16" aria-hidden="true"></i>' + s.hora + (agotado ? ' · Sin cupos' : '') + '</span></span>' +
      '<i class="icon icon-caret-' + (abierta ? 'up' : 'right') + ' icon-24 gst-clase__chev" aria-hidden="true"></i></button></h4>' +
      '<div class="gst-clase__body" id="' + id + '"' + (abierta ? '' : ' hidden') + '>' +
      '<div class="gst-clase__note"><p class="gst-clase__note-title">Ten en cuenta</p><ul>' +
      '<li><i class="icon icon-clock icon-24" aria-hidden="true"></i><span>' + plazoTexto(s)+ '</span></li>' +
      '<li><i class="icon icon-envelope-simple icon-24" aria-hidden="true"></i><span>' + conf + '</span></li>' +
      '<li><i class="icon ' + m.icono + ' icon-24" aria-hidden="true"></i><span>' + esc(m.lugar) + '.</span></li></ul></div>' +
      '<button type="button" class="mp-btn mp-btn--primario gst-clase__cta" data-gst-enroll="' + s.id + '" data-mod="' + s.mod + '"' + (agotado ? ' disabled' : '') +
      ' aria-label="Inscribirme a ' + esc(s.tema) + ', ' + fechaLarga(s.date) + '">Inscribirme</button>' +
      '<p class="gst-clase__foot">Completa el formulario de prerregistro.<br>Si no puedes asistir, reagenda antes del plazo.</p></div></article>';
  }
  function renderAgenda(mod) {
    var box = $('[data-agenda="' + mod + '"]'), st = ESTADO[mod];
    if (!SESIONES[mod].length) {
      box.innerHTML = '<div class="gst-empty"><i class="icon icon-calendar-x icon-48" aria-hidden="true"></i>' +
        '<h4>No hay sesiones programadas por ahora</h4><p>Vuelve pronto o déjanos tus datos y te asesoramos.</p></div>';
      return;
    }
    var primero = new Date(st.y, st.m, 1), dias = new Date(st.y, st.m + 1, 0).getDate();
    var offset = (primero.getDay() + 6) % 7, celdas = '';
    for (var i = 0; i < offset; i++) celdas += '<span class="gst-cal__d gst-cal__d--vacio" aria-hidden="true"></span>';
    for (var d = 1; d <= dias; d++) {
      var key = st.y + '-' + pad(st.m + 1) + '-' + pad(d), hay = sesionesDe(mod, key).length > 0;
      if (hay) celdas += '<button type="button" class="gst-cal__d gst-cal__d--clase' + (key === st.sel ? ' is-selected' : '') + '" data-key="' + key + '" aria-pressed="' + (key === st.sel) +
        '" aria-label="' + d + ' de ' + MESES[st.m] + ', hay clase' + (key === st.sel ? ', seleccionado' : '') + '">' + d + '</button>';
      else celdas += '<span class="gst-cal__d">' + d + '</span>';
    }
    var ses = st.sel ? sesionesDe(mod, st.sel) : [], titulo = '', lista = '';
    if (ses.length) {
      var dt = ses[0].date;
      titulo = DIAS_CAP[dt.getDay()] + ', ' + pad(dt.getDate()) + ' ' + MES_CAP[dt.getMonth()];
      lista = ses.map(function (x, i) { return tarjetaClase(x, i === 0); }).join('');
    } else {
      titulo = 'Selecciona un día con clase';
      lista = '<p class="gst-agenda__vacio">No hay clases en ' + MESES[st.m] + ' de ' + st.y + '. Usa las flechas para cambiar de mes.</p>';
    }
    var keys = []; SESIONES[mod].forEach(function (x) { var k = ymd(x.date); if (keys.indexOf(k) < 0) keys.push(k); });
    keys.sort();
    var di = keys.indexOf(st.sel);
    var movil = '<div class="gst-mcal"><button type="button" class="mp-btn mp-btn--secundario gst-mcal__open" data-open-cal><i class="icon icon-calendar-blank icon-24" aria-hidden="true"></i>Mostrar calendario</button>' +
      '<div class="gst-mcal__nav"><button type="button" class="gst-mcal__arrow" data-day-nav="-1" aria-label="Clase anterior"' + (di <= 0 ? ' disabled' : '') + '><i class="icon icon-caret-left icon-20" aria-hidden="true"></i></button>' +
      '<p class="gst-mcal__fecha" aria-live="polite">' + titulo + '</p>' +
      '<button type="button" class="gst-mcal__arrow" data-day-nav="1" aria-label="Clase siguiente"' + (di < 0 || di >= keys.length - 1 ? ' disabled' : '') + '><i class="icon icon-caret-right icon-20" aria-hidden="true"></i></button></div></div>';
    box.innerHTML = '<div class="gst-agenda__grid">' + movil + '<div class="gst-cal">' +
      '<div class="gst-cal__nav"><button type="button" class="gst-cal__arrow" data-nav="-1" aria-label="Mes anterior"><i class="icon icon-caret-left icon-20" aria-hidden="true"></i></button>' +
      '<p class="gst-cal__mes" aria-live="polite">' + MES_CAP[st.m] + ' ' + st.y + '</p>' +
      '<button type="button" class="gst-cal__arrow" data-nav="1" aria-label="Mes siguiente"><i class="icon icon-caret-right icon-20" aria-hidden="true"></i></button></div>' +
      '<div class="gst-cal__grid" role="group" aria-label="Calendario de ' + MESES[st.m] + ' de ' + st.y + '">' +
      ['L', 'M', 'M', 'J', 'V', 'S', 'D'].map(function (l, i) { return '<span class="gst-cal__dow" aria-hidden="true">' + l + '</span>'; }).join('') + celdas + '</div>' +
      '<p class="gst-cal__leyenda"><span><i class="gst-cal__dot gst-cal__dot--sel" aria-hidden="true"></i>Seleccionado</span><span><i class="gst-cal__dot gst-cal__dot--clase" aria-hidden="true"></i>Hay clase</span></p></div>' +
      '<div class="gst-agenda__dia"><h4 class="gst-agenda__titulo" aria-live="polite">' + titulo + '</h4>' + lista + '</div></div>';
  }
  function renderEventos() { Object.keys(MODALIDADES).forEach(renderAgenda); }
  document.addEventListener('click', function (e) {
    var box = e.target.closest('[data-agenda]');
    if (!box) return;
    var mod = box.getAttribute('data-agenda'), st = ESTADO[mod], c;
    if ((c = e.target.closest('[data-open-cal]'))) { abrirCalendario(mod, c); return; }
    if ((c = e.target.closest('[data-day-nav]'))) {
      var ks = []; SESIONES[mod].forEach(function (x) { var k = ymd(x.date); if (ks.indexOf(k) < 0) ks.push(k); });
      ks.sort();
      var ni = ks.indexOf(st.sel) + parseInt(c.getAttribute('data-day-nav'), 10);
      if (ni < 0 || ni >= ks.length) return;
      st.sel = ks[ni]; st.y = parseInt(st.sel.slice(0, 4), 10); st.m = parseInt(st.sel.slice(5, 7), 10) - 1;
      renderAgenda(mod);
      var dir = c.getAttribute('data-day-nav'), nb2 = $('[data-day-nav="' + dir + '"]', box);
      if (nb2 && nb2.disabled) nb2 = $('[data-day-nav="' + (dir === '1' ? '-1' : '1') + '"]', box);
      if (nb2) nb2.focus();
      return;
    }
    if ((c = e.target.closest('[data-key]'))) { st.sel = c.getAttribute('data-key'); renderAgenda(mod); var n = $('[data-key="' + st.sel + '"]', box); if (n) n.focus(); }
    else if ((c = e.target.closest('[data-nav]'))) {
      var f = new Date(st.y, st.m + parseInt(c.getAttribute('data-nav'), 10), 1);
      st.y = f.getFullYear(); st.m = f.getMonth();
      var ss = SESIONES[mod].filter(function (x) { return x.date.getFullYear() === st.y && x.date.getMonth() === st.m; })[0];
      st.sel = ss ? ymd(ss.date) : null;
      renderAgenda(mod);
      var nb = $('[data-nav="' + c.getAttribute('data-nav') + '"]', box); if (nb) nb.focus();
    } else if ((c = e.target.closest('.gst-clase__toggle'))) {
      var art = c.closest('.gst-clase'), abre = c.getAttribute('aria-expanded') !== 'true';
      c.setAttribute('aria-expanded', abre);
      art.classList.toggle('is-open', abre);
      $('#' + c.getAttribute('aria-controls'), box).hidden = !abre;
      $('.gst-clase__chev', c).className = 'icon icon-caret-' + (abre ? 'up' : 'right') + ' icon-24 gst-clase__chev';
    }
  });
  /* ── Modal "Seleccione una fecha" (calendario en móvil) ──── */
  var CAL = { mod: null, y: 2026, m: 11, pend: null };
  function renderModalCal() {
    var body = document.getElementById('gst-cal-body'), mod = CAL.mod;
    var primero = new Date(CAL.y, CAL.m, 1), dias = new Date(CAL.y, CAL.m + 1, 0).getDate();
    var offset = (primero.getDay() + 6) % 7, celdas = '';
    for (var i = 0; i < offset; i++) celdas += '<span class="gst-cal__d gst-cal__d--vacio" aria-hidden="true"></span>';
    for (var d = 1; d <= dias; d++) {
      var key = CAL.y + '-' + pad(CAL.m + 1) + '-' + pad(d), hay = sesionesDe(mod, key).length > 0;
      if (hay) celdas += '<button type="button" class="gst-cal__d gst-cal__d--clase' + (key === CAL.pend ? ' is-selected' : '') + '" data-ckey="' + key + '" aria-pressed="' + (key === CAL.pend) +
        '" aria-label="' + d + ' de ' + MESES[CAL.m] + ', hay clase' + (key === CAL.pend ? ', seleccionado' : '') + '">' + d + '</button>';
      else celdas += '<span class="gst-cal__d">' + d + '</span>';
    }
    body.innerHTML = '<div class="gst-cal__nav"><button type="button" class="gst-cal__arrow" data-cnav="-1" aria-label="Mes anterior"><i class="icon icon-caret-left icon-20" aria-hidden="true"></i></button>' +
      '<p class="gst-cal__mes" aria-live="polite">' + MES_CAP[CAL.m] + ' ' + CAL.y + '</p>' +
      '<button type="button" class="gst-cal__arrow" data-cnav="1" aria-label="Mes siguiente"><i class="icon icon-caret-right icon-20" aria-hidden="true"></i></button></div>' +
      '<div class="gst-cal__grid" role="group" aria-label="Calendario de ' + MESES[CAL.m] + ' de ' + CAL.y + '">' +
      ['L', 'M', 'M', 'J', 'V', 'S', 'D'].map(function (l) { return '<span class="gst-cal__dow" aria-hidden="true">' + l + '</span>'; }).join('') + celdas + '</div>' +
      '<p class="gst-cal__leyenda"><span><i class="gst-cal__dot gst-cal__dot--sel" aria-hidden="true"></i>Seleccionado</span><span><i class="gst-cal__dot gst-cal__dot--clase" aria-hidden="true"></i>Hay clase</span></p>' +
      '<button type="button" class="mp-btn mp-btn--primario gst-calmodal__go" data-cgo' + (CAL.pend ? '' : ' disabled') + '>Buscar</button>';
  }
  function abrirCalendario(mod, trigger) {
    var st = ESTADO[mod];
    CAL = { mod: mod, y: st.y, m: st.m, pend: st.sel };
    renderModalCal();
    abrirModal('gst-modal-cal', trigger);
  }
  document.getElementById('gst-cal-body').addEventListener('click', function (e) {
    var c;
    if ((c = e.target.closest('[data-ckey]'))) { CAL.pend = c.getAttribute('data-ckey'); renderModalCal(); var n = $('[data-ckey="' + CAL.pend + '"]'); if (n) n.focus(); }
    else if ((c = e.target.closest('[data-cnav]'))) {
      var f = new Date(CAL.y, CAL.m + parseInt(c.getAttribute('data-cnav'), 10), 1);
      CAL.y = f.getFullYear(); CAL.m = f.getMonth(); renderModalCal();
      var nb = $('[data-cnav="' + c.getAttribute('data-cnav') + '"]'); if (nb) nb.focus();
    } else if (e.target.closest('[data-cgo]') && CAL.pend) {
      var st = ESTADO[CAL.mod];
      st.sel = CAL.pend; st.y = parseInt(CAL.pend.slice(0, 4), 10); st.m = parseInt(CAL.pend.slice(5, 7), 10) - 1;
      var mod = CAL.mod;
      $('[data-gst-close]', document.getElementById('gst-modal-cal')).click();
      renderAgenda(mod);
      var ob = $('[data-agenda="' + mod + '"] [data-open-cal]'); if (ob) ob.focus();
    }
  });
  /* ── Tabs: ir a una pestaña y/o ancla ────────────────────── */
  function irAPestana(tabId, anchorId) {
    var tab = document.getElementById(tabId);
    if (tab && tab.getAttribute('aria-selected') !== 'true') tab.click();
    if (anchorId) {
      var el = document.getElementById(anchorId);
      if (el) setTimeout(function () { el.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); el.focus({ preventScroll: true }); }, 60);
    }
  }
  $$('[data-gst-go-tab]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var href = a.getAttribute('href') || '';
      e.preventDefault();
      irAPestana(a.getAttribute('data-gst-go-tab'), href.charAt(0) === '#' ? href.slice(1) : null);
    });
  });

  /* ── Utilidades de foco para diálogos ────────────────────── */
  var FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  function trapTab(container, e) {
    if (e.key !== 'Tab') return;
    var items = $$(FOCUSABLE, container).filter(function (el) { return el.offsetParent !== null || el === document.activeElement; });
    if (!items.length) return;
    var first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* ── Modal: Capacitaciones disponibles ───────────────────── */
  var modalTrigger = null;
  function abrirModal(id, trigger) {
    var m = document.getElementById(id);
    modalTrigger = trigger || null;
    m.hidden = false;
    document.body.classList.add('gst-lock');
    var t = $('.gst-modal__title', m);
    if (t) t.focus();
  }
  function cerrarModal(m) {
    m.hidden = true;
    document.body.classList.remove('gst-lock');
    if (modalTrigger) modalTrigger.focus();
  }
  $$('[data-gst-open-modal]').forEach(function (b) {
    b.addEventListener('click', function () { abrirModal(b.getAttribute('data-gst-open-modal'), b); });
  });
  $$('.gst-modal').forEach(function (m) {
    $$('[data-gst-close]', m).forEach(function (c) { c.addEventListener('click', function () { cerrarModal(m); }); });
    m.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') cerrarModal(m);
      trapTab($('.gst-modal__dialog', m), e);
    });
  });

  /* ── Inscripción (modal de formulario + modal de confirmación) ── */
  var form = document.getElementById('gst-form');
  var drawer = document.getElementById('gst-drawer');
  var modalOk = document.getElementById('gst-modal-ok');
  var actual = null;

  function sesionPorId(mod, id) { return SESIONES[mod].filter(function (s) { return s.id === id; })[0]; }
  function tarjetaSesion(s) {
    var m = MODALIDADES[s.mod];
    return '<span class="gst-session__icon" aria-hidden="true"><i class="icon icon-chalkboard-teacher icon-32"></i></span>' +
      '<div class="gst-session__info"><p class="gst-session__eyebrow">' + esc(m.nombre) + '</p>' +
      '<p class="gst-session__title">' + esc(s.tema) + '</p>' +
      '<p class="gst-session__meta"><i class="icon icon-clock icon-16" aria-hidden="true"></i>' + DIAS_CAP[s.date.getDay()] + ' ' + s.date.getDate() + ' de ' + MESES[s.date.getMonth()] + ' · ' + s.hora + ' · ' + s.dur + '</p>' +
      '<p class="gst-session__meta"><i class="icon icon-map-pin icon-16" aria-hidden="true"></i>' + esc(m.lugar) + '</p></div>';
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-gst-enroll]');
    if (!b) return;
    actual = sesionPorId(b.getAttribute('data-mod'), b.getAttribute('data-gst-enroll'));
    if (!actual) return;
    document.getElementById('gst-session').innerHTML = tarjetaSesion(actual);
    form.reset();
    limpiarErrores();
    abrirDrawer(b);
  });

  /* Drawer: .mp-sidebar del Design System (animación a la derecha; bottom sheet en móvil) */
  function abrirDrawer(trigger) {
    modalTrigger = trigger;
    drawer.classList.add('is-open');
    document.body.classList.add('gst-lock');
    $('.mp-sidebar__body', drawer).scrollTop = 0;
    document.getElementById('gst-insc-title').focus();
  }
  function cerrarDrawer(sinFoco) {
    drawer.classList.remove('is-open');
    document.body.classList.remove('gst-lock');
    if (!sinFoco && modalTrigger) modalTrigger.focus();
  }
  $$('[data-gst-drawer-close]', drawer).forEach(function (c) { c.addEventListener('click', function () { cerrarDrawer(); }); });
  drawer.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') cerrarDrawer();
    trapTab($('.mp-sidebar__panel', drawer), e);
  });

  /* Formulario */
  var sem = document.getElementById('gst-semanas');
  sem.innerHTML = '<option value="">Seleccionar</option>' + Array.apply(null, { length: 41 }).map(function (_, i) {
    return '<option value="' + (i + 2) + '">Semana ' + (i + 2) + '</option>';
  }).join('');

  var REGLAS = {
    nombre: function (v) { return v.trim().split(/\s+/).length >= 2 && v.trim().length >= 5 ? '' : 'Escribe tu nombre y apellido.'; },
    tipodoc: function (v) { return v ? '' : 'Selecciona el tipo de documento.'; },
    numdoc: function (v) { return /^[0-9A-Za-z]{5,15}$/.test(v.trim()) ? '' : 'Escribe un número de documento válido, sin puntos ni espacios.'; },
    celular: function (v) { return /^3\d{9}$/.test(v.replace(/\s/g, '')) ? '' : 'Escribe un celular de 10 dígitos que empiece por 3.'; },
    correo: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Escribe un correo válido, por ejemplo nombre@correo.com.'; },
    semanas: function (v) { return v ? '' : 'Selecciona tus semanas de gestación.'; },
    habeas: function () { return form.habeas.checked ? '' : 'Debes autorizar el tratamiento de datos para inscribirte.'; }
  };
  function marcar(name, msg) {
    var err = $('[data-err="' + name + '"]', form);
    var field = form[name];
    err.hidden = !msg;
    err.textContent = msg || '';
    if (!err.id) err.id = 'gst-err-' + name;
    if (field.type !== 'checkbox') {
      field.classList.toggle('error', !!msg);
      field.setAttribute('aria-invalid', msg ? 'true' : 'false');
    }
    var base = name === 'correo' ? 'gst-correo-help ' : '';
    if (msg) field.setAttribute('aria-describedby', base + err.id);
    else if (base) field.setAttribute('aria-describedby', 'gst-correo-help');
    else field.removeAttribute('aria-describedby');
  }
  function limpiarErrores() { Object.keys(REGLAS).forEach(function (n) { marcar(n, ''); }); }
  function validar() {
    var primero = null;
    Object.keys(REGLAS).forEach(function (n) {
      var msg = REGLAS[n](form[n].value || '');
      marcar(n, msg);
      if (msg && !primero) primero = form[n];
    });
    if (primero) primero.focus();
    return !primero;
  }
  Object.keys(REGLAS).forEach(function (n) {
    var f = form[n];
    f.addEventListener('blur', function () { if (f.value) marcar(n, REGLAS[n](f.value || '')); });
    f.addEventListener('change', function () { marcar(n, REGLAS[n](f.value || '')); });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validar()) return;
    document.getElementById('gst-ok-mail').textContent = form.correo.value.trim();
    document.getElementById('gst-session-ok').innerHTML = tarjetaSesion(actual);
    var trigger = modalTrigger;
    cerrarDrawer(true);
    abrirModal('gst-modal-ok', trigger);
    document.getElementById('gst-ok-title').focus();
  });

  /* ── Tabs → Dropdown del DS en móvil (.mp-dropdown, no <select> nativo) ── */
  var ddSeq = 0;
  function labelTab(tab) {
    var l = tab.querySelector('.mp-tab-xl__label');
    return ((l || tab).textContent || '').replace(/\s+/g, ' ').trim();
  }
  $$('[data-gst-dd]').forEach(function (list) {
    var tabs = $$('[role="tab"]', list);
    if (tabs.length < 2) return;
    var n = ++ddSeq, id = 'gst-dd' + n;
    var wrap = document.createElement('div');
    wrap.className = 'mp-dropdown-group gst-dd';
    wrap.innerHTML = '<div class="mp-dropdown"><button class="mp-dropdown__trigger" type="button" id="' + id + '" aria-haspopup="listbox" aria-expanded="false" aria-controls="' + id + '-list" aria-label="' + esc(list.getAttribute('aria-label') || 'Secciones') + '">' +
      '<span class="mp-dropdown__value" id="' + id + '-value"></span><span class="material-symbols-rounded mp-dropdown__caret" aria-hidden="true">expand_more</span></button>' +
      '<div class="mp-dropdown__panel"><div class="mp-dropdown__options" id="' + id + '-list" role="listbox" aria-label="' + esc(list.getAttribute('aria-label') || 'Secciones') + '">' +
      tabs.map(function (t, i) { return '<div class="mp-dropdown__option" role="option" id="' + id + '-o' + i + '" aria-selected="false" data-value="' + i + '">' + esc(labelTab(t)) + '</div>'; }).join('') +
      '</div></div></div>';
    list.parentNode.insertBefore(wrap, list.nextSibling);
    var root = $('.mp-dropdown', wrap), val = $('.mp-dropdown__value', wrap), opts = $$('[role="option"]', wrap);
    function sync() {
      var idx = Math.max(0, tabs.map(function (t) { return t.getAttribute('aria-selected') === 'true'; }).indexOf(true));
      val.textContent = labelTab(tabs[idx]);
      opts.forEach(function (o, i) {
        o.setAttribute('aria-selected', String(i === idx));
        o.classList.toggle('mp-dropdown__option--selected', i === idx);
      });
    }
    sync();
    new MutationObserver(sync).observe(list, { attributes: true, subtree: true, attributeFilter: ['aria-selected'] });
    root.addEventListener('mp-dropdown:change', function (e) {
      var i = parseInt(e.detail && e.detail.value, 10);
      if (!isNaN(i) && tabs[i] && tabs[i].getAttribute('aria-selected') !== 'true') tabs[i].click();
    });
    if (window.mpDropdown) window.mpDropdown.enhance(root);
  });
  /* ── Inicio ──────────────────────────────────────────────── */
  renderEventos();
})();
