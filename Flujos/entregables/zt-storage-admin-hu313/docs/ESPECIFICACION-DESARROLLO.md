# Especificación para desarrollo · HU-313 Administración de mensajes parametrizables · ZT

El prototipo es una **referencia de UX y comportamiento**. No es código productivo: los datos están en memoria, no hay backend, autenticación ni permisos reales.

- **Figma (diseño):** https://www.figma.com/design/u4bXqFvoAf9re85YN3yfB8/Compensar-ZT---Fase-2?node-id=17622-157968&m=dev
- **Entrada del prototipo:** `prototipo/zt/storage-admin/mensajes/index.html` (abrir desde un servidor local; ver LEEME.md).
- **Textos:** `TEXTOS-MENSAJES.md`. **Criterios de la HU:** `TRAZABILIDAD-HU-313.md`.

## 1. Modelo de datos

Registro de la tabla de Storage de mensajes parametrizables:

| Campo en pantalla | Campo del registro | Editable | Nota |
|---|---|---|---|
| Identificador (ej. `citas.sin_disponibilidad`) | PartitionKey | No | Se muestra en negrita. *Por confirmar con la analista.* |
| Módulo | RowKey | No | Citas médicas, Autorizaciones, Información clínica, Errores generales, Pagos. *Por confirmar.* |
| Última modificación | Timestamp | No | La asigna el Storage. |
| Mensaje | (columna del texto) | **Sí** | Único campo editable. |

La clave única del registro es **PartitionKey + RowKey** (identificador + módulo). El mismo identificador en otro módulo es válido.

## 2. Comportamiento

### 2.1 Consulta
- Tabla paginada, **6 mensajes por página** (valor del prototipo; confirmar el tamaño real).
- **Buscador** (identificador y texto) y **filtro de módulo** se combinan. Con «Todos los módulos» la búsqueda cruza todos los módulos y cada fila indica su módulo. Los filtros acotan el resultado; no hay filtros por otros campos (*por confirmar*).
- **Filtros activos** visibles como chips (búsqueda y módulo), cada uno con X, más «Limpiar filtros».
- Cambiar el buscador, el módulo o la pestaña vuelve a la página 1. Cambiar de página conserva módulo, filtros y búsqueda.
- **Paginación** (componente `mp-pagination` del Design System, variante compacta): primera, anterior, máximo 5 números en ventana deslizante, siguiente, última; se deshabilitan en los extremos. Texto «Mostrando a–b de n mensajes · Página x de y».
- **Pestañas:** Todos / Con cambios (solo filas con cambios pendientes).

### 2.2 Edición y guardado por lote
Los cambios no se envían al servicio en el momento. Se acumulan y se aplican con **Guardar cambios**:

1. Editar el texto de una fila la marca «Cambios sin guardar». Se puede ver el original y restaurarlo.
2. Eliminar una fila (con confirmación M03) la deja «Pendiente de eliminación», con opción de deshacer.
3. Crear un mensaje (panel «Nuevo mensaje») agrega una fila «Mensaje nuevo sin guardar», que se puede quitar.
4. **Guardar cambios** envía todo: éxito → toast y estado «Cambios guardados»; error → banner B01 y la fila con su error, los cambios se conservan; parcial → banner B03 (PROPUESTO).
5. **Descartar todo** (con confirmación M01) vuelve al último guardado.
6. Cada mensaje guardado, creado, editado o eliminado, **registra una entrada en el log storage** (HU-316): usuario (Entra ID y correo), fecha y hora, tabla, módulo, PartitionKey y RowKey, acción y valor anterior/nuevo. El prototipo no lo muestra.

### 2.3 Validaciones
| Regla | Dónde | Mensaje |
|---|---|---|
| Identificador, módulo y mensaje obligatorios | Alta | Ver `TEXTOS-MENSAJES.md` §2 |
| Mensaje obligatorio | Edición de una fila (al guardar) | Ingresa el mensaje. |
| Clave duplicada (identificador + módulo) | Alta | Ya existe un mensaje con este identificador en este módulo. |
| Límite de caracteres | Pendiente: no definido (Figma V06) | Has alcanzado el límite de caracteres permitido. |
| Variables dinámicas obligatorias | Pendiente: no definido (Figma V07, PROPUESTO) | El mensaje debe incluir las variables requeridas. |

