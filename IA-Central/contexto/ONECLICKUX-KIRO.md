# Kiro + OneClickUX — reglas de la plataforma
Solo para Kiro (se carga en los perfiles `.kiro/agents/*.json`; Claude Code no lo recibe). OneClickUX es la herramienta corporativa obligatoria en Kiro: sus skills, workflows, steering y hooks globales (`~/.kiro/`) se respetan y **no se modifican, desactivan ni eluden**. Este documento no los sustituye: indica cómo los usa Compensar.
Inventario detallado: `IA-Central/contexto/ONECLICKUX-INVENTARIO.md`. Matriz: `IA-Central/contexto/UX-ENRUTAMIENTO.md`. Reglas de evidencia: `UX-PROCESO.md` §2.

## 1. Plataforma activa = Kiro
- Para elegir herramientas usa la columna **Kiro** de `UX-ENRUTAMIENTO.md` (o `node IA-Central/scripts/enrutar-ux.mjs --plataforma kiro "<solicitud>"`). Donde los prompts de agente o `HERRAMIENTAS-DISENO.md` §3-§4 nombran `ux-ui-master`, `impeccable`, `frontend-design`, `emil:*`, `figma:*` o Playwright, eso aplica a Claude Code: en Kiro no se usan y se usa la skill OneClickUX de la fila.
- Skills permitidas: prefijo `oneclick-ux-` (hook `ux-skill-isolation-guard`). Workflows: los 27 WF de `oneclick-ux-design-workflows.md`.
- **No autorizadas en Kiro** (instaladas en `~/.kiro/skills`, sin uso): `impeccable`, `frontend-design`, `emil-*` y `ux-ui-master`. Esta última pasa el filtro por prefijo `ux-` por coincidencia de nombre, pero **no es corporativa**: no se activa.
- **Pendientes de autorización (desactivados)**: Playwright MCP en `compensar-qa` y Design Hook de Kiro (`.kiro/hooks/compensar-design-hook.json`, `enabled: false`). La verificación en navegador se declara `no ejecutada (pendiente de autorización)`.
- **Bloqueadas** (`bloqueadas_kiro` en `ux-enrutamiento.json`, ningún perfil las carga): `oneclick-ux-research`, `oneclick-ux-discovery`, `oneclick-ux-modeling`. **Condicionadas** (`condicionadas_kiro`): `oneclick-ux-prototyping` (solo paso Figma), `oneclick-ux-handoff` (usar `-handoff-spec`), `oneclick-ux-audit` (sin escribir 09.09).
- Skills de proyecto `compensar-*` (`.kiro/skills/`) no tienen prefijo autorizado por el guard: se tratan como procedimiento documental de IA-Central, no como skill activable, hasta que el responsable de OneClickUX lo confirme.

## 2. Hooks globales de OneClickUX y cómo se cumplen en Compensar
| Hook | Disparo | Cumplimiento en Compensar |
|---|---|---|
| `ux-skill-isolation-guard` | Cada mensaje | Solo skills `oneclick-ux-*`. Tareas de otros roles (entregas, Git, implementación) se informan como de otro agente y el orquestador las delega a su agente Compensar |
| `ux-skill-reminder` | Cada mensaje | Si hay palabras clave UX se carga la skill OneClickUX de la fila; si la solicitud no es UX se indica y se reconduce al frente correspondiente |
| `ux-check-html-accessibility` | HTML creado | Hallazgos se informan; DEC-001/DEC-002 y I-01…I-16 no se corrigen; se evalúa WCAG 2.2 AA (contiene 2.1 AA) |
| `ux-protect-secrets`, `ux-secrets-config-check` | Escrituras / mcp.json | Se cumplen sin cambios |
| `ux-sync-tokens-check` | `*-tokens.json/css` | Compensar no tiene esos archivos; si aparecen se cumple |
| `validate-ux-output` | Archivo en `09-UX-UI/` | Se cumplirá si se aprueba la carpeta (UX-PROCESO §7) |
| `ux-sdd-traceability-check` | Tareas de Specs | Se cumple; en Compensar la trazabilidad equivalente es HU + Figma + ficha de flujo |
| `check-ux-prerequisites` | Manual | Disponible; informará que faltan `Documentacion/` y capítulos 02-08 |

