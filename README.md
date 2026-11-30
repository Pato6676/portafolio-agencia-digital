# Estudio Digital & Portafolio Comercial

Aplicación web **estática** (HTML5, CSS3 y JavaScript vanilla con módulos ES) con doble propósito:

1. **Página comercial** para vender sistemas web llave en mano a negocios locales (menú QR, citas por WhatsApp, catálogo de ventas y landing pages) y cerrar prospectos por WhatsApp.
2. **Portafolio técnico** de Ingeniería en Desarrollo de Software (frontend modular, Python, SQL/PostgreSQL, Linux/Windows, soporte, Luau/Roblox).

Sin frameworks, sin dependencias, sin build. Compatible con GitHub Pages, instalable como PWA y adaptable a celular, iPad y escritorio.

## Características

- **Todo editable en `config-estudio.js`**: marca, contacto, WhatsApp, soluciones, precios, demos, proyectos, proceso y FAQ.
- **Demos sin enlaces rotos**: si `demoUrl` está vacío o dice "Próximamente", la tarjeta muestra un badge y una **vista previa interactiva** (simula el menú, la agenda, el catálogo o la landing y muestra el mensaje que llegaría a WhatsApp).
- **Cotizador en 30 segundos**: sistema, cantidad, extras y urgencia → estimado en MXN, tiempo de entrega y botón que abre `wa.me` con el desglose.
- **3 temas** (Oscuro Ejecutivo, Claro Minimalista, Esmeralda Tech) guardados en `localStorage`.
- **PWA**: `manifest.json` + `sw.js` (carga rápida y uso sin conexión).
- **SEO / compartir**: meta descripción, Open Graph y Twitter Card (`icons/og-image.png`).
- **Seguridad**: render con `textContent` (nunca `innerHTML`), URLs validadas (solo http/https), entradas limpiadas y validadas, `rel="noopener noreferrer"` en enlaces externos. No se expone información privada más allá de lo que pongas en la configuración.
- **Accesibilidad**: navegación por teclado, `aria-*`, foco visible, objetivos táctiles ≥ 44 px, respeta `prefers-reduced-motion`.

## Estructura

```
index.html            Página y metadatos (SEO/OG/PWA)
config-estudio.js     ← ÚNICO archivo de datos editable
css/styles.css        Temas y estilos
js/main.js            Arranque
js/render.js          Secciones (soluciones, demos, proyectos, FAQ)
js/quote.js           Cotizador
js/preview.js         Vistas previas interactivas
js/contact.js         Formulario de contacto
js/theme.js           Selector de tema
js/util.js            Helpers seguros (h(), safeUrl, cleanText, iconos)
manifest.json, sw.js  PWA
icons/                Iconos y imagen Open Graph
GUIA_VENTAS_Y_EDICION.md
```

## Uso local

Los módulos ES y el Service Worker requieren `http://` (no abren con doble clic):

```bash
python3 -m http.server 8000
```

Abre <http://localhost:8000>.

## Publicar en GitHub Pages

1. En el repositorio: **Settings → Pages**.
2. *Source*: **Deploy from a branch** → rama `main`, carpeta `/ (root)`.
3. Tu sitio quedará en `https://<usuario>.github.io/<repositorio>/`. Si cambia, actualiza `urlSitio` en la configuración y las URL de `og:url`, `og:image` y `canonical` en `index.html`.

## Antes de publicar (checklist)

- [ ] Cambia `whatsapp`, `correo`, `desarrollador.nombre` en `config-estudio.js`.
- [ ] Ajusta precios y tiempos reales.
- [ ] Reemplaza los proyectos de ejemplo por los tuyos.
- [ ] Sube `VERSION` en `sw.js` cada vez que publiques cambios (ver guía).

Consulta **[GUIA_VENTAS_Y_EDICION.md](GUIA_VENTAS_Y_EDICION.md)** para editar y prospectar.