Los errores van **debajo del campo, con texto e icono** (no solo color) y asociados con `aria-describedby` / `aria-invalid`. Con errores no se guarda, aparece el banner B05 y el foco va al primer campo inválido. La validación de claves duplicadas debe repetirse en el servicio (csstorage).

### 2.4 Salida con cambios sin guardar
- Si hay cambios en la tabla: modal M02 al cambiar de opción de menú, usar un enlace o cerrar sesión (Continuar editando / Guardar y salir / Salir sin guardar). El navegador también avisa al cerrar la pestaña.
- Si solo hay un formulario de alta con datos sin agregar: M02b (sin «Guardar y salir»). «Cancelar» del formulario con datos avisa (M02c); sin datos cierra sin aviso.
- «Salir sin guardar» no guarda ni registra nada.

### 2.5 Permisos (depende de la HU-311)
- Con solo «Consultar mensajes» (solo lectura): se ven los mensajes y el buscador. **No se muestran** «Nuevo mensaje», eliminar ni la barra de guardado; el campo de mensaje es de solo lectura; solo se puede copiar el identificador. El servicio también rechaza la acción.
- El prototipo se activa con `?escenario=P16`.

### 2.6 Errores del servicio
Banner B01 / E05 con «Reintentar»; se conserva lo diligenciado. Sin conexión: B02. Conflicto de edición, sesión expirada y permisos cambiados (M04–M06) están en Figma como PROPUESTO.

## 3. Componentes del Design System usados

Botones `mp-btn` (primario, secundario, terciario), campos `mp-input-field` y `mp-select`, pestañas `mp-tab-xl`, alertas `mp-alert`, insignias `mp-badge`, chips `mp-chip--violet`, paginación `mp-pagination--compact`, modal, dropdown y alerta del shell ZT (`zt/shared/components`: `modal.js`, `dropdown.js`, `alert.js`). Iconos de `shared/icons`. No se modifican `core.css` ni `icons.css`.

Estilos propios de la pantalla: `mensajes/css/mensajes.css` (prefijo `.msg-`) y `css/shell.css` (menú lateral a toda la altura del contenido). Comportamiento: `mensajes/js/mensajes.js`.

## 4. Responsive y accesibilidad

- **Breakpoints propios:** filas apiladas < 1024 px; tabla de 3 columnas (Variable / Mensaje / acción) ≥ 1024 px; barra superior en una fila ≥ 1200 px; contenido a todo el ancho ≥ 1600 px (hasta ahí, máximo 1139 px como en Figma). Menú lateral desplegable (icono de tres líneas) en móvil.
- Texto principal de 16 px o más. El módulo y la fecha de cada fila (tamaño `--font-size-md` del DS) y los chips de filtros activos (14 px, como el componente de Figma) son más pequeños.
- Foco visible, navegación por teclado, región `aria-live` para cambios de estado y toasts, nombres accesibles en todos los botones de icono, `aria-busy` en la tabla mientras carga o guarda.
- Respeta `prefers-reduced-motion`. Usa tokens del Design System; los temas Light, Dark y High Contrast no se verificaron en esta pantalla.
- Pendiente: verificar contra las HU de responsive (#188472) y accesibilidad (#188733) y la trazabilidad de navegación / GA4 (#217227).

## 5. Qué es solo del prototipo (no implementar)

- Panel flotante «Escenarios (demo)» (`#msg-demo`), parámetro `?escenario=` y las funciones `runScenario`, `buildDemo` y `SC`.
- Los 30 mensajes de ejemplo y la identidad «Margarita López Arenas» (ficticios).
- Cierre e inicio de sesión simulados; opciones del menú sin pantalla (Parametrizaciones, Historial de cambios, Usuarios, Roles y permisos). «Inicio» (HU-312) y «Logs de módulos» (HU-314) son otras HU y no van en este paquete.
- `PROTECTED` (mensaje «en uso») es un ejemplo: la regla real depende del backend.

## 6. Pendientes y preguntas abiertas

1. ¿PartitionKey = identificador y RowKey = módulo?
2. ¿Qué campos adicionales se pueden filtrar (por ejemplo la fecha de modificación)?
3. Límite de caracteres por mensaje y variables obligatorias por mensaje.
4. ¿Existe la regla «un mensaje en uso no se puede eliminar»? ¿Cómo la informa el servicio?
5. Tamaño de página real de la paginación.
6. Confirmación del guardado por lote por parte de la analista (la HU lo describe operación por operación).
7. Textos finales de los errores de servicio y de clave duplicada (UX writing).
