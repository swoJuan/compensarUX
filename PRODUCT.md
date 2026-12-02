# Product

<!-- impeccable:product-schema 1 -->

Este registro cubre dos productos que viven en el mismo workspace: **los canales digitales de Compensar Medicina Prepagada** (producto principal) y **el Portal UX** (herramienta interna que los reúne para revisión). Cada sección separa ambos cuando aplica.

## Platform

web

> Drupal y ZT son web. La APP se prototipa hoy en HTML dentro de un marco de dispositivo y su destino es .NET MAUI (Android/iOS) tras aprobación; usa el mismo Design System, no un lenguaje nativo distinto por sistema operativo. Si la APP pasa a diseñarse con convenciones nativas propias, revisar este valor (`adaptive`).

## Users

### Canales de Compensar (Drupal, ZT, APP)
- **Afiliados (ZT y APP):** personas con plan de medicina prepagada activo que resuelven trámites de salud: agendar citas, solicitar copia de historia clínica, seguir sus solicitudes y radicados, consultar la red de atención.
- **Prospectos:** personas que evalúan y compran un plan; recorren la afiliación en ocho pasos con validación de información.
- **Visitantes del portal (Drupal):** público que busca información de servicios y programas (p. ej. Gestantes: rutas de atención, clases con inscripción, recomendaciones y citas).
- **Asesores e internos de Compensar:** personal que opera o acompaña los trámites.

### Portal UX (`sitio/`)
- **UX:** diseña, revisa y aprueba flujos y componentes.
- **QA:** valida fidelidad a Figma, accesibilidad, responsive y reglas funcionales.
- **Desarrolladores:** toman los prototipos y el Design System como referencia de implementación.
- **Analistas:** consultan flujos vinculados a historias de usuario de Azure DevOps.

## Product Purpose

**Canales:** permitir que afiliados, prospectos y visitantes resuelvan trámites e informaciones de medicina prepagada con claridad y confianza en los tres frentes (portal público Drupal, Zona Transaccional ZT y APP). El éxito se mide en pruebas UX por éxito de tarea, comprensión, confianza, y por menos fricción, clics erróneos y abandono.

**Portal UX:** centralizar el Design System y los prototipos navegables por flujo y versión para que el equipo los revise, comente y apruebe antes de pasar a implementación. Los prototipos son referencia UX; ningún HTML se etiqueta como código productivo listo para integrar.

## Positioning

Un solo sistema de diseño (Compensar Design System, fuente de verdad visual en Figma e implementado en código) gobierna tres canales independientes, de modo que un afiliado encuentra el mismo lenguaje y los mismos patrones al pasar del portal público a la Zona Transaccional y a la APP. Cada flujo se trabaja con trazabilidad a su historia de usuario, su nodo Figma y su estado de aprobación.

## Operating Context

- Flujo de trabajo obligatorio: Figma → Design System → prototipo → QA → documentación → paquete aprobado.
- Componente nuevo: identificar → proponer → aprobación → Figma → DS código → QA → catálogo → uso en flujo.
- Estados separados: propuesta, aprobado, implementado, validado, publicado. Los flujos del catálogo usan borrador, en-revisión / validación-UX, refinado, aprobado, entregado, obsoleto.
- Versiones navegables por flujo en `Flujos/versiones/` (inmutables); el commit no publica versión.
- Historias de usuario en Azure DevOps (Medicina_Prepagada); diseños en Figma (Compensar v2 – Sistema de diseño; Compensar ZT – Fase 2).
- Pruebas UX evalúan comprensión, fricción, clics erróneos, éxito de tarea, abandono y confianza; no se confunden con pruebas automatizadas.

## Capabilities and Constraints

**Flujos actuales (catálogo `Flujos/portal/catalogo.json`):**
- ZT: Oficina virtual (inicio), Agendamiento de citas, Solicitud de historia clínica, Ventas y afiliación (8 pasos).
- Drupal: Navegación del portal (menú progresivo), Navegación doble (megamenú de Servicios de salud), Gestantes (landing).
- APP: Inicio, Historia clínica, Mis solicitudes con carga por swipe.

**Restricciones técnicas:**
- Design System en `Core-Design-System/` (paquete v2.5.0): Bootstrap 5, Roboto, tokens en `tokens/compensar.tokens.json`, temas Light, Dark y Alto contraste. No se editan versiones del DS sin aprobación.
- Bootstrap y vendors son intocables salvo autorización explícita; `shared/vendor` y `shared/icons` de los prototipos son copia generada.
- Drupal, ZT y APP son plataformas independientes; cada una con su carpeta en `Flujos/prototipos/`. Evolución futura: Drupal → Twig, ZT → Angular, APP → .NET MAUI.
- `sitio/` es generado por `Flujos/portal/` (HTML/CSS/JS nativos y Node, sin frameworks); no se edita a mano.
- `Nara/` es un proyecto independiente: fuera de alcance.
- Decisiones protegidas (`IA-Central/decisiones/DECISIONES.md`): DEC-001 botón corporativo, DEC-002 borde normal de input `#E0E0E0`, DEC-008 botones 48 px, entre otras. No se reabren sin motivo y aprobación.
- Demos solo con datos ficticios.
- Publicar, desplegar, hacer push o cambiar componentes maestros de Figma requiere aprobación explícita.

## Brand Commitments

- Marca: Compensar Medicina Prepagada. Idioma de la interfaz: español (Colombia).
- Identidad visual definida por el Design System y Figma oficial; los componentes maestros prevalecen sobre documentación antigua.

## Evidence on Hand

- Figma Design System: https://www.figma.com/design/1zVGMpzqBgiBUqhmfFEAoT/Compensar-v2---Sistema-de-dise%C3%B1o
- Figma ZT Fase 2: https://www.figma.com/design/u4bXqFvoAf9re85YN3yfB8/Compensar-ZT---Fase-2
- Historias de usuario enlazadas por flujo en `Flujos/portal/catalogo.json`.
- Guías de prueba ZT: `Flujos/entregables/Guia-de-pruebas-Afiliacion-ZT.pdf`, `Flujos/entregables/Guia-rapida-pruebas-ZT.pdf`; handoff MAUI en `Flujos/entregables/maui-handoff`.
- No hay testimonios, métricas de uso ni resultados de pruebas con usuarios registrados aquí: no se inventan.

## Product Principles

1. **Confianza y claridad clínica.** Lenguaje claro y sin ambigüedad en trámites de salud; la persona siempre sabe en qué paso está, qué pasó y qué sigue.
2. **Menos fricción en trámites.** Cada decisión se justifica por éxito de tarea, menos clics erróneos y menos abandono.
3. **Un solo sistema, tres canales.** El Design System es la fuente de verdad; la coherencia entre Drupal, ZT y APP se preserva aunque cada plataforma evolucione por separado.
4. **Accesibilidad AA real.** Se diseña y valida para WCAG 2.2 AA y las excepciones conocidas se documentan; nunca se declara cumplimiento falso.
5. **Propuesta no es aprobación.** Todo cambio deja trazabilidad (HU, nodo Figma, DEC, estado) y espera aprobación antes de publicarse.

## Accessibility & Inclusion

- Objetivo: WCAG 2.2 AA en todas las entregas donde aplique.
- Temas Light, Dark y Alto contraste; zoom 200 %; navegación por teclado y lectores de pantalla.
- Responsive verificado en 320, 375, 768, 900, 1024 y 1440 px según contexto.
- Riesgos de contraste conocidos y documentados en DEC-001 (botón corporativo) y DEC-002 (borde de input): se registran, no se ocultan.
