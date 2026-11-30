// Tres estilos visuales; la preferencia se guarda en localStorage.
const KEY = "ed-tema";
export const TEMAS = [
  { id: "oscuro", nombre: "Oscuro Ejecutivo", color: "#0b0f17" },
  { id: "claro", nombre: "Claro Minimalista", color: "#f6f7f9" },
  { id: "esmeralda", nombre: "Esmeralda Tech", color: "#04130f" },
];

export function getTema() {
  try {
    const t = localStorage.getItem(KEY);
    if (TEMAS.some((x) => x.id === t)) return t;
  } catch { /* almacenamiento bloqueado */ }
  return "oscuro";
}

export function applyTema(id) {
  const t = TEMAS.find((x) => x.id === id) || TEMAS[0];
  document.documentElement.dataset.tema = t.id;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", t.color);
  try { localStorage.setItem(KEY, t.id); } catch { /* ignorar */ }
  document.querySelectorAll("[data-tema-btn]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.temaBtn === t.id)));
}

export function initTema() {
  const host = document.getElementById("theme-switch");
  if (host) {
    for (const t of TEMAS) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = `theme-dot theme-${t.id}`;
      b.dataset.temaBtn = t.id;
      b.title = t.nombre;
      b.setAttribute("aria-label", `Estilo ${t.nombre}`);
      b.addEventListener("click", () => applyTema(t.id));
      host.append(b);
    }
  }
  applyTema(getTema());
}
