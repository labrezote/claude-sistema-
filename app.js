/* =========================================================
   Piedra Bruta — sitio
   Para agregar un proyecto, copia un objeto de PROJECTS (abajo).
   mood = atmósfera de la foto simulada · sym = gesto de Bruta
   photo = ruta a una imagen real (opcional), p. ej. "assets/miel.jpg"
   ========================================================= */
/* Datos y utilidades compartidas por las opciones de la web */
window.PB_DATA = {
  CATEGORIES: { branding: "Branding", campanas: "Campañas", marcas: "Marcas", software: "Software" },
  PROJECTS: [
    { photo: "", title: "Secret Room: identidad para eventos de música electrónica", client: "Secret Room · @secretroom.mx", category: "branding", mood: "fiesta", sym: "t-secretroom", year: "2026", cycle: true,
      url: "https://www.instagram.com/secretroom.mx/", interactive: "secretroom",
      summary: "Secret Room nació en 2020 como una reunión privada y secreta entre amigos amantes de la música electrónica en Morelos. Hoy es la comunidad más grande dedicada a la música electrónica en Cuernavaca: hace dos eventos al mes, llega a más de 200 mil personas al mes en redes y ha llevado su marca a Puebla y Ciudad de México. Diseñamos su identidad y un sistema de flyers en el que cada fecha reinterpreta la S con su propia textura, color y ambiente.",
      metric: "200 mil+ personas al mes en redes",
      details: [["Rol", "Branding, flyers y dirección de arte"], ["Giro", "Eventos de música electrónica"], ["Origen", "Morelos · 2020"], ["Ciudades", "Cuernavaca, Puebla y CDMX"], ["Web", "secretroom.mx"]] },
    { photo: "", title: "Identidad para despacho de abogados", client: "Despacho jurídico", category: "branding", mood: "papelnoche", sym: "t-abogado", year: "2025", summary: "Branding para despacho de abogados. Descripción pendiente.", metric: "" },
    { photo: "", title: "Pilón: tarjetas de lealtad para Apple y Google Wallet", client: "Pilón · pilon.app", category: "software", mood: "agave", sym: "t-pilon", year: "2026",
      url: "https://www.pilon.app", interactive: "pilon",
      summary: "Pilón es un software mexicano de tarjetas de lealtad digitales. El negocio pone un QR en caja; el cliente lo escanea, deja su nombre y guarda su tarjeta de sellos o puntos en Apple Wallet o Google Wallet, sin descargar ninguna app. Hicimos la marca completa y el producto: naming, identidad, sitio web, panel del negocio, tarjetas y notificaciones. Hoy más de 100 negocios usan Pilón.",
      metric: "+100 negocios usando Pilón",
      details: [["Rol", "Naming, branding, producto y web"], ["Plataforma", "Apple Wallet · Google Wallet"], ["Para", "Cafeterías, taquerías, barberías, gyms y más"], ["Planes", "Gratis · Esencial $349/mes · Pro $699/mes"], ["Instagram", "@pilon.app"], ["Contacto", "hola@pilon.app · (55) 1007 5550"]],
      features: [
        ["Pon tu QR en caja", "El cliente escanea con la cámara, deja su nombre y guarda la tarjeta en su Wallet."],
        ["Sella en cada compra", "El negocio escanea la tarjeta y el Wallet del cliente se actualiza al instante."],
        ["Vuelven por su pilón", "Al completar los sellos canjean su premio; mientras, las campañas los traen de vuelta."],
        ["Diseño en minutos", "80 figuras de sello, 11 marcos, patrones, degradados, tu propia foto y 40 temas."],
        ["Directo al Wallet", "Sin descargar apps: el cliente escanea el QR y guarda su tarjeta en Apple o Google Wallet."],
        ["Aviso de cercanía", "La tarjeta puede aparecer en la pantalla de bloqueo: «¡Andas cerca! Te faltan 2 sellos»."],
        ["Campañas sin anuncios", "Promos como «¿Martes flojo? Mándales un 2x1» llegan como notificación a quien tiene la tarjeta."],
        ["Pili, asistente con IA", "Responde dudas sobre los números del negocio y propone ideas de campañas."],
      ] },
    { photo: "", title: "Branding para dentistas", client: "Consultorio dental", category: "branding", mood: "niebla", sym: "t-diente", year: "2025", summary: "Identidad para consultorio dental. Descripción pendiente.", metric: "" },
    { photo: "", title: "Marca de miel", client: "Miel", category: "marcas", mood: "cempasuchil", sym: "t-miel", year: "2025", summary: "Marca para producto de miel. Descripción pendiente.", metric: "" },
    { photo: "", title: "Marca de mole", client: "Mole", category: "marcas", mood: "tierra", sym: "t-mole", year: "2025", summary: "Marca para producto de mole. Descripción pendiente.", metric: "" },
    { photo: "", title: "Branding para entrenador fitness", client: "Entrenador fitness", category: "branding", mood: "desierto", sym: "t-musculos", year: "2025", summary: "Identidad para entrenador fitness. Descripción pendiente.", metric: "" },
    { photo: "", title: "Campaña JEEP", client: "JEEP", category: "campanas", mood: "carretera", sym: "t-jeep", year: "2025", summary: "Campañas publicitarias para la marca JEEP. Descripción pendiente.", metric: "150+ autos vendidos" },
  ],
  SERVICES: ["Estrategia y marketing", "Branding e identidad", "Campañas publicitarias", "Redes sociales y contenido", "Fotografía y video", "Sitios web y digital"],
};
/* Pinta la foto de un contenedor: imagen real si tiene ruta en data-photo, si no la foto simulada */
/* Contraste automático: si la imagen es clara, lo que va encima (texto y Bruta) pasa a negro */
window.autoContrast = (el, canvas) => {
  try {
    const t = document.createElement("canvas"); t.width = 24; t.height = 24;
    const x = t.getContext("2d"); x.drawImage(canvas, 0, 0, 24, 24);
    const d = x.getImageData(0, 0, 24, 24).data; let sum = 0;
    for (let i = 0; i < d.length; i += 4) sum += 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2];
    el.classList.toggle("on-light", sum / (d.length / 4) / 255 > 0.56);
  } catch (e) {}
};
window.paintPhoto = (el, mood, seed, photo) => {
  const old = el.querySelector(".photo");
  if (photo) {
    if (old && old.tagName === "IMG" && old.getAttribute("src") === photo) return;
    const img = document.createElement("img"); img.className = "photo"; img.src = photo; img.alt = ""; img.loading = "lazy";
    old ? old.replaceWith(img) : el.prepend(img); return;
  }
  let c = old;
  if (!c || c.tagName !== "CANVAS") { c = document.createElement("canvas"); c.className = "photo"; old ? old.replaceWith(c) : el.prepend(c); }
  window.Marca.drawPhoto(c, mood, seed); window.autoContrast(el, c);
};
window.paintAll = (root = document) => {
  root.querySelectorAll("[data-mood]").forEach((el) => window.paintPhoto(el, el.dataset.mood, +(el.dataset.seed || 1), el.dataset.photo));
  requestAnimationFrame(() => window.Marca.fixStrokes(root));
};

