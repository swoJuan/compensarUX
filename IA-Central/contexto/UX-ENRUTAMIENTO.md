# Matriz de enrutamiento UX (generada)

<!-- Generado desde IA-Central/agentes/ux-enrutamiento.json por generar-adaptadores.mjs; no editar aquí. -->

Uso: el orquestador identifica la disciplina (señales y ejemplos), aplica el procedimiento de `UX-PROCESO.md` §1 y elige las herramientas de la **plataforma activa**: columna Kiro (OneClickUX) o columna Claude Code (remite a `HERRAMIENTAS-DISENO.md`). Enrutador de apoyo: `node IA-Central/scripts/enrutar-ux.mjs --plataforma kiro|claude "<solicitud>"`.

## Resumen

| Disciplina | Agente (apoyo) | Kiro: skills principales | Workflows | Claude Code |
|---|---|---|---|---|
| UX Research cualitativo y cuantitativo (`investigacion`) | compensar-ux-research (compensar-conocimiento) | `oneclick-ux-usability-test-plan`, `oneclick-ux-diary-study-plan`, `oneclick-ux-survey-design` | WF-01 | Sin skill especializada: método de UX-PROCESO.md con herramientas nativas (Read, Bash, web) y Figma de lectura. |
| Entrevistas y encuestas (`entrevistas-encuestas`) | compensar-ux-research | `oneclick-ux-interview-script`, `oneclick-ux-summarize-interview`, `oneclick-ux-survey-design` | WF-02 | Sin skill especializada: método de UX-PROCESO.md con herramientas nativas (Read, Bash, web) y Figma de lectura. |
| Benchmarking e investigación competitiva (`benchmarking`) | compensar-ux-research | `oneclick-ux-competitive-analysis` | WF-09 | Sin skill especializada: método de UX-PROCESO.md con herramientas nativas (Read, Bash, web) y Figma de lectura. |
| Discovery y estrategia de producto (`estrategia`) | compensar-ux-ui (compensar-orquestador, compensar-ux-research) | `oneclick-ux-design-brief`, `oneclick-ux-opportunity-framework`, `oneclick-ux-design-principles` | WF-08, WF-10, WF-22 | Sin skill especializada: método de UX-PROCESO.md con herramientas nativas (Read, Bash, web) y Figma de lectura. |
| Personas y Jobs to Be Done (`personas-jtbd`) | compensar-ux-research (compensar-ux-ui) | `oneclick-ux-user-persona`, `oneclick-ux-jobs-to-be-done`, `oneclick-ux-empathy-map` | WF-01, WF-04 | Sin skill especializada: método de UX-PROCESO.md con herramientas nativas (Read, Bash, web) y Figma de lectura. |
| Customer Journey Maps y Service Blueprints (`journey-blueprint`) | compensar-ux-ui (compensar-ux-research) | `oneclick-ux-journey-map`, `oneclick-ux-service-blueprint` | WF-01 | Sin skill especializada: método de UX-PROCESO.md con herramientas nativas (Read, Bash, web) y Figma de lectura. |
| Arquitectura de información (`arquitectura-informacion`) | compensar-ux-ui (compensar-figma-bridge, compensar-ux-research) | `oneclick-ux-information-architecture`, `oneclick-ux-navigation-patterns` | — | Sin skill especializada: método de UX-PROCESO.md con herramientas nativas (Read, Bash, web) y Figma de lectura. |
| Card sorting y tree testing (`card-sorting`) | compensar-ux-research (compensar-ux-ui) | `oneclick-ux-card-sort-analysis`, `oneclick-ux-click-test-plan` | WF-03 | Sin skill especializada: método de UX-PROCESO.md con herramientas nativas (Read, Bash, web) y Figma de lectura. |
| Diseño de interacción (`interaccion`) | compensar-ux-ui | `oneclick-ux-state-machine`, `oneclick-ux-micro-interaction-spec`, `oneclick-ux-error-handling-ux`, `oneclick-ux-form-design` | WF-15, WF-16, WF-17 | HERRAMIENTAS-DISENO.md §4 (compensar-ux-ui con ux-ui-master + impeccable). |
| Wireframes y prototipos (`wireframes-prototipos`) | compensar-ux-ui (compensar-figma-bridge, compensar-drupal, compensar-zt, compensar-app-maui) | `oneclick-ux-prototype-strategy`, `oneclick-ux-user-flow-diagram`, `oneclick-ux-wireframe-spec` | WF-18 | HERRAMIENTAS-DISENO.md §4 (compensar-ux-ui; figma:figma-use antes de use_figma). |
| Diseño visual y dirección creativa (`diseno-visual`) | compensar-ux-ui (compensar-arquitecto-ds) | `oneclick-ux-visual-hierarchy`, `oneclick-ux-layout-grid`, `oneclick-ux-responsive-design`, `oneclick-ux-interface-design` | WF-11, WF-14 | HERRAMIENTAS-DISENO.md §4 (ux-ui-master + frontend-design en ejes libres + impeccable shape/critique). |
| Pruebas de usabilidad moderadas y no moderadas (`pruebas-usabilidad`) | compensar-ux-research (compensar-qa) | `oneclick-ux-usability-test-plan`, `oneclick-ux-test-scenario` | WF-03, WF-20 | Sin skill especializada: método de UX-PROCESO.md con herramientas nativas (Read, Bash, web) y Figma de lectura. |
| Preparación de pruebas en herramientas como Maze (`maze`) | compensar-ux-research (compensar-figma-bridge, compensar-ux-ui) | `oneclick-ux-usability-test-plan`, `oneclick-ux-test-scenario`, `oneclick-ux-click-test-plan` | WF-03, WF-20 | Sin skill ni conector Maze: método de UX-PROCESO.md; prototipo vía Figma de lectura. |
| Evaluaciones heurísticas (`heuristica`) | compensar-ux-ui (compensar-qa, compensar-ux-research) | `oneclick-ux-heuristic-evaluation`, `oneclick-ux-nielsen-heuristics-audit` | WF-19 | HERRAMIENTAS-DISENO.md §4 (compensar-ux-ui con impeccable critique/audit; Playwright en compensar-qa). |
| Accesibilidad (`accesibilidad`) | compensar-qa (compensar-ux-ui, compensar-arquitecto-ds) | `oneclick-ux-accessibility-audit`, `oneclick-ux-accessibility-test-plan` | WF-20 | HERRAMIENTAS-DISENO.md §4 (compensar-qa con Playwright + impeccable audit + emil:break-ui). |
| UX Writing (`ux-writing`) | compensar-ux-ui | `oneclick-ux-ux-writing` | — | Sin skill especializada (impeccable clarify según HERRAMIENTAS-DISENO.md §3). |
| Motion Design (`motion`) | compensar-ux-ui (compensar-ingeniero-ds, compensar-drupal, compensar-zt, compensar-app-maui) | `oneclick-ux-animation-principles`, `oneclick-ux-micro-interaction-spec` | WF-15 | HERRAMIENTAS-DISENO.md §4 (skills emil:*). |
| Design Systems (`design-system`) | compensar-arquitecto-ds (compensar-ingeniero-ds, compensar-figma-bridge) | `oneclick-ux-design-token-audit`, `oneclick-ux-component-spec`, `oneclick-ux-design-system-governance`, `oneclick-ux-design-debt-audit` | WF-05, WF-06 | HERRAMIENTAS-DISENO.md §4 (compensar-arquitecto-ds con impeccable audit/document). |
| Métricas de experiencia y UX Analytics (`metricas`) | compensar-ux-research | `oneclick-ux-metrics-definition`, `oneclick-ux-a-b-test-design` | WF-21 | Sin skill especializada: método de UX-PROCESO.md (HEART, A/B) con herramientas nativas. |
| Análisis y síntesis de resultados (`sintesis`) | compensar-ux-research (compensar-conocimiento) | `oneclick-ux-affinity-diagram`, `oneclick-ux-summarize-interview` | WF-04 | Sin skill especializada: método de UX-PROCESO.md con herramientas nativas (Read, Bash, web) y Figma de lectura. |
| Presentación de hallazgos a stakeholders (`presentacion`) | compensar-ux-ui (compensar-ux-research, compensar-conocimiento) | `oneclick-ux-presentation-deck`, `oneclick-ux-design-rationale` | WF-25, WF-26, WF-27 | Sin skill especializada: método de UX-PROCESO.md con herramientas nativas (Read, Bash, web) y Figma de lectura. |
| Handoff a desarrollo (`handoff`) | compensar-figma-bridge (compensar-app-maui, compensar-qa, compensar-entregas) | `oneclick-ux-handoff-spec`, `oneclick-ux-design-qa-checklist` | WF-23 | Sin skill especializada: compensar-figma-bridge con Figma de lectura (y compensar-app-maui para MAUI). |
| Design Operations (`designops`) | compensar-conocimiento (compensar-entregas, compensar-orquestador) | `oneclick-ux-team-workflow`, `oneclick-ux-design-review-process`, `oneclick-ux-design-critique` | WF-24 | Sin skill especializada: compensar-conocimiento con el método de UX-PROCESO.md; versiones y publicación según compensar-entregas. |

