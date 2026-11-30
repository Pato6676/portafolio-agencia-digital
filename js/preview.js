// Vistas previas interactivas (simulan el sistema real dentro de un marco de celular).
// Se usan cuando una demo en vivo aún no tiene enlace, así nunca hay links rotos.
import { h, clear, icon, mxn, waLink, cleanText } from "./util.js";

let dialog;
let lastFocus = null;

export function initPreview() {
  dialog = document.getElementById("preview-dialog");
  if (!dialog) return;
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) closePreview(); // clic en el fondo
  });
  dialog.addEventListener("close", () => lastFocus?.focus?.());
}

export function closePreview() {
  if (dialog?.open) dialog.close();
}

export function openPreview(sol, config) {
  if (!dialog) return;
  lastFocus = document.activeElement;
  const body = dialog.querySelector(".pv-body");
  const title = dialog.querySelector("#pv-title");
  clear(body);
  title.textContent = `Vista previa: ${sol.nombre}`;
  const builders = { menu: buildMenu, citas: buildCitas, catalogo: buildCatalogo, landing: buildLanding };
  const screen = h("div", { class: "pv-screen" });
  (builders[sol.tipo] || buildLanding)(screen, sol.muestra || {}, config);
  body.append(
    h("div", { class: "pv-phone" }, h("div", { class: "pv-notch" }), screen),
    h(
      "div",
      { class: "pv-side" },
      h("p", { class: "pv-hint" }, "Esto es una simulación interactiva con datos de ejemplo. Pruébala como lo haría tu cliente."),
      h("p", { class: "pv-hint" }, "Tu versión llevará tu logo, colores, productos y precios reales."),
      h("a", { class: "btn btn-wa", href: waLink(config.whatsapp, `Hola, vi la vista previa de "${sol.nombre}" y quiero información para mi negocio.`), target: "_blank", rel: "noopener noreferrer" }, icon("whatsapp"), "Quiero este sistema")
    )
  );
  dialog.showModal();
  dialog.querySelector(".pv-close")?.focus();
}

/* Burbuja de WhatsApp con el mensaje que recibiría el negocio */
function bubble(host, text) {
  let b = host.querySelector(".wa-sim");
  if (!b) {
    b = h("div", { class: "wa-sim", role: "status" });
    host.append(b);
  }
  clear(b);
  b.append(h("strong", {}, "Así te llega a WhatsApp:"), h("pre", {}, text));
  b.scrollIntoView({ block: "nearest", behavior: "smooth" });
}

function header(name) {
  return h("div", { class: "app-head" }, h("span", { class: "app-logo" }, cleanText(name, 1).toUpperCase() || "E"), h("span", {}, cleanText(name, 60)));
}

function stepper(qty, onChange) {
  const val = h("span", { class: "qty-val" }, String(qty));
  const mk = (ic, d, label) => h("button", { type: "button", class: "qty-btn", "aria-label": label, onclick: () => { qty = Math.max(0, qty + d); val.textContent = String(qty); onChange(qty); } }, icon(ic, { size: 16 }));
  return h("div", { class: "qty" }, mk("minus", -1, "Quitar uno"), val, mk("plus", 1, "Agregar uno"));
}

/* ---- Menú digital ---- */
function buildMenu(host, m, config) {
  const cart = new Map();
  const total = h("strong", {}, mxn.format(0));
  const send = h("button", { type: "button", class: "btn btn-wa btn-block", disabled: true, onclick: () => {
    const lines = [...cart.entries()].filter(([, v]) => v.q > 0).map(([n, v]) => `• ${v.q} x ${n} — ${mxn.format(v.q * v.p)}`);
    bubble(host, `Nuevo pedido (${m.negocio})\n${lines.join("\n")}\nTotal: ${mxn.format(sum())}\nNombre: Cliente Demo`);
  } }, icon("whatsapp"), "Enviar pedido por WhatsApp");
  const sum = () => [...cart.values()].reduce((a, v) => a + v.q * v.p, 0);
  const refresh = () => { total.textContent = mxn.format(sum()); send.disabled = sum() === 0; };
  host.append(header(m.negocio));
  for (const cat of m.categorias || []) {
    host.append(h("h4", { class: "app-cat" }, cat.nombre));
    for (const it of cat.items) {
      cart.set(it.n, { q: 0, p: it.p });
      host.append(h("div", { class: "app-row" }, h("div", {}, h("div", { class: "app-name" }, it.n), h("div", { class: "app-price" }, mxn.format(it.p))), stepper(0, (q) => { cart.get(it.n).q = q; refresh(); })));
    }
  }
  host.append(h("div", { class: "app-total" }, h("span", {}, "Total"), total), send);
}