const { PROJECTS, CATEGORIES, SERVICES } = PB_DATA, M = window.Marca;
document.querySelectorAll("[data-s]").forEach((e) => (e.innerHTML = M.symSVG(e.dataset.s)));
document.getElementById("svc").innerHTML = SERVICES.slice(2).join("<br>");
const N = (i) => String(i + 1).padStart(2, "0");
let filter = "todos", view = "list", current = 0, list = PROJECTS.map((p, i) => ({ ...p, i }));
function filters() {
  const f = document.getElementById("filters");
  f.innerHTML = [["todos", "Todos"], ...Object.entries(CATEGORIES)].map(([k, l]) => `<button class="chip" type="button" data-f="${k}" aria-pressed="${k === filter}">${l}</button>`).join("");
  f.querySelectorAll("[data-f]").forEach((b) => b.addEventListener("click", () => { filter = b.dataset.f; render(); }));
}
function setStage(p) {
  const st = document.getElementById("stage");
  st.querySelector(".n").textContent = N(p.i);
  st.querySelector(".c").textContent = CATEGORIES[p.category];
  st.querySelector(".sym").innerHTML = p.hideSym ? "" : M.symSVG(p.sym);
  const me = st.querySelector(".metric"); me.hidden = !p.metric; me.textContent = p.metric;
  st.dataset.mood = p.mood; st.dataset.seed = 10 + p.i; st.dataset.cycle = p.cycle ? 1 : ""; st.dataset.ck = 0;
  paintPhoto(st, p.mood, 10 + p.i, p.photo);
  document.getElementById("stage-client").textContent = p.client;
  document.getElementById("stage-year").textContent = p.year;
  M.fixStrokes(st);
  document.querySelectorAll(".row").forEach((r) => r.classList.toggle("on", +r.dataset.i === p.i));
}
let io;
function render() {
  filters();
  list = PROJECTS.map((p, i) => ({ ...p, i })).filter((p) => filter === "todos" || p.category === filter);
  document.getElementById("count").textContent = `(${list.length})`;
  document.getElementById("rows").innerHTML = list.map((p) => `<button class="row" type="button" data-i="${p.i}">
      <span class="thumb onphoto" data-mood="${p.mood}" data-seed="${10 + p.i}" data-photo="${p.photo || ""}" data-cycle="${p.cycle ? 1 : ""}"><canvas class="photo"></canvas><span class="n mono">${N(p.i)}</span><span class="sym">${p.hideSym ? "" : M.symSVG(p.sym)}</span></span>
      <span class="mono num">${N(p.i)}</span>
      <span><span class="ti">${p.title}</span><span class="cl mono">${CATEGORIES[p.category]} · ${p.client}${p.metric ? " · " + p.metric : ""}</span></span>
      <span class="mono go">Ver caso →</span></button>`).join("");
  // Mosaico: una pieza grande y dos chicas; si al final queda una sola, también va grande
  const big = list.map((_, k) => k % 6 === 0 || k % 6 === 3);
  let tail = 0; for (let k = list.length - 1; k >= 0 && !big[k]; k--) tail++;
  if (tail % 2) big[list.length - 1] = true;
  document.getElementById("grid-view").innerHTML = list.map((p, k) => `<button class="tile${big[k] ? " big" : ""}" type="button" data-i="${p.i}">
      <span class="pv onphoto" data-mood="${p.mood}" data-seed="${10 + p.i}" data-photo="${p.photo || ""}" data-cycle="${p.cycle ? 1 : ""}"><canvas class="photo"></canvas><span class="n mono">${N(p.i)}</span><span class="c mono">${CATEGORIES[p.category]}</span><span class="sym">${p.hideSym ? "" : M.symSVG(p.sym)}</span><span class="tt">${p.title}</span></span>
      <span class="meta mono"><span>${p.client}</span><span>${p.metric || p.year}</span></span></button>`).join("");
  document.querySelectorAll(".row, .tile").forEach((el) => {
    el.addEventListener("click", () => openCase(+el.dataset.i));
    if (el.classList.contains("row")) { el.addEventListener("mouseenter", () => setStage(PROJECTS[+el.dataset.i] && { ...PROJECTS[+el.dataset.i], i: +el.dataset.i })); el.addEventListener("focus", () => setStage({ ...PROJECTS[+el.dataset.i], i: +el.dataset.i })); }
  });
  document.getElementById("list-view").hidden = view !== "list";
  document.getElementById("grid-view").hidden = view !== "grid";
  document.querySelectorAll("[data-view]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.view === view)));
  if (list.length) setStage(list[0]);
  paintAll(document.getElementById("trabajos"));
  // Sin mouse: el proyecto frente a ti al hacer scroll se vuelve el activo
  if (io) io.disconnect();
  io = new IntersectionObserver((ents) => ents.forEach((e) => { if (e.isIntersecting && matchMedia("(min-width: 861px)").matches) setStage({ ...PROJECTS[+e.target.dataset.i], i: +e.target.dataset.i }); }), { rootMargin: "-45% 0px -45% 0px" });
  document.querySelectorAll(".row").forEach((r) => io.observe(r));
}
document.querySelectorAll("[data-view]").forEach((b) => b.addEventListener("click", () => { view = b.dataset.view; render(); }));
/* Ficha */
const cs = document.getElementById("case");
let lastFocus = null;
function openCase(i) {
  current = list.findIndex((p) => p.i === i); if (current < 0) current = 0;
  const p = list[current];
  document.getElementById("case-kicker").textContent = `${N(p.i)} · ${CATEGORIES[p.category]}`;
  document.getElementById("case-title").textContent = p.title;
  document.getElementById("case-dl").innerHTML = [["Cliente", p.client], ["Categoría", CATEGORIES[p.category]], ["Año", p.year], ...(p.metric ? [["Resultado", p.metric]] : []), ...(p.details || [])].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
  document.getElementById("case-sum").textContent = p.summary;
  const link = document.getElementById("case-link"); link.hidden = !p.url; if (p.url) { link.href = p.url; link.textContent = p.url.includes("instagram.com") ? "Ver @" + p.url.split("instagram.com/")[1].replace(/\/$/, "") + " en Instagram ↗" : "Visitar " + p.url.replace(/^https?:\/\/(www\.)?/, "") + " ↗"; }
  const feats = document.getElementById("case-features"); feats.hidden = !p.features;
  feats.innerHTML = (p.features || []).map(([t, d], k) => `<li><span class="mono">${String(k + 1).padStart(2, "0")}</span><h4>${t}</h4><p>${d}</p></li>`).join("");
  const ix = document.getElementById("case-interactive");
  if (p.interactive && window.CaseInteractive && window.CaseInteractive[p.interactive]) window.CaseInteractive[p.interactive](ix); else ix.innerHTML = "";
  document.getElementById("case-gallery").innerHTML = p.interactive && !p.gallery ? "" : p.gallery
    ? p.gallery.map(([src, cap]) => `<figure><img src="${src}" alt="${cap}" loading="lazy"><figcaption class="mono">${cap}</figcaption></figure>`).join("")
    : `<div class="slots mono"><div class="slot">Imagen 01</div><div class="slot">Imagen 02</div><div class="slot">Resultados</div></div>`;
  const cv = document.getElementById("case-cv"); cv.querySelector(".sym").innerHTML = p.hideSym ? "" : M.symSVG(p.sym);
  if (!cs.classList.contains("open")) lastFocus = document.activeElement;
  cs.classList.add("open"); cs.scrollTop = 0; document.body.style.overflow = "hidden";
  cv.dataset.mood = p.mood; cv.dataset.seed = 40 + p.i; cv.dataset.cycle = p.cycle ? 1 : ""; cv.dataset.ck = 0;
  paintPhoto(cv, p.mood, 40 + p.i, p.photo); M.fixStrokes(cv);
  document.getElementById("case-close").focus();
}
function closeCase() { cs.classList.remove("open"); document.body.style.overflow = ""; if (lastFocus) lastFocus.focus(); }
document.getElementById("case-close").addEventListener("click", closeCase);
document.getElementById("case-prev").addEventListener("click", () => openCase(list[(current - 1 + list.length) % list.length].i));
document.getElementById("case-next").addEventListener("click", () => openCase(list[(current + 1) % list.length].i));
addEventListener("keydown", (e) => { if (!cs.classList.contains("open")) return; if (e.key === "Escape") closeCase(); if (e.key === "ArrowRight") document.getElementById("case-next").click(); if (e.key === "ArrowLeft") document.getElementById("case-prev").click(); });
render();
paintAll();

/* Estudio y proceso */
document.getElementById("services").innerHTML = SERVICES.map((s) => `<li>${s}</li>`).join("");
document.getElementById("stat-proyectos").textContent = PROJECTS.length;
document.getElementById("steps").innerHTML = [["saluda", "Escuchar", "Conocemos tu negocio, a quién le vendes y qué lo hace distinto."], ["idea", "Idear", "Buscamos el concepto: la idea que sostiene toda la marca."], ["talla", "Tallar", "Diseñamos identidad, piezas y campañas hasta encontrar la forma justa."], ["salta", "Lanzar", "Salimos al mundo: redes, web, impresos y lo que tu marca necesite."]]
  .map(([s, t, d], i) => `<li><span class="mono" style="color:var(--ceniza)">0${i + 1}</span><span class="sym">${M.symSVG(s)}</span><h3>${t}</h3><p>${d}</p></li>`).join("");
paintAll();
let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => paintAll(), 250); });
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => M.fixStrokes(document));

