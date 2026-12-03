---
name: Compensar Medicina Prepagada — Design System
description: Sistema de diseño oficial v2.5.1 para los canales Drupal, ZT y APP de Compensar Medicina Prepagada.
colors:
  brand-40: "#ffe6d6"
  brand-50: "#ffc299"
  brand-60: "#ffa366"
  brand-70: "#ff8533"
  brand-80: "#ff6600"
  brand-90: "#e63f0c"
  brand-100: "#cc5200"
  brand-80-dark: "#ff9d5c"
  brand-80-hc: "#ffff00"
  violet-5: "#efecf9"
  violet-10: "#e0d9f3"
  violet-50: "#6d4cc5"
  violet-70: "#4e3199"
  accent-30: "#f2fcff"
  accent-90: "#24939d"
  accent-100: "#03838a"
  neutral-white: "#ffffff"
  neutral-10: "#f5f5f5"
  neutral-20: "#e0e0e0"
  neutral-30: "#cccccc"
  neutral-50: "#a4a4a4"
  neutral-70: "#666666"
  neutral-80: "#333333"
  neutral-90: "#292929"
  neutral-100-negro: "#111111"
  neutral-black: "#000000"
  gray-5: "#f8f7f7"
  gray-20: "#d9d5d5"
  success-bg: "#e6f7e8"
  success-border: "#44bd75"
  success-icon: "#0b853d"
  success-text: "#0d3d1f"
  error-bg: "#f7eeed"
  error-border: "#db7165"
  error-icon: "#d14434"
  error-field: "#9e3328"
  error-text: "#521a14"
  error-mandatory: "#bb4945"
  warning-bg: "#fff2d9"
  warning-border: "#fcce72"
  warning-icon-bg: "#967229"
  info-bg: "#e6f1fb"
  info-border: "#6c9fd0"
  info-icon: "#5286bc"
  info-text: "#2d4a67"
  table-head: "#a5d7d5"
  table-filter: "#e3e7ed"
  table-stripe: "#f5f5f7"
typography:
  display-l:
    fontFamily: "Roboto, sans-serif"
    fontSize: "3.5rem"
    fontWeight: 700
    lineHeight: 1.1
  display-m:
    fontFamily: "Roboto, sans-serif"
    fontSize: "3rem"
    fontWeight: 700
    lineHeight: 1.2
  display-mobile-xl:
    fontFamily: "Roboto, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 700
    lineHeight: 1.1
  h1:
    fontFamily: "Roboto, sans-serif"
    fontSize: "3rem"
    fontWeight: 700
    lineHeight: 1.2
  h2:
    fontFamily: "Roboto, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 700
    lineHeight: 1.2
  h3:
    fontFamily: "Roboto, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.2
  h4:
    fontFamily: "Roboto, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 700
    lineHeight: 1.2
  h5:
    fontFamily: "Roboto, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.3
  h6:
    fontFamily: "Roboto, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.3
  eyebrow:
    fontFamily: "Roboto, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: "0.1em"
  paragraph-xl:
    fontFamily: "Roboto, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.5
  paragraph-l:
    fontFamily: "Roboto, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  body-l:
    fontFamily: "Roboto, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.3
  body-m:
    fontFamily: "Roboto, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
  body-s:
    fontFamily: "Roboto, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.3
  button:
    fontFamily: "Roboto, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1
  label:
    fontFamily: "Roboto, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1
  hint:
    fontFamily: "Roboto, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1
  code:
    fontFamily: "Roboto Mono, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
rounded:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "32px"
spacing:
  "2": "2px"
  "4": "4px"
  "8": "8px"
  "10": "10px"
  "12": "12px"
  "16": "16px"
  "24": "24px"
  "32": "32px"
  "40": "40px"
  "48": "48px"
  "56": "56px"
  "64": "64px"
  "72": "72px"
  "80": "80px"
  "96": "96px"
  "128": "128px"