## UX Research cualitativo y cuantitativo (`investigacion`)

- **Ejemplos**: «Quiero entender por qué los afiliados abandonan la solicitud de citas» · «Necesito un plan de investigación para el portal de Medicina Prepagada»
- **Metodología**: Elegir método por pregunta de investigación: cualitativo (entrevistas, diary study) para descubrir; cuantitativo (encuesta, métricas, A/B) para medir prevalencia. Plan con objetivo, preguntas, muestra, consentimiento y análisis.
- **Agente**: compensar-ux-research · apoyo: compensar-conocimiento
- **Kiro (OneClickUX)**: principales `oneclick-ux-usability-test-plan`, `oneclick-ux-diary-study-plan`, `oneclick-ux-survey-design` · complementarias `oneclick-ux-research-repository`, `oneclick-ux-metrics-definition` · workflows WF-01
- **Claude Code**: Sin skill especializada: método de UX-PROCESO.md con herramientas nativas (Read, Bash, web) y Figma de lectura.
- **Información necesaria**: Pregunta de investigación y decisión que informará; Segmento de usuarios y canal de reclutamiento; Restricciones de datos personales/clínicos; Plazo y presupuesto
- **Entregables**: Plan de investigación; Instrumentos (guion, encuesta, consigna); Plan de análisis
- **Criterios de calidad**: Método justificado por la pregunta; Muestra declarada; Sesgos identificados; Consentimiento y anonimización previstos
- **Restricciones y aprobaciones**: Reclutamiento y contacto con usuarios reales; Servicios externos (encuestas, grabación); Uso de datos de afiliados
- **Limitaciones**: Las skills producen planes e instrumentos; no reclutan ni ejecutan sesiones; WF-01 parte de personas y requiere datos reales previos
- **No cubierto**: Gestión de reclutamiento/panel; Análisis estadístico inferencial

## Entrevistas y encuestas (`entrevistas-encuestas`)