## 3. Conflictos OneClickUX ↔ Compensar y regla de resolución
Precedencia: usuario → normas corporativas OneClickUX → `AGENTS.md` y DEC → DS v2.5.0 → recomendaciones de skills. Ninguna regla de Compensar se usa para saltarse una de OneClickUX; ante choque real se detiene esa acción y se pregunta.
| Conflicto | Resolución sin eludir OneClickUX |
|---|---|
| `oneclick-ux-modeling` y WF-07 crean un sistema de diseño nuevo; Compensar tiene DS v2.5.0 único | No se ejecutan sin aprobación expresa; para DS se usan WF-05/WF-06 y skills de auditoría como análisis |
| Cadena core Research→Handoff exige `Documentacion/09-UX-UI/` y capítulos 02-08 que no existen | Antipatrón 7: se advierte la dependencia y se documenta el gap; se usan skills standalone con fuentes reales (HU, Figma, PRODUCT.md, DESIGN.md) |
| Antipatrón 5: documentación solo en `Documentacion/09-UX-UI/` | Hasta aprobar UX-PROCESO §7, los entregables UX no se escriben en otra carpeta: se presentan en el chat |
| Antipatrón 10: implementar código es del Developer | Pendiente de decisión del usuario sobre si los prototipos HTML de Compensar son artefacto de diseño; mientras tanto solo los escriben los agentes de plataforma con su permiso actual |
| WCAG 2.1 AA (OneClickUX) vs 2.2 AA (Compensar) | Se aplica 2.2 AA, que incluye todos los criterios 2.1 AA |
| Skills estéticas (`-frontend-design`, `-frontend-design-pro`, `-design-taste-frontend`, `-ui-ux-pro-max`, `-color-system`, `-typography-scale`, `-motion-system`) proponen identidad, paletas o escalas propias | Solo en ejes que el DS deja libres; nunca cambian tokens, tipografía, DEC ni componentes maestros |
| `oneclick-ux-research` y `-competitive-analysis` consultan sitios externos | Se informa la lista de fuentes y se espera autorización (coincide con OneClickUX) |
| `oneclick-ux-cli-autonomy` (no detenerse en CLI) | En Kiro IDE no aplica; en CLI las acciones de alto riesgo quedan `[BLOQUEADO]`, igual que en Compensar |

## 4. Incoherencias internas de OneClickUX (reportar, no corregir)
- Los workflows nombran las skills `ux-<nombre>`; las instaladas son `oneclick-ux-<nombre>` (52 referencias). Se resuelven por equivalencia literal `ux-X` → `oneclick-ux-X`; las 52 existen.
- 22 skills enlazan `../ux-<nombre>/SKILL.md` (21 rutas inexistentes).
- El prompt del agente declara 104 skills y 28 workflows; el steering contiene 27 workflows y la guía de skills habla de 69 skills y 27 workflows.
- El guard permite por prefijo `oneclick-ux-`/`ux-` pero lista como «autorizados» solo las 6 skills core. Supuesto aplicado: rige el prefijo; requiere confirmación del responsable de OneClickUX.
- `oneclick-ux-accessibility` (steering) fija WCAG 2.1 AA mientras `oneclick-ux-accessibility-audit` usa WCAG 2.2.

## 5. Mecanismo de integración autorizado
OneClickUX no documenta procedimiento de extensión, contribución ni lista de excepciones. La única vía legítima para usar en Kiro capacidades fuera del prefijo autorizado (o activar Playwright y el Design Hook) es la autorización del responsable corporativo de OneClickUX por el canal que indique el usuario. Mientras tanto, nada de lo restringido se activa.
