# Proceso UX integral — reglas compartidas
Conocimiento compartido de Compensar para solicitudes UX de cualquier disciplina (research, estrategia, evaluación, diseño, DesignOps), no solo diseño o código. Es independiente de la plataforma:
- **Matriz por disciplina** (fuente única): `IA-Central/agentes/ux-enrutamiento.json` → vista generada `IA-Central/contexto/UX-ENRUTAMIENTO.md`. Enrutador de apoyo: `node IA-Central/scripts/enrutar-ux.mjs --plataforma <kiro|claude> "<solicitud>"`.
- **Herramientas de diseño por agente en Claude Code**: `HERRAMIENTAS-DISENO.md` §3-§4 (sin cambios por este documento).
- **Herramientas en Kiro**: capacidades corporativas OneClickUX según `ONECLICKUX-KIRO.md`.
Se carga en ambas plataformas: perfiles Kiro (recursos) y adaptadores de Claude Code (referencia en los agentes UX y el orquestador). Cada plataforma usa solo sus herramientas (§5).

## 1. Procedimiento del orquestador ante una solicitud UX
1. **Objetivo**: qué decisión o resultado busca el usuario.
2. **Disciplina**: fila de la matriz (si hay dos, la principal y la de apoyo; si ninguna aplica, se clasifica por frente según `AGENTS.md`).
3. **Metodología** recomendada de esa fila, justificada por la pregunta, no por costumbre.
4. **Información faltante**: columna «Información necesaria»; solo se pregunta lo que bloquea; el resto se declara como supuesto.
5. **Agente** responsable y de apoyo de la fila (13 agentes de `manifest.json`; ninguno nuevo sin aprobación).
6. **Herramientas de la plataforma activa** (§5): en Kiro, skills y workflows OneClickUX de la fila; en Claude Code, las de `HERRAMIENTAS-DISENO.md`.
7. **Plan de trabajo** breve: pasos, entregables, aprobaciones necesarias y lo que no se hará.
8. **Ejecutar solo lo autorizado**: sin contacto con usuarios, servicios externos, escritura en Figma, cambios del DS, commits ni publicaciones sin aprobación expresa.
9. **Entregar** resultados, evidencia, tipo de evidencia (§2) y recomendaciones con su respaldo.
10. **Registrar aprendizajes** con `compensar-conocimiento` cuando haya hallazgos, decisiones o pendientes reutilizables (`IA-Central/seguimiento/registro.json`).

## 2. Investigación y evidencia (obligatorio)
- **No inventar** participantes, entrevistas, testimonios, citas, cifras ni resultados. Sin datos reales, el entregable es un plan, un instrumento o una hipótesis, y así se rotula.
- **Clasificar cada afirmación**: `[HECHO]` (fuente verificable citada), `[HIPÓTESIS]` (a validar, con cómo validarla), `[SUPUESTO]` (asumido para avanzar), `[RECOMENDACIÓN]` (con la evidencia que la respalda).
- **Tipo de evidencia** visible en todo informe: `Investigación con usuarios reales` (método, n, fecha, fuente) o `Evaluación experta por IA` (heurística, crítica, auditoría estática). Nunca se mezclan sin distinguirlas.
- **Simulaciones**: recorridos, personas o pruebas simuladas por IA no son pruebas de usabilidad; no se reportan tasas de éxito, tiempos ni SUS que no provengan de sesiones reales.
- **Recomendaciones justificadas**: cada una cita el hallazgo, la heurística/criterio WCAG o el dato que la sostiene, y su severidad o prioridad.
- **Métricas adecuadas**: comportamiento (éxito, tiempo, errores) para pruebas de tareas; actitud (SUS, NPS, CSAT) para percepción; HEART o métricas de producto para seguimiento; n y método declarados; con muestras pequeñas no se infieren porcentajes poblacionales.
- **Datos personales e información clínica**: no se usan datos reales de afiliados en demos, prototipos ni ejemplos; los datos de investigación se anonimizan antes de entrar al repositorio; nunca se registran diagnósticos, historias clínicas, documentos de identidad ni datos de contacto. Consentimiento informado antes de grabar o citar.
- **Servicios externos** (Maze, encuestas, transcripción, analítica, sitios de terceros): se informa qué se consultará o compartirá y se pide autorización antes de usarlos.

## 3. Cobertura por agente
Dueño por disciplina en `UX-ENRUTAMIENTO.md` (23 filas; Handoff y DesignOps separados). Un dueño por disciplina; los demás apoyan.
| Agente | Dueño de | Apoya en |
|---|---|---|
| `compensar-orquestador` | Clasificación, plan y aprobaciones | Estrategia, DesignOps |
| `compensar-ux-research` | Research, entrevistas/encuestas, benchmarking, personas/JTBD, card sorting, usabilidad, Maze, métricas, síntesis | Estrategia, journeys, IA, heurística, presentación (responsable de la evidencia y los hallazgos) |
| `compensar-ux-ui` | Estrategia de diseño, journeys/blueprints, IA, interacción, wireframes, visual, heurística, UX writing, motion, presentación (narrativa visual) | Personas, card sorting, Maze |
| `compensar-qa` | Accesibilidad | Usabilidad, heurística, handoff |
| `compensar-arquitecto-ds` | Design Systems | Visual, accesibilidad |
| `compensar-figma-bridge` | Handoff | IA, prototipos, Maze (nodos), DS |
| `compensar-conocimiento` | DesignOps (procesos, rituales, revisión, versionado de archivos de diseño, adopción del DS, repositorio de insights) | Research, síntesis, presentación |
| `compensar-entregas` | Versiones, paquetes, publicación | Handoff, DesignOps |
| `compensar-ingeniero-ds`, `compensar-drupal`, `compensar-zt`, `compensar-app-maui` | Implementación de lo aprobado | Motion, prototipos, handoff (MAUI) |
Brechas: `compensar-ux-research` sin escritura hasta aprobar §7; `compensar-figma-bridge` solo lectura.

