# Inventario OneClickUX (Kiro) — análisis para Compensar

Generado el 2026-12-02 leyendo cada `~/.kiro/skills/oneclick-ux-*/SKILL.md` y `~/.kiro/steering/oneclick-ux-design-workflows.md`. Es un análisis, no una copia: la fuente es OneClickUX (no se modifica). `validar.mjs` avisa si el conjunto instalado cambia.

Resumen: 104 skills (6 core sin categoría + 98 en 10 categorías), 27 workflows (el prompt del agente declara 28), 11 steering (6 siempre cargados), 9 hooks globales, agente `oneclick-ux` (`~/.kiro/agents/ux-oneclick-ux.json`, herramientas `*`). Versión: 100 skills v1.0, 4 en v1.1-1.2; 98 adaptadas de *designer-skills* (MIT).

Uso en Compensar: **A** aplicable · **C** condicionada (solo ejes libres del DS o como análisis) · **N** no aplicable sin aprobación. Disciplinas: ids de `UX-ENRUTAMIENTO.md`.

## Skills

| Skill | Categoría | Entrada | Salida | Depende de | Uso | Disciplinas | Nota Compensar |
|---|---|---|---|---|---|---|---|
| `oneclick-ux-a-b-test-design` | prototyping-testing | Hipótesis, métrica, tráfico | Diseño de experimento (variantes, muestra, duración) | — | A | metricas | Experimentos en producción requieren aprobación |
| `oneclick-ux-accessibility-audit` | design-systems | Pantallas o código | Hallazgos WCAG 2.2 con severidad | — | A | accesibilidad | DEC-001/002 como riesgo conocido |
| `oneclick-ux-accessibility-test-plan` | prototyping-testing | Producto y alcance | Plan por capas: automático, manual, AT, usuarios | — | A | pruebas-usabilidad, accesibilidad | Sin navegador autorizado en Kiro |
| `oneclick-ux-aesthetic-usability` | ui-design | Interfaz | Criterios: estética vs problemas enmascarados | — | A | diseno-visual | Principio de crítica |
| `oneclick-ux-affinity-diagram` | design-research | Datos cualitativos reales | Clusters, insights priorizados | — | A | entrevistas-encuestas, personas-jtbd, sintesis | Requiere datos reales |
| `oneclick-ux-animation-principles` | interaction-design | Componente/interacción | Easing, duración, tipos de animación | — | C | motion | Duraciones/curvas del DS mandan |
| `oneclick-ux-audit` | core | URL, 09.06, 09.07 o 09.01 | 09.09 auditoría UX priorizada | — | C | heuristica | Salida en carpeta no acordada (P-02) |
| `oneclick-ux-card-sort-analysis` | design-research | Resultados reales de card sort | Matriz de similitud, estructura recomendada | — | A | card-sorting, sintesis | Recomienda tree test como siguiente paso |
| `oneclick-ux-case-study` | designer-toolkit | Proyecto terminado con evidencia | Case study (overview→reflection) | — | A | presentacion | Datos ficticios; sin información clínica |
| `oneclick-ux-click-test-plan` | prototyping-testing | Estímulos, tareas | Plan de first-click/click test | — | A | card-sorting, pruebas-usabilidad, maze | Contenido para cargar en la herramienta |
| `oneclick-ux-color-system` | ui-design | Marca | Paletas y mapeo semántico | modeling | C | — | Solo auditoría frente a tokens del DS |
| `oneclick-ux-competitive-analysis` | ux-strategy | Competidores, dimensiones | Matriz comparativa y SWOT | research | A | benchmarking | Fuentes externas con aviso |
| `oneclick-ux-component-spec` | design-systems | Componente | Spec: anatomía, variantes, props, estados, a11y | — | A | design-system, handoff-designops | Componente nuevo requiere aprobación |
| `oneclick-ux-content-strategy` | ux-strategy | Contenido existente | Auditoría, modelo, voz y tono, gobierno | — | A | estrategia, arquitectura-informacion, ux-writing | — |
| `oneclick-ux-critique-brand-consistency` | visual-critique | Pantalla + archivos de marca/tokens | Rating por mood, voz, tokens | — | A | benchmarking | Busca referencias 09.x; usar DESIGN.md |
| `oneclick-ux-critique-composition` | visual-critique | Pantalla | Rating balance, whitespace, ritmo, Gestalt | — | A | diseno-visual | — |
| `oneclick-ux-critique-typography` | visual-critique | Pantalla | Rating escala, legibilidad, tokens | — | A | diseno-visual | Roboto es la tipografía aprobada |
| `oneclick-ux-critique-visual-hierarchy` | visual-critique | Pantalla | Rating punto de entrada, flujo, pesos | — | A | diseno-visual | — |
| `oneclick-ux-dark-mode-design` | ui-design | Paleta | Reglas de superficies y color en oscuro | — | C | — | Temas del DS mandan |
| `oneclick-ux-data-visualization` | ui-design | Datos y pregunta | Tipo de gráfico y reglas accesibles | — | A | diseno-visual, metricas | — |
| `oneclick-ux-design-brief` | ux-strategy | Problema, audiencia | Brief con alcance y criterios de éxito | — | A | estrategia | — |
| `oneclick-ux-design-critique` | design-ops | Diseño y participantes | Guía de sesión de critique | — | A | heuristica, handoff-designops | DesignOps |
| `oneclick-ux-design-debt-audit` | design-ops | Producto | Inventario, clasificación y plan de remediación | — | A | design-system | I-01..I-16 no se corrigen sin aprobación |
| `oneclick-ux-design-impact-reporting` | design-ops | Métricas reales | Scorecard de impacto por niveles | — | A | metricas, presentacion | Cifras solo con fuente |
| `oneclick-ux-design-negotiation` | designer-toolkit | Contexto de conflicto | Argumento basado en evidencia | — | A | presentacion | Único lugar donde aparece Maze (ejemplo) |
| `oneclick-ux-design-principles` | ux-strategy | Visión y research | 3-5 principios accionables | — | A | estrategia | — |
| `oneclick-ux-design-qa-checklist` | design-ops | Diseño aprobado | Checklist QA visual, layout, interacción, contenido, a11y | handoff | A | accesibilidad, handoff-designops | — |
| `oneclick-ux-design-rationale` | designer-toolkit | Decisión | Rationale: contexto, opciones, evidencia, trade-offs | — | A | presentacion | — |
| `oneclick-ux-design-review-process` | design-ops | Equipo | Gates de revisión y aprobación | — | A | handoff-designops | DesignOps |
| `oneclick-ux-design-sprint-plan` | design-ops | Reto | Plan de sprint de 5 días y variantes | — | A | estrategia | Reclutamiento con aprobación |
| `oneclick-ux-design-system-adoption` | designer-toolkit | DS | Estrategia y métricas de adopción | modeling | A | design-system | — |
| `oneclick-ux-design-system-governance` | design-systems | DS | Modelo de gobierno, contribución, SemVer | — | A | design-system | Coherente con flujo de componente nuevo |
| `oneclick-ux-design-taste-frontend` | standalone | Interfaz | Reglas de ingeniería de diseño frontend | — | C | — | Solo ejes libres del DS |
| `oneclick-ux-design-token` | design-systems | Decisiones visuales | Tokens por tiers y naming | modeling | C | — | No crea tokens en Compensar sin aprobación |
| `oneclick-ux-design-token-audit` | designer-toolkit | Código/diseño | Cobertura, consistencia y gaps de tokens | — | A | design-system | Análisis |
| `oneclick-ux-diary-study-plan` | design-research | Objetivo longitudinal | Plan de diary study con attrition | — | A | investigacion | Participantes reales con aprobación |
| `oneclick-ux-discovery` | core | 09.01 + capítulos 02,03,04,07,08 de conceptualización | 09.02-09.05 protopersonas, mapa de actores, personas, user flows | modeling, research | N | — | Capítulos inexistentes en Compensar; protopersonas con nombres ficticios |
| `oneclick-ux-documentation-template` | design-systems | Componente/patrón | Plantilla de documentación | — | A | design-system | Docs del DS: tamaños mínimos de fuente |
| `oneclick-ux-doherty-threshold` | interaction-design | Flujo | Umbrales de respuesta y estrategias de espera | — | A | interaccion, motion | — |
| `oneclick-ux-empathy-map` | design-research | Investigación real | Mapa Dice/Piensa/Hace/Siente + gaps | — | A | personas-jtbd, journey-blueprint | Sin datos: hipótesis |
| `oneclick-ux-error-handling-ux` | interaction-design | Flujo | Jerarquía prevención→recuperación y mensajes | — | A | interaccion, ux-writing | — |
| `oneclick-ux-experience-map` | ux-strategy | Ecosistema | Mapa de experiencia por fases y capas | — | A | journey-blueprint | — |
| `oneclick-ux-feedback-patterns` | interaction-design | Acciones | Tipos, canales y duración del feedback | — | A | interaccion | — |
| `oneclick-ux-fitts-law` | interaction-design | Interfaz | Tamaño y posición de objetivos | — | A | interaccion, accesibilidad | — |
| `oneclick-ux-form-design` | interaction-design | Formulario | Layout, labels, validación, multi-step | — | A | interaccion | Borde de input protegido (DEC-002) |
| `oneclick-ux-frontend-design` | standalone | Interfaz nueva | Dirección estética y guías | — | C | — | Solo ejes libres del DS |
| `oneclick-ux-frontend-design-pro` | standalone | Interfaz | Direcciones estéticas, fotografía real | — | C | — | Solo ejes libres; imágenes externas con aprobación |
| `oneclick-ux-gesture-patterns` | interaction-design | Interacción táctil | Gestos, umbrales y alternativas | — | A | interaccion | APP |
| `oneclick-ux-handoff` | core | 09.01, 09.05-09.07, AGENTS.md | 09.08 handoff + checklist QA | — | C | — | Usar handoff-spec con fuentes Compensar |
| `oneclick-ux-handoff-spec` | design-ops | Diseño aprobado | Specs visuales, interacción, contenido, assets, edge cases | handoff | A | handoff-designops | — |
| `oneclick-ux-heuristic-evaluation` | prototyping-testing | Interfaz | Hallazgos por heurística con severidad | audit | A | heuristica | Evaluación experta por IA |
| `oneclick-ux-hicks-law` | interaction-design | Opciones de navegación/acciones | Reducción de opciones | — | A | arquitectura-informacion | — |
| `oneclick-ux-icon-system` | design-systems | Iconografía | Grid, tamaños, naming, entrega | — | C | design-system | Iconos del DS mandan |
| `oneclick-ux-illustration-style` | ui-design | Marca | Guía de estilo de ilustración | — | C | — | Solo si el DS no lo define |
| `oneclick-ux-information-architecture` | ux-strategy | Contenido y tareas | Sitemap, modelo de navegación, taxonomía | — | A | arquitectura-informacion, card-sorting | Recomienda card sort/tree test |
| `oneclick-ux-interface-design` | standalone | Herramienta/dashboard | Intención y tests swap/squint/signature | — | C | diseno-visual | Ejes libres del DS |
| `oneclick-ux-interview-script` | design-research | Objetivos de research | Guion con calentamiento, exploración, cierre | — | A | entrevistas-encuestas | Consentimiento previsto |
| `oneclick-ux-jobs-to-be-done` | design-research | Investigación real | Jobs, etapas, expectativas, oportunidades | — | A | entrevistas-encuestas, personas-jtbd, sintesis | — |
| `oneclick-ux-journey-map` | design-research | Persona, alcance | Journey por etapas con curva emocional (Mermaid) | — | A | journey-blueprint | Sin datos: hipótesis |
| `oneclick-ux-law-of-common-region` | ui-design | Layout | Agrupación por contenedores | — | A | diseno-visual | — |
| `oneclick-ux-law-of-proximity` | ui-design | Layout | Agrupación por espaciado | — | A | diseno-visual | — |
| `oneclick-ux-layout-grid` | ui-design | Pantallas | Grilla responsive | — | C | diseno-visual | Grilla del DS manda |
| `oneclick-ux-loading-states` | interaction-design | Flujo | Patrones de carga y skeleton | — | A | interaccion | — |
| `oneclick-ux-localization-design` | design-systems | Interfaz | Expansión de texto, RTL | — | A | ux-writing | Hoy solo español |
| `oneclick-ux-metrics-definition` | ux-strategy | Objetivos | Métricas HEART y plantilla de métrica | — | A | investigacion, pruebas-usabilidad, maze, metricas | — |
| `oneclick-ux-micro-interaction-spec` | interaction-design | Interacción | Spec trigger/rules/feedback/loops | — | A | interaccion, motion | — |
| `oneclick-ux-millers-law` | interaction-design | Contenido | Chunking | — | A | arquitectura-informacion | — |
| `oneclick-ux-modeling` | core | 09.01-09.05 | 09.06 sistema de diseño HTML+JSON+CSS | prototyping | N | — | Crea un DS nuevo; choca con DS v2.5.0 |
| `oneclick-ux-motion-system` | design-systems | Producto | Tokens de duración/easing y coreografía | — | C | motion | Solo auditoría frente a guía de motion del DS |
| `oneclick-ux-naming-convention` | design-systems | Elementos de diseño | Reglas de naming | — | C | design-system | Naming .mp-* del DS manda |
| `oneclick-ux-navigation-patterns` | interaction-design | Estructura | Patrón de navegación global/local/contextual | — | A | arquitectura-informacion | — |
| `oneclick-ux-nielsen-heuristics-audit` | standalone | Interfaz y tareas | Auditoría de 10 heurísticas con severidad | — | A | heuristica | Evaluación experta por IA |
| `oneclick-ux-north-star-vision` | ux-strategy | Estrategia | Visión y horizontes | — | A | estrategia | — |
| `oneclick-ux-onboarding-design` | interaction-design | Producto | Onboarding y estados vacíos | — | A | interaccion | — |
| `oneclick-ux-opportunity-framework` | ux-strategy | Oportunidades | Priorización impacto-esfuerzo, RICE, Kano | — | A | estrategia | — |
| `oneclick-ux-pattern-library` | design-systems | Patrón | Entrada de pattern library | — | A | design-system | — |
| `oneclick-ux-presentation-deck` | designer-toolkit | Hallazgos y audiencia | Estructura y outline de slides | — | A | presentacion | No genera el archivo |
| `oneclick-ux-prototype-strategy` | prototyping-testing | Pregunta de diseño | Fidelidad y método de prototipo | prototyping | A | wireframes-prototipos | — |
| `oneclick-ux-prototyping` | core | 09.01-09.06, HUs 07/08, Figma conectado | Prototipos Figma + 09.07 | modeling | C | wireframes-prototipos | Solo el uso de Figma con la conexión existente y aprobación |
| `oneclick-ux-readable-measure` | ui-design | Texto | Medida de línea 45-75 ch | — | A | diseno-visual | Texto mínimo 16px en prototipos web |
| `oneclick-ux-research` | core | Carpeta Documentacion, Memory Bank (AGENTS/project/architecture), sitios oficiales | 09.01 Diagnóstico de identidad de marca | discovery | N | benchmarking | Requiere carpeta y capítulos inexistentes; consulta web con aviso |
| `oneclick-ux-research-repository` | design-research | Investigaciones | Arquitectura de repositorio e insights etiquetados | — | A | investigacion, sintesis | Anonimizar; ruta por decidir |
| `oneclick-ux-responsive-design` | ui-design | Layouts | Estrategias y patrones responsive | — | A | diseno-visual | Breakpoints del DS |
| `oneclick-ux-search-ux` | interaction-design | Búsqueda | Input, autocompletado, resultados, cero resultados | — | A | arquitectura-informacion | — |
| `oneclick-ux-service-blueprint` | ux-strategy | Servicio | Blueprint con 5 carriles y 3 líneas | — | A | journey-blueprint | Backstage con área responsable |
| `oneclick-ux-spacing-system` | ui-design | Base | Escala de espaciado | modeling | C | — | Espaciado del DS manda |
| `oneclick-ux-stakeholder-alignment` | ux-strategy | Stakeholders | Mapa, RACI, plan de comunicación | — | A | estrategia, presentacion | — |
| `oneclick-ux-state-machine` | interaction-design | Comportamiento | Máquina de estados (Mermaid) | — | A | interaccion | — |
| `oneclick-ux-summarize-interview` | design-research | Transcripción real | Resumen con temas, citas y confianza | — | A | entrevistas-encuestas, sintesis | Sin transcripción no se ejecuta |
| `oneclick-ux-survey-design` | design-research | Hipótesis | Encuesta, escalas (Likert, NPS, SUS), muestreo, análisis | — | A | investigacion, entrevistas-encuestas, maze | Herramienta externa con aprobación |
| `oneclick-ux-team-workflow` | design-ops | Equipo | Workflow, rituales, colaboración con dev | — | A | handoff-designops | DesignOps |
| `oneclick-ux-test-scenario` | prototyping-testing | Objetivo de prueba | Escenarios con tareas y criterios de éxito | — | A | card-sorting, pruebas-usabilidad, maze | — |
| `oneclick-ux-theming-system` | design-systems | Marca/temas | Arquitectura de theming | — | C | design-system | Light/Dark/High Contrast del DS |
| `oneclick-ux-typography-scale` | ui-design | Marca | Escala modular | modeling | C | — | Escala del DS manda |
| `oneclick-ux-ui-refactor` | standalone | Interfaz | Tácticas de refactor visual | — | C | — | Dentro del DS |
| `oneclick-ux-ui-ux-pro-max` | standalone | Interfaz | 184 reglas en 10 categorías | — | C | — | Reglas ceden ante el DS |
| `oneclick-ux-usability-test-plan` | design-research | Objetivos | Plan moderado/no moderado, métricas, participantes | — | A | investigacion, pruebas-usabilidad, maze | Planifica; no ejecuta |
| `oneclick-ux-user-flow-diagram` | prototyping-testing | Tarea | Diagrama de flujo con decisiones (Mermaid) | discovery | A | wireframes-prototipos | — |
| `oneclick-ux-user-persona` | design-research | Investigación real | 2-4 personas con gaps | — | A | personas-jtbd, sintesis | Nombres ficticios |
| `oneclick-ux-ux-writing` | designer-toolkit | Pantallas | Microcopy, errores, vacíos, CTAs | — | A | ux-writing | Español de Colombia |
| `oneclick-ux-version-control-strategy` | design-ops | Archivos de diseño | Estrategia de versionado | — | A | handoff-designops | Versiones navegables de Compensar mandan |
| `oneclick-ux-visual-hierarchy` | ui-design | Pantalla | Niveles y herramientas de jerarquía | — | A | diseno-visual | — |
| `oneclick-ux-von-restorff-effect` | ui-design | Pantalla | Énfasis del elemento clave | — | A | diseno-visual | Sin cambiar botón corporativo (DEC-001) |
| `oneclick-ux-wireframe-spec` | prototyping-testing | Contenido | Especificación de wireframe anotado | — | A | wireframes-prototipos | — |

