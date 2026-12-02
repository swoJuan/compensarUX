# Herramientas de diseño — matriz única de uso

Fuente única para decidir **qué herramienta usa cada agente y cuándo**. Los permisos efectivos salen de `IA-Central/agentes/manifest.json` (`skills_claude`, `playwright`) y `IA-Central/agentes/playwright-mcp.json`; los adaptadores se regeneran con `generar-adaptadores.mjs`. No dupliques estas reglas en otros archivos: enlaza aquí.

## 1. Contexto obligatorio antes de usar cualquier herramienta
1. `PRODUCT.md` (raíz): usuarios, propósito, tono y restricciones de producto.
2. `DESIGN.md` (raíz): sistema visual **DS v2.5.0**. El frontmatter es normativo. Lee completos el bloque inicial (versión y jerarquía de fuentes), la sección del componente que uses y `Inconsistencias conocidas` (I-01…I-16). `.impeccable/design.json` es su complemento; si se contradicen, gana DESIGN.md.
3. Precedencia: usuario → `AGENTS.md` y DEC aprobadas → Figma maestro y `Core-Design-System/` → DESIGN.md → recomendaciones de cualquier skill.
4. Los hallazgos I-01…I-16 **no se corrigen** sin autorización expresa; usa la variante oficial que señala DESIGN.md (`.mp-*`, no la API legacy).

## 2. Inventario (nombres reales verificados)

| Herramienta | Identificador | Tipo |
|---|---|---|
| UX/UI Master | `ux-ui-master` | Skill de usuario (`~/.claude/skills`) |
| Impeccable | `impeccable` (subcomandos: shape, critique, audit, polish, harden, adapt, clarify, layout, typeset, document, extract, doctor) | Skill de usuario + CLI `~/.claude/skills/impeccable/scripts/impeccable` |
| Frontend Design | `frontend-design:frontend-design` | Skill de plugin |
| Emil Kowalski | `emil:<nombre>` (ver §3) | Skills de plugin `emil@emilkowalski` |
| Figma | `figma:figma-use`, `figma:figma-generate-design` | Skills de plugin (obligatoria `figma-use` antes de `use_figma`) |
| Playwright MCP | `mcp__plugin_playwright_playwright__browser_*` | Servidor MCP (plugin `playwright`) |
| Design Hook | Claude: `impeccable hook` en `.claude/settings.local.json`. Kiro: equivalente desactivado pendiente de autorización (§8) | Hook de proyecto (PostToolUse/Stop) |

Skills de Emil que **solo el usuario** puede lanzar (no asignables): `review-animations`, `prototype`, `pick-ui-library`, `learn-taste`, `ask-emil`.

## 3. Asignación por agente (un dueño por fase)

| Agente | Herramientas | Para qué | No hace |
|---|---|---|---|
| `compensar-orquestador` | — | Elige agentes y nombra en la delegación las herramientas de esta matriz | No ejecuta skills ni diseña |
| `compensar-ux-ui` | `ux-ui-master` (método de trabajo), `frontend-design`, `impeccable` (shape, critique, clarify, layout, typeset), `emil:emil-design-eng`, `emil:find-animation-opportunities`, `figma:figma-use`, `figma:figma-generate-design` | Concepto, crítica y propuesta dentro del DS | No implementa código ni audita el DS completo |
| `compensar-arquitecto-ds` | `impeccable` (audit, extract, document **solo propuesta**), `emil:improve-animations` | Gobierno: divergencias, tokens, actualización propuesta de DESIGN.md | No edita código ni DESIGN.md sin aprobación |
| `compensar-ingeniero-ds` | `impeccable` (polish, harden), `emil:animate`, `emil:choreograph`, `emil:animation-performance`, `emil:fix-layout-shift`, `emil:remove-animations` | Implementar en `Core-Design-System` lo aprobado | No cambia tokens, DEC ni Bootstrap por iniciativa propia |
| `compensar-drupal`, `compensar-zt` | `impeccable` (polish, harden, adapt), `emil:animate`, `emil:fix-layout-shift` | Pulido del prototipo de su plataforma | No crea componentes ni toca el DS |
| `compensar-app-maui` | Lo anterior + `emil:mobile-native`, `emil:gestures`, `emil:apple-design` | Pulido móvil y gestos | Ídem |
| `compensar-qa` | **Playwright MCP**, `impeccable` (audit y `detect`), `emil:break-ui` | Verificación independiente con evidencia | No corrige: reporta |
| `compensar-conocimiento` | `impeccable` (solo `doctor` sin `--fix`) | Detectar desfase de PRODUCT.md / DESIGN.md | No regenera documentos |
| `compensar-figma-bridge`, `compensar-entregas` | — | — | — |

## 4. Selección automática (la aplica el orquestador al delegar)