components:
  button-primario:
    backgroundColor: "{colors.brand-80}"
    textColor: "{colors.neutral-white}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: "10px 32px"
    height: "48px"
  button-primario-hover:
    backgroundColor: "{colors.brand-100}"
    textColor: "{colors.neutral-white}"
  button-primario-active:
    backgroundColor: "{colors.brand-100}"
  button-secundario:
    backgroundColor: "transparent"
    textColor: "{colors.brand-80}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: "10px 32px"
    height: "48px"
  button-terciario:
    backgroundColor: "transparent"
    textColor: "{colors.brand-80}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: "16px 8px"
    height: "48px"
  button-terciario-hover:
    textColor: "{colors.brand-90}"
  button-terciario-disabled:
    backgroundColor: "transparent"
    textColor: "{colors.brand-80}"
  button-especial:
    backgroundColor: "{colors.violet-50}"
    textColor: "{colors.neutral-white}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: "10px 32px"
    height: "48px"
  button-disabled:
    backgroundColor: "{colors.neutral-30}"
  input-field:
    backgroundColor: "{colors.neutral-white}"
    textColor: "{colors.neutral-100-negro}"
    typography: "{typography.body-l}"
    rounded: "{rounded.sm}"
    padding: "0 16px"
    height: "56px"
  textarea:
    backgroundColor: "{colors.neutral-white}"
    textColor: "{colors.neutral-100-negro}"
    typography: "{typography.body-l}"
    rounded: "{rounded.sm}"
    padding: "16px"
    height: "72px"
  input-field-error:
    backgroundColor: "{colors.neutral-white}"
    textColor: "{colors.error-field}"
  card:
    backgroundColor: "{colors.neutral-white}"
    textColor: "{colors.neutral-80}"
    rounded: "{rounded.md}"
    padding: "24px"
  card-compact:
    padding: "12px"
  tag:
    rounded: "{rounded.sm}"
    typography: "{typography.body-m}"
  tab-xl:
    rounded: "{rounded.sm}"
    height: "56px"
  alert-info:
    backgroundColor: "{colors.info-bg}"
    textColor: "{colors.info-text}"
    padding: "16px"
  alert-error:
    backgroundColor: "{colors.error-bg}"
    textColor: "{colors.error-text}"
  alert-success:
    backgroundColor: "{colors.success-bg}"
    textColor: "{colors.success-text}"
  alert-warning:
    backgroundColor: "{colors.warning-bg}"
    textColor: "{colors.neutral-100-negro}"
---

# Design System: Compensar Medicina Prepagada

> **Versión oficial documentada: v2.5.1** (aprobada por Juan Soto, director UX; respaldo: `Core-Design-System/package.json`, `Core-Design-System/CHANGELOG.md` y paquete `Core-Design-System/dist/compensar/v2.5.1/`; fuentes en el commit `edbde62` y paquete `dist` en el commit `bdc12dd`). Historia: la v2.5.0 (commit `62e78d4`, «versión 2.5.0 con Tabs v2 aprobado por UX») introdujo Tabs v2; la v2.5.1 ajusta el botón terciario y el textarea según Figma (nodos `4498:2274`, `2249:22974` y `2057:17807`).
> **Este archivo describe; no decide.** La fuente de verdad visual es Figma oficial (`1zVGMpzqBgiBUqhmfFEAoT`) y el código de `Core-Design-System/` (Sass en `Core-Design-System/core/`, tokens exportados en `Core-Design-System/tokens/compensar.tokens.json`). Ante conflicto prevalecen los componentes maestros de Figma, las decisiones DEC-001 a DEC-012 (`IA-Central/decisiones/DECISIONES.md` y `Core-Design-System/docs/auditoria-design-system/00-Estado-Maestro.md`) y `AGENTS.md`. Ningún valor de este documento autoriza a cambiar tokens, componentes base, Bootstrap ni vendors.
> Los valores del frontmatter son los del modo **Light**. Dark y Alto contraste se resuelven con `[data-theme='dark']` y `[data-theme='high-contrast']` en `Core-Design-System/core/base/_theme.scss`.

## Overview

**Creative North Star: "La Consulta Cálida"**