- **Ejemplos**: «Prepara un guion de entrevista para gestantes afiliadas» · «Diseña una encuesta de satisfacción post-cita» · «Resume esta transcripción de entrevista»
- **Metodología**: Entrevista semiestructurada (calentamiento, exploración, cierre) y síntesis por transcripción; encuesta con escalas validadas (SUS, NPS, Likert) y muestreo declarado.
- **Agente**: compensar-ux-research
- **Kiro (OneClickUX)**: principales `oneclick-ux-interview-script`, `oneclick-ux-summarize-interview`, `oneclick-ux-survey-design` · complementarias `oneclick-ux-affinity-diagram`, `oneclick-ux-jobs-to-be-done` · workflows WF-02
- **Claude Code**: Sin skill especializada: método de UX-PROCESO.md con herramientas nativas (Read, Bash, web) y Figma de lectura.
- **Información necesaria**: Objetivo y decisiones a informar; Perfil de participantes; Transcripciones reales (anonimizadas) para resumir; Canal y herramienta de encuesta
- **Entregables**: Guion con notas de facilitación; Resumen por entrevista con nivel de confianza; Cuestionario con escalas y plan de análisis
- **Criterios de calidad**: Preguntas no tendenciosas ni doble barril; Citas literales solo de transcripciones reales; Confianza declarada por insight
- **Restricciones y aprobaciones**: Contacto con participantes; Grabación y consentimiento; Herramienta externa de encuestas
- **Limitaciones**: summarize-interview exige transcripción real; sin ella no hay resumen; survey-design incluye análisis descriptivo, no estadística avanzada
- **No cubierto**: Transcripción automática de audio; Programación de la encuesta en una herramienta

## Benchmarking e investigación competitiva (`benchmarking`)

- **Ejemplos**: «Compara la experiencia de agendamiento con otras prepagadas» · «Haz un benchmark de portales de salud»
- **Metodología**: Análisis competitivo estructurado: identificación de competidores, dimensiones, matriz comparativa y SWOT por competidor.
- **Agente**: compensar-ux-research
- **Kiro (OneClickUX)**: principales `oneclick-ux-competitive-analysis` · complementarias `oneclick-ux-critique-brand-consistency` · workflows WF-09
- **Claude Code**: Sin skill especializada: método de UX-PROCESO.md con herramientas nativas (Read, Bash, web) y Figma de lectura.
- **Información necesaria**: Lista de competidores acordada; Dimensiones a comparar; Autorización para consultar sitios públicos
- **Entregables**: Matriz comparativa; SWOT por competidor; Oportunidades: preservar, modernizar, evitar
- **Criterios de calidad**: Fuente y fecha de cada observación; Separar observación de inferencia
- **Restricciones y aprobaciones**: Acceso web a sitios externos (informar fuentes antes)
- **Limitaciones**: oneclick-ux-research no se usa: exige Documentacion/09-UX-UI y capítulos de conceptualización (bloqueada, ver bloqueadas_kiro)
- **No cubierto**: Datos de mercado o tráfico de competidores

## Discovery y estrategia de producto (`estrategia`)

- **Ejemplos**: «Definamos la estrategia UX del portal para 2027» · «Ayúdame a priorizar oportunidades de mejora» · «Escribe el brief del rediseño de pagos»
- **Metodología**: Enmarcar problema (brief, stakeholders, métricas) y estrategia (competencia, principios, visión, métricas, priorización RICE/Kano/impacto-esfuerzo).
- **Agente**: compensar-ux-ui · apoyo: compensar-orquestador, compensar-ux-research
- **Kiro (OneClickUX)**: principales `oneclick-ux-design-brief`, `oneclick-ux-opportunity-framework`, `oneclick-ux-design-principles` · complementarias `oneclick-ux-north-star-vision`, `oneclick-ux-stakeholder-alignment`, `oneclick-ux-content-strategy`, `oneclick-ux-design-sprint-plan` · workflows WF-08, WF-10, WF-22
- **Claude Code**: Sin skill especializada: método de UX-PROCESO.md con herramientas nativas (Read, Bash, web) y Figma de lectura.
- **Información necesaria**: Objetivos de negocio verificables; HU y alcance; Stakeholders y decisores; Evidencia previa disponible
- **Entregables**: Brief; Principios de diseño; Mapa de oportunidades priorizado; Plan de sprint
- **Criterios de calidad**: Cada oportunidad trazada a evidencia o marcada como hipótesis; Criterios de priorización explícitos
- **Restricciones y aprobaciones**: Prioridades y visión las aprueba el director UX
- **Limitaciones**: oneclick-ux-discovery requiere capítulos 02-08 de conceptualización inexistentes en Compensar
- **No cubierto**: Modelo financiero o business case

## Personas y Jobs to Be Done (`personas-jtbd`)

- **Ejemplos**: «Crea personas de afiliados a partir de las entrevistas» · «Mapea los jobs to be done de una gestante»
- **Metodología**: Personas basadas en patrones de comportamiento de investigación real; protopersonas solo como hipótesis declarada; JTBD funcional, emocional y social.
- **Agente**: compensar-ux-research · apoyo: compensar-ux-ui
- **Kiro (OneClickUX)**: principales `oneclick-ux-user-persona`, `oneclick-ux-jobs-to-be-done`, `oneclick-ux-empathy-map` · complementarias `oneclick-ux-affinity-diagram` · workflows WF-01, WF-04
- **Claude Code**: Sin skill especializada: método de UX-PROCESO.md con herramientas nativas (Read, Bash, web) y Figma de lectura.
- **Información necesaria**: Datos de investigación reales; Segmentos de afiliados; HU relacionadas
- **Entregables**: 2-4 personas con nivel de evidencia; Mapa JTBD; Mapa de empatía
- **Criterios de calidad**: Nombres ficticios y sin datos reales; Protopersona etiquetada como hipótesis; Gaps de evidencia listados
- **Restricciones y aprobaciones**: Uso de datos de investigación de afiliados
- **Limitaciones**: Sin datos reales, el resultado es una protopersona (hipótesis)
- **No cubierto**: Segmentación cuantitativa (clustering)

## Customer Journey Maps y Service Blueprints (`journey-blueprint`)

