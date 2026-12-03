# Textos de la pantalla · Consultar y administrar mensajes (HU-313)

Todos los textos visibles y anunciados (lectores de pantalla) de la pantalla. Fuente: `prototipo/zt/storage-admin/mensajes/index.html` y `js/mensajes.js`. Español de Colombia.

Convenciones: `{n}` es un número; `{id}` el identificador del mensaje; `{módulo}` el nombre del módulo; `{texto}` lo escrito en el buscador.
**PROPUESTO** = definido en Figma pero pendiente de confirmación funcional o técnica.
**SOLO PROTOTIPO** = no forma parte del producto.

## 1. Encabezado y barra superior

| Elemento | Texto |
|---|---|
| Título (H1) | **Consultar** y administrar mensajes (la primera palabra va en naranja) |
| Descripción | Edita los textos directamente en la tabla. Los cambios se aplican solo cuando guardas. |
| Buscador (etiqueta y placeholder) | Buscar por mensaje o variable |
| Filtro de módulo (etiqueta) | Módulo |
| Opciones del filtro | Todos los módulos · Citas médicas · Autorizaciones · Información clínica · Errores generales · Pagos |
| Botón de alta | Nuevo mensaje |
| Filtros activos (etiqueta) | Filtros activos: |
| Chip de búsqueda | Búsqueda: «{texto}» |
| Chip de módulo | Módulo: {módulo} |
| Quitar un filtro (nombre accesible) | Quitar filtro {texto del chip} |
| Limpiar todos los filtros | Limpiar filtros |

## 2. Formulario de alta (panel «Nuevo mensaje»)

| Elemento | Texto |
|---|---|
| Título | Nuevo mensaje |
| Campos | Identificador · Módulo · Mensaje |
| Módulo, opción inicial | Selecciona una opción |
| Botones | Cancelar · Agregar mensaje |
| Error: identificador vacío | Ingresa el identificador. |
| Error: módulo vacío | Selecciona un módulo. |
| Error: mensaje vacío | Ingresa el mensaje. |
| Error: clave duplicada (identificador + módulo) | Ya existe un mensaje con este identificador en este módulo. |
| Banner de error del formulario | Revisa los campos señalados antes de guardar. |
| Toast al agregar | Mensaje agregado. Guarda los cambios para aplicarlo. |

## 3. Listado

| Elemento | Texto |
|---|---|
| Título de la tarjeta | Listado de mensajes |
| Contador | {n} mensaje · {n} mensajes |
| Pestañas | Todos ({n}) · Con cambios ({n}) |
| Encabezados de la tabla | Variable / Módulo · Mensaje · (Acciones, solo para lectores de pantalla) |
| Línea de módulo en cada fila | {módulo} |
| Fecha de la fila | Última modificación: {dd/mm/aaaa, h:mm a. m./p. m.} · «Última modificación: sin guardar» si el mensaje es nuevo |
| Nombre accesible del campo de mensaje | Mensaje de {id} |
| Copiar identificador (nombre accesible) | Copiar identificador {id} |
| Eliminar (nombre accesible) | Eliminar mensaje {id} |
| Pie de la tabla | Mostrando {a}–{b} de {n} mensajes · Página {x} de {y} (si caben todos: «Mostrando {n} de {n} mensajes · Página 1 de 1») |
| Paginación (nombre accesible) | Paginación de mensajes · Primera página · Página anterior · Ir a la página {p} · Página {p}, página actual · Página siguiente · Última página |

## 4. Estados de cada fila

| Estado | Etiqueta | Acciones |
|---|---|---|
| Con cambios | Cambios sin guardar | Ver original / Ocultar original · Restaurar original |
| Original expandido | Original (guardado) (título del bloque) | — |
| Nuevo | Mensaje nuevo sin guardar | Quitar |
| Pendiente de eliminación | Pendiente de eliminación | Deshacer eliminación |
| Error al guardar | No pudimos guardar este mensaje. Tus cambios se conservan. | Reintentar al guardar |
| Mensaje en uso (no se puede eliminar) | No puedes eliminar este mensaje porque está siendo utilizado. | — |
| Solo lectura | No tienes permisos para modificar este mensaje. | Solo copiar el identificador |
| Validación: mensaje vacío | Ingresa el mensaje. (debajo del campo) | — |

## 5. Barra de guardado

| Elemento | Texto |
|---|---|
| Estado, sin cambios | Sin cambios pendientes |
| Estado, con cambios | {n} cambio sin guardar · {n} cambios sin guardar |
| Estado, guardando | Guardando cambios… |
| Estado, guardado | Cambios guardados |
| Estado, error | Error al guardar · {n} cambio(s) sin guardar |
| Estado, guardado parcial (PROPUESTO) | Guardado parcial · {n} cambio(s) sin guardar |
| Botones | Descartar todo · Guardar cambios (con spinner: Guardando cambios…) |

## 6. Toasts