El sistema se siente como una buena consulta médica: alguien cercano que explica las cosas con calma y deja claro el siguiente paso. El naranja corporativo aporta la calidez y se concentra en la acción principal y en los enlaces. El resto de la interfaz es blanca, gris neutro y con mucho aire, para que el afiliado lea su trámite sin ruido. Las formas son suaves y generosas (botones en píldora de 48 px, campos de 56 px, tarjetas con esquinas de 24 px) y transmiten amabilidad sin perder la precisión que exige un servicio de salud.

La densidad es media. En Drupal hay espacio para tarjetas y titulares grandes. En la ZT y en la APP la ambición se expresa con precisión: una columna en móvil, etiquetas siempre visibles y estados de error inequívocos. El sistema funciona en tres modos con la misma estructura: Light, Dark y Alto contraste (amarillo `#ffff00` sobre negro).

La implementación se apoya en Bootstrap 5 (intocable) con una capa propia de componentes `.mp-*` que consume tokens semánticos (`--use-*` y `--color-*`). Los nombres de variantes están en español (`--primario`, `--secundario`, `--terciario`, `--especial`).

**Key Characteristics:**
- Naranja corporativo (`brand-80`) en degradado vertical solo en la acción primaria; el violeta queda para la acción «especial».
- Roboto en todo el sistema y Roboto Mono para código; titulares en Bold 700.
- Radios grandes y consistentes: 8, 16, 24 y 32 px.
- Superficies blancas con sombra ambiental suave (`shadow-1`); bordes finos grises.
- Tres temas con paridad funcional: Light, Dark y Alto contraste.
- Iconografía propia `CompensarIcons` con respaldo en `Material Symbols Rounded`.

## Colors

Paleta cálida y contenida: un naranja corporativo protagonista, un violeta de producto para lo especial, un teal de acento y una escala neutra amplia que hace casi todo el trabajo.

### Primary
- **Naranja Compensar** (`brand-80`): color de marca. Botón primario (degradado de `brand-80` a `brand-90`), enlaces, foco global y CTA del header. En Dark pasa a **Naranja Durazno** (`brand-80-dark`) y en Alto contraste a **Amarillo Señal** (`brand-80-hc`).
- **Naranja Brasa** (`brand-90`): hover del primario, borde de hover y de foco de inputs (`use/border/hover`). Es más rojizo que el resto de la rampa; así viene de Figma.
- **Naranja Tostado** (`brand-100`): estado presionado del primario.
- **Durazno Claro** (`brand-40`): fondo de foco y anillo de 4 px de los inputs (`use/focus/border`, `use/focus/background`).

### Secondary
- **Violeta Medicina** (`violet-50` a `violet-70`): solo para el botón **especial** (degradado) y para los temas violeta de badges, tabs y superficies (`violet-5`, `violet-10`).

### Tertiary
- **Teal Acento** (`accent-100`, hover `accent-90`): `--color-secondary` del sistema. Su uso es secundario y poco frecuente; ver inconsistencia I-04.

### Neutral
- **Blanco** (`neutral-white`): fondo de página (`use/background/page`) y de tarjetas e inputs.
- **Niebla** (`neutral-10`): superficie base `use/surface/surface`; texto inverso.
- **Gris Línea** (`neutral-20`): borde sutil de inputs y tarjetas (`use/border/subtle`). Protegido por DEC-002.
- **Gris Borde** (`neutral-30`): borde por defecto y fondo del botón deshabilitado.
- **Gris Medio** (`neutral-70`): texto terciario y borde fuerte.
- **Grafito** (`neutral-80`): texto secundario y cuerpo de tarjetas.
- **Negro Compensar** (`neutral-100-negro`): texto principal. No se usa el negro puro `#000000` en Light.
- **Gris Cálido** (`gray-5`, `gray-20`): fondos de media en tarjetas, barra utilitaria del header y superficie sutil.

### Estados
Cada estado tiene fondo, borde, icono y texto propios: **éxito** (verde-1), **error** (rojo), **advertencia** (amarillo) e **información** (azul o cyan-blue). Los campos con error usan `error-field` para el texto y `error-border` para el borde; el asterisco obligatorio usa `error-mandatory`. Las tablas tienen tokens propios para cabecera, filtro y franjas.