## 4. Capacidades no cubiertas (en ninguna plataforma)
Reclutamiento y gestión de participantes; ejecución o moderación de sesiones; conector Maze u otras herramientas de testing (creación de estudios e importación de resultados); plan y análisis específico de tree testing; análisis estadístico inferencial; extracción de datos de analítica; transcripción de audio y análisis de video; generación de archivos de presentación (.pptx/Figma Slides); herramienta de gestión de tareas del equipo.

## 5. Plataforma activa
- **Cómo se identifica**: si tu contexto incluye `IA-Central/contexto/ONECLICKUX-KIRO.md` (perfiles `.kiro/agents/`), la plataforma es **Kiro**; si trabajas como subagente de `.claude/agents/` (herramientas Agent/Skill), es **Claude Code**. Si hay duda, se pregunta.
- **Kiro**: solo capacidades corporativas OneClickUX autorizadas (columna Kiro de `UX-ENRUTAMIENTO.md`, reglas de `ONECLICKUX-KIRO.md`). Las skills externas (`impeccable`, `frontend-design`, `emil-*`, `ux-ui-master`) siguen instaladas pero no se asignan ni se usan; Playwright MCP y el Design Hook de Kiro siguen desactivados. `oneclick-ux-research`, `-discovery` y `-modeling` no se usan (bloqueadas en la matriz); `-prototyping`, `-handoff` y `-audit` solo de forma condicionada.
- **Claude Code**: su ecosistema propio de `HERRAMIENTAS-DISENO.md` (skills, Playwright, Design Hook y permisos sin cambios) y la columna Claude de la matriz. No depende de OneClickUX ni se le imponen sus metodologías o restricciones.
- Ambas comparten IA-Central, el DS, las DEC, PRODUCT.md/DESIGN.md, estos criterios y el registro.
- Si una herramienta no está disponible en la plataforma activa: `no disponible (plataforma)` y se continúa con el método, sin simularla.

## 6. Decisiones y pendientes
- Aprobado (2026-12-02): arquitectura de 12 agentes y 23 disciplinas; presentaciones ejecutivas: evidencia y hallazgos de `compensar-ux-research`, narrativa visual y presentación de `compensar-ux-ui`; agente `compensar-ux-research` (sin escritura por ahora); DesignOps en `compensar-conocimiento` con `compensar-entregas`; UX-PROCESO y la matriz en Claude Code sin cambiar sus herramientas.
- Pendiente: ubicación de entregables UX (§7); canal con el responsable de OneClickUX para reportar incoherencias (`ONECLICKUX-KIRO.md` §4) y confirmar la propuesta §7.

## 7. Propuesta de organización de entregables UX (NO aplicada)
Objetivo: cumplir la convención de OneClickUX (`Documentacion/09-UX-UI/09.XX-Nombre-Artefacto.md`, antipatrones 5-6, hook `validate-ux-output`) sin duplicar las fuentes de verdad de Compensar.
```
Documentacion/09-UX-UI/
├── 09.01-Diagnostico-Identidad-Marca.md   índice que remite a PRODUCT.md y DESIGN.md (sin copiarlos)
├── 09.02-Protopersonas.md                 solo hipótesis rotuladas, de compensar-ux-research
├── 09.03-Mapa-actores.md
├── 09.04-User-Persona.md                  solo con investigación real
├── 09.05-User-Flow.md                     índice por flujo (enlaza fichas de Flujos/)
├── 09.06-Sistema-Diseno.md                índice que remite a Core-Design-System/ (no se genera un DS nuevo)
├── 09.07-Prototipado.md                   índice de Figma y Flujos/prototipos/
├── 09.08-Handoff-Desarrollo.md            índice de Flujos/entregables/
├── 09.09-Auditoria-UX.md                  evaluaciones heurísticas y de accesibilidad (tipo de evidencia visible)
└── 09.10-Investigacion/                   un estudio por archivo: 09.10-<AAAAMM>-<flujo>-<metodo>-<artefacto>.md
                                           (plan, instrumento, síntesis); sin datos crudos ni personales
```
- 09.01-09.09 siguen la numeración de OneClickUX; 09.10 es una extensión que debe confirmar su responsable.
- Los 09.0X de Compensar son índices: el DS, los prototipos, los handoff y las versiones siguen en sus rutas actuales.
- Datos crudos (grabaciones, transcripciones con nombres, exportaciones con datos personales) fuera del repositorio, en el almacenamiento que autorice Compensar; en el repositorio solo material anonimizado.
- Registro: cada estudio se inscribe en `IA-Central/seguimiento/registro.json` (`compensar-conocimiento`).
- Permisos al aprobar: escritura de `compensar-ux-research` en `Documentacion/09-UX-UI/09.02-09.05` y `09.10-Investigacion/`; `compensar-ux-ui` en `09.07`; `compensar-qa` en `09.09`; `compensar-conocimiento` en los índices.
- Riesgo: el repositorio ya tiene `docs/` y OneClickUX detecta toda carpeta que contenga «docs»; mostrará las dos y pedirá confirmación (comportamiento documentado de OneClickUX).
- Alternativa: `Flujos/entregables/ux/`. Se descarta porque OneClickUX exige `Documentacion/09-UX-UI/` (antipatrón 5).
