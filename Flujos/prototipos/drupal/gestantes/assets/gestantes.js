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

  /* ── Programación: filas por modalidad ───────────────────── */
  function renderEventos() {
    Object.keys(MODALIDADES).forEach(function (mod) {
      var box = $('[data-events="' + mod + '"]');
      var list = SESIONES[mod];
      if (!list.length) {
        box.removeAttribute('tabindex');
        box.innerHTML = '<div class="gst-empty"><i class="icon icon-calendar-x icon-48" aria-hidden="true"></i>' +
          '<h4>No hay sesiones programadas por ahora</h4><p>Vuelve pronto o déjanos tus datos y te asesoramos.</p></div>';
        return;
      }
      box.innerHTML = list.map(function (s) {
        var agotado = s.cupos === 0;
        return '<div class="gst-event">' +
          '<div class="gst-event__date" aria-hidden="true"><small>' + MES_ABR[s.date.getMonth()] + '</small><strong>' + pad(s.date.getDate()) + '</strong></div>' +
          '<div class="gst-event__info"><h4 class="gst-event__title">' + esc(s.tema) + '</h4>' +
          '<p class="gst-event__meta">' + DIAS_CAP[s.date.getDay()] + ' · ' + s.hora + ' · ' + s.dur + (agotado ? ' · Sin cupos' : '') + '</p></div>' +
          '<button type="button" class="mp-btn mp-btn--secundario" data-gst-enroll="' + s.id + '" data-mod="' + mod + '"' +
          (agotado ? ' disabled' : '') + ' aria-label="Inscribirme a ' + esc(s.tema) + ', ' + fechaLarga(s.date) + '">Inscribirme</button></div>';
      }).join('');
    });
  }

  function renderAntes() {
    function info(icon, titulo, texto) {
      return '<div class="gst-info"><i class="icon ' + icon + ' icon-32" aria-hidden="true"></i><h4>' + titulo + '</h4><p>' + texto + '</p></div>';
    }
    Object.keys(MODALIDADES).forEach(function (mod) {
      var virtual = mod !== 'presencial';
      var plazo = virtual
        ? '<strong>Mañana:</strong> hasta las 6:00 p. m. del día anterior.<br><strong>Tarde:</strong> hasta las 10:00 a. m. del mismo día.'
        : 'Hasta las 3:00 p. m. del día anterior o hasta agotar los cupos.';
      $('[data-before="' + mod + '"]').innerHTML = '<h3>Antes de inscribirte</h3><div class="gst-before__grid">' +
        info('icon-hand-pointing', 'Inscripción', 'Selecciona tu clase y completa el formulario de prerregistro.') +
        info('icon-envelope-simple', 'Confirmación', virtual ? 'Recibirás por correo la confirmación y el enlace de acceso.' : 'Debes recibir la confirmación por correo para asistir.') +
        info('icon-clock', 'Plazo de inscripción', plazo) +
        info(virtual ? 'icon-desktop' : 'icon-map-pin', virtual ? 'Clases virtuales' : 'Clases presenciales',
          virtual ? 'Conéctate a través de Microsoft Teams con el enlace recibido por correo.' : 'Asiste en la Calle 127 # 15A-55, Bogotá.') +
        '</div>';
    });
  }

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

  /* ── Inicio ──────────────────────────────────────────────── */
  renderEventos();
  renderAntes();
})();