### Named Rules
**The Una Llama Rule.** El naranja en degradado aparece en una sola acción principal por vista. Las acciones de apoyo son secundarias (borde naranja) o terciarias (solo texto).

**The Token Semántico Rule.** Los componentes consumen `--use-*` y `--color-*`, nunca valores base (`--base-*`) ni hex directos. Así los tres temas funcionan sin lógica por componente.

**The Global Intocable Rule (DEC-006).** No se cambian los globales `green-2` ni `red` para resolver un caso puntual. Si hace falta, se crea un token local aprobado, como `use/text/badge/*`.

## Typography

**Display Font:** Roboto (con respaldo sans-serif)
**Body Font:** Roboto (con respaldo sans-serif)
**Label/Mono Font:** Roboto Mono, solo para código

**Character:** una sola familia neutra y legible para todo el sistema. La jerarquía sale del tamaño y del peso Bold 700, no de mezclar familias.

### Hierarchy
- **Display** (700, 56/48 px en desktop; 40/36/32 px en móvil; interlineado 1.1–1.2): heros de Drupal. No se escala con el viewport; se cambia de token por breakpoint.
- **Headline H1–H4** (700; 48, 40, 36 y 28 px; 1.2): títulos de página y de sección.
- **Title H5–H6** (700; 24 y 18 px; 1.3): títulos de tarjeta y de bloque.
- **Eyebrow** (400, 18 px, 1.3, mayúsculas con tracking 0.1em): antetítulo.
- **Párrafo XL/L** (400, 18 y 16 px, 1.5): texto de lectura, con ancho limitado en contenido editorial (`col-lg-8`).
- **Body L/M/S/XS** (400; 16, 14, 12 y 10 px; 1.3, salvo M con 1.5): texto de interfaz. El tamaño base es 16 px. La documentación fija **14 px como mínimo** para texto funcional.
- **Botón** (700, 16 px, interlineado 1).
- **Label** (400, 16 px, interlineado 1) y **Hint** (400, 14 px).

### Named Rules
**The Peso Figma Rule (DEC-005).** Los pesos son los de Figma: titulares y botón en 700, eyebrow y label en 400. No se recuperan los pesos 900 ni 500 que existían antes.

**The Sin Escala Fluida Rule.** No se usa `clamp()` ni `vw` para el texto. Cada breakpoint usa un token fijo.

## Layout

Sistema mobile-first sobre la grilla de Bootstrap: 12 columnas, gutter de 24 px (`space-24`) y padding de contenedor de 16 px. Breakpoints Bootstrap sin personalizar: `sm` 576, `md` 768, `lg` 992, `xl` 1200 y `xxl` 1400 px. Por debajo de `md` (768 px), los Tabs se convierten en menú desplegable.

- **Ritmo:** escala de espaciado en múltiplos de 4 y 8 (`--space-2` a `--space-128`, en `rem`). Las separaciones habituales son 8, 16, 24 y 32 px; las secciones usan 48–96 px.
- **Patrones de grilla:** tarjetas repetidas en `col-12 col-md-6 col-xl-4`; contenido editorial en `col-lg-8`; formularios siempre a una columna en móvil y con etiquetas visibles.
- **APP:** no usa la grilla de desktop. Va a una columna, respeta el área segura, usa objetivos táctiles de 44 px como mínimo (48 px ideal) y bottom sheets a todo el ancho anclados abajo. Entre botones apilados se aplica el patrón de espaciado APP documentado en el DS.
- **Unidades:** el CSS propio usa `rem` y `em` (DEC-012), incluidas las media queries.

### Named Rules
**The Grilla Manda Rule.** El ancho lo define la grilla de columnas, no un ancho fijo en px.

## Elevation & Depth

Sistema híbrido. Las superficies descansan sobre blanco con **sombra ambiental suave**. El tono (gris cálido, niebla) separa zonas dentro de una superficie. La sombra comunica capa (tarjeta, menú, modal, drawer) y también la interacción del botón, donde el hover tiene un halo tintado y el estado presionado una sombra interior.

