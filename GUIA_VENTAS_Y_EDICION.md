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

Están escritos en `index.html`: en la línea `<p class="svc-meta">` de cada servicio (tiempo y precio) y en el índice numerado `<ol class="index">` (solo el tiempo). Cambia ambos. El precio mínimo general también aparece en la portada (`$1,500 MXN`).

## 4. Actualizar capturas de los demos

Las imágenes de `img/demos/` son capturas reales de cada demo a 390×780 px (densidad 2×, JPG). Si cambias un demo, toma una nueva captura con el mismo nombre de archivo.

## 5. Publicar cambios

Haz commit y push a `main`. GitHub Pages se actualiza solo en 1 o 2 minutos.

La tarjeta al compartir usa `assets/logo-vldz.jpg` (1376×768). Debe ser un JPEG real: WhatsApp no siempre muestra WebP. Para ver la tarjeta nueva después de cambiar esa imagen, comparte el enlace con un parámetro distinto, por ejemplo `…/portafolio-agencia-digital/?v=2`. WhatsApp guarda en caché la vista previa anterior.

## 6. Cómo prospectar con este enlace

**Idea central:** no vendes "una página web", vendes *que no se pierdan pedidos ni citas*. Deja que el dueño pruebe el demo en su propio celular.

1. **Elige negocios con un problema visible**: taquerías con el menú en una foto de Facebook, barberías que agendan por mensajes, tiendas que mandan fotos una por una.
2. **Manda el enlace directo a la sección que le interesa**: `…/#menu-qr`, `…/#agenda`, `…/#catalogo`, `…/#crm` o `…/#demos`.
3. **Cierre**: pide logo, productos o servicios y precios. Muestra el avance antes de cobrar el resto (por ejemplo 50 % de anticipo y 50 % a la entrega).
4. **Después de la venta**: pide un testimonio y permiso para mostrar su sistema como caso real.
5. **QR del estudio**: genera un QR de este enlace y ponlo en tarjetas o stickers.