Totales de uso: A=80, C=21, N=3.

## Workflows

| Workflow | Propósito | Pasos (skills `oneclick-ux-*`) |
|---|---|---|
| WF-01: discover | Ejecutar un ciclo completo de user research discovery. | user-persona → empathy-map → journey-map |
| WF-02: interview | Preparar y conducir una entrevista de usuario. | interview-script → summarize-interview → affinity-diagram |
| WF-03: test-plan | Crear un plan de pruebas de usabilidad completo. | usability-test-plan → test-scenario → click-test-plan |
| WF-04: synthesize | Sintetizar datos de research en insights. | affinity-diagram → jobs-to-be-done → user-persona |
| WF-05: audit-system | Auditar un design system existente por consistencia y accesibilidad. | component-spec → naming-convention → documentation-template → accessibility-audit → design-token-audit → theming-system |
| WF-06: create-component | Scaffoldar una especificación completa de componente. | component-spec → naming-convention → accessibility-audit → design-token |
| WF-07: tokenize | Extraer y organizar design tokens de un diseño. | design-token → naming-convention → color-system → spacing-system → typography-scale |
| WF-08: strategize | Desarrollar una estrategia UX completa. | competitive-analysis → design-principles → north-star-vision → metrics-definition → opportunity-framework |
| WF-09: benchmark | Ejecutar un análisis de benchmarking competitivo. | competitive-analysis |
| WF-10: frame-problem | Estructurar un challenge ambiguo en un problema claro. | design-brief → stakeholder-alignment → metrics-definition |
| WF-11: design-screen | Diseñar un layout de pantalla completo. | layout-grid → visual-hierarchy → spacing-system → responsive-design |
| WF-12: color-palette | Generar una paleta de color completa con checks de accesibilidad. | color-system |
| WF-13: type-system | Crear un sistema tipográfico completo. | typography-scale |
| WF-14: responsive-audit | Auditar un diseño por comportamiento responsive. | responsive-design → layout-grid |
| WF-15: design-interaction | Diseñar un flujo de interacción completo. | state-machine → micro-interaction-spec → animation-principles → feedback-patterns |
| WF-16: map-states | Modelar estados y transiciones para un componente. | state-machine |
| WF-17: error-flow | Diseñar manejo de errores para un feature. | error-handling-ux → loading-states → feedback-patterns |
| WF-18: prototype-plan | Crear un plan de prototipado y testing. | prototype-strategy → user-flow-diagram → wireframe-spec |
| WF-19: evaluate | Ejecutar una evaluación heurística. | heuristic-evaluation |
| WF-20: usability-test-plan | Diseñar un plan de usability testing completo. | usability-test-plan → test-scenario → accessibility-test-plan |
| WF-21: experiment | Diseñar un experimento A/B. | a-b-test-design |
| WF-22: plan-sprint | Planificar un design sprint. | design-sprint-plan → stakeholder-alignment |
| WF-23: handoff | Generar un paquete de handoff para desarrollo. | handoff-spec → design-qa-checklist → component-spec |
| WF-24: setup-workflow | Establecer un workflow de equipo de diseño. | team-workflow → design-review-process → design-critique → version-control-strategy |
| WF-25: write-rationale | Escribir design rationale para decisiones. | design-rationale |
| WF-26: build-presentation | Estructurar una presentación de diseño. | presentation-deck |
| WF-27: write-case-study | Crear un case study de portfolio. | case-study |

