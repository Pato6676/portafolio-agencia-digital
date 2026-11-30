// Formulario de contacto: valida, limpia y abre WhatsApp (o correo) con el mensaje.
import { cleanText, cleanPhone, waLink } from "./util.js";

export function initContact(config) {
  const form = document.getElementById("contact-form");
  if (!form) return;
  const sel = form.elements["tipo"];
  for (const s of config.soluciones) sel.append(new Option(s.nombre, s.nombre));
  sel.append(new Option("Otro / no estoy seguro", "Otro / no estoy seguro"));

  const err = (name, msg) => {
    const el = form.querySelector(`[data-err="${name}"]`);
    if (el) el.textContent = msg;
    form.elements[name]?.setAttribute("aria-invalid", msg ? "true" : "false");
    return !msg;
  };

  function read() {
    const v = {
      nombre: cleanText(form.elements["nombre"].value, 60),
      negocio: cleanText(form.elements["negocio"].value, 60),
      telefono: form.elements["telefono"].value.trim(),
      tipo: cleanText(form.elements["tipo"].value, 120),
      mensaje: cleanText(form.elements["mensaje"].value, 500, { multiline: true }),
    };
    let ok = true;
    ok = err("nombre", v.nombre.length < 2 ? "Escribe tu nombre (mínimo 2 letras)." : "") && ok;
    const phoneOk = !v.telefono || cleanPhone(v.telefono);
    ok = err("telefono", phoneOk ? "" : "Teléfono no válido (10 a 15 dígitos).") && ok;
    ok = err("tipo", v.tipo ? "" : "Elige una opción.") && ok;
    return { ok, v };
  }

  function message(v) {
    return [
      `Hola, soy ${v.nombre}${v.negocio ? ` de "${v.negocio}"` : ""}.`,
      `Me interesa: ${v.tipo}.`,
      v.telefono && cleanPhone(v.telefono) ? `Mi teléfono: ${cleanPhone(v.telefono)}` : null,
      v.mensaje ? `\n${v.mensaje}` : null,
    ].filter(Boolean).join("\n");
  }

  const status = form.querySelector(".form-status");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const { ok, v } = read();
    if (!ok) {
      status.textContent = "Revisa los campos marcados.";
      form.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }
    status.textContent = "Abriendo WhatsApp…";
    window.open(waLink(config.whatsapp, message(v)), "_blank", "noopener,noreferrer");
  });

  form.querySelector("#mail-alt")?.addEventListener("click", () => {
    const { ok, v } = read();
    if (!ok) {
      status.textContent = "Revisa los campos marcados.";
      return;
    }
    const subj = encodeURIComponent(`Consulta: ${v.tipo}`);
    location.href = `mailto:${encodeURIComponent(config.correo).replace("%40", "@")}?subject=${subj}&body=${encodeURIComponent(message(v))}`;
  });
}
