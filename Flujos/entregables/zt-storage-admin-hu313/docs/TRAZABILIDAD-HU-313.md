# Trazabilidad · HU-313 Administración de mensajes parametrizables · ZT

Estado de cada escenario de la HU en el diseño (Figma) y el prototipo (HTML).

| # | Escenario | Estado | Cómo se resuelve en la pantalla |
|---|---|---|---|
| 1 | Consultar mensajes por módulo | Cubierto | Tabla con identificador (PartitionKey), módulo (RowKey), mensaje y fecha de modificación (Timestamp); filtro de módulo; eliminar por fila; «Nuevo mensaje»; paginación. La edición es directa en la fila (no hay botón «editar»). |
| 2 | Buscar en todos los módulos | Cubierto | El buscador cruza todos los módulos (con «Todos los módulos») y cada fila indica su módulo. |
| 3 | Búsqueda sin resultados | Cubierto | Estado «No encontramos mensajes» con «Limpiar filtros». |
| 4 | Crear un mensaje | Cubierto (guardado por lote) | Panel «Nuevo mensaje»; el mensaje aparece en la tabla como nuevo y se guarda con «Guardar cambios». El registro en el log lo hace el backend. |
| 5 | Editar un mensaje | Cubierto (guardado por lote) | Edición directa del texto; «Ver original» / «Restaurar original»; éxito al guardar. Valor anterior y nuevo al log: backend. |
| 6 | Columnas no editables | Cubierto | Identificador, módulo y fecha se muestran y no se pueden modificar. |
| 7 | Eliminar un mensaje | Cubierto (guardado por lote) | Modal con identificador y módulo; Cancelar no cambia nada; confirmar deja «Pendiente de eliminación» hasta guardar. |
| 8 | Campos obligatorios | Cubierto | Errores junto a cada campo (alta) y «Ingresa el mensaje.» al editar; no guarda. |
| 9 | Usuario sin permiso de actualizar | Cubierto | Solo lectura: mensajes y buscador; sin «Nuevo mensaje», editar ni eliminar. (Depende de la HU-311.) |
| 10 | Cambio visible en ZT sin despliegue | Backend | No se representa en el prototipo. Validar con el servicio real. |
| 11 | Error del servicio | Cubierto | Banner con «Reintentar»; se conserva lo diligenciado. |
| 12 | Filtros por módulo y por campos | Cubierto | Buscador + módulo; chips de filtros activos; «Limpiar filtros»; sin resultados. Campos filtrables por confirmar. |
| 13 | Advertencia al salir con cambios | Cubierto | Modal «Tienes cambios sin guardar»: Continuar editando / Guardar y salir / Salir sin guardar; también al cancelar un alta con datos. |
| 14 | Claves duplicadas | Cubierto | Valida identificador + módulo; conserva los datos. Repetir la validación en csstorage. |
| 15 | Paginación | Cubierto | Total, página actual y total de páginas; primera, anterior, siguiente y última; conserva filtros; vuelve a la página 1 al cambiar filtros. |
| 16 | Trazabilidad en el log | Backend | No se representa. Estructura en HU-316; consulta en Logs (HU-314). |

## Consideraciones especiales ZT
- **Figma:** enlazado en la ficha del flujo del portal.
- **Responsive (#188472), accesibilidad (#188733), trazabilidad de navegación y GA4 (#217227):** el prototipo es responsive y accesible por criterio del Design System; la verificación contra esas HU está pendiente.
- **Todo cambio se registra en el log storage (HU-316):** backend.
