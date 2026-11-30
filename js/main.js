import { CONFIG } from "../config-estudio.js";
import { initTema } from "./theme.js";
import { renderIdentidad, renderSoluciones, renderDemos, renderProyectos, renderProceso } from "./render.js";
import { initPreview, closePreview } from "./preview.js";
import { initQuote } from "./quote.js";
import { initContact } from "./contact.js";

function initNav() {
  const links = [...document.querySelectorAll(".quicknav a")];
  const map = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
  const io = new IntersectionObserver(
    (entries) => {
      for (const en of entries) {
        if (!en.isIntersecting) continue;
        links.forEach((l) => l.removeAttribute("aria-current"));
        map.get(en.target.id)?.setAttribute("aria-current", "true");
        map.get(en.target.id)?.scrollIntoView({ block: "nearest", inline: "center" });
      }
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );
  map.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
}

function initPWA() {
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
  }
}

function boot() {
  initTema();
  renderIdentidad(CONFIG);
  renderSoluciones(CONFIG);
  renderDemos(CONFIG);
  renderProyectos(CONFIG);
  renderProceso(CONFIG);
  initPreview();
  initQuote(CONFIG);
  initContact(CONFIG);
  initNav();
  initPWA();
  document.querySelector(".pv-close")?.addEventListener("click", closePreview);
}

boot();