### Shadow Vocabulary
- **Tarjeta** (`--shadow-1`: `2px 5px 16px`, negro al 15 %): tarjetas estáticas.
- **Flotante** (`--shadow-2`: `0 8px 24px`, 15 %): dropdowns y popovers.
- **Modal** (`--shadow-3`: `0 16px 40px`, 20 %): modales.
- **Drawer** (`--shadow-4`: `0 20px 50px`, 20 %): drawers y sidebar.
- **Header** (`--shadow-header`: `0 4px 4px`, 25 %): header fijo.
- **Hover primario** (`--shadow-button-hover`: `2px 2px 3px` en `#ff9d5c`) y **hover especial** (en `#a28dda`).
- **Presionado** (`--shadow-button-pressed`: `inset 0 4px 4px`, 25 %).

### Named Rules
**The Capa Con Nombre Rule.** Solo se usan las sombras del vocabulario, por su alias semántico (`--shadow-card`, `--shadow-dropdown`, `--shadow-modal`, `--shadow-drawer`). No se inventan sombras por componente.

## Shapes

Lenguaje redondeado y amable, con cuatro radios en escala:
- **xs, 8 px:** dropdown, header, elementos pequeños y skip-link.
- **sm, 16 px:** inputs, Tab XL, tags y chips, paginación (DEC-008), media dentro de tarjetas y esquinas superiores del bottom sheet.
- **md, 24 px:** botones (con 48 px de alto quedan en píldora completa) y tarjetas.
- **lg, 32 px:** el máximo de la escala (`--radius-full` y `--radius-pill` apuntan aquí).

Los bordes son finos: 1 px en inputs y tarjetas, 1.5 px en botones secundarios. Hay excepciones fuera de la escala (12 px en alertas y modales); ver I-06.

## Components

### Buttons
**Cálidos y seguros: una píldora con peso, fácil de encontrar y de pulsar.**
- **Forma:** píldora; radio de 24 px (`--radius-md`) y alto mínimo de 48 px (DEC-008). Padding de 10 × 32 px, que pasa a 16 px en el lado del icono (el terciario tiene padding propio, ver abajo). Icono de 24 px con separación de 8 px.
- **Primario** (`.mp-btn--primario`): degradado vertical de `brand-80` a `brand-90` con texto blanco. En hover el degradado se invierte (de `brand-100` a `brand-80`) con el halo naranja. Al presionar queda en `brand-100` con sombra interior. **Protegido por DEC-001:** el texto blanco sobre `#ff6600` da 2,93:1. Es un riesgo de contraste conocido y documentado; no se declara conforme ni se modifica.
- **Secundario** (`.mp-btn--secundario`): transparente con borde de 1.5 px y texto en `brand-80`. En hover se tiñe al 8 % y al presionar al 14 %.
- **Terciario** (`.mp-btn--terciario`): solo texto en `brand-80`, que pasa a `brand-90` en hover; sin borde ni halo. Padding horizontal de 8 px (v2.5.1): solo texto 16 × 8 px, con icono (izquierda, derecha o ambos) 12 × 8 px, siempre con alto mínimo de 48 px (DEC-008). La versión solo icono mide 48 × 48 px. **Deshabilitado en Light:** sin fondo ni borde y texto `brand-80` al 50 % por la opacidad global de `[disabled]` y `[aria-disabled='true']`. En Dark y Alto contraste conserva el aspecto genérico anterior (fondo `neutral-30`, texto `neutral-50`), pendiente de definición en Figma (I-17).
- **Especial** (`.mp-btn--especial`): degradado violeta (`violet-50` a `violet-70`) con halo violeta. Se usa para acciones de producto destacadas.
- **Foco:** contorno de 3 px con 3 px de separación en `--color-focus-ring`.
- **Deshabilitado:** fondo `neutral-30`, sin sombra.
- **Dark:** el primario usa un degradado durazno con texto negro y el especial, violeta claro con texto negro. **Alto contraste:** fondos planos amarillos, texto negro y terciario subrayado.
- `.btn` / `.btn-primary` es una API **legacy** de Bootstrap que no se usa en trabajo nuevo (I-02).