/* Portadas que cambian solas (data-cycle): cada 3 s aparece una nueva variación con fundido */
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setInterval(() => {
  document.querySelectorAll('[data-cycle="1"]').forEach((el) => {
    const r = el.getBoundingClientRect(); if (!r.width || r.bottom < 0 || r.top > innerHeight) return;
    const old = el.querySelector(".photo"); if (!old || old.tagName !== "CANVAS") return;
    const k = (+el.dataset.ck || 0) + 1; el.dataset.ck = k;
    const c = document.createElement("canvas"); c.className = "photo"; c.style.opacity = "0"; c.style.transition = "opacity 1.8s ease";
    const moods = el.dataset.moods ? el.dataset.moods.split(",") : null;
    old.after(c); M.drawPhoto(c, moods ? moods[k % moods.length] : el.dataset.mood, +el.dataset.seed + k * 7); autoContrast(el, c);
    requestAnimationFrame(() => (c.style.opacity = "1"));
    setTimeout(() => old.remove(), 1900);
  });
}, 8000);

/* El nombre de la portada se derrite al pasar el cursor (o al tocarlo), como en el brand book */
(() => {
  const name = document.getElementById("hero-name"), fx = document.getElementById("fx"); if (!name || !fx) return;
  fx.insertAdjacentHTML("beforeend", `<filter id="melt-hover" x="-10%" y="-40%" width="120%" height="180%" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency="0.006 0.012" numOctaves="2" seed="5" result="t"/>
    <feDisplacementMap in="SourceGraphic" in2="t" scale="0" xChannelSelector="R" yChannelSelector="G" result="d"/>
    <feGaussianBlur in="d" stdDeviation="0" result="b"/>
    <feColorMatrix in="b" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -8"/></filter>`);
  const f = fx.querySelector("#melt-hover"), disp = f.querySelector("feDisplacementMap"), blur = f.querySelector("feGaussianBlur"), turb = f.querySelector("feTurbulence");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let t = 0, target = 0, raf = 0, t0 = 0;
  function tick(now) {
    t += (target - t) * (still ? 1 : target > t ? 0.05 : 0.012); // entra en ~1.5 s y regresa muy despacio
    if (Math.abs(target - t) < 0.004) t = target;
    const size = parseFloat(getComputedStyle(name).fontSize) || 100;
    disp.setAttribute("scale", (t * size * 0.42).toFixed(1));
    blur.setAttribute("stdDeviation", (t * size * 0.035).toFixed(2));
    if (!still) turb.setAttribute("baseFrequency", `${(0.006 + Math.sin(now / 1900) * 0.0012).toFixed(5)} ${(0.012 + Math.cos(now / 2300) * 0.002).toFixed(5)}`);
    name.style.filter = t > 0.004 ? "url(#melt-hover)" : "";
    raf = (t !== target || (target === 1 && !still)) ? requestAnimationFrame(tick) : 0;
  }
  const go = (v) => { target = v; if (!raf) raf = requestAnimationFrame(tick); };
  name.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") go(1); });
  name.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") go(0); });
  name.addEventListener("click", () => go(target ? 0 : 1));
  name.addEventListener("focus", () => go(1)); name.addEventListener("blur", () => go(0));
  // Automático (pensado para celular): se derrite, se queda así un momento largo y regresa lentamente
  if (!still) {
    const cycle = () => { go(1); setTimeout(() => go(0), 6500); };
    setTimeout(cycle, 2500); setInterval(cycle, 20000);
  }
})();
