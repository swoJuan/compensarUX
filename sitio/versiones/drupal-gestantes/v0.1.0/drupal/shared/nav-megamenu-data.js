/**
 * NAV-MEGAMENU-DATA.JS — Agrupación del menú "Servicios de salud"
 * (propuesta menu-3). Lee las etiquetas y URLs de NAV_TREE (nav-data.js,
 * sin modificarlo) y solo define la nueva arquitectura de información:
 * dos grupos, cada uno con título y enlaces al mismo nivel (sin subniveles). Requiere nav-data.js cargado antes.
 *
 * Nota: "Historia clínica" no existe aún en NAV_TREE; se agrega aquí sin
 * URL propia ('#') hasta que se defina el destino real.
 */
(function () {
  function find(nodes, id) {
    for (var i = 0; i < nodes.length; i++) {
      if (nodes[i].id === id) return nodes[i];
      if (nodes[i].children) {
        var hit = find(nodes[i].children, id);
        if (hit) return hit;
      }
    }
    return null;
  }
  function item(id, label) {
    var node = typeof NAV_TREE !== 'undefined' ? find(NAV_TREE, id) : null;
    var out = { id: id, label: label || (node && node.label) || id, href: (node && node.href) || '#' };
    return out;
  }
  window.MEGAMENU_SERVICIOS = {
    id: 'servicios-salud',
    label: 'Servicios de salud',
    groups: [
      {
        id: 'servicios-medicos',
        title: 'Servicios médicos',
        icon: 'icon-stethoscope',
        items: [
          item('laboratorio-clinico', 'Laboratorio clínico'),
          item('odontologia'),
          item('medicamentos'),
          item('orientacion-medica')
        ]
      },
      {
        id: 'tramites-gestiones',
        title: 'Trámites y gestiones',
        icon: 'icon-identification-card',
        items: [
          item('autorizaciones'),
          { id: 'historia-clinica', label: 'Historia clínica', href: '#' }
        ]
      }
    ]
  };
})();