- **Ejemplos**: «Haz el journey de una gestante desde la afiliación hasta el parto» · «Necesito un service blueprint del agendamiento de citas»
- **Metodología**: Journey map por etapas (acciones, emociones, pain points, oportunidades); service blueprint con frontstage/backstage y líneas de interacción y visibilidad; experience map para el ecosistema.
- **Agente**: compensar-ux-ui · apoyo: compensar-ux-research
- **Kiro (OneClickUX)**: principales `oneclick-ux-journey-map`, `oneclick-ux-service-blueprint` · complementarias `oneclick-ux-experience-map`, `oneclick-ux-empathy-map` · workflows WF-01
- **Claude Code**: Sin skill especializada: método de UX-PROCESO.md con herramientas nativas (Read, Bash, web) y Figma de lectura.
- **Información necesaria**: Persona o segmento; Alcance (inicio y fin); Procesos internos (para blueprint); Evidencia de pain points
- **Entregables**: Journey map (Mermaid/Markdown); Service blueprint; Momentos de verdad priorizados
- **Criterios de calidad**: Emociones y pain points con fuente o marcados como hipótesis; Backstage validado con el área responsable
- **Restricciones y aprobaciones**: Información de procesos internos de Compensar
- **Limitaciones**: Salida en texto/Mermaid; no genera lienzos FigJam por sí sola
- **No cubierto**: Journey cuantitativo con datos de analítica

## Arquitectura de información (`arquitectura-informacion`)

- **Ejemplos**: «Reorganiza la navegación del portal de Medicina Prepagada» · «Propón la taxonomía del menú de servicios»
- **Metodología**: Inventario de contenido, sitemap, modelo de navegación y taxonomía; validación con card sorting y tree testing.
- **Agente**: compensar-ux-ui · apoyo: compensar-figma-bridge, compensar-ux-research
- **Kiro (OneClickUX)**: principales `oneclick-ux-information-architecture`, `oneclick-ux-navigation-patterns` · complementarias `oneclick-ux-content-strategy`, `oneclick-ux-search-ux`, `oneclick-ux-millers-law`, `oneclick-ux-hicks-law` · workflows —
- **Claude Code**: Sin skill especializada: método de UX-PROCESO.md con herramientas nativas (Read, Bash, web) y Figma de lectura.
- **Información necesaria**: Inventario de contenido actual; Navegación vigente (Figma/prototipos de menú); Tareas principales de usuarios
- **Entregables**: Sitemap; Modelo de navegación; Taxonomía y etiquetas; Plan de validación
- **Criterios de calidad**: Etiquetas en lenguaje del usuario; Plan de validación con usuarios antes de implementar
- **Restricciones y aprobaciones**: Cambios de navegación aprobados por el director UX antes de prototipar
- **Limitaciones**: No existe workflow WF de arquitectura de información
- **No cubierto**: Auditoría automática de contenido del sitio

## Card sorting y tree testing (`card-sorting`)

- **Ejemplos**: «Analiza los resultados de este card sorting» · «Prepara un tree test para el nuevo menú»
- **Metodología**: Card sort abierto/cerrado con matriz de similitud; first-click test con estímulos y criterios de éxito; tree testing como validación de jerarquía.
- **Agente**: compensar-ux-research · apoyo: compensar-ux-ui
- **Kiro (OneClickUX)**: principales `oneclick-ux-card-sort-analysis`, `oneclick-ux-click-test-plan` · complementarias `oneclick-ux-information-architecture`, `oneclick-ux-test-scenario` · workflows WF-03
- **Claude Code**: Sin skill especializada: método de UX-PROCESO.md con herramientas nativas (Read, Bash, web) y Figma de lectura.
- **Información necesaria**: Resultados exportados reales del estudio; Estructura candidata; Tareas de búsqueda
- **Entregables**: Análisis de agrupaciones y matriz de similitud; Estructura recomendada; Plan de click/tree test
- **Criterios de calidad**: Número de participantes y tipo de sort declarados; Ítems ambiguos señalados
- **Restricciones y aprobaciones**: Herramienta externa del estudio
- **Limitaciones**: Tree testing solo aparece como recomendación; no hay skill dedicada de diseño ni análisis de tree test
- **No cubierto**: Plan y análisis específico de tree testing

## Diseño de interacción (`interaccion`)

- **Ejemplos**: «Define los estados del formulario de pago» · «Diseña el manejo de errores al agendar una cita»
- **Metodología**: Modelar estados (máquina de estados), especificar microinteracciones (trigger, reglas, feedback, loops) y patrones de error, carga y feedback; leyes UX como criterio.
- **Agente**: compensar-ux-ui
- **Kiro (OneClickUX)**: principales `oneclick-ux-state-machine`, `oneclick-ux-micro-interaction-spec`, `oneclick-ux-error-handling-ux`, `oneclick-ux-form-design` · complementarias `oneclick-ux-feedback-patterns`, `oneclick-ux-loading-states`, `oneclick-ux-onboarding-design`, `oneclick-ux-gesture-patterns`, `oneclick-ux-fitts-law`, `oneclick-ux-doherty-threshold` · workflows WF-15, WF-16, WF-17
- **Claude Code**: HERRAMIENTAS-DISENO.md §4 (compensar-ux-ui con ux-ui-master + impeccable).
- **Información necesaria**: HU y criterios de aceptación; Componentes DS disponibles y sus estados; Reglas de negocio y errores posibles
- **Entregables**: Diagrama de estados; Especificación de microinteracciones; Catálogo de errores y mensajes
- **Criterios de calidad**: Estados completos (vacío, carga, error, éxito, disabled, foco); Componentes .mp-* del DS; Motion según guía del DS
- **Restricciones y aprobaciones**: Componente o variante nueva sigue el flujo identificar-proponer-aprobar
- **Limitaciones**: Especificaciones en texto; la implementación es del especialista de plataforma
- **No cubierto**: —

