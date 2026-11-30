// Render seguro de secciones a partir de config-estudio.js (sin innerHTML).
import { h, clear, icon, mxn, waLink, safeUrl } from "./util.js";
import { openPreview } from "./preview.js";

export function renderSoluciones(config) {
  const host = document.getElementById("soluciones-grid");
  clear(host);
  for (const s of config.soluciones) {
    const msg = `Hola, vi ${config.marca.nombre} y quiero información de: ${s.nombre}.`;
    host.append(
      h("article", { class: "card sol-card" },
        h("div", { class: "card-icon" }, icon(s.icono, { size: 26 })),
        h("h3", {}, s.nombre),
        h("p", { class: "ideal" }, `Ideal para: ${s.idealPara}`),
        h("p", { class: "label" }, "Problema que resuelve"),
        h("p", {}, s.problema),
        h("p", { class: "benefit" }, s.beneficio),
        h("p", { class: "label" }, "Qué incluye"),
        h("ul", { class: "checks" }, s.incluye.map((i) => h("li", {}, icon("check", { size: 16 }), i))),
        h("div", { class: "price-row" },
          h("div", {}, h("span", { class: "price-from" }, "Desde"), h("span", { class: "price" }, mxn.format(s.precioDesde))),
          h("div", { class: "eta" }, icon("clock", { size: 16 }), `${s.entregaDias[0]}–${s.entregaDias[1]} días`)
        ),
        h("a", { class: "btn btn-wa btn-block", href: waLink(config.whatsapp, msg), target: "_blank", rel: "noopener noreferrer" }, icon("whatsapp"), "Pedir información de este sistema"),
        h("button", { type: "button", class: "btn btn-ghost btn-block", onclick: () => openPreview(s, config) }, "Ver vista previa")
      )
    );
  }
}

export function renderDemos(config) {
  const host = document.getElementById("demos-grid");
  clear(host);
  for (const s of config.soluciones) {
    const url = safeUrl(s.demoUrl);
    host.append(
      h("article", { class: "card demo-card" },
        h("div", { class: `mock mock-${s.tipo}`, "aria-hidden": "true" }, h("i", {}), h("i", {}), h("i", {}), h("i", {})),
        h("div", { class: "demo-body" },
          h("span", { class: `badge ${url ? "badge-live" : "badge-soon"}` }, url ? "● En vivo" : "Próximamente en vivo"),
          h("h3", {}, s.nombre.split(" con ")[0].split(" + ")[0]),
          h("p", { class: "muted" }, url ? "Demo real funcionando. Ábrela desde tu celular." : "Prueba la vista previa interactiva mientras se publica la demo."),
          h("div", { class: "btn-row" },
            h("button", { type: "button", class: "btn btn-primary", onclick: () => openPreview(s, config) }, "Probar vista previa"),
            url ? h("a", { class: "btn btn-ghost", href: url, target: "_blank", rel: "noopener noreferrer" }, "Abrir demo", icon("external", { size: 16 })) : null
          )
        )
      )
    );
  }
}

export function renderProyectos(config) {
  const filters = document.getElementById("proj-filters");
  const grid = document.getElementById("proj-grid");
  const tags = ["Todos", ...new Set(config.proyectos.flatMap((p) => p.tags))];
  let active = "Todos";

  const draw = () => {
    clear(grid);
    for (const p of config.proyectos.filter((x) => active === "Todos" || x.tags.includes(active))) {
      const repo = safeUrl(p.repo);
      const demo = safeUrl(p.demo);
      grid.append(
        h("article", { class: "card proj-card" },
          h("div", { class: "proj-head" }, h("div", { class: "card-icon sm" }, icon(p.icono || "code", { size: 22 })), h("h3", {}, p.titulo)),
          h("div", { class: "stack" }, p.stack.map((t) => h("span", { class: "tag" }, t))),
          h("p", { class: "label" }, "Problema"), h("p", {}, p.problema),
          h("p", { class: "label" }, "Arquitectura"), h("p", {}, p.arquitectura),
          h("p", { class: "label" }, "Logros técnicos"),
          h("ul", { class: "checks" }, p.logros.map((l) => h("li", {}, icon("check", { size: 16 }), l))),
          h("div", { class: "btn-row" },
            repo ? h("a", { class: "btn btn-ghost", href: repo, target: "_blank", rel: "noopener noreferrer" }, icon("github", { size: 16 }), "Repositorio") : h("span", { class: "badge badge-soon" }, "Repositorio próximamente"),
            demo ? h("a", { class: "btn btn-ghost", href: demo, target: "_blank", rel: "noopener noreferrer" }, "Demo", icon("external", { size: 16 })) : null
          )
        )
      );
    }
  };

  clear(filters);
  for (const t of tags) {
    filters.append(h("button", { type: "button", class: "chip", "aria-pressed": String(t === active), onclick: (e) => {
      active = t;
      filters.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b === e.currentTarget)));
      draw();
    } }, t));
  }
  draw();

  const sk = document.getElementById("skills-grid");
  clear(sk);
  for (const s of config.habilidades) {
    sk.append(h("div", { class: "skill" }, h("div", { class: "card-icon sm" }, icon(s.icono, { size: 22 })), h("div", {}, h("h4", {}, s.nombre), h("p", { class: "muted" }, s.detalle))));
  }
}

export function renderProceso(config) {
  const steps = document.getElementById("steps");
  clear(steps);
  config.proceso.forEach((p, i) => steps.append(h("li", { class: "step" }, h("span", { class: "step-num" }, String(i + 1)), h("h3", {}, p.titulo), h("p", {}, p.texto))));
  const faq = document.getElementById("faq-list");
  clear(faq);
  for (const f of config.faq) faq.append(h("details", { class: "faq" }, h("summary", {}, f.p), h("p", {}, f.r)));
}

export function renderIdentidad(config) {
  const set = (sel, text) => document.querySelectorAll(sel).forEach((el) => (el.textContent = text));
  set("[data-brand]", config.marca.nombre);
  set("[data-tagline]", config.marca.eslogan);
  set("[data-dev]", config.desarrollador.nombre);
  set("[data-dev-title]", config.desarrollador.titulo);
  set("[data-dev-bio]", config.desarrollador.bio);
  set("[data-city]", config.ubicacion);
  set("[data-year]", String(new Date().getFullYear()));
  const av = document.querySelector("[data-avail]");
  if (av) {
    av.hidden = !config.disponibilidad.activa;
    av.textContent = config.disponibilidad.texto;
  }
  const wa = waLink(config.whatsapp, `Hola, vi ${config.marca.nombre} y quiero cotizar un sistema para mi negocio.`);
  document.querySelectorAll("[data-wa]").forEach((a) => { a.setAttribute("href", wa); });
  const gh = safeUrl(config.github);
  document.querySelectorAll("[data-gh]").forEach((a) => (gh ? a.setAttribute("href", gh) : (a.hidden = true)));
  document.querySelectorAll("[data-mail]").forEach((a) => {
    a.setAttribute("href", `mailto:${config.correo}`);
    if (a.dataset.mail === "text") a.textContent = config.correo;
  });
  document.title = `${config.marca.nombre} · Sistemas web para negocios locales y portafolio de ingeniería`;
}