| Señal en la solicitud | Agente | Herramientas que debe nombrar en la delegación |
|---|---|---|
| Diseñar, rediseñar, mejorar, proponer pantalla/flujo | `compensar-ux-ui` | `ux-ui-master` + `frontend-design` (solo ejes libres) + `impeccable shape/critique` |
| Revisar, criticar o auditar calidad visual de una pantalla | `compensar-ux-ui` (crítica) y/o `compensar-qa` (verificación) | `impeccable critique` / `impeccable audit` + Playwright |
| Animación, microinteracción, transición | Implementador de la plataforma (o `ingeniero-ds` si es del DS) | `emil:animate` / `emil:choreograph`; propuesta previa de `ux-ui` con `emil:find-animation-opportunities` |
| Saltos de layout, rendimiento de animación | Implementador correspondiente | `emil:fix-layout-shift` / `emil:animation-performance` |
| Pulido final antes de QA | Implementador | `impeccable polish` |
| Responsive, accesibilidad, temas, teclado, regresión | `compensar-qa` | Playwright (375/768/1280/1440, teclado, `emulate_media`) + `impeccable audit` + `emil:break-ui` |
| Auditoría del DS o actualización de DESIGN.md | `compensar-arquitecto-ds` | `impeccable audit` / `impeccable document` (propuesta) |
| Desfase de documentación de diseño | `compensar-conocimiento` | `impeccable doctor` |

Reglas: usa **solo** las herramientas necesarias; nombra en la delegación la herramienta y el subcomando; si una herramienta no está disponible, el agente lo informa (`no disponible (motivo)`) y continúa sin simularla.

## 5. Precedencia ante choques entre skills
- `frontend-design` / Impeccable piden identidad distintiva, otras tipografías o prohíben eyebrows, mayúsculas, `#111` o cards con la misma sombra: **si el DS lo define, es válido**. Las skills solo deciden en ejes que el DS deja libres (composición, jerarquía, contenido, estados).
- Contraste: las reglas ≥4.5:1 no autorizan cambiar DEC-001 (botón corporativo) ni DEC-002 (borde de input). Se reporta como riesgo conocido; no se declara cumplimiento.
- Motion: manda la guía del DS (sin rebotes ni overshoot en flujos médicos/transaccionales; duraciones 100–320 ms; `prefers-reduced-motion`).
- "Terminar el trabajo" (Impeccable) = completar el alcance autorizado, no ampliar cambios a tokens, componentes base o librerías.

## 6. Design Hook de Impeccable
- Activo solo en este proyecto (`.claude/settings.local.json`, ignorado por Git; config en `.impeccable/config.json`). Se dispara en ediciones de cualquier agente.
- Kiro: ver §8 (equivalente generado con `enabled: false`, pendiente de autorización corporativa).
- Sus hallazgos son **detección**: el agente corrige solo lo que está dentro del alcance autorizado de su tarea; lo demás se reporta a `compensar-qa` / `compensar-conocimiento`.
- Excepción aprobada (2026-12-02): `overused-font=roboto`. `ai-color-palette` sigue activo; su aviso actual proviene de degradados decorativos del portal de documentación del DS (no del botón especial) y queda documentado como falso positivo pendiente de decisión.
- Nadie añade `ignore-*` sin aprobación del usuario.

## 7. Playwright MCP (solo `compensar-qa`)
- Sirve las páginas con el servidor del proyecto (`.claude/launch.json`); `file://` está bloqueado.
- Las herramientas de solo lectura e interacción de prueba están permitidas; `browser_evaluate` pide aprobación; `browser_run_code_unsafe` y `browser_file_upload` están bloqueadas (ver `playwright-mcp.json`).
- Guarda capturas y snapshots fuera del repositorio (parámetro `filename` con ruta temporal); si aparece `.playwright-mcp/` en la raíz, no se incluye en commits.
- Nunca contra producción ni con datos reales; sin credenciales.

## 8. Kiro
Esta matriz (§2-§7) describe el ecosistema de **Claude Code**. En Kiro rige OneClickUX, herramienta corporativa obligatoria: `IA-Central/contexto/ONECLICKUX-KIRO.md` (reglas de plataforma), `UX-ENRUTAMIENTO.md` columna Kiro (skills `oneclick-ux-*` y workflows por disciplina) e `ONECLICKUX-INVENTARIO.md`.
- No se usan en Kiro `ux-ui-master`, `impeccable`, `frontend-design` ni `emil-*` (instaladas en `~/.kiro/skills`, sin autorización; `skills-kiro.json`, `autorizado: false`).
- Playwright MCP (`playwright-mcp.json`, `kiro.autorizado: false`) y el Design Hook de Kiro (`.kiro/hooks/compensar-design-hook.json`, `enabled: false`) están pendientes de autorización corporativa.
- Figma MCP: misma conexión y restricciones (`figma-mcp.json`).

## 9. NARA
Independiente. Ninguna herramienta de esta matriz lee, escribe ni ejecuta `Nara/`.

## 10. Disciplinas UX más allá del diseño
Research, estrategia, evaluación, métricas, síntesis, presentación y DesignOps: `IA-Central/contexto/UX-PROCESO.md` (procedimiento y reglas de evidencia compartidas) y `UX-ENRUTAMIENTO.md` (matriz por disciplina). No modifican §3-§4: los agentes Claude los reciben como conocimiento compartido y usan solo las herramientas de esta matriz (columna Claude de la matriz UX). Investigación con usuarios: `compensar-ux-research`; DesignOps: `compensar-conocimiento`.
