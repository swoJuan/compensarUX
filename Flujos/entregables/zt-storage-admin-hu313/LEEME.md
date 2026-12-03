# Entrega del flujo para HU 313 · Admin Storage - Administración de mensajes parametrizables - ZT

Paquete para el equipo de desarrollo: prototipo HTML/CSS/JS de la pantalla **Consultar y administrar mensajes** (solo la HU-313) y la documentación para implementarla. Es una referencia de UX, no código productivo.

El Home del módulo (HU-312) y Logs (HU-314) tienen su propia HU y su propia entrega: **no están en este paquete**. En el menú lateral, «Inicio» y «Logs de módulos» apuntan a esas pantallas y aquí darán error 404; es esperado.

## Contenido

```
zt-storage-admin-hu313/
├── LEEME.md
├── docs/
│   ├── ESPECIFICACION-DESARROLLO.md   comportamiento, reglas, componentes y pendientes
│   ├── TEXTOS-MENSAJES.md             todos los textos de la pantalla (labels, toasts, modales, errores)
│   └── TRAZABILIDAD-HU-313.md         los 16 escenarios de la HU frente al diseño
└── prototipo/
    ├── shared/                        Design System (core.css, iconos, assets). No editar.
    └── zt/
        ├── shared/                    shell ZT (menú, estilos, componentes modal / dropdown / alerta)
        ├── inicio/css/custom.css      estilos del shell ZT que reutiliza la pantalla
        └── storage-admin/
            ├── css/shell.css          menú lateral a toda la altura del contenido
            └── mensajes/              ★ pantalla de la HU-313 (index.html, css, js, assets)
```

## Cómo verlo

Hay que servirlo con un servidor local (no abrir con doble clic). Desde la carpeta `prototipo/`:

```bash
python3 -m http.server 4188
```

Abrir http://127.0.0.1:4188/zt/storage-admin/mensajes/index.html

El parámetro `?escenario=P01` … `P18` muestra los estados (con cambios, guardando, error, solo lectura, etc.). También hay un panel «Escenarios (demo)» abajo a la izquierda. Ambos son solo del prototipo.

## Diseño

Figma: https://www.figma.com/design/u4bXqFvoAf9re85YN3yfB8/Compensar-ZT---Fase-2?node-id=17622-157968&m=dev

## Importante

- Los datos (30 mensajes, el usuario «Margarita López Arenas») son ficticios.
- No se conecta a ningún servicio: el backend (csstorage, log storage, permisos de la HU-311) es del equipo de desarrollo.
- No modificar `shared/vendor` ni `shared/icons`: son la distribución del Design System.
- Preguntas abiertas con la analista: ver `docs/ESPECIFICACION-DESARROLLO.md` §6.
