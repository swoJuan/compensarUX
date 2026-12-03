# Trazabilidad · HU-312 Admin Storage - Módulo y navegación de administración - ZT
| Dato | Valor |
|---|---|
| Código y título | HU-312 · Admin Storage - Módulo y navegación de administración - ZT |
| Azure DevOps | https://dev.azure.com/CompensarSaludALM/Medicina_Prepagada/_workitems/edit/312579 (id 312579, indicado por el responsable UX; **pendiente de confirmar**: el portal registraba ese mismo id para la HU-313) |
| Flujo | `zt-storage-admin` · Administración de Storage (ZT) |
| Pantalla | Home de Administración de Storage (`zt/storage-admin/index.html`) |
| Figma | https://www.figma.com/design/u4bXqFvoAf9re85YN3yfB8/Compensar-ZT---Fase-2?node-id=17572-126705 |
| Estado UX | Entrega para desarrollo del diseño; el flujo sigue «en revisión UX» (no es aprobación de producción) |
## Relación con otras HU del módulo
| HU | Pantalla | Dónde está |
|---|---|---|
| HU-312 | Home y navegación | Este paquete |
| HU-313 | Consultar y administrar mensajes | `zt-storage-admin-hu313.zip` (aquí solo para navegar) |
| HU-314 | Logs de módulos | Entrega propia; no está en este paquete |
## Criterios de la HU frente al diseño
El texto de los criterios de aceptación de la HU-312 no se incluyó en los insumos de esta entrega; no se inventan escenarios. **Pendiente:** recibir los criterios de Azure y completar esta tabla.
| Aspecto | Cobertura en el diseño |
|---|---|
| Página inicial del módulo con acceso por áreas | Home con 3 cards (Administración, Monitoreo, Seguridad) |
| Navegación del módulo | Menú lateral de 7 ítems y enlaces de las cards |
| Responsive | 1 / 2 / 3 columnas (ver especificación §4) |
| Opciones aún sin pantalla | Aviso en el prototipo (ver especificación §6) |
## Datos y seguridad
- Usuario y datos ficticios. Sin datos personales reales.
- El paquete no incluye notas internas del flujo.