/* ---- Agenda de citas ---- */
function buildCitas(host, m, config) {
  const days = Array.from({ length: 5 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() + i + 1); return d; });
  const fmt = new Intl.DateTimeFormat("es-MX", { weekday: "short", day: "numeric", month: "short" });
  const sel = { s: null, d: null, t: null };
  const send = h("button", { type: "button", class: "btn btn-wa btn-block", disabled: true, onclick: () => {
    bubble(host, `Solicitud de cita (${m.negocio})\nServicio: ${sel.s.n} — ${mxn.format(sel.s.p)}\nDía: ${fmt.format(sel.d)}\nHora: ${sel.t}\nNombre: Cliente Demo`);
  } }, icon("whatsapp"), "Solicitar cita por WhatsApp");
  const check = () => { send.disabled = !(sel.s && sel.d && sel.t); };
  const group = (label, items, render, pick) => {
    const wrap = h("div", { class: "chips" });
    items.forEach((it) => {
      const b = render(it);
      b.addEventListener("click", () => {
        wrap.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", "false"));
        b.setAttribute("aria-pressed", "true");
        pick(it);
        check();
      });
      wrap.append(b);
    });
    host.append(h("h4", { class: "app-cat" }, label), wrap);
  };
  host.append(header(m.negocio));
  group("1. Servicio", m.servicios || [], (s) => h("button", { type: "button", class: "chip", "aria-pressed": "false" }, `${s.n} · ${mxn.format(s.p)}`), (s) => (sel.s = s));
  group("2. Día", days, (d) => h("button", { type: "button", class: "chip", "aria-pressed": "false" }, fmt.format(d)), (d) => (sel.d = d));
  group("3. Hora", m.horarios || [], (t) => {
    const busy = (m.ocupados || []).includes(t);
    return h("button", { type: "button", class: "chip", "aria-pressed": "false", disabled: busy, title: busy ? "Ocupado" : null }, busy ? `${t} (ocupado)` : t);
  }, (t) => (sel.t = t));
  host.append(send);
}

/* ---- Catálogo / apartados ---- */
function buildCatalogo(host, m, config) {
  const picked = new Set();
  const send = h("button", { type: "button", class: "btn btn-wa btn-block", disabled: true, onclick: () => {
    const items = (m.productos || []).filter((p) => picked.has(p.n));
    bubble(host, `Quiero apartar (${m.negocio}):\n${items.map((p) => `• ${p.n} — ${mxn.format(p.p)}`).join("\n")}\nTotal: ${mxn.format(items.reduce((a, p) => a + p.p, 0))}`);
  } }, icon("whatsapp"), "Enviar apartado por WhatsApp");
  host.append(header(m.negocio));
  const grid = h("div", { class: "app-grid" });
  (m.productos || []).forEach((p, i) => {
    const btn = h("button", { type: "button", class: "chip chip-sm", "aria-pressed": "false", onclick: (e) => {
      const on = !picked.has(p.n);
      on ? picked.add(p.n) : picked.delete(p.n);
      e.currentTarget.setAttribute("aria-pressed", String(on));
      e.currentTarget.textContent = on ? "Apartado ✓" : "Apartar";
      send.disabled = picked.size === 0;
    } }, "Apartar");
    grid.append(h("div", { class: "prod" }, h("div", { class: `prod-img p${i % 4}`, "aria-hidden": "true" }), h("div", { class: "app-name" }, p.n), h("div", { class: "app-price" }, mxn.format(p.p)), btn));
  });
  host.append(grid, send);
}

/* ---- Landing page ---- */
function buildLanding(host, m, config) {
  host.append(header(m.negocio));
  host.append(
    h("div", { class: "land-hero" }, h("h3", {}, m.titular || ""), h("p", {}, m.subtitulo || "")),
    h("ul", { class: "land-list" }, (m.beneficios || []).map((b) => h("li", {}, icon("check", { size: 16 }), b))),
    h("button", { type: "button", class: "btn btn-wa btn-block", onclick: () => bubble(host, `Hola, vi su página (${m.negocio}) y quiero un presupuesto.`) }, icon("whatsapp"), m.cta || "Contactar por WhatsApp"),
    h("button", { type: "button", class: "fab-sim", "aria-label": "Botón flotante de WhatsApp", onclick: () => bubble(host, `Hola, vi su página (${m.negocio}) y quiero un presupuesto.`) }, icon("whatsapp", { size: 22 }))
  );
}
