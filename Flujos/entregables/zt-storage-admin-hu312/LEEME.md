# Entrega del diseño HU-312 · Admin Storage - Módulo y navegación de administración - ZT
Paquete para el equipo de desarrollo: prototipo HTML/CSS/JS del **Home de Administración de Storage** y de la navegación del módulo (menú lateral), con la documentación para implementarlos. Es una referencia de UX, no código productivo.
## Alcance
- **Incluido (HU-312):** Home del módulo (`storage-admin/index.html`) y navegación (menú lateral y enlaces de las cards).
- **Mensajes (HU-313):** se incluye la pantalla solo para poder navegar Home → Mensajes. Su entrega, textos y especificación están en `zt-storage-admin-hu313.zip`.
- **Logs de módulos (HU-314):** **no está en este paquete.** El enlace «Logs de módulos» (card Monitoreo y menú lateral) apunta a `storage-admin/logs/index.html` y aquí dará 404; es esperado.
- Las demás opciones (Parametrizaciones, Historial de cambios, Usuarios, Roles y permisos) son de fases posteriores: el prototipo muestra un aviso, no navega.
## Contenido
```
zt-storage-admin-hu312/
├── LEEME.md
├── docs/
│   ├── ESPECIFICACION-DESARROLLO.md   estructura, cards, enlaces, menú, responsive, tokens y estados
│   ├── TEXTOS-HOME.md                 todos los textos del Home y de la navegación
│   └── TRAZABILIDAD-HU-312.md         trazabilidad HU-312, fuentes y pendientes
└── prototipo/
    ├── shared/                        Design System (core.css, iconos, assets). No editar.
    └── zt/
        ├── shared/                    shell ZT (menú, header, footer, estilos)
        ├── inicio/css/custom.css      estilos del shell ZT que reutiliza el Home
        └── storage-admin/
            ├── index.html             ★ Home (HU-312)
            ├── css/custom.css         ★ estilos propios del Home (cards, enlaces, aviso)
            ├── css/shell.css          menú lateral a toda la altura del contenido
            ├── js/custom.js           ★ comportamiento del prototipo (avisos de pantallas pendientes)
            └── mensajes/              pantalla de la HU-313 (solo para navegar)
```
## Cómo verlo
Hay que servirlo con un servidor local (no abrir con doble clic). Desde la carpeta `prototipo/`:
```bash
python3 -m http.server 4188
```
Abrir http://127.0.0.1:4188/zt/storage-admin/index.html
Las fuentes Roboto se cargan desde Google Fonts; sin conexión se usa la fuente del sistema.
## Diseño
Figma (Home): https://www.figma.com/design/u4bXqFvoAf9re85YN3yfB8/Compensar-ZT---Fase-2?node-id=17572-126705
## Importante
- El usuario del encabezado («Margarita López Arenas», Administrador) y todos los datos son ficticios.
- No hay backend, autenticación ni permisos: el acceso al módulo y los roles son de la HU de seguridad (equipo de desarrollo).
- No modificar `shared/vendor` ni `shared/icons`: son la distribución del Design System.
- Preguntas abiertas: ver `docs/ESPECIFICACION-DESARROLLO.md` §8.