### Chips / Tags
- **Estilo:** píldora de 16 px de radio, 29 px de alto mínimo y texto de 14 px. El color sale de los tokens de estado o de los `use/text/badge/*` (DEC-006). El punto indicador `.mp-badge-dot` mide 6 px.
- **Variantes:** por color temático (naranja, verde, error, violeta…) y `.mp-chip` con botón para quitar.

### Cards / Containers
- **Esquinas:** 24 px (`--radius-md`); la media interna usa 16 px.
- **Fondo:** `use/surface/white`, con media sobre `gray-5`.
- **Sombra:** `shadow-1` (variantes `--flat` y `--raised`).
- **Borde:** 1 px `use/border/subtle`. En la tarjeta interactiva pasa a `use/border/hover` en hover.
- **Padding interno:** 24 px, o 12 px en `--compact`, con 16 px entre bloques. Ancho máximo de 398 px.

### Inputs / Fields
- **Estilo** (`.mp-input-field`): 56 px de alto, radio de 16 px, fondo blanco, borde de 1 px `use/border/subtle` (`#e0e0e0`, **protegido por DEC-002**, contraste bajo y documentado) y padding horizontal de 16 px.
- **Textarea** (`.mp-input-field--textarea` / `.mp-textarea`, v2.5.1, Figma `2057:17807`): padding de 16 px en los cuatro lados (`space-16`), alto mínimo de 72 px (`space-72`) e interlineado 1.3 (`line-height-normal`). El borde no cambia (DEC-002).
- **Hover:** el borde pasa a `use/border/hover`.
- **Foco (DEC-003/004, Figma 4527:13793):** borde `use/border/hover` (`brand-90`) más un anillo de 4 px en `use/focus/border` (`brand-40`).
- **Error:** borde `use/state/error/border` y mensaje en `error-field`. Con foco conserva el borde de error. En Dark y Alto contraste el error necesita una señal no cromática (DS-05, pendiente).
- **Deshabilitado / solo lectura:** diferenciados en los tres temas; el label se atenúa cuando el campo está deshabilitado.
- `.form-control` es la API **legacy** (I-03).

### Navigation
- **Header web** (`.mp-web-header`): barra utilitaria de 36 px sobre `gray-5`, enlaces de 14 px, CTA naranja y foco por teclado distinto del hover (DEC-004). Lleva sombra `shadow-header`.
- **Tabs:** v1 con menú desplegable por debajo de 768 px. **Tabs v2** (novedad de la v2.5.0, Drupal y ZT) añade `.mp-tab-xl` (56 px, radio de 16 px, icono de 24 px) y `.mp-tab-card` (con variante violeta). Teclado y ARIA según DEC-007, en `Core-Design-System/js/mp-tabs.js`.
- **Breadcrumb, sidebar, stepper y paginación** completan la navegación. La paginación usa radio de 16 px.

### Alerts y Toasts
Alto mínimo de 78 px, radio de 12 px, icono de 32 px y color completo por estado (fondo, borde, icono y texto). El color del icono no depende de la clase `.icon-*`.

### Modal y Bottom Sheet
- **Modal:** anchos de 300, 479 y 800 px, radio de 12 px y sombra `shadow-3`.
- **Bottom sheet (APP):** radio de 16 px arriba, tirador de 4 px, alto máximo `min(88vh, 560px)` y entrada desde abajo en 280–320 ms.

### Motion
La animación orienta y confirma; no decora.
- **Duraciones:** 100–120 ms para pulsación, 150–180 ms para hover y foco (por defecto), 200–250 ms para cambios de estado (acordeón, switch, tabs), 280–320 ms para superficies (drawer, sheet, modal) y 600–900 ms solo para loading.
- **Curvas:** `ease` o `ease-in-out` para color, borde y sombra; `cubic-bezier(.4,0,.2,1)` para paneles; `linear` solo en loops.
- **Propiedades:** solo `opacity`, `transform`, `box-shadow` y colores.
- **Prohibido:** rebotes u overshoot en flujos médicos o transaccionales y animar precios, totales o errores.
- **Accesibilidad:** `prefers-reduced-motion: reduce` anula transiciones y animaciones de forma global.

