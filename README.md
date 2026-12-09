# Vldz Estudio · Portafolio comercial

Sitio de Bruno Valdez para vender sistemas web a negocios locales: menú QR con pedidos, agenda de citas, catálogo con carrito, mini CRM y página a medida. Precios de lanzamiento desde $300 MXN + $50 MXN/mes, sin plazos forzosos.

HTML, CSS y JavaScript sin dependencias ni build. Se publica en GitHub Pages:
**https://pato6676.github.io/portafolio-agencia-digital/**

## Estructura

```
index.html          Todo el contenido del sitio (textos, precios, enlaces)
css/styles.css      Estilos (mobile-first; colores en :root)
js/site.js          Mensajes de WhatsApp por botón, selector de soluciones y menú interactivo de la portada
img/demos/          Capturas de referencia de cada demo (no se muestran en la página)
assets/             Identidad de Vldz Estudio:
                      logo-vldz.jpg             logo original (JPEG real; tarjeta al compartir)
                      logo-vldz-original.webp   archivo original recibido (WebP)
                      logo-vldz.svg             logo completo en vector, fondo transparente
                      logo-vldz-horizontal.svg  versión horizontal (encabezado y pie)
                      logo-vldz-monograma.svg   monograma V (favicon)
icons/              Favicon PNG e íconos de la app
manifest.json
GUIA_VENTAS_Y_EDICION.md
```

## Demos enlazados

| Sistema | Repositorio | URL |
|---|---|---|
| Menú QR | `menu-qr-pedidos` | https://pato6676.github.io/menu-qr-pedidos/ |
| Agenda | `agenda-citas-whatsapp` | https://pato6676.github.io/agenda-citas-whatsapp/ |
| Catálogo | `catalogo-whatsapp-ventas` | https://pato6676.github.io/catalogo-whatsapp-ventas/ |
| Mini CRM | `crm-ventas-soluciones` | https://pato6676.github.io/crm-ventas-soluciones/ |

## Probar en local

```bash
python -m http.server 8000
```

Abre http://localhost:8000. Revisa a 360 px de ancho en las herramientas de desarrollo del navegador.

Consulta [GUIA_VENTAS_Y_EDICION.md](GUIA_VENTAS_Y_EDICION.md) para editar textos, precios y número.
