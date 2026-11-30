/**
 * ============================================================================
 *  config-estudio.js — ÚNICO archivo que necesitas editar para actualizar el sitio
 * ============================================================================
 *  Todo el contenido (textos, precios, demos, proyectos) sale de aquí.
 *  No necesitas tocar HTML ni CSS. Reglas rápidas:
 *   - Los textos son texto plano (el sitio los escapa; no se interpreta HTML).
 *   - Precios en MXN, números sin símbolos (1800, no "$1,800").
 *   - WhatsApp: solo dígitos con lada de país. México = 52 + 10 dígitos.
 *       Ej.: "528112345678".  (Sin +, espacios ni guiones.)
 *   - demoUrl / repo: pega la URL completa (https://...). Si lo dejas vacío ""
 *     o escribes "Próximamente", la tarjeta muestra una vista previa interactiva
 *     y un badge elegante, sin enlaces rotos.
 *   - Después de editar, sube la versión de caché en sw.js (ver GUIA_VENTAS_Y_EDICION.md).
 * ============================================================================
 */

export const CONFIG = {
  /* ---------------------------------------------------------------------- */
  /* 1. IDENTIDAD Y CONTACTO                                                 */
  /* ---------------------------------------------------------------------- */
  marca: {
    nombre: "Estudio Digital MTY",
    eslogan: "Sistemas web listos para vender por WhatsApp",
  },
  desarrollador: {
    nombre: "Tu Nombre Apellido", // ← CAMBIAR
    titulo: "Ingeniero en Desarrollo de Software · Sistemas y Automatización",
    bio:
      "Diseño y construyo sistemas web rápidos, ligeros y fáciles de mantener. " +
      "Combino desarrollo frontend modular, bases de datos, automatización con Python " +
      "y soporte técnico para que los negocios locales vendan más sin depender de rentas mensuales.",
  },
  ubicacion: "Monterrey / Guadalupe, Nuevo León, México",
  correo: "contacto@ejemplo.com", // ← CAMBIAR
  whatsapp: "528100000000", // ← CAMBIAR (52 + 10 dígitos, sin +)
  github: "https://github.com/pato6676",
  disponibilidad: {
    activa: true,
    texto: "Aceptando 3 proyectos nuevos este mes",
  },
  // URL pública del sitio (para Open Graph / compartir). Actualiza si usas dominio propio.
  urlSitio: "https://pato6676.github.io/portafolio-agencia-digital/",

  /* ---------------------------------------------------------------------- */
  /* 2. SOLUCIONES COMERCIALES (lo que vendes a negocios)                    */
  /*    tipo: "menu" | "citas" | "catalogo" | "landing"  (define la vista    */
  /*    previa interactiva y los textos del cotizador)                       */
  /* ---------------------------------------------------------------------- */
  soluciones: [
    {
      id: "menu-qr",
      tipo: "menu",
      icono: "qr",
      nombre: "Menú Digital con QR y Pedido por WhatsApp",
      idealPara: "Restaurantes, taquerías, pizzerías y cafeterías",
      problema:
        "Menús de papel que se desgastan, precios que cambian y pedidos por llamada que se pierden o se confunden.",
      beneficio:
        "Tus clientes escanean el QR, arman su pedido y te llega ordenado a WhatsApp, listo para preparar.",
      incluye: [
        "Diseño adaptado a celular con tu logo y colores",
        "Carga de tus productos, precios y fotos",
        "Código QR listo para imprimir",
        "Pedido armado y enviado a tu WhatsApp",
        "Capacitación rápida para actualizar precios",
      ],
      precioDesde: 1800,
      entregaDias: [2, 3],
      demoUrl: "", // ← pega aquí tu demo en vivo cuando la actives
      muestra: {
        negocio: "Taquería El Regio (ejemplo)",
        categorias: [
          {
            nombre: "Tacos",
            items: [
              { n: "Taco de asada", p: 28 },
              { n: "Taco al pastor", p: 25 },
              { n: "Gringa de res", p: 55 },
            ],
          },
          {
            nombre: "Bebidas",
            items: [
              { n: "Agua de horchata 1L", p: 40 },
              { n: "Refresco 600 ml", p: 25 },
            ],
          },
        ],
      },
    },
    {
      id: "citas-whatsapp",
      tipo: "citas",
      icono: "calendar",
      nombre: "Sistema de Citas y Agenda por WhatsApp",
      idealPara: "Barberías, estéticas, consultorios y talleres",
      problema:
        "Agendar por mensajes toma horas, se empalman las citas y los clientes olvidan su horario.",
      beneficio:
        "El cliente elige servicio, día y hora disponibles y te llega la solicitud completa por WhatsApp.",
      incluye: [
        "Catálogo de servicios con duración y precio",
        "Selector de día y horarios disponibles",
        "Mensaje de cita prellenado a tu WhatsApp",
        "Diseño móvil con tu marca",
        "Capacitación para editar servicios y horarios",
      ],
      precioDesde: 2500,
      entregaDias: [3, 5],
      demoUrl: "",
      muestra: {
        negocio: "Barbería Norte (ejemplo)",
        servicios: [
          { n: "Corte clásico", p: 120, min: 30 },
          { n: "Corte + barba", p: 180, min: 45 },
          { n: "Perfilado de barba", p: 80, min: 20 },
        ],
        horarios: ["10:00", "11:00", "12:00", "13:00", "16:00", "17:00", "18:00"],
        ocupados: ["11:00", "17:00"],
      },
    },
    {
      id: "catalogo-express",
      tipo: "catalogo",
      icono: "bag",
      nombre: "Catálogo Express de Ventas y Apartados",
      idealPara: "Tiendas en redes sociales, ropa, accesorios y emprendedores",
      problema:
        "Mandar fotos y precios uno por uno por Messenger o WhatsApp es lento y se pierden ventas.",
      beneficio:
        "Un solo enlace con todo tu catálogo; el cliente aparta lo que quiere y te llega la lista lista para cobrar.",
      incluye: [
        "Catálogo con fotos, precios y categorías",
        "Botón de apartar / pedir por producto",
        "Lista de apartados enviada a tu WhatsApp",
        "Enlace corto para tus redes y bio de Instagram",
        "Capacitación para agregar o quitar productos",
      ],
      precioDesde: 2200,
      entregaDias: [2, 4],
      demoUrl: "",
      muestra: {
        negocio: "Moda Lupita (ejemplo)",
        productos: [
          { n: "Blusa lino beige", p: 349 },
          { n: "Jeans mom fit", p: 499 },
          { n: "Bolsa crossbody", p: 289 },
          { n: "Aretes dorados", p: 120 },
        ],
      },
    },
    {
      id: "landing-whatsapp",
      tipo: "landing",
      icono: "layout",
      nombre: "Landing Page Comercial + Botón Directo a WhatsApp",
      idealPara: "Servicios locales y profesionistas",
      problema:
        "Sin una página profesional, los clientes dudan, no te encuentran en Google y no saben cómo contactarte.",
      beneficio:
        "Una página clara que presenta tu servicio, genera confianza y lleva al cliente a WhatsApp en un toque.",
      incluye: [
        "Página de una sola vista, rápida y adaptada a celular",
        "Textos de venta enfocados en tu servicio",
        "Botón flotante directo a WhatsApp",
        "Mapa o zona de cobertura y horarios",
        "SEO básico y vista previa al compartir",
      ],
      precioDesde: 1500,
      entregaDias: [2, 3],
      demoUrl: "",
      muestra: {
        negocio: "Plomería Rápida MTY (ejemplo)",
        titular: "Plomero en Guadalupe y Monterrey, hoy mismo",
        subtitulo: "Fugas, destapes e instalaciones con garantía por escrito.",
        beneficios: ["Atención el mismo día", "Presupuesto sin costo", "Garantía de 30 días"],
        cta: "Pedir presupuesto por WhatsApp",
      },
    },
  ],

  /* ---------------------------------------------------------------------- */
  /* 3. COTIZADOR (reglas de precio)                                         */
  /* ---------------------------------------------------------------------- */
  cotizador: {
    itemsIncluidos: 20, // productos/servicios incluidos en el precio base
    bloqueItems: 10, // se cobra por bloques de N productos adicionales
    precioBloque: 120, // MXN por bloque adicional
    maxItems: 300,
    extras: [
      {
        id: "qr",
        nombre: "Diseño de QR imprimible",
        detalle: "Arte listo para imprimir en lona, mesa o tarjeta",
        precio: 350,
        dias: 0,
      },
      {
        id: "carga",
        nombre: "Carga inicial de catálogo completo",
        detalle: "Yo capturo tus productos/servicios y fotos (MXN por cada uno)",
        precioPorItem: 8,
        minimo: 300,
        dias: 1,
      },
      {
        id: "dominio",
        nombre: "Dominio personalizado (.com / .mx)",
        detalle: "Configuración incluida; el dominio anual lo pagas directo al registrador",
        precio: 500,
        dias: 1,
      },
      {
        id: "marca",
        nombre: "Ajustes de marca avanzados",
        detalle: "Paleta, tipografías e íconos a la medida de tu negocio",
        precio: 400,
        dias: 1,
      },
    ],
    urgencias: [
      { id: "normal", nombre: "Normal", detalle: "Según calendario", multiplicador: 1, fijo: null },
      { id: "rapida", nombre: "Rápida", detalle: "Prioridad ~48 h", multiplicador: 1.2, fijo: "≈ 48 horas" },
      { id: "express", nombre: "Express", detalle: "Prioridad ~24 h", multiplicador: 1.4, fijo: "≈ 24 horas" },
    ],
    nota:
      "Estimado informativo. El precio final se confirma por WhatsApp tras revisar tu caso. Sin rentas mensuales obligatorias.",
  },

  /* ---------------------------------------------------------------------- */
  /* 4. HABILIDADES Y PROYECTOS TÉCNICOS (portafolio)                        */
  /* ---------------------------------------------------------------------- */
  habilidades: [
    { icono: "code", nombre: "Frontend modular", detalle: "HTML5, CSS3 y JavaScript vanilla con módulos ES, PWA y accesibilidad." },
    { icono: "terminal", nombre: "Python y automatización", detalle: "Scripts, ETL ligero, reportes y automatización de tareas repetitivas." },
    { icono: "database", nombre: "SQL / PostgreSQL", detalle: "Modelado relacional, consultas, índices y migraciones." },
    { icono: "server", nombre: "Linux y Windows", detalle: "Administración básica, shell scripting, redes y despliegue." },
    { icono: "wrench", nombre: "Soporte técnico y sistemas", detalle: "Diagnóstico, mantenimiento y documentación clara para usuarios no técnicos." },
    { icono: "gamepad", nombre: "Luau / Roblox", detalle: "Lógica de juego, sistemas cliente-servidor, datos persistentes y UI." },
  ],

  // Campos: tags (filtro), stack, problema, arquitectura, logros, repo (URL o ""), demo (URL o "")
  // Los proyectos de ejemplo son plantillas: reemplázalos con tus proyectos reales.
  proyectos: [
    {
      id: "menu-qr-modular",
      icono: "code",
      titulo: "Plataforma de menús QR (frontend modular)",
      tags: ["Frontend", "JavaScript"],
      stack: ["HTML5", "CSS3", "JavaScript ES Modules", "PWA"],
      problema:
        "Negocios pequeños necesitan actualizar precios sin pagar mensualidades ni depender de un CMS pesado.",
      arquitectura:
        "App estática con datos en un único archivo de configuración, módulos de render seguros (sin innerHTML) y Service Worker para uso sin conexión.",
      logros: [
        "Carga casi instantánea: sin frameworks ni dependencias",
        "Pedido estructurado enviado por WhatsApp",
        "Despliegue gratuito en GitHub Pages",
      ],
      repo: "",
      demo: "",
    },
    {
      id: "citas-sql",
      icono: "database",
      titulo: "Motor de citas con modelo relacional",
      tags: ["SQL", "Python"],
      stack: ["PostgreSQL", "Python", "SQL"],
      problema:
        "Evitar empalmes de citas y consultar la ocupación por servicio, empleado y horario.",
      arquitectura:
        "Esquema normalizado (clientes, servicios, citas, horarios) con restricciones y consultas parametrizadas para evitar inyección SQL.",
      logros: [
        "Restricciones que impiden citas empalmadas",
        "Consultas de ocupación con índices compuestos",
        "Scripts de respaldo y restauración",
      ],
      repo: "",
      demo: "",
    },
    {
      id: "automatizacion-reportes",
      icono: "terminal",
      titulo: "Automatización de reportes con Python",
      tags: ["Python", "Automatización"],
      stack: ["Python", "CSV/Excel", "Cron / Task Scheduler"],
      problema:
        "Reportes semanales manuales que consumen horas y producen errores de captura.",
      arquitectura:
        "Pipeline simple: lectura → validación → transformación → reporte, ejecutado de forma programada con bitácora.",
      logros: [
        "Reducción de trabajo manual repetitivo",
        "Validación de datos con mensajes claros",
        "Documentación de uso para personal no técnico",
      ],
      repo: "",
      demo: "",
    },
    {
      id: "roblox-luau",
      icono: "gamepad",
      titulo: "Sistema de juego en Roblox (Luau)",
      tags: ["Luau", "Videojuegos"],
      stack: ["Luau", "Roblox Studio", "DataStore"],
      problema:
        "Estructurar la lógica del juego de forma mantenible y segura entre cliente y servidor.",
      arquitectura:
        "Servicios modulares en servidor con validación de RemoteEvents, datos persistentes con DataStore y UI desacoplada.",
      logros: [
        "Validación en servidor de toda acción del cliente",
        "Guardado de progreso con reintentos",
        "Código organizado por módulos reutilizables",
      ],
      repo: "",
      demo: "",
    },
    {
      id: "soporte-sistemas",
      icono: "server",
      titulo: "Estandarización de equipos y soporte",
      tags: ["Sistemas", "Linux"],
      stack: ["Linux", "Windows", "Bash", "PowerShell"],
      problema:
        "Equipos configurados de forma distinta generan fallas y tiempos de atención largos.",
      arquitectura:
        "Scripts de configuración repetible y guías paso a paso para diagnóstico y mantenimiento preventivo.",
      logros: [
        "Configuración repetible mediante scripts",
        "Guías de solución para incidencias comunes",
        "Menos tiempo de atención por incidente",
      ],
      repo: "",
      demo: "",
    },
  ],

  /* ---------------------------------------------------------------------- */
  /* 5. PROCESO Y FAQ                                                        */
  /* ---------------------------------------------------------------------- */
  proceso: [
    { titulo: "Eliges tu demo y mandas tus datos", texto: "Escoges el sistema que se parece a tu negocio y me envías logo, productos o servicios y precios por WhatsApp." },
    { titulo: "Lo personalizo en 24–72 h", texto: "Lo configuro con tu logo, colores y catálogo. Te muestro el avance para que lo apruebes." },
    { titulo: "Recibes tu enlace y QR listos", texto: "Te entrego el enlace y el QR para compartir en WhatsApp, redes o impreso. Listo para vender." },
  ],
  faq: [
    {
      p: "¿Tengo que pagar mensualidades caras?",
      r: "No. Es un pago único por el sistema. Solo pagas, si lo quieres, el dominio propio (opcional, anual) directo al registrador. El hospedaje puede ser gratuito.",
    },
    {
      p: "¿Funciona en cualquier celular?",
      r: "Sí. Está pensado primero para celular y también funciona en tablet y computadora, sin instalar nada. Solo abres el enlace o escaneas el QR.",
    },
    {
      p: "¿Cómo se actualizan los precios?",
      r: "Te capacito para cambiar precios y productos tú mismo en un archivo sencillo, o me mandas el cambio por WhatsApp y lo actualizo por una tarifa pequeña.",
    },
    {
      p: "¿Cuánto tarda en estar listo?",
      r: "Entre 24 y 72 horas en la mayoría de los casos, una vez que recibo logo, productos y precios. Hay opción de entrega prioritaria.",
    },
    {
      p: "¿Cómo me llegan los pedidos o citas?",
      r: "Directo a tu WhatsApp, con el mensaje ya ordenado: qué pidió, cantidad, total y datos de contacto. Sin plataformas intermediarias ni comisiones.",
    },
    {
      p: "¿Qué pasa si necesito cambios después?",
      r: "Incluyo una ronda de ajustes en la entrega. Después, cambios menores son rápidos y a precio accesible; sin contratos forzosos.",
    },
  ],
};