Workflows condicionados en Compensar: WF-07 *tokenize*, WF-12 *color-palette* y WF-13 *type-system* (crean tokens/paletas/escalas: solo como auditoría frente al DS). Sin workflow: arquitectura de información, UX writing, accesibilidad como auditoría, métricas de producto, síntesis de pruebas cuantitativas.

## Steering

| Archivo | Inclusión | Contenido |
|---|---|---|
| oneclick-ux-role | always | Identidad, 6 skills core, flujo secuencial, salida en Documentacion/09-UX-UI |
| oneclick-ux-anti-patterns | always | 10 antipatrones (no inventar, informar externos, carpeta y nomenclatura, secuencia, no implementar código) |
| oneclick-ux-conventions | always | Estructura 09.XX, detección de carpeta de documentación, tokens DTCG, frames Figma |
| oneclick-ux-doctrine | always | Precedencia, principios, dirección visual mínima, antipatrones visuales |
| oneclick-ux-quality-gates | always | 7 gates: trazabilidad, Nielsen, a11y, responsive, estados, contenido, factibilidad |
| oneclick-ux-cli-autonomy | always | Modo CLI sin bloqueo con marcadores DECISIÓN/SUPUESTO/BLOQUEADO/PENDIENTE |
| oneclick-ux-accessibility | manual | Estándar WCAG 2.1 AA |
| oneclick-ux-writing-guide | manual | Guía de UX writing en español |
| oneclick-ux-skills-guide | manual | Catálogo (declara 69 skills / 27 workflows) |
| oneclick-ux-design-workflows | manual | 27 workflows |
| oneclick-ux-sdd-integration | manual | Mapeo artefactos 09.XX → Specs de Kiro |

Hooks globales: ver `ONECLICKUX-KIRO.md` §2.
