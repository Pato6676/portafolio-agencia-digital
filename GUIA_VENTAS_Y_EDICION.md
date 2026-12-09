# Guía de ventas y edición

## 1. Cambiar número de WhatsApp

El número (`528123773646`, 52 + 10 dígitos, sin `+`) aparece en dos lugares:

1. `js/site.js` → constante `WHATSAPP` (arma los mensajes prellenados).
2. `index.html` → busca `528123773646` y reemplaza todas las apariciones (es el respaldo si el JavaScript no carga) y el número visible `81 2377 3646` en la sección de contacto.

## 2. Cambiar el mensaje de un botón

Cada botón de WhatsApp tiene un atributo `data-wa` con el texto que se envía:

```html
<a class="btn btn-wa" href="https://wa.me/528123773646"
   data-wa="Hola Bruno, vi tu portafolio y me interesa el Menú QR...">
```

Edita solo el texto entre comillas.

## 3. Precios y tiempos de entrega

Los precios de lanzamiento aparecen en `index.html` en tres lugares. Si cambias uno, cambia los tres:

1. **Tarjeta de cada servicio**: bloque `<div class="price">` (pago inicial y mensualidad) y línea `<p class="svc-time">` (tiempo de entrega). El mensaje de WhatsApp (`data-wa`) de cada tarjeta también menciona el precio.
2. **Tabla de precios**: sección `id="precios"` (`<table class="ptable">`) y la tarjeta de mantenimiento de $50 MXN/mes.
3. **Portada y franja de beneficios**: "Desde $300 MXN" en `hero-price`, en `perks` y en la barra inferior del celular (`mbar`). También en las etiquetas `<meta>` de la cabecera.

## 4. Vistas previas y selector de soluciones

- Las vistas previas de cada tarjeta (`<div class="pv">`) y el teléfono de la portada son HTML y CSS, no imágenes: los textos (nombres de negocios, platillos, precios de ejemplo) se editan directo en `index.html`.
- Los platillos del teléfono de la portada se definen con `data-name`, `data-price` y `data-qty` en cada `<li>` de `id="hero-menu"`. `js/site.js` recalcula el total y el mensaje de WhatsApp de ejemplo.
- Las pestañas del selector usan `data-filter`, y cada tarjeta `data-cat` (`pedidos`, `citas`, `catalogo`, `clientes`, `medida`).
- Las capturas de `img/demos/` ya no se muestran en la página; se conservan como referencia.

## 4b. Animaciones

- Están en `css/anim.css` y `js/anim.js`. Si `js/anim.js` no carga, la página se ve completa pero quieta.
- El guion de cada vista previa (qué toca el dedo, qué se escribe, cuánto dura cada paso) está en `js/anim.js`, en el objeto `flows`.
- En `index.html`, la línea `window.VLDZ_FORCE_ANIM = true;` hace que las animaciones se vean aunque el celular o la computadora tenga activado "reducir movimiento". Bórrala si prefieres que esas personas vean la página quieta.

## 5. Publicar cambios

Si cambias `css/styles.css` o `js/site.js`, sube también el número `?v=` en las líneas que los cargan en `index.html` (por ejemplo `?v=20261209b` → `?v=20261210`). Así los navegadores descargan la versión nueva en lugar de usar la guardada.

Haz commit y push a `main`. GitHub Pages se actualiza solo en 1 o 2 minutos.

La tarjeta al compartir usa `assets/logo-vldz.jpg` (1376×768). Debe ser un JPEG real: WhatsApp no siempre muestra WebP. Para ver la tarjeta nueva después de cambiar esa imagen, comparte el enlace con un parámetro distinto, por ejemplo `…/portafolio-agencia-digital/?v=2`. WhatsApp guarda en caché la vista previa anterior.

## 6. Cómo prospectar con este enlace

**Idea central:** no vendes "una página web", vendes *que no se pierdan pedidos ni citas*. Deja que el dueño pruebe el demo en su propio celular.

1. **Elige negocios con un problema visible**: taquerías con el menú en una foto de Facebook, barberías que agendan por mensajes, tiendas que mandan fotos una por una.
2. **Manda el enlace directo a la sección que le interesa**: `…/#menu-qr`, `…/#agenda`, `…/#catalogo`, `…/#crm`, `…/#a-medida` o `…/#precios`.
3. **Cierre**: pide logo, productos o servicios y precios. Muestra el avance antes de cobrar el resto (por ejemplo 50 % de anticipo y 50 % a la entrega).
4. **Después de la venta**: pide un testimonio y permiso para mostrar su sistema como caso real.
5. **QR del estudio**: genera un QR de este enlace y ponlo en tarjetas o stickers.