## Do's and Don'ts

### Do:
- **Do** usa los componentes `.mp-*` y los tokens `--use-*` y `--color-*` del DS v2.5.1 enlazado por versión exacta (`compensar.min.css` del paquete `Core-Design-System/dist/compensar/v2.5.1`).
- **Do** mantén una sola acción primaria naranja por vista y resuelve las demás con secundario o terciario.
- **Do** verifica cada pantalla en Light, Dark y Alto contraste, a 375/768/1280/1440 px, con zoom al 200 % y con teclado.
- **Do** respeta los objetivos táctiles de 48 px (botones y Tabs) y de 44 px como mínimo en la APP.
- **Do** documenta el riesgo de contraste de DEC-001 y DEC-002 cada vez que aparezcan, sin declarar conformidad WCAG.
- **Do** sigue el ciclo para un componente nuevo: identificar → proponer → aprobar → Figma → DS en código → QA → catálogo → flujo.
- **Do** usa solo las duraciones y curvas de la guía de motion y respeta `prefers-reduced-motion`.

### Don't:
- **Don't** cambies los colores, el degradado ni el contraste del botón primario corporativo (DEC-001).
- **Don't** cambies el borde normal `#e0e0e0` de los inputs (DEC-002).
- **Don't** modifiques los globales `green-2` ni `red` por un caso puntual (DEC-006).
- **Don't** edites Bootstrap, vendors, `Flujos/prototipos/shared/vendor`, `Flujos/prototipos/shared/icons` ni `sitio/` a mano.
- **Don't** uses la API legacy `.btn` ni `.form-control` en trabajo nuevo.
- **Don't** inventes colores de contorno de foco fuera de Figma (DEC-004).
- **Don't** escales la tipografía con el viewport ni fijes anchos rígidos en px que rompan en móvil.
- **Don't** uses rebotes, loops decorativos ni animación sobre texto de lectura, precios o errores.

## Inconsistencias conocidas (auditoría 2026-12-02, sin corregir)

Se detectaron al documentar y **no se ha corregido ninguna**. Hasta que se apruebe un cambio, el código vigente manda y estas notas solo evitan que se copie un patrón dudoso.

