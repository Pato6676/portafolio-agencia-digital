# Guía de ventas y edición

## 1. Datos que debes cambiar primero

Abre `config-estudio.js` y edita:

| Campo | Qué poner |
|---|---|
| `whatsapp` | Tu número solo con dígitos y lada: `528112345678` (52 + 10 dígitos, sin `+`). |
| `correo` | Tu correo de contacto. |
| `desarrollador.nombre` | Tu nombre profesional. |
| `github` | URL de tu perfil de GitHub. |
| `disponibilidad` | `activa: false` oculta el aviso; o cambia el `texto`. |
| `marca.nombre` | Nombre comercial (se actualiza en todo el sitio). |

> Los textos son texto plano: no escribas etiquetas HTML, no se interpretan.

## 2. Pegar los enlaces reales de tus demos

Cuando publiques una demo (por ejemplo en GitHub Pages: `https://tuusuario.github.io/demo-menu-qr/`):

1. Busca la solución en `soluciones` (por `id`, ej. `"menu-qr"`).
2. Pega la URL en `demoUrl`:
   ```js
   demoUrl: "https://tuusuario.github.io/demo-menu-qr/",
   ```
3. Guarda. La tarjeta pasa sola de **"Próximamente en vivo"** a **"● En vivo"** y aparece el botón **Abrir demo**. La vista previa interactiva sigue disponible.

Si dejas `demoUrl: ""` o `"Próximamente"`, no se genera ningún enlace (cero 404).
Lo mismo aplica a `repo` y `demo` de cada proyecto técnico.

## 3. Ajustar precios y cotizador

- **Precio base y tiempo** de cada sistema: `precioDesde` y `entregaDias: [min, max]`.
- **Reglas del cotizador** (`cotizador`): elementos incluidos, precio por bloque adicional, extras (`precio` fijo o `precioPorItem` con `minimo`) y multiplicadores de urgencia.
- El mensaje de WhatsApp del cotizador se genera solo con el desglose.

## 4. Agregar un proyecto técnico

Copia un objeto de `proyectos` y cambia `titulo`, `tags` (son los filtros), `stack`, `problema`, `arquitectura`, `logros`, `repo` y `demo`. Los filtros se crean automáticamente desde los `tags`. Los proyectos incluidos son **ejemplos**: reemplázalos por los reales y evita afirmar métricas que no puedas demostrar.

## 5. Publicar cambios

1. Haz commit y push a `main` (GitHub Pages se actualiza solo en 1–2 minutos).
2. **Sube `VERSION` en `sw.js`** (`"ed-v1"` → `"ed-v2"`). Así los visitantes que ya instalaron la PWA reciben los cambios en vez de ver la versión guardada.
3. Si cambias o agregas archivos `.js`/`.css`, agrégalos a la lista `ASSETS` de `sw.js`.

## 6. Cómo prospectar con este enlace

**Idea central:** no vendes "una página web", vendes *más pedidos/citas por WhatsApp sin mensualidades*. Deja que el negocio *pruebe* la vista previa en su propio celular.

1. **Elige negocios con dolor visible**: taquerías con menú en papel o en foto de Facebook, barberías que agendan por mensajes, tiendas que mandan fotos una por una.
2. **Primer contacto (WhatsApp o en persona)**, corto y con la demo:
   > Hola, soy [Nombre], desarrollo sistemas para negocios de Guadalupe/Monterrey. Armé una demo de menú con QR donde tus clientes piden y te llega el pedido ordenado a WhatsApp, sin mensualidades. Mírala aquí: [enlace]. ¿Te la preparo con tu logo y precios sin compromiso?
3. **Comparte el enlace directo a la sección** que le interesa: `…/#demos` o `…/#cotizador`. Se ve con título y resumen profesionales en WhatsApp, Facebook y LinkedIn.
4. **Haz que usen el cotizador**: les da un número claro y te llega el mensaje con todos los datos.
5. **Cierre**: pide logo, productos/servicios y precios; entrega en 24–72 h; muéstrales el avance antes de cobrar el resto (ej. 50% anticipo / 50% entrega).
6. **Después de la venta**: pide un testimonio y permiso para usar su sistema como demo real; reemplaza el `demoUrl` de ejemplo con el caso real.
7. **QR del propio estudio**: genera un QR del enlace de este sitio y ponlo en tarjetas, stickers o historias.

## 7. Probar antes de publicar

```bash
python3 -m http.server 8000   # abre http://localhost:8000
```

Revisa en el celular (o con las herramientas de desarrollo del navegador): carga sin errores en consola, cotizador, vistas previas, cambio de tema y botones de WhatsApp (que abran con el mensaje prellenado).