## Wireframes y prototipos (`wireframes-prototipos`)

- **Ejemplos**: «Haz el wireframe de la pantalla de resultados de laboratorio» · «¿Qué fidelidad de prototipo necesito para probar el agendamiento?»
- **Metodología**: Elegir fidelidad por pregunta de diseño; user flow; wireframe con prioridad de contenido; prototipo en Figma con aprobación o HTML por el especialista de plataforma.
- **Agente**: compensar-ux-ui · apoyo: compensar-figma-bridge, compensar-drupal, compensar-zt, compensar-app-maui
- **Kiro (OneClickUX)**: principales `oneclick-ux-prototype-strategy`, `oneclick-ux-user-flow-diagram`, `oneclick-ux-wireframe-spec` · complementarias `oneclick-ux-prototyping` · workflows WF-18
- **Claude Code**: HERRAMIENTAS-DISENO.md §4 (compensar-ux-ui; figma:figma-use antes de use_figma).
- **Información necesaria**: HU y criterios; Nodos Figma de referencia; Plataforma destino (Drupal, ZT, APP)
- **Entregables**: Estrategia de prototipo; User flow; Especificación de wireframe; Propuesta en Figma (no aprobada)
- **Criterios de calidad**: Usa componentes maestros del DS; Marcado Propuesta vs Aprobado
- **Restricciones y aprobaciones**: Escritura en Figma; Prototipos HTML solo por el especialista de la plataforma
- **Limitaciones**: oneclick-ux-prototyping está condicionada (condicionadas_kiro): solo su paso de Figma con la conexión existente y aprobación; no escribe 09.07
- **No cubierto**: —

## Diseño visual y dirección creativa (`diseno-visual`)

- **Ejemplos**: «Diseña la pantalla de inicio de la zona transaccional» · «Mejora la jerarquía visual de la landing de Gestantes»
- **Metodología**: Diseñar dentro del DS v2.5.0: layout, jerarquía, espaciado y responsive; crítica visual estructurada; la dirección creativa solo en ejes que el DS deja libres.
- **Agente**: compensar-ux-ui · apoyo: compensar-arquitecto-ds
- **Kiro (OneClickUX)**: principales `oneclick-ux-visual-hierarchy`, `oneclick-ux-layout-grid`, `oneclick-ux-responsive-design`, `oneclick-ux-interface-design` · complementarias `oneclick-ux-critique-visual-hierarchy`, `oneclick-ux-critique-composition`, `oneclick-ux-critique-typography`, `oneclick-ux-law-of-proximity`, `oneclick-ux-law-of-common-region`, `oneclick-ux-von-restorff-effect`, `oneclick-ux-readable-measure`, `oneclick-ux-data-visualization`, `oneclick-ux-aesthetic-usability` · workflows WF-11, WF-14
- **Claude Code**: HERRAMIENTAS-DISENO.md §4 (ux-ui-master + frontend-design en ejes libres + impeccable shape/critique).
- **Información necesaria**: HU y objetivo de la pantalla; Figma de referencia; DESIGN.md y componentes aplicables
- **Entregables**: Propuesta de pantalla dentro del DS; Crítica por dimensión; Rationale de decisiones
- **Criterios de calidad**: Sin colores, tipografías ni componentes fuera del DS; DEC-001/DEC-002 intactas; Texto mínimo 16px en prototipos web
- **Restricciones y aprobaciones**: Escritura en Figma; Cualquier cambio de token o componente
- **Limitaciones**: oneclick-ux-frontend-design, -frontend-design-pro, -design-taste-frontend y -ui-ux-pro-max proponen estéticas propias: solo en ejes libres del DS; WF-12 y WF-13 crean paletas y escalas: no aplican al DS vigente salvo auditoría
- **No cubierto**: —

## Pruebas de usabilidad moderadas y no moderadas (`pruebas-usabilidad`)

- **Ejemplos**: «Planea una prueba de usabilidad moderada del flujo de pagos» · «Escribe las tareas para una prueba no moderada»
- **Metodología**: Plan con objetivos, metodología (moderada/no moderada, remota/presencial, think-aloud), participantes, tareas con criterios de éxito, métricas (éxito, tiempo, errores, SUS) y guía de observación.
- **Agente**: compensar-ux-research · apoyo: compensar-qa
- **Kiro (OneClickUX)**: principales `oneclick-ux-usability-test-plan`, `oneclick-ux-test-scenario` · complementarias `oneclick-ux-accessibility-test-plan`, `oneclick-ux-click-test-plan`, `oneclick-ux-metrics-definition` · workflows WF-03, WF-20
- **Claude Code**: Sin skill especializada: método de UX-PROCESO.md con herramientas nativas (Read, Bash, web) y Figma de lectura.
- **Información necesaria**: Prototipo o producto a probar; Perfil y número de participantes; Moderada o no moderada; Herramienta
- **Entregables**: Plan de prueba; Escenarios y tareas; Guía de observación; Plantilla de registro
- **Criterios de calidad**: Tareas sin pistas; Criterios de éxito medibles; Separar prueba real de simulación
- **Restricciones y aprobaciones**: Reclutamiento; Grabación; Herramienta externa
- **Limitaciones**: Las skills planifican; no ejecutan sesiones ni producen resultados
- **No cubierto**: Moderación o ejecución de sesiones

## Preparación de pruebas en herramientas como Maze (`maze`)

