// Utilidades seguras: todo el texto dinámico entra por textContent / createTextNode.
// NUNCA se usa innerHTML, así que el contenido de la configuración o del usuario
// no puede inyectar HTML ni scripts (anti-XSS).

const SVG_NS = "http://www.w3.org/2000/svg";

/** Convierte una URL en una cadena segura (solo http/https) o "" si no es válida. */
export function safeUrl(value, { allowMailto = false } = {}) {
  if (typeof value !== "string") return "";
  const v = value.trim();
  if (!v || /^pr[oó]ximamente$/i.test(v)) return "";
  try {
    const u = new URL(v, location.href);
    const ok = u.protocol === "https:" || u.protocol === "http:" || (allowMailto && u.protocol === "mailto:");
    return ok ? u.href : "";
  } catch {
    return "";
  }
}

/** Limpia texto libre: quita caracteres de control, colapsa espacios y limita longitud. */
export function cleanText(value, max = 200, { multiline = false } = {}) {
  let s = String(value ?? "");
  // eslint-disable-next-line no-control-regex
  s = s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F​-‏‪-‮]/g, "");
  s = multiline ? s.replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n") : s.replace(/\s+/g, " ");
  return s.trim().slice(0, max);
}

/** Valida un número de WhatsApp (solo dígitos, 10–15). Devuelve dígitos o "". */
export function cleanPhone(value) {
  const d = String(value ?? "").replace(/\D/g, "");
  return d.length >= 10 && d.length <= 15 ? d : "";
}

export const mxn = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: "MXN",
  maximumFractionDigits: 0,
});

export function waLink(phone, text) {
  const p = cleanPhone(phone);
  return `https://wa.me/${p}?text=${encodeURIComponent(text)}`;
}

/** Crea elementos DOM de forma segura. Atributos on* como funciones; href/src validados. */
export function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === null || v === undefined || v === false) continue;
    if (k === "class") el.className = v;
    else if (k === "text") el.textContent = v;
    else if (k.startsWith("on") && typeof v === "function") el.addEventListener(k.slice(2), v);
    else if (k.startsWith("on")) continue; // jamás atributos on* como cadena
    else if (k === "href") {
      const safe = safeUrl(v, { allowMailto: true });
      if (safe) el.setAttribute("href", safe);
    } else if (k === "dataset") Object.assign(el.dataset, v);
    else el.setAttribute(k, v === true ? "" : String(v));
  }
  append(el, children);
  return el;
}

function append(el, children) {
  for (const c of children.flat(Infinity)) {
    if (c === null || c === undefined || c === false) continue;
    el.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
}

export function clear(el) {
  while (el.firstChild) el.removeChild(el.firstChild);
}

/* ---- Iconos (trazos tipo Feather, dibujados con createElementNS) ---- */
const ICONS = {
  whatsapp: ["M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.4A8.5 8.5 0 1 1 21 11.5z"],
  check: ["M20 6 9 17l-5-5"],
  arrow: ["M5 12h14", "M12 5l7 7-7 7"],
  x: ["M18 6 6 18", "M6 6l12 12"],
  clock: ["M12 6v6l4 2", { c: [12, 12, 10] }],
  mail: ["M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z", "m22 6-10 7L2 6"],
  pin: ["M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z", { c: [12, 10, 3] }],
  calendar: ["M16 2v4", "M8 2v4", "M3 10h18", { r: [3, 4, 18, 18, 2] }],
  qr: ["M14 14h3v3h-3z", "M20 14v3", "M14 20h3", "M20 20h1", { r: [3, 3, 7, 7, 1] }, { r: [14, 3, 7, 7, 1] }, { r: [3, 14, 7, 7, 1] }],
  bag: ["M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z", "M3 6h18", "M16 10a4 4 0 0 1-8 0"],
  layout: ["M3 9h18", "M9 21V9", { r: [3, 3, 18, 18, 2] }],
  github: [
    "M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22",
  ],
  code: ["m16 18 6-6-6-6", "m8 6-6 6 6 6"],
  terminal: ["m4 17 6-6-6-6", "M12 19h8"],
  database: ["M21 12c0 1.66-4 3-9 3s-9-1.34-9-3", "M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5", { e: [12, 5, 9, 3] }],
  server: ["M6 6h.01", "M6 18h.01", { r: [2, 2, 20, 8, 2] }, { r: [2, 14, 20, 8, 2] }],
  wrench: ["M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"],
  gamepad: ["M6 12h4", "M8 10v4", "M15 13h.01", "M18 11h.01", { r: [2, 6, 20, 12, 4] }],
  external: ["M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", "M15 3h6v6", "M10 14 21 3"],
  moon: ["M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"],
  spark: ["M12 2v4", "M12 18v4", "M4.9 4.9l2.8 2.8", "M16.3 16.3l2.8 2.8", "M2 12h4", "M18 12h4", "M4.9 19.1l2.8-2.8", "M16.3 7.7l2.8-2.8"],
  plus: ["M12 5v14", "M5 12h14"],
  minus: ["M5 12h14"],
};

export function icon(name, { size = 20, cls = "icon" } = {}) {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("width", size);
  svg.setAttribute("height", size);
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  svg.setAttribute("class", cls);
  for (const part of ICONS[name] || []) {
    if (typeof part === "string") {
      const p = document.createElementNS(SVG_NS, "path");
      p.setAttribute("d", part);
      svg.append(p);
    } else if (part.c) {
      const c = document.createElementNS(SVG_NS, "circle");
      c.setAttribute("cx", part.c[0]);
      c.setAttribute("cy", part.c[1]);
      c.setAttribute("r", part.c[2]);
      svg.append(c);
    } else if (part.r) {
      const r = document.createElementNS(SVG_NS, "rect");
      ["x", "y", "width", "height", "rx"].forEach((a, i) => r.setAttribute(a, part.r[i]));
      svg.append(r);
    } else if (part.e) {
      const e = document.createElementNS(SVG_NS, "ellipse");
      ["cx", "cy", "rx", "ry"].forEach((a, i) => e.setAttribute(a, part.e[i]));
      svg.append(e);
    }
  }
  return svg;
}