| Id | Hallazgo | Evidencia |
|---|---|---|
| I-01 | **La versión del DS no coincide entre fuentes.** Oficial: 2.5.1. `AGENTS.md` y `00-Estado-Maestro.md` dicen v2.4.0; `Core-Design-System/README.md` dice 2.1.0; los ejemplos de `Core-Design-System/dist/README.md` y los 26 enlaces de `Flujos/prototipos` apuntan a `v2.4.0`. Fijar versión en los flujos es intencional; el resto está desactualizado. | `package.json`, `Core-Design-System/dist/compensar/v2.5.1/manifest.json` |
| I-02 | **Dos APIs de botón.** Conviven `.mp-btn` (oficial: 24 px de radio, 48 px de alto) y `.btn` legacy (8 px de radio, padding 12/24 y sombras en hex fijo, por ejemplo `rgba(255,102,0,.35)`). | `Core-Design-System/core/components/web/_buttons.scss` (líneas 269-388) |
| I-03 | **Dos APIs de input.** `.form-control` legacy usa borde de 1.5 px `#cccccc`, radio de 8 px y foco `brand-80` con anillo de 3 px; `.mp-input-field` usa 1 px `#e0e0e0`, radio de 16 px y foco `brand-90` con anillo de 4 px. | `_inputs.scss:51-64` frente a `:233-281` |
| I-04 | **«Secundario» significa dos cosas.** En Bootstrap `$secondary` es `violet-70`; en el sistema `--color-secondary` es `accent-100` (teal). | `_variables.scss:15`, `_theme.scss:61` |
| I-05 | **Tres grosores de foco.** El foco global es de 2 px con 2 px de separación, el de botones de 3 px con 3 px y el de inputs un anillo de 4 px en `brand-40`, que casi no se ve sobre blanco: el indicador real es el borde `brand-90`. | `_accessibility.scss`, `_buttons.scss:70`, `_inputs.scss:238` |
| I-06 | **Radios fuera de escala o mal nombrados.** Alertas y modales usan 12 px; los tags toman el radio de un token de espaciado (`--space-16`); `--radius-full` y `--radius-pill` valen 32 px (no son píldora infinita) y `--radius-xl` es igual a `md` (24 px). | `_alerts.scss:24`, `_modals.scss:60`, `_badges.scss:28`, `_theme.scss:145-147` |
| I-07 | **Dos escalas de z-index.** Bootstrap usa 1000–1080, los alias `--z-*` 100–700 y el skip-link `9999`. | `_variables.scss`, `_theme.scss`, `_accessibility.scss` |
| I-08 | **Tipografía y carga de fuentes.** H1 y Display M miden igual (48 px). Se exponen los pesos 300 y 600, que Figma no define. Hay cinco URLs distintas de Google Fonts (algunas sin 600) y se cargan a la vez Material Icons y Material Symbols. | `_tokens-typography.scss`, `_theme.scss:279-282`, HTML de docs y prototipos |
| I-09 | **El espaciado diverge de Figma.** `space/10` (10 px) existe en Sass pero no en `compensar.tokens.json`. Figma nombra `--spacing-Npx` y el código `--space-N`. | `_tokens-spacing.scss`, `Core-Design-System/tokens/compensar.tokens.json` |
| I-10 | **Token mal nombrado (viene de Figma).** `use/surface/theme/orange/60` apunta a `orange-40`. | Ambos archivos de tokens |
| I-11 | **Overlays sin transparencia.** `use/overlay/subtle`, `strong 2` y `strong 3` valen `#000000` los tres, sin alfa. | `_tokens-colors.scss` |
| I-12 | **Dark: el código difiere del JSON de Figma.** `background/page` usa neutral-90 (Figma pide neutral-100). Los bordes `default` y `subtle` usan neutral-60 y neutral-70 (Figma: 80 y 60). `surface/surface` y `surface/subtle` usan neutral-80 y gray-90 (Figma: 70 y gray-80). No sobrescriben: `border/hover` (Figma: primary-active), `border/violet*` y `focus/border` (Figma: brand-80). Hay que confirmar si son ajustes aprobados. | `_theme.scss:349-471` frente a `compensar.tokens.json` |
| I-13 | **Alto contraste: el código difiere del JSON de Figma.** Figma pide blanco para `border/subtle`, `border/hover`, `border/violet*`, `focus/border` y `focus/outline`; el código usa neutral-40 o amarillo. `focus/background` es negro (Figma: brand-40). `text/on-dark/secondary` usa neutral-10 (Figma: neutral-50). `surface/subtle` usa neutral-90 (Figma: negro). | `_theme.scss:472-594` |
| I-14 | **La opacidad global de deshabilitados baja el contraste.** `[disabled]{opacity:.5}` deja el texto de campos deshabilitados en 2,05:1 en Light (DS-18, abierto). | `_accessibility.scss` |
| I-15 | **Valores sin token en componentes.** `#fff` en el knob del switch y en el skip-link, flecha del select en `#666` y fallbacks en px dentro de `var()`. | `_inputs.scss:121,167`, `_accessibility.scss` |
| I-16 | **El estado documental no está sincronizado.** `estado.mjs` marca las 12 DEC como `por_verificar`, mientras que `00-Estado-Maestro.md` da varias como implementadas o cerradas. | `IA-Central` frente a `Core-Design-System/docs/auditoria-design-system` |
| I-17 | **Pendiente: terciario deshabilitado en Dark y Alto contraste.** La v2.5.1 solo redefine el estado Light; en Dark y Alto contraste se conserva el aspecto genérico anterior (fondo `neutral-30`, texto `neutral-50`). La doc Figma 2.1 muestra solo el terciario habilitado en esos modos. Sin resolver hasta que UX defina el diseño. | `_buttons.scss:233-236,280-282`, Figma `4498:2274` |

**No verificado:** la comparación se hizo con `compensar.tokens.json` (la exportación local de Figma), no con el archivo Figma en vivo; el conector de Figma requiere autorización. Tampoco se revisaron renders en el navegador para este documento.