- **Ejemplos**: «Prepara una prueba en Maze para el prototipo de Figma del agendamiento»
- **Metodología**: Preparar en texto el contenido del estudio (misión, tareas, rutas esperadas, preguntas, métricas) para cargarlo manualmente en la herramienta; el prototipo Figma debe estar aprobado para pruebas.
- **Agente**: compensar-ux-research · apoyo: compensar-figma-bridge, compensar-ux-ui
- **Kiro (OneClickUX)**: principales `oneclick-ux-usability-test-plan`, `oneclick-ux-test-scenario`, `oneclick-ux-click-test-plan` · complementarias `oneclick-ux-survey-design`, `oneclick-ux-metrics-definition` · workflows WF-03, WF-20
- **Claude Code**: Sin skill ni conector Maze: método de UX-PROCESO.md; prototipo vía Figma de lectura.
- **Información necesaria**: Prototipo Figma y nodos de inicio; Rutas de éxito esperadas; Cuenta y plan de Maze del equipo
- **Entregables**: Guion del estudio listo para copiar en Maze; Rutas esperadas por tarea; Preguntas de seguimiento
- **Criterios de calidad**: Tareas con ruta de éxito verificable; Nunca presentar el guion como resultado
- **Restricciones y aprobaciones**: Uso de Maze (servicio externo); Compartir prototipos con terceros
- **Limitaciones**: Ninguna skill menciona Maze salvo un ejemplo de negociación; no hay conector ni MCP de Maze
- **No cubierto**: Creación automática del estudio en Maze; Importación de resultados de Maze

## Evaluaciones heurísticas (`heuristica`)

- **Ejemplos**: «Haz una evaluación heurística del flujo de Gestantes» · «Revisa la usabilidad del prototipo de pagos ZT»
- **Metodología**: Evaluación experta con las 10 heurísticas de Nielsen, severidad 0-4 y formato de hallazgo; es evaluación por IA, no prueba con usuarios.
- **Agente**: compensar-ux-ui · apoyo: compensar-qa, compensar-ux-research
- **Kiro (OneClickUX)**: principales `oneclick-ux-heuristic-evaluation`, `oneclick-ux-nielsen-heuristics-audit` · complementarias `oneclick-ux-audit`, `oneclick-ux-design-critique` · workflows WF-19
- **Claude Code**: HERRAMIENTAS-DISENO.md §4 (compensar-ux-ui con impeccable critique/audit; Playwright en compensar-qa).
- **Información necesaria**: Pantallas o URL local; Tareas principales del usuario; Figma o prototipo
- **Entregables**: Informe de hallazgos con heurística, severidad, evidencia y recomendación
- **Criterios de calidad**: Etiquetado como evaluación experta por IA; Cada hallazgo con evidencia (captura, nodo o línea)
- **Restricciones y aprobaciones**: —
- **Limitaciones**: oneclick-ux-audit escribe 09.09 en Documentacion/09-UX-UI (carpeta no definida en Compensar)
- **No cubierto**: —

## Accesibilidad (`accesibilidad`)

- **Ejemplos**: «Audita la accesibilidad del formulario de afiliación» · «Plan de pruebas de accesibilidad con lectores de pantalla»
- **Metodología**: Auditoría WCAG 2.2 AA (POUR) con severidad; plan por capas: automático, manual, tecnologías asistivas y usuarios con discapacidad.
- **Agente**: compensar-qa · apoyo: compensar-ux-ui, compensar-arquitecto-ds
- **Kiro (OneClickUX)**: principales `oneclick-ux-accessibility-audit`, `oneclick-ux-accessibility-test-plan` · complementarias `oneclick-ux-design-qa-checklist`, `oneclick-ux-fitts-law` · workflows WF-20
- **Claude Code**: HERRAMIENTAS-DISENO.md §4 (compensar-qa con Playwright + impeccable audit + emil:break-ui).
- **Información necesaria**: URL local o archivos; Temas (Light/Dark/High Contrast); Criterios de la HU
- **Entregables**: Matriz pass/fail/no comprobado; Hallazgos con criterio WCAG y severidad
- **Criterios de calidad**: WCAG 2.2 AA (incluye 2.1 AA de OneClickUX); DEC-001/DEC-002 como riesgo conocido, sin declarar cumplimiento; Diferenciar comprobado y no comprobado
- **Restricciones y aprobaciones**: Pruebas con usuarios con discapacidad
- **Limitaciones**: En Kiro no hay navegador autorizado (Playwright pendiente): la verificación es estática
- **No cubierto**: Pruebas reales con tecnologías asistivas en Kiro

## UX Writing (`ux-writing`)

- **Ejemplos**: «Revisa los textos del flujo de pagos» · «Escribe los mensajes de error del formulario»
- **Metodología**: Microcopy, errores accionables, estados vacíos y CTAs; voz y tono de la estrategia de contenido; textos verificados contra Figma aprobado.
- **Agente**: compensar-ux-ui
- **Kiro (OneClickUX)**: principales `oneclick-ux-ux-writing` · complementarias `oneclick-ux-content-strategy`, `oneclick-ux-error-handling-ux`, `oneclick-ux-localization-design` · workflows —
- **Claude Code**: Sin skill especializada (impeccable clarify según HERRAMIENTAS-DISENO.md §3).
- **Información necesaria**: Textos actuales y aprobados en Figma; Tono de PRODUCT.md
- **Entregables**: Tabla texto actual / propuesto / motivo
- **Criterios de calidad**: Español de Colombia, claro, sin jerga clínica innecesaria; Propuesta distinta de texto aprobado
- **Restricciones y aprobaciones**: Textos legales o clínicos los valida el área responsable
- **Limitaciones**: No hay workflow WF de UX writing
- **No cubierto**: —

## Motion Design (`motion`)

