# Changelog del sistema de diseño Compensar

Las versiones publicadas son inmutables (`dist/compensar/v<x.y.z>/`). Un error se corrige con una versión nueva.
Esta nota también aparece en el portal: Versiones del sistema de diseño y Centro de recursos (Instalar).

## v2.5.1 — 2026-12-03

Aprobada por Juan Soto (director UX). Ajuste de fidelidad con el Figma maestro: botón terciario y textarea.

### Qué cambió

| Componente | Antes (2.5.0) | Ahora (2.5.1) | Token |
|---|---|---|---|
| `mp-btn--terciario`, solo texto | padding 10 / 32 | padding 16 / 8, alto mínimo 48 (DEC-008) | `--space-16`, `--space-8`, `--space-48` |
| `mp-btn--terciario` con icono (`icon-left`, `icon-right`, `icon-both`) | padding 10 / 32 y 16 (según lado) | padding 12 / 8 en las tres variantes | `--space-12`, `--space-8` |
| `mp-btn--terciario` deshabilitado, tema Light | fondo gris `base-neutral-30` y texto gris | sin fondo ni borde; texto `use-primary-default` al 50 % por la opacidad global de `[disabled]` y `[aria-disabled='true']` | `--use-primary-default` |
| `mp-input-field--textarea` / `mp-textarea` | padding 8 / 16, `min-height` 112 px, interlineado 1.6 | padding 16 en los 4 lados, `min-height` 72 px, interlineado 1.3 | `--space-16`, `--space-72`, `--line-height-normal` |

Sin cambios: el borde normal del input (DEC-002), los botones corporativos protegidos (DEC-001), `.mp-btn--terciario` en estados hover y focus, y el resto de componentes.

Archivos: `core/components/web/_buttons.scss`, `core/components/web/_inputs.scss`, `css/core.css`.

### Por qué (fuente en Figma maestro `1zVGMpzqBgiBUqhmfFEAoT`)

- Documento «2.1 — Buttons», nodo `4498:2274`.
- Componente `mp-button`, nodo `2249:22974` (padding del Terciario y estado Disabled).
- Componente text area, nodo `2057:17807` (padding, alto mínimo e interlineado).

### Impacto visual esperado

- Los botones terciarios quedan más estrechos: 24 px menos de padding horizontal por lado en la variante de texto (de 32 a 8).
- Los textareas quedan más bajos: 40 px menos de alto mínimo (de 112 a 72).
- El terciario deshabilitado en Light deja de verse como botón gris y pasa a texto tenue.

### Cómo actualizar

1. **CDN** (reemplaza `v2.5.0` por `v2.5.1` en las URLs):
   - `…/sitio/cdn/compensar/v2.5.1/compensar.min.css`
   - `…/sitio/cdn/compensar/v2.5.1/compensar.min.js`
   - La base pública está en `Flujos/portal/fuentes.json` → `cdn.base`. La pantalla Instalar del portal muestra los enlaces y el SRI de cada archivo.
2. **ZIP**: descarga el paquete v2.5.1 desde Instalar → Descargar.
3. **Archivos locales**: copia `compensar.min.css` y `compensar.min.js` de `dist/compensar/v2.5.1/`.
4. **npm**: no aplica. El paquete es privado y no se publica en un registro.
5. **Prototipos del repositorio**: `Flujos/prototipos/shared/vendor/core.css` y `portal.css` ya están sincronizados con 2.5.1. Los enlaces CDN de cada flujo no se migran automáticamente; se migran de uno en uno tras QA.

La v2.5.0 y la v2.4.0 siguen disponibles en el CDN y en Instalar. Puedes volver a cualquiera cambiando la versión en la URL.

### Qué revisar tras actualizar

- Layouts que dependan del ancho del terciario (barras de acciones, tarjetas, cabeceras, tablas con botón terciario): el botón ocupa menos ancho.
- Layouts que dependan de los 112 px de alto del textarea: ahora el mínimo es 72 px. El usuario puede seguir ampliándolo (`resize: vertical`).
- Terciario deshabilitado en Dark y Alto contraste: **pendiente de definición en Figma**. Conservan el aspecto anterior (fondo `base-neutral-30`, texto `base-neutral-50`). No lo corrijas por tu cuenta.
- Terciario con icono: confirma que el espacio entre icono y texto siga correcto con el padding de 8 px.
- Accesibilidad: foco visible, contraste del texto deshabilitado (el 50 % de opacidad no exige contraste en estado disabled, pero no lo uses para texto informativo) y zoom 200 %.

### Pendientes conocidos

- Valor aprobado del terciario deshabilitado en Dark y Alto contraste (el maestro usa `use/border/default` opaco).