| Cuándo | Tipo | Texto |
|---|---|---|
| Se copia el identificador | Éxito | Identificador copiado. |
| No se pudo copiar | Error | No pudimos copiar el identificador. Intenta nuevamente. |
| Se quita un mensaje nuevo | Info | Se quitó el mensaje. |
| Se deshace una eliminación | Éxito | Se restauró el mensaje. |
| Se restaura el texto original | Éxito | Se restauró el mensaje original. |
| Se descartan los cambios | Info | Se descartaron los cambios pendientes. |
| Guardado correcto (un mensaje) | Éxito | El cambio se guardó correctamente. |
| Guardado correcto (varios) | Éxito | Los cambios se guardaron correctamente. |
| Cerrar notificación (nombre accesible) | — | Cerrar notificación |

## 7. Banners persistentes

| Código | Tipo | Texto | Acción |
|---|---|---|---|
| B01 | Error | No pudimos guardar los cambios. Intenta nuevamente. | Reintentar (con spinner: Reintentando…) |
| B02 | Advertencia | Se perdió la conexión. Tus cambios aún no se han guardado. | — (Guardar cambios queda deshabilitado) |
| B03 (PROPUESTO) | Advertencia | Algunos cambios no se guardaron. Revisa los mensajes señalados. | Revisar mensajes con errores |
| B04 (PROPUESTO) | Advertencia | Este mensaje ya no está disponible. Actualiza el listado. | Actualizar listado |
| B05 | Error | Revisa los campos señalados antes de guardar. | Revisar mensajes con errores |

## 8. Modales

| Código | Título | Cuerpo | Botones |
|---|---|---|---|
| M01 Descartar | ¿Descartar los cambios? | Se perderán los cambios realizados desde el último guardado. Esta acción no se puede deshacer. | Cancelar · Descartar cambios |
| M02 Salir con cambios en la tabla | Tienes cambios sin guardar | Si sales de esta página, perderás los cambios pendientes. ¿Qué deseas hacer? | Continuar editando · Guardar y salir · Salir sin guardar |
| M02b Salir con el formulario de alta modificado | Tienes cambios sin guardar | Si sales de esta página, perderás lo que escribiste en el formulario. ¿Qué deseas hacer? | Continuar editando · Salir sin guardar |
| M02c Cancelar el formulario de alta modificado | Tienes cambios sin guardar | Si cierras el formulario, perderás lo que escribiste. ¿Qué deseas hacer? | Continuar editando · Salir sin guardar |
| M03 Eliminar | ¿Eliminar este mensaje? | El mensaje dejará de estar disponible cuando guardes los cambios. Esta acción podría afectar las funcionalidades que utilizan esta variable. Debajo: Identificador {id} · Módulo {módulo} | Cancelar · Eliminar mensaje |
| M04 Conflicto de edición (PROPUESTO) | Este mensaje fue actualizado | Otro usuario modificó este mensaje mientras lo editabas. Revisa ambas versiones antes de continuar. Bloques: Versión guardada actualmente · Tu versión | Usar versión guardada · Conservar mi versión · Cancelar |
| M05 Sesión expirada (PROPUESTO) | Tu sesión ha finalizado | Inicia sesión nuevamente para continuar. | Iniciar sesión |
| M06 Permisos cambiados (PROPUESTO) | Tus permisos han cambiado | Ya no tienes permisos para guardar las modificaciones realizadas. | Cerrar · Volver al listado |

## 9. Estados vacíos y de carga

| Código | Título | Descripción | Botón |
|---|---|---|---|
| E01 Sin resultados | No encontramos mensajes | Intenta con otra búsqueda o modifica los filtros. | Limpiar filtros |
| E02 Sin mensajes | Aún no hay mensajes | Agrega un mensaje para comenzar. | Nuevo mensaje (oculto en solo lectura) |
| E03 Módulo sin mensajes | Este módulo aún no tiene mensajes | Agrega un mensaje para este módulo. | Nuevo mensaje (oculto en solo lectura) |
| E04 Sin cambios pendientes | No hay cambios pendientes | Todos los mensajes están actualizados. | Ver todos los mensajes |
| E05 Error de carga | No pudimos cargar los mensajes | Intenta nuevamente en unos momentos. | Reintentar |
| L01 Carga inicial | (skeleton) Texto para lectores de pantalla: Cargando mensajes | | |

## 10. Anuncios para lectores de pantalla (`aria-live`)

Guardando cambios · Los cambios se guardaron · No pudimos guardar los cambios. · Guardado parcial. · Mensaje pendiente de eliminación. · El mensaje se reintentará al guardar. · Actualizando listado… · Listado actualizado. · Filtro quitado. · Se limpiaron los filtros. · Revisa los campos señalados antes de guardar. · (Al mostrar un estado vacío se anuncia su título.)

## 11. Menú lateral y cabecera (compartidos con el módulo)

Menú · Inicio · Mensajes · Parametrizaciones · Logs de módulos · Historial de cambios · Usuarios · Roles y permisos. Usuario: «Margarita López Arenas · Administrador» (datos ficticios). Salida.

## 12. Solo prototipo (no implementar)

- Panel «Escenarios (demo)»: «Panel de demostración. No forma parte del producto.», selector de escenarios, «Recrear», «Crear información modelo».
- Toasts «Cierre de sesión simulado.», «Inicio de sesión simulado.», «Escenario recreado.», «Información modelo creada: {n} mensajes de demostración.» y ««{opción}» es una pantalla de una fase posterior. Este prototipo solo muestra Mensajes.»
- Los 30 mensajes de ejemplo (ficticios).