- **Ejemplos**: «Define la animación del acordeón de servicios» · «¿Qué transiciones usar al cambiar de paso?»
- **Metodología**: Motion con propósito (feedback, continuidad, jerarquía), duraciones 100-320 ms, sin rebote en flujos médicos, prefers-reduced-motion.
- **Agente**: compensar-ux-ui · apoyo: compensar-ingeniero-ds, compensar-drupal, compensar-zt, compensar-app-maui
- **Kiro (OneClickUX)**: principales `oneclick-ux-animation-principles`, `oneclick-ux-micro-interaction-spec` · complementarias `oneclick-ux-motion-system`, `oneclick-ux-doherty-threshold` · workflows WF-15
- **Claude Code**: HERRAMIENTAS-DISENO.md §4 (skills emil:*).
- **Información necesaria**: Guía de motion del DS; Componente y estado a animar
- **Entregables**: Especificación de motion (trigger, duración, easing, reduced-motion)
- **Criterios de calidad**: Duraciones y curvas del DS; Alternativa reduced-motion
- **Restricciones y aprobaciones**: Nuevos tokens de motion pasan por el DS
- **Limitaciones**: oneclick-ux-motion-system define un sistema de tokens propio: solo como auditoría frente al DS
- **No cubierto**: Rendimiento de animación y layout shift (en Kiro)

## Design Systems (`design-system`)

- **Ejemplos**: «Audita la consistencia de tokens del DS» · «Propón la especificación de un componente nuevo de calendario»
- **Metodología**: Auditoría (componentes, naming, documentación, accesibilidad, tokens, theming) y especificación de componente; el componente nuevo sigue identificar-proponer-aprobar-Figma-código-QA-catálogo.
- **Agente**: compensar-arquitecto-ds · apoyo: compensar-ingeniero-ds, compensar-figma-bridge
- **Kiro (OneClickUX)**: principales `oneclick-ux-design-token-audit`, `oneclick-ux-component-spec`, `oneclick-ux-design-system-governance`, `oneclick-ux-design-debt-audit` · complementarias `oneclick-ux-naming-convention`, `oneclick-ux-documentation-template`, `oneclick-ux-pattern-library`, `oneclick-ux-theming-system`, `oneclick-ux-design-system-adoption`, `oneclick-ux-icon-system` · workflows WF-05, WF-06
- **Claude Code**: HERRAMIENTAS-DISENO.md §4 (compensar-arquitecto-ds con impeccable audit/document).
- **Información necesaria**: DESIGN.md e Inconsistencias conocidas I-01..I-16; Figma maestro; Core-Design-System/
- **Entregables**: Informe de auditoría; Especificación de componente propuesta
- **Criterios de calidad**: I-01..I-16 se reportan, no se corrigen; Sin cambios a tokens ni componentes sin aprobación
- **Restricciones y aprobaciones**: Todo componente nuevo o cambio de token; Versión nueva del DS (compensar-entregas)
- **Limitaciones**: oneclick-ux-modeling y WF-07 crean un sistema nuevo: no se usan con el DS v2.5.0 vigente
- **No cubierto**: —

## Métricas de experiencia y UX Analytics (`metricas`)

- **Ejemplos**: «Define los KPIs de experiencia del agendamiento» · «Diseña un A/B test del botón de pago»
- **Metodología**: HEART y plantilla de métrica; experimentos A/B con hipótesis, métrica primaria, tamaño de muestra y duración; reporte de impacto por niveles.
- **Agente**: compensar-ux-research
- **Kiro (OneClickUX)**: principales `oneclick-ux-metrics-definition`, `oneclick-ux-a-b-test-design` · complementarias `oneclick-ux-design-impact-reporting`, `oneclick-ux-data-visualization` · workflows WF-21
- **Claude Code**: Sin skill especializada: método de UX-PROCESO.md (HEART, A/B) con herramientas nativas.
- **Información necesaria**: Objetivos de negocio; Fuentes de datos disponibles; Línea base
- **Entregables**: Ficha de métricas; Diseño de experimento
- **Criterios de calidad**: Métrica adecuada a la pregunta; Línea base y método de cálculo
- **Restricciones y aprobaciones**: Acceso a datos de analítica; Experimentos en producción
- **Limitaciones**: No hay conector a herramientas de analítica
- **No cubierto**: Extracción y análisis de datos de analítica

## Análisis y síntesis de resultados (`sintesis`)

- **Ejemplos**: «Analiza los resultados de la prueba en Maze» · «Sintetiza los hallazgos de las 8 entrevistas»
- **Metodología**: Afinidad bottom-up, insights con evidencia, JTBD y actualización de personas; métricas descriptivas de las pruebas; repositorio de insights.
- **Agente**: compensar-ux-research · apoyo: compensar-conocimiento
- **Kiro (OneClickUX)**: principales `oneclick-ux-affinity-diagram`, `oneclick-ux-summarize-interview` · complementarias `oneclick-ux-jobs-to-be-done`, `oneclick-ux-user-persona`, `oneclick-ux-research-repository`, `oneclick-ux-card-sort-analysis` · workflows WF-04
- **Claude Code**: Sin skill especializada: método de UX-PROCESO.md con herramientas nativas (Read, Bash, web) y Figma de lectura.
- **Información necesaria**: Datos reales: transcripciones, exportaciones, notas; Número de participantes y método
- **Entregables**: Clusters e insights; Hallazgos priorizados con evidencia; Recomendaciones
- **Criterios de calidad**: Cada insight con fuente y frecuencia; Hechos, hipótesis y recomendaciones separados
- **Restricciones y aprobaciones**: Uso de datos personales de participantes
- **Limitaciones**: Sin datos reales no hay síntesis; no se completan resultados faltantes
- **No cubierto**: Análisis estadístico inferencial; Análisis de video o grabaciones

## Presentación de hallazgos a stakeholders (`presentacion`)

