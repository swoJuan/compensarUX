# Especificación para desarrollo · HU-312 Módulo y navegación de administración · ZT
El prototipo es una **referencia de UX y comportamiento**. No es código productivo: no hay backend, autenticación ni permisos reales.
- **Figma (Home):** https://www.figma.com/design/u4bXqFvoAf9re85YN3yfB8/Compensar-ZT---Fase-2?node-id=17572-126705 · cards: nodo 17587:127599 · icono de card: nodo 17587:127672.
- **Entrada:** `prototipo/zt/storage-admin/index.html` (servidor local; ver LEEME.md).
- **Textos:** `TEXTOS-HOME.md`. **Trazabilidad:** `TRAZABILIDAD-HU-312.md`.
- Las medidas de este documento se tomaron del CSS del prototipo (`css/custom.css`, `css/shell.css`), que se construyó contra los nodos de Figma indicados. No se volvieron a medir en Figma al preparar el paquete: ante diferencia, manda Figma.
## 1. Estructura de la página
Shell ZT reutilizado (no se reimplementa): header móvil, header desktop con identidad del usuario, menú lateral (`nav.sidebar`), contenido (`main#contenido`), footer y botones flotantes (accesibilidad, volver arriba). Enlace «Saltar al contenido» al inicio.
Contenido (`.home-wrap.sa-wrap`, separación 24 px):
1. **Encabezado** `.sa-head`: H1 «**Administración** de Storage» (primera palabra en naranja, patrón de títulos ZT) y texto de apoyo `.sa-lead`.
2. **Aviso** `.sa-notice` (`role="status"`, `aria-live="polite"`, oculto por defecto).
3. **Cards** `.sa-cards`: tres tarjetas `<article class="sa-card">`.
Encabezado de usuario: nombre y rol («Administrador») + avatar + botón «Salida». En el prototipo el usuario es fijo y ficticio; en producción viene de la sesión.
## 2. Cards y enlaces
Cada card tiene: icono, título H2, descripción, y uno o más grupos (H3) con una lista de enlaces.
| Card (H2) | Icono | Grupo (H3) | Enlace | Destino | Estado |
|---|---|---|---|---|---|
| Administración | `icon-grid-four` | Mensajes parametrizables | Consultar y administrar mensajes | `mensajes/index.html` (HU-313) | Disponible |
| Administración | | Parametrizaciones | Tarjetas y navegación | — | Pendiente (HU 03) |
| Administración | | Parametrizaciones | Centros médicos | — | Pendiente (HU 03) |
| Administración | | Parametrizaciones | Roles de acceso ZT | — | Pendiente (HU 03) |
| Monitoreo | `icon-receipt` | Registros de actividad | Logs de módulos | `logs/index.html` (**HU-314**) | Disponible en el prototipo completo; **no incluido en este paquete** (404) |
| Monitoreo | | Trazabilidad | Historial de cambios | — | Pendiente (HU 06) |
| Seguridad | `icon-shield-checkered` | Control de accesos | Usuarios | — | Pendiente (HU 05) |
| Seguridad | | Control de accesos | Roles y permisos | — | Pendiente (HU 05) |
Los números «HU 03/05/06» son los que usa el prototipo en el aviso; son referencias internas de fase y deben confirmarse con la analista contra los work items de Azure DevOps.
## 3. Menú lateral
Se define en `window.ZT_MENU_LOCAL` (se pasa a `zt-sidebar.js`, que genera el menú). Activo: `data-active="inicio"` en `nav.sidebar`.
| Ítem | Icono | Destino | Estado |
|---|---|---|---|
| Inicio | `icon-house` | `storage-admin/index.html` | Activo en esta pantalla |
| Mensajes | `icon-chat-text` | `storage-admin/mensajes/index.html` (HU-313) | Disponible |
| Parametrizaciones | `icon-gear` | — | Pendiente: aviso |
| Logs de módulos | `icon-article` | `storage-admin/logs/index.html` (HU-314) | Fuera de este paquete |
| Historial de cambios | `icon-clock-counter-clockwise` | — | Pendiente: aviso |
| Usuarios | `icon-users` | — | Pendiente: aviso |
| Roles y permisos | `icon-lock` | — | Pendiente: aviso |
Los `href` son relativos a `zt/`. Los ítems sin `href` se renderizan como botón y, en el prototipo, muestran el aviso de pantalla pendiente.
En desktop (≥ 768 px) el menú ocupa **toda la altura del contenido** hasta el footer (`css/shell.css`): `align-self: stretch`, altura automática y `min-height: calc(100vh - 88px)`. No es la tarjeta flotante de 680 px del Home de ZT.
## 4. Responsive
Mobile first. Grid `.sa-cards` con `gap: 24 px` y `align-items: stretch` (las cards de una fila igualan su altura).
| Ancho | Columnas | Detalle |
|---|---|---|
| < 768 px | 1 | Cards apiladas. Con ≤ 680 px el contenedor usa padding 20 px. |
| 768 – 1199 px | 2 | La tercera card (Seguridad) ocupa las 2 columnas. |
| ≥ 1200 px | 3 | Una card por columna (Figma desktop). |
Probar también zoom 200 % y reflujo a 320 px sin scroll horizontal.
## 5. Tokens y medidas
Los tokens vienen del Design System (`shared/vendor/core.css`); no usar valores fijos si existe el token.
| Elemento | Medida / token |
|---|---|
| Separación del contenido, grid y card | `--space-24` |
| Card: padding | `--space-24`; fondo `--use-surface-white`; borde = trazo **interior** de 1 px `--use-border-subtle` (`box-shadow: inset`), radio 8 px |
| Card: separación interna | `--space-24` entre cabecera y grupos; `--space-8` entre título/descripción |
| Icono de card | Contenedor 32 × 32 px; círculo de 24 px centrado en `--use-surface-theme-orange-40`; glifo `icon-32` en `--use-text-secondary` |
| Título de card (H2) | `--font-size-xl`, 700, interlineado 1.3, `--color-text-primary` |
| Descripción de card | `--font-size-md`, interlineado 1.5, `--use-text-tertiary` |
| Título de grupo (H3) | `--font-size-lg`, 700, interlineado 1.3 |
| Texto de apoyo `.sa-lead` | `--font-size-lg`, interlineado 1.3, `--color-text-secondary` |
| Enlace `.sa-link` | Fila flex, `min-height: 48 px`, padding `--space-12` vertical y `--space-8` horizontal, separación `--space-8`; trazo inferior interior 1 px `--use-border-subtle`; texto `--font-size-lg` en `--use-text-link`; caret `icon-caret-right` de 24 px a la derecha |
| Aviso `.sa-notice` | Padding `--space-12` / `--space-16`; fondo `--use-surface-violet`; borde 1 px `--use-border-violet-dark`; radio `--radius-sm`; texto `--font-size-lg` |
## 6. Estados de los enlaces
| Estado | Comportamiento |
|---|---|
| Disponible | Navega al destino. |
| Hover / foco | Fondo `--use-surface-theme-gray-5`; sin subrayado. |
| Foco visible (teclado) | Contorno 2 px `--brand`, desplazamiento 2 px. |
| Pendiente (`.sa-pending`) | `href="#"`; se cancela la navegación y se muestra el aviso. Conserva el aspecto normal (no está deshabilitado: el usuario debe poder activarlo y entender por qué no lleva a ninguna parte). |
| Fuera del paquete (Logs) | Navega a una ruta que no existe en este paquete (404). En el sistema real, Logs es la HU-314. |
**Aviso de pantalla pendiente:** «`«{nombre}» es una pantalla de una fase posterior. Este prototipo solo muestra la página inicial del módulo.`» Se oculta solo a los 6 s. Es texto del prototipo: en producción un destino no disponible no debería mostrarse, o debe definirse el mensaje con UX. Cierre de sesión: «Cierre de sesión simulado.» (solo prototipo).
## 7. Accesibilidad
- Jerarquía de encabezados: H1 → H2 (card) → H3 (grupo). Cada card y grupo se asocia a su título con `aria-labelledby`.
- Los iconos son decorativos (`aria-hidden`). El enlace se nombra por su texto.
- El aviso es una región `role="status"` / `aria-live="polite"`.
- Menú: ítem activo con `aria-current="page"`; ítems sin destino como `button`.
- Objetivos táctiles de enlaces de 48 px de alto. Foco visible en todos los enlaces.
- «Volver arriba» respeta `prefers-reduced-motion` (desplazamiento sin animación).
- Riesgos conocidos del Design System (no propios de esta pantalla): el título naranja `#ff6600` sobre `#f8f7f7` tiene ~2,9:1, por debajo de 3:1 para texto grande; es el patrón de títulos de ZT y no se modificó. No se declara conformidad WCAG de esta pantalla: la verificación formal está pendiente.
## 8. Pendientes y preguntas abiertas
1. Confirmar con la analista los números de HU de las opciones pendientes (hoy «HU 03 / 05 / 06» en el aviso).
2. Definir qué ve el usuario según sus permisos (¿se ocultan las cards o enlaces sin permiso?). Depende de las HU de seguridad.
3. Definir el destino y el mensaje cuando una opción aún no esté disponible en producción.
4. Cómo se llega al módulo: en el prototipo, desde el menú de perfil del Home de ZT (acceso simulado). El mecanismo real de acceso es de desarrollo.
5. Verificación pendiente de las HU transversales de responsive, accesibilidad y analítica (GA4) de ZT.
