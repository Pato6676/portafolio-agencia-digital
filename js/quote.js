// Cotizador interactivo: calcula estimado en MXN + tiempo y genera el mensaje de WhatsApp.
import { h, clear, icon, mxn, waLink, cleanText } from "./util.js";

export function initQuote(config) {
  const root = document.getElementById("quote-form");
  const out = document.getElementById("quote-result");
  if (!root || !out) return;
  const Q = config.cotizador;
  const state = { sol: config.soluciones[0].id, qty: 30, extras: new Set(), urg: "normal", negocio: "" };

  const clampQty = (v) => {
    const n = Math.round(Number(v));
    if (!Number.isFinite(n)) return 1;
    return Math.min(Q.maxItems, Math.max(1, n));
  };

  /* ---------- cálculo (función pura, fácil de probar) ---------- */
  function calc() {
    const sol = config.soluciones.find((s) => s.id === state.sol) || config.soluciones[0];
    const lines = [{ n: `${sol.nombre} (base, hasta ${Q.itemsIncluidos} elementos)`, v: sol.precioDesde }];
    const extraItems = Math.max(0, state.qty - Q.itemsIncluidos);
    const blocks = Math.ceil(extraItems / Q.bloqueItems);
    if (blocks > 0) lines.push({ n: `${extraItems} elementos adicionales (${blocks} bloque${blocks > 1 ? "s" : ""})`, v: blocks * Q.precioBloque });
    let days = 0;
    for (const ex of Q.extras) {
      if (!state.extras.has(ex.id)) continue;
      const v = ex.precioPorItem ? Math.max(ex.minimo || 0, ex.precioPorItem * state.qty) : ex.precio;
      lines.push({ n: ex.nombre, v });
      days += ex.dias || 0;
    }
    const sub = lines.reduce((a, l) => a + l.v, 0);
    const urg = Q.urgencias.find((u) => u.id === state.urg) || Q.urgencias[0];
    if (urg.multiplicador > 1) lines.push({ n: `Entrega ${urg.nombre.toLowerCase()} (+${Math.round((urg.multiplicador - 1) * 100)}%)`, v: Math.round(sub * (urg.multiplicador - 1)) });
    const total = lines.reduce((a, l) => a + l.v, 0);
    const [d0, d1] = sol.entregaDias;
    const extraDays = days + (state.qty > 100 ? 1 : 0);
    const tiempo = urg.fijo || `${d0 + extraDays}–${d1 + extraDays} días hábiles`;
    return { sol, lines, total, tiempo, urg };
  }

  /* ---------- construcción del formulario ---------- */
  root.addEventListener("submit", (e) => e.preventDefault());
  clear(root);
  const radioCard = (name, id, title, sub, checked, onPick, ic) => {
    const input = h("input", { type: "radio", name, value: id, checked: checked || null });
    input.addEventListener("change", () => onPick(id));
    return h("label", { class: "opt" }, input, h("span", { class: "opt-body" }, ic ? icon(ic, { size: 22 }) : null, h("span", {}, h("strong", {}, title), sub ? h("small", {}, sub) : null)));
  };

  const qtyNum = h("input", { type: "number", id: "q-num", min: 1, max: Q.maxItems, inputmode: "numeric", value: state.qty, "aria-describedby": "q-err" });
  const qtyRange = h("input", { type: "range", id: "q-range", min: 1, max: Q.maxItems, value: state.qty, "aria-label": "Cantidad aproximada" });
  const qtyErr = h("p", { class: "field-err", id: "q-err", role: "alert" });
  const qtyLabel = h("span", {});

  const setQty = (raw, from) => {
    const n = Number(raw);
    qtyErr.textContent = !Number.isFinite(n) || n < 1 || n > Q.maxItems ? `Ingresa un número entre 1 y ${Q.maxItems}.` : "";
    state.qty = clampQty(raw);
    if (from !== "num") qtyNum.value = state.qty;
    if (from !== "range") qtyRange.value = state.qty;
    render();
  };
  qtyNum.addEventListener("input", () => setQty(qtyNum.value, "num"));
  qtyNum.addEventListener("blur", () => { qtyNum.value = state.qty; qtyErr.textContent = ""; });
  qtyRange.addEventListener("input", () => setQty(qtyRange.value, "range"));

  const nameIn = h("input", { type: "text", id: "q-name", maxlength: 60, placeholder: "Ej. Tacos Don Memo", autocomplete: "organization" });
  nameIn.addEventListener("input", () => { state.negocio = cleanText(nameIn.value, 60); render(); });

  const solGrid = h("div", { class: "opt-grid" }, config.soluciones.map((s, i) => radioCard("q-sol", s.id, s.nombre.split(" con ")[0].split(" y ")[0], `Desde ${mxn.format(s.precioDesde)}`, i === 0, (id) => { state.sol = id; render(); }, s.icono)));
  const exGrid = h("div", { class: "opt-grid" }, Q.extras.map((ex) => {
    const cb = h("input", { type: "checkbox", value: ex.id });
    cb.addEventListener("change", () => { cb.checked ? state.extras.add(ex.id) : state.extras.delete(ex.id); render(); });
    const price = ex.precioPorItem ? `${mxn.format(ex.precioPorItem)} c/u (mín. ${mxn.format(ex.minimo)})` : `+${mxn.format(ex.precio)}`;
    return h("label", { class: "opt" }, cb, h("span", { class: "opt-body" }, h("span", {}, h("strong", {}, ex.nombre), h("small", {}, ex.detalle), h("small", { class: "price-tag" }, price))));
  }));
  const urgGrid = h("div", { class: "opt-grid opt-grid-3" }, Q.urgencias.map((u, i) => radioCard("q-urg", u.id, u.nombre, `${u.detalle}${u.multiplicador > 1 ? ` · +${Math.round((u.multiplicador - 1) * 100)}%` : ""}`, i === 0, (id) => { state.urg = id; render(); })));

  const field = (n, title, ...kids) => h("fieldset", { class: "q-step" }, h("legend", {}, h("span", { class: "step-n" }, String(n)), title), ...kids);
  root.append(
    field(1, "¿Qué sistema necesitas?", solGrid),
    field(2, "¿Cuántos productos o servicios cargarás (aprox.)?", h("div", { class: "qty-row" }, qtyNum, qtyRange), qtyErr),
    field(3, "Extras opcionales", exGrid),
    field(4, "¿Qué tan pronto lo necesitas?", urgGrid),
    field(5, "Nombre de tu negocio (opcional)", h("label", { class: "sr-only", for: "q-name" }, "Nombre de tu negocio"), nameIn)
  );

  /* ---------- resultado ---------- */
  function render() {
    const r = calc();
    const msg = [
      `Hola, quiero cotizar un sistema con ${config.marca.nombre}:`,
      "",
      state.negocio ? `*Negocio:* ${state.negocio}` : null,
      `*Sistema:* ${r.sol.nombre}`,
      `*Productos/servicios:* ~${state.qty}`,
      `*Extras:* ${Q.extras.filter((e) => state.extras.has(e.id)).map((e) => e.nombre).join(", ") || "Ninguno"}`,
      `*Urgencia:* ${r.urg.nombre}`,
      "",
      "*Desglose:*",
      ...r.lines.map((l) => `• ${l.n}: ${mxn.format(l.v)}`),
      "",
      `*Estimado total:* ${mxn.format(r.total)} MXN`,
      `*Entrega estimada:* ${r.tiempo}`,
      "",
      "¿Me puedes confirmar disponibilidad y siguientes pasos?",
    ].filter((l) => l !== null).join("\n");

    clear(out);
    out.append(
      h("p", { class: "res-label" }, "Tu estimado"),
      h("p", { class: "res-total", "aria-live": "polite" }, mxn.format(r.total), h("span", {}, " MXN")),
      h("p", { class: "res-time" }, icon("clock", { size: 16 }), `Entrega: ${r.tiempo}`),
      h("ul", { class: "res-lines" }, r.lines.map((l) => h("li", {}, h("span", {}, l.n), h("b", {}, mxn.format(l.v))))),
      h("a", { class: "btn btn-wa btn-block", href: waLink(config.whatsapp, msg), target: "_blank", rel: "noopener noreferrer" }, icon("whatsapp"), "Enviar esta cotización por WhatsApp"),
      h("p", { class: "res-note" }, Q.nota)
    );
  }
  render();
  return { calc };
}