- **Ejemplos**: «Prepara una presentación ejecutiva de los resultados» · «Documenta por qué elegimos esta navegación»
- **Metodología**: Deck adaptado a la audiencia (hook, contexto, evidencia, propuesta, solicitud); rationale de decisiones; negociación basada en evidencia. Responsabilidades (aprobado 2026-12-02): compensar-ux-research es responsable de la evidencia y los hallazgos (datos, método, n, tipo de evidencia, conclusiones); compensar-ux-ui es responsable de la narrativa visual y la presentación. compensar-ux-ui no altera ni amplía los hallazgos.
- **Agente**: compensar-ux-ui · apoyo: compensar-ux-research, compensar-conocimiento
- **Kiro (OneClickUX)**: principales `oneclick-ux-presentation-deck`, `oneclick-ux-design-rationale` · complementarias `oneclick-ux-design-impact-reporting`, `oneclick-ux-stakeholder-alignment`, `oneclick-ux-design-negotiation`, `oneclick-ux-case-study` · workflows WF-25, WF-26, WF-27
- **Claude Code**: Sin skill especializada: método de UX-PROCESO.md con herramientas nativas (Read, Bash, web) y Figma de lectura.
- **Información necesaria**: Hallazgos validados por compensar-ux-research con su evidencia; Audiencia y decisión que se pide
- **Entregables**: Esquema de slides con mensajes y evidencia; Rationale
- **Criterios de calidad**: Ninguna cifra ni hallazgo sin validación de compensar-ux-research; Tipo de evidencia visible (usuarios reales vs evaluación IA); Narrativa visual dentro del DS
- **Restricciones y aprobaciones**: Compartir resultados fuera del equipo
- **Limitaciones**: presentation-deck genera estructura y contenido, no el archivo de diapositivas
- **No cubierto**: Archivo .pptx o Figma Slides

## Handoff a desarrollo (`handoff`)

- **Ejemplos**: «Prepara el handoff del flujo de pagos» · «Necesito las especificaciones para desarrollo de la pantalla de citas»
- **Metodología**: Handoff con especificaciones visuales, de interacción, contenido, assets y edge cases + checklist de QA de diseño, a partir de Figma aprobado.
- **Agente**: compensar-figma-bridge · apoyo: compensar-app-maui, compensar-qa, compensar-entregas
- **Kiro (OneClickUX)**: principales `oneclick-ux-handoff-spec`, `oneclick-ux-design-qa-checklist` · complementarias `oneclick-ux-component-spec` · workflows WF-23
- **Claude Code**: Sin skill especializada: compensar-figma-bridge con Figma de lectura (y compensar-app-maui para MAUI).
- **Información necesaria**: Figma aprobado y nodos; Plataforma destino
- **Entregables**: Especificación de handoff; Checklist de QA de diseño
- **Criterios de calidad**: Solo diseño aprobado se entrega; Tokens del DS, no valores sueltos
- **Restricciones y aprobaciones**: Paquetes y versiones los cierra compensar-entregas
- **Limitaciones**: oneclick-ux-handoff está condicionada: exige 09.01-09.07; se usa handoff-spec con fuentes de Compensar; compensar-figma-bridge es solo lectura: entrega el contenido, no escribe archivos
- **No cubierto**: —

## Design Operations (`designops`)

- **Ejemplos**: «Define el proceso de revisión de diseño del equipo» · «Organiza los rituales de critique y el versionado de archivos de diseño»
- **Metodología**: Operating model del equipo: workflow y rituales, gates de revisión y aprobación, critique estructurada, versionado de archivos de diseño, adopción del DS y repositorio de insights.
- **Agente**: compensar-conocimiento · apoyo: compensar-entregas, compensar-orquestador
- **Kiro (OneClickUX)**: principales `oneclick-ux-team-workflow`, `oneclick-ux-design-review-process`, `oneclick-ux-design-critique` · complementarias `oneclick-ux-version-control-strategy`, `oneclick-ux-design-system-adoption`, `oneclick-ux-research-repository` · workflows WF-24
- **Claude Code**: Sin skill especializada: compensar-conocimiento con el método de UX-PROCESO.md; versiones y publicación según compensar-entregas.
- **Información necesaria**: Proceso actual del equipo; Roles y aprobadores; Herramientas en uso
- **Entregables**: Propuesta de proceso y rituales; Gates de revisión; Estrategia de versionado de archivos de diseño
- **Criterios de calidad**: Coherente con versiones navegables y reglas de compensar-entregas; Roles y aprobaciones explícitos
- **Restricciones y aprobaciones**: Cambios de proceso del equipo; Cambios de estructura documental; Versiones y publicación: compensar-entregas
- **Limitaciones**: Las skills proponen procesos genéricos; mandan AGENTS.md y las reglas de versiones de Compensar
- **No cubierto**: Herramienta de gestión de tareas del equipo

## Escenarios de validación

| Solicitud | Disciplina esperada |
|---|---|
| Quiero investigar por qué los afiliados abandonan la solicitud de citas | `investigacion` |
| Necesito un plan de investigación cuantitativa sobre la satisfacción con las citas | `investigacion` |
| Prepara un guion de entrevista para gestantes afiliadas | `entrevistas-encuestas` |
| Prepara una prueba en Maze para el prototipo del agendamiento | `maze` |
| Sintetiza los hallazgos y analiza los resultados de las entrevistas | `sintesis` |
| Haz una evaluación heurística del flujo de pagos ZT | `heuristica` |
| Reorganiza la arquitectura de información y el sitemap del portal | `arquitectura-informacion` |
| Rediseña la pantalla de inicio de la zona transaccional | `diseno-visual` |
| Audita la accesibilidad WCAG del formulario de afiliación | `accesibilidad` |
| Audita la gobernanza y los tokens del design system | `design-system` |
| Prepara una presentación ejecutiva de los resultados para gerencia | `presentacion` |
| Define el proceso de revisión de diseño y los rituales del equipo | `designops` |
| Prepara el handoff del flujo de pagos para desarrollo | `handoff` |
