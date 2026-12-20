const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const menu = document.querySelector(".toggle");
const nav = document.querySelector("#menu");
menu.hidden = false;

function setMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
}

menu.addEventListener("click", () => {
  const open = menu.getAttribute("aria-expanded") !== "true";
  setMenu(open);
  if (open) nav.querySelector("a").focus({preventScroll: true});
});
document.addEventListener("click", event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    menu.focus();
    setMenu(false);
  }
});
document.querySelector(".bar").addEventListener("focusout", event => {
  if (!event.currentTarget.contains(event.relatedTarget)) setMenu(false);
});

// Activar solo con la URL HTTPS verificada de la agenda de Joaquín.
const agendaURL = "";
const topics = {
  index: "",
  visita: "Me interesa automatizar la agenda de visitas. ",
  cotizar: "Me interesa organizar las solicitudes de cotización. ",
  reserva: "Quiero gestionar las reservas de mi local. ",
  promo: "Quiero programar las promociones de mi negocio. ",
  software: "Me interesa un sistema a medida. ",
  automatizacion: "Quiero automatizar una tarea de mi empresa. ",
  web: "Me interesa una web para recibir consultas. ",
  integraciones: "Quiero evaluar una integración para mi negocio. ",
  oam: "Vi cómo OAMBChile recibe cotizaciones. ",
  caramba: "Me interesó la programación de avisos de Caramba. ",
  restaurante: "Vi el proyecto de carta y reservas. ",
  nfc: "Me interesan las pulseras y tarjetas NFC. ",
};
const pageName = document.body.dataset.page;

// Solo categorías de interacción. Nunca se incluyen mensajes, contactos ni URL.
function measure(event, fields = {}) {
  const entry = {event, page: pageName, ...fields};
  (window.dataLayer ||= []).push(entry);
  if (document.querySelector('meta[name="studio-metrics"]') && navigator.sendBeacon) {
    navigator.sendBeacon("events", JSON.stringify(entry));
  }
}
measure("page_view_studio");
document.addEventListener("call_intent", event => measure("contact_click", event.detail));
document.addEventListener("click", event => {
  const link = event.target.closest("a");
  if (!link) return;
  const file = link.pathname.split("/").pop();
  if (link.getAttribute("href")?.startsWith("#") && !["#caramba","#oam","#demo-caramba"].includes(link.hash)) return;
  if (["#caramba", "#oam", "#demo-caramba"].includes(link.hash) || file.startsWith("caso-") || link.hostname === "oambchileltda.cl") {
    measure("project_click", {project: ["#caramba", "#oam", "#demo-caramba"].includes(link.hash) ? link.hash : file || "oam_live"});
  } else if (["web.html", "integraciones.html", "software.html", "automatizacion.html", "nfc.html"].includes(file)) {
    measure("service_click", {service: file});
  }
});
for (const summary of document.querySelectorAll(".directory summary")) {
  summary.addEventListener("click", () => {
    if (!summary.parentElement.open) measure("service_open", {service: summary.parentElement.querySelector("a").getAttribute("href")});
  });
}
const agenda = agendaURL.startsWith("https://") ? agendaURL : "";
function whatsapp(topic) {
  const message = "Hola, Joaquín. " + topics[topic] +
    "Me gustaría coordinar una videollamada con Sadoc Studio para revisar mi caso. ¿Qué horarios tienes?";
  return "https://wa.me/56937623670?text=" + encodeURIComponent(message);
}

function configureCall(link, topic) {
  link.dataset.topic = topic;
  link.href = agenda || whatsapp(topic);
  if (!agenda || link.classList.contains("dock")) return;
  link.querySelector("img").hidden = true;
  link.querySelector("b").textContent = "Agendar videollamada";
  link.parentElement.querySelector(".call-help").textContent = "Elige un horario para conversar conmigo.";
}
const nfcWhatsApp = document.querySelector(".nfc-whatsapp");
if (nfcWhatsApp) nfcWhatsApp.href = whatsapp("nfc");
const closingCall = document.querySelector('[data-call="contacto"]');
const alternative = document.createElement("a");
if (agenda) {
  alternative.className = "link";
  alternative.textContent = "Prefiero WhatsApp ↗";
  alternative.href = whatsapp(pageName);
  alternative.target = "_blank";
  alternative.rel = "noopener";
  closingCall.parentElement.querySelector(".link").before(alternative);
}

for (const link of document.querySelectorAll("[data-call]")) {
  configureCall(link, link.dataset.topic || pageName);
  link.addEventListener("click", () => {
    // Intención local. No incluye datos del visitante ni el contenido del mensaje.
    document.dispatchEvent(new CustomEvent("call_intent", {detail: {
      page: pageName,
      placement: link.dataset.call,
      channel: agenda ? "agenda" : "whatsapp",
      topic: link.dataset.topic
    }}));
  });
}
document.querySelectorAll('a[href="#contacto"]').forEach(link => {
  link.addEventListener("click", () => {
    const topic = link.closest("#nfc") ? "nfc" : pageName;
    configureCall(closingCall, topic);
    if (agenda) alternative.href = whatsapp(topic);
  });
});

const header = document.querySelector(".bar");
header.classList.add("sticky");
let lastY = 0;
window.addEventListener("scroll", () => {
  const y = Math.max(scrollY, 0);
  if (Math.abs(y - lastY) < 8 && y > 0) return;
  header.classList.toggle("away", y > lastY && y > header.offsetHeight);
  header.classList.toggle("scrolled", y > header.offsetHeight);
  lastY = y;
}, {passive: true});

const sample = document.querySelector(".sample");
if (sample) {
  const options = sample.querySelectorAll("button");
  const bubble = sample.querySelector("p");
  const examples = [bubble.textContent, "Hola, quiero cotizar la mantención de un jardín de 40 m² en Tomé."];
  sample.querySelector("[role=group]").hidden = false;
  options.forEach((button, i) => button.addEventListener("click", () => {
    if (button.getAttribute("aria-pressed") === "true") return;
    options.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
    bubble.textContent = examples[i];
    if (!reduced.matches) bubble.animate([
      {opacity: .5, transform: "translateY(5px) scale(.98)"},
      {opacity: 1, transform: "none"}
    ], {duration: 240, easing: "ease-out"});
  }));
}

function setupDemo(demo) {
  const choices = demo.querySelectorAll("fieldset button");
  const poster = demo.querySelector(".poster");
  const status = demo.querySelector('[role="status"]');
  const clock = demo.querySelector(".simulation button");
  const slides = [
    ["Menú del día", "Pesca del día", "Con limón y hierbas"],
    ["Café de la casa", "Cortado", "Espresso con leche caliente"],
    ["Promoción", "2 × 1", "En jugos naturales de 16 a 18 h"],
  ];
  let active = true;
  function show(index, ended = false) {
    active = index === 2;
    choices.forEach((btn, i) => btn.setAttribute("aria-pressed", String(i === index)));
    poster.dataset.slide = index;
    slides[index].forEach((text, i) => poster.children[i].textContent = text);
    demo.classList.toggle("expired", ended);
    status.textContent = ended ? "18:00 · El aviso terminó a la hora programada. Vuelve el menú." :
      active ? "17:59 · 2×1 activo" : slides[index].slice(0, 2).join(" · ");
    clock.textContent = active ? "Simular las 18:00" : "Reiniciar el 2×1";
    if (!reduced.matches && !demo.hidden) {
      poster.getAnimations().forEach(animation => animation.cancel());
      poster.animate([
        {opacity: .25, transform: "rotateX(-24deg)"},
        {opacity: 1, transform: "none"}
      ], {duration: 360, easing: "ease-out"});
    }
  }
  choices.forEach((button, index) => button.addEventListener("click", () => show(index)));
  clock.addEventListener("click", () => active ? show(0, true) : show(2));
  return () => show(2);
}

function onSwipe(area, move) {
  let start;
  let dragged = false;
  area.addEventListener("pointerdown", event => {
    dragged = false;
    if (!event.isPrimary || event.button !== 0 || event.target.closest("button") || area.classList.contains("zoomed")) return;
    start = event;
    event.target.setPointerCapture(event.pointerId);
  });
  area.addEventListener("pointercancel", () => start = null);
  area.addEventListener("pointerup", event => {
    if (start?.pointerId !== event.pointerId) return;
    const dx = start.clientX - event.clientX;
    const dy = start.clientY - event.clientY;
    start = null;
    if (Math.abs(dx) > Math.max(38, Math.abs(dy))) {
      dragged = true;
      move(Math.sign(dx));
    }
  });
  area.addEventListener("click", event => {
    if (dragged && event.detail) event.stopImmediatePropagation();
  }, true);
}

function makeThumbnail(title, source, onClick) {
  const button = document.createElement("button");
  button.type = "button";
  button.title = title;
  button.setAttribute("aria-label", title);
  const thumb = new Image();
  thumb.alt = "";
  thumb.loading = "lazy";
  thumb.src = source.src;
  button.append(thumb);
  button.addEventListener("click", onClick);
  return button;
}

// Las dos capturas comparten el mismo espacio mientras una pasa detrás de la otra.
function changeCapture(images, from, to, direction) {
  if (from === to) return;
  const outgoing = images[from];
  const incoming = images[to];
  for (const img of images) {
    img.getAnimations().forEach(animation => animation.cancel());
    img.hidden = img !== incoming;
    img.inert = false;
  }
  if (!outgoing || !incoming || reduced.matches || document.querySelector("dialog[open]")) return;

  outgoing.hidden = false;
  outgoing.inert = true;
  const exit = outgoing.animate([
    {opacity: 1, transform: "none"},
    {opacity: 0, transform: `translate3d(${-16 * direction}%, 0, -160px) rotateY(${15 * direction}deg)`},
  ], {duration: 360, easing: "ease-in-out", fill: "forwards"});
  exit.onfinish = () => {
    if (outgoing.inert) outgoing.hidden = true;
    exit.cancel();
  };
  incoming.animate([
    {opacity: 0, transform: `translate3d(${30 * direction}%, 0, -96px) rotateY(${-24 * direction}deg)`},
    {opacity: 1, offset: .6},
    {opacity: 1, transform: "none"},
  ], {duration: 490, easing: "cubic-bezier(.22,.72,.26,1)"});
}

// Las capturas cambian solo por decisión del visitante. La demo tiene su propio enlace.
const showcases = new Map();
for (const group of document.querySelectorAll(".showcase")) {
  const figure = group.querySelector("figure");
  const images = [...figure.querySelectorAll("img")];
  const demo = group.querySelector(".demo");
  const resetDemo = demo && setupDemo(demo);
  const note = group.querySelector(".note");
  note.insertAdjacentHTML("beforebegin", `
    <div class="slide-bar">
      <div aria-live="polite" aria-atomic="true"><span></span><strong></strong></div>
      <button type="button">←</button>
      <button type="button">→</button>
    </div>`);
  const bar = group.querySelector(".slide-bar");
  const [prev, next] = bar.querySelectorAll("button");
  let current = 0;
  images.forEach(img => img.draggable = false);

  function select(i) {
    const previous = current;
    current = (i + images.length) % images.length;
    changeCapture(images, previous, current, Math.sign(i - previous));
    prev.setAttribute("aria-label", "Anterior, " + (images[current-1] || images.at(-1)).dataset.title);
    next.setAttribute("aria-label", "Siguiente, " + (images[current+1] || images[0]).dataset.title);
    bar.querySelector("span").textContent = (current + 1) + " / " + images.length;
    bar.querySelector("strong").textContent = images[current].dataset.title;
  }
  prev.addEventListener("click", () => select(current - 1));
  next.addEventListener("click", () => select(current + 1));
  group.addEventListener("keydown", event => {
    if (figure.hidden || (event.key !== "ArrowRight" && event.key !== "ArrowLeft")) return;
    event.preventDefault();
    select(current + (event.key === "ArrowRight" ? 1 : -1));
  });
  onSwipe(figure, delta => select(current + delta));
  function setDemo(show) {
    if (!demo) return;
    if (show && !demo.hidden) return;
    if (!show && demo.hidden) {
      select(0);
      return;
    }
    if (show) resetDemo();
    demo.hidden = !show;
    figure.hidden = bar.hidden = note.hidden = show;
    configureCall(document.querySelector('[data-call="casos"]'), show ? "caramba" : pageName);
    document.querySelector(".invite h3").innerHTML = show ?
      "¿Qué te gustaría <em>programar?</em>" :
      "¿Te pasa algo parecido <em>en tu negocio?</em>";
    if (!show) select(0);
  }
  if (demo) {
    document.querySelectorAll(".demo-link").forEach(link => link.hidden = false);
    demo.insertAdjacentHTML("beforeend", '<a class="link" href="#caramba">Volver al caso y las capturas ↑</a>');
  }
  showcases.set(group, {select, setDemo});
  select(0);
}

function showProject(hash) {
  if (pageName === "index" && ["#nfc", "#demo-nfc", "#en-uso"].includes(hash)) {
    location.replace("nfc.html" + hash);
    return;
  }
  if (pageName === "index" && hash === "#restaurante") {
    location.replace("caso-restaurante.html");
    return;
  }
  if (hash === "#demo-nfc") {
    const details = document.getElementById(hash.slice(1));
    if (details) details.open = true;
  }
  const caramba = showcases.get(document.getElementById("demo-caramba"));
  if (hash === "#demo-caramba" || hash === "#caramba") {
    caramba?.setDemo(hash === "#demo-caramba");
  }
}
showProject(location.hash);
window.addEventListener("hashchange", () => showProject(location.hash));
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    // Abre el contenido antes del salto, incluso si el fragmento no ha cambiado.
    showProject(link.hash);
  });
});

// Galería compartida por la portada, los casos y las fotos de productos.
if (typeof HTMLDialogElement !== "undefined") {
  const viewer = document.createElement("dialog");
  viewer.className = "viewer";
  viewer.setAttribute("aria-label", "Galería del proyecto");
  viewer.innerHTML = `
    <div class="tools">
      <button type="button" aria-label="Imagen anterior">←</button>
      <span class="count"></span>
      <button type="button" aria-label="Imagen siguiente">→</button>
      <button type="button" aria-pressed="false">Zoom +</button>
      <button type="button" autofocus>Cerrar ×</button>
    </div>
    <div class="viewport" tabindex="0"><img alt="" draggable="false"></div>
    <div class="thumbnails" role="group" aria-label="Ir a otra captura" hidden></div>
    <div class="viewer-footer">
      <p aria-live="polite"></p>
      <a class="link" hidden></a>
    </div>`;
  document.body.append(viewer);
  const [prev, next, zoom, close] = viewer.querySelectorAll("button");
  const picture = viewer.querySelector("img");
  const viewport = viewer.querySelector(".viewport");
  const caseLink = viewer.querySelector(".link");
  const rail = viewer.querySelector(".thumbnails");
  let thumbs = [];
  let images, index, syncPreview;

  function setZoom(active) {
    zoom.setAttribute("aria-pressed", String(active));
    zoom.textContent = active ? "Ajustar" : "Zoom +";
    viewport.classList.toggle("zoomed", active);
    viewport.scrollTo((viewport.scrollWidth - viewport.clientWidth) / 2, 0);
  }
  function display(i) {
    index = (i + images.length) % images.length;
    const source = images[index];
    picture.src = source.src;
    picture.alt = source.alt;
    viewer.querySelector(".count").textContent = (index + 1) + " / " + images.length;
    viewer.querySelector("p").textContent = source.alt;
    thumbs.forEach((button, j) => button.setAttribute("aria-pressed", String(j === index)));
    syncPreview?.(index);
    setZoom(false);
  }
  prev.addEventListener("click", () => display(index - 1));
  next.addEventListener("click", () => display(index + 1));
  zoom.addEventListener("click", () => setZoom(!viewport.classList.contains("zoomed")));
  close.addEventListener("click", () => viewer.close());

  viewer.addEventListener("click", event => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener("keydown", event => {
    if (viewport.classList.contains("zoomed")) return;
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      display(index + (event.key === "ArrowRight" ? 1 : -1));
      if (rail.contains(event.target)) thumbs[index].focus({preventScroll: true});
    }
  });
  onSwipe(viewport, delta => display(index + delta));

  document.querySelectorAll(".showcase figure, .gallery figure, .case figure, .evidence figure:has(img)").forEach(figure => {
    const expand = document.createElement("button");
    expand.type = "button";
    expand.className = "expand";
    expand.setAttribute("aria-haspopup", "dialog");
    expand.innerHTML = '<svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M15 4h5v5m0-5-6 6M9 20H4v-5m0 5 6-6"/></svg>';
    const caption = figure.querySelector("figcaption");
    expand.setAttribute("aria-label", caption ? "Ampliar imagen. " + caption.textContent : "Ampliar captura");
    figure.append(expand);
    const group = figure.closest(".showcase, .case, .evidence, .gallery");
    const featured = group.closest(".featured");
    function open() {
      images = [...group.querySelectorAll("figure img")];
      syncPreview = showcases.get(group)?.select;
      rail.hidden = !featured && !group.querySelector(".tour");
      thumbs = rail.hidden ? [] : images.map((img, j) => {
        const title = img.dataset.title || img.closest("figure").querySelector("strong")?.textContent || "Portada";
        return makeThumbnail(title, img, () => display(j));
      });
      rail.replaceChildren(...thumbs);
      caseLink.hidden = !featured;
      if (featured) {
        caseLink.href = featured.querySelector(".case-link").href;
        caseLink.textContent = "Conocer " + featured.querySelector("h3").textContent + " ↗";
      }
      viewer.showModal();

      display(Math.max(0, images.indexOf(figure.querySelector("img:not([hidden],[inert])"))));
    }
    const tour = (featured || figure.closest(".case-hero"))?.querySelector(".tour");
    const inspect = figure.id && document.querySelector(`[data-capture="${figure.id}"]`);
    if (inspect) {
      inspect.hidden = false;
      inspect.setAttribute("aria-haspopup", "dialog");
      inspect.addEventListener("click", open);
    }
    if (tour) {
      tour.hidden = false;
      tour.textContent = "Ver las " + group.querySelectorAll("figure img").length + " capturas";
      tour.addEventListener("click", open);
    }
    expand.addEventListener("click", open);
    figure.addEventListener("click", event => {
      if (event.target.matches("img, .showcase figure")) open();
    });
  });
}

if ("IntersectionObserver" in window && !reduced.matches) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        reveal.unobserve(entry.target);
      }
    }
  });
  document.querySelectorAll(".services article, .case figure").forEach(item => reveal.observe(item));
}

// Proyecta las órbitas y las partículas del fondo desde coordenadas 3D.
function renderOrbits(scene) {
  const canvas = scene.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const pause = document.querySelector(".motion");
  let paused = false;
  let visible = true;
  let frame = 0;
  let previous = 0;
  let time = 0;
  let x = 0, y = 0, targetX = 0, targetY = 0;
  const stars = Array.from({length: 215}, () => ({
    a: Math.random() * Math.PI * 2,
    b: Math.asin(Math.random() * 2 - 1),
    r: 260 + Math.random() * 190,
    size: Math.random() ** 4 * 1.9 + .5
  }));

  function project(u, v, w, tilt, roll) {
    const depth = v * Math.sin(tilt) + w * Math.cos(tilt);
    const h = v * Math.cos(tilt) - w * Math.sin(tilt);
    const scale = 1450 / (1450 - depth);
    return [(u * Math.cos(roll) - h * Math.sin(roll)) * scale,
      (u * Math.sin(roll) + h * Math.cos(roll)) * scale, scale];
  }

  function dot([u,v,scale], r, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(u, v, scale * r, 0, Math.PI * 2);
    ctx.fill();
  }

  function draw() {
    ctx.clearRect(-500,-500,1000,1000);
    for (const star of stars) {
      const angle = star.a + time * .043 + x * .14;
      const radius = star.r * Math.cos(star.b);
      const p = project(radius * Math.cos(angle), star.r * Math.sin(star.b),
        radius * Math.sin(angle), y * .16, -.3);
      dot(p, star.size, star.size > 1.45 ? "#ff783fa8" : "#efe9df7a");
    }
    for (let i = 0; i < 3; i++) {
      const tilt = 1.16 - i * .17 + y * .16 + Math.sin(time * .36 + i) * .058;
      const roll = -.53 + x * .17 + i * .14;
      const radius = 443 - 37 * i;
      const orbit = a => project(radius * Math.cos(a), radius * Math.sin(a), 0, tilt, roll);
      ctx.lineWidth = 1.15;
      ctx.strokeStyle = ["#efb99d52","#efb99d36","#ff731d5c"][i];
      ctx.setLineDash(i === 1 ? [2,7] : []);
      ctx.beginPath();
      for (let n = 0; n <= 160; n++) {
        const [u,v] = orbit(n * Math.PI / 80);
        ctx.lineTo(u, v);
      }
      ctx.stroke();
      for (let n = 0; n < 3; n++) {
        const p = orbit(time * (.21 + i * .07) + n * Math.PI * 2 / 3 + .37 + i * 1.42);
        dot(p, 12, "#ff581522");
        dot(p, 5, "#ff6121");
        dot(p, 2, "#ffdebb");
      }
    }
  }

  function tick(now) {
    const dt = Math.min(.05, (now - previous) / 1000);
    if (dt >= 1 / 45) {
      time += dt;
      previous = now;
      x += (targetX - x) * dt * 6;
      y += (targetY - y) * dt * 6;
      draw();
    }
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    pause.hidden = reduced.matches;
    if (visible && !document.hidden && !paused && !reduced.matches) {
      previous = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }
  function resize() {
    const size = Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 2));
    canvas.width = canvas.height = size;
    ctx.setTransform(size/1000,0,0,size/1000,size/2,size/2);
    draw();
  }
  resize();
  if ("ResizeObserver" in window) new ResizeObserver(resize).observe(scene);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }).observe(scene);
  }
  scene.addEventListener("pointermove", event => {
    if (paused || reduced.matches || event.pointerType === "touch") return;
    const box = scene.getBoundingClientRect();
    targetX = (event.clientX - box.left) / box.width * 2 - 1;
    targetY = (event.clientY - box.top) / box.height * 2 - 1;
    scene.style.setProperty("--tilt-x", -targetY * 9 + "deg");
    scene.style.setProperty("--tilt-y", targetX * 10 + "deg");
    scene.style.setProperty("--glow", (50 + targetX * 28) + "% " + (50 + targetY * 28) + "%");
  });
  function resetKey() {
    targetX = targetY = 0;
    ["--tilt-x", "--tilt-y", "--glow"].forEach(name => scene.style.removeProperty(name));
  }
  scene.addEventListener("pointerleave", resetKey);
  pause.addEventListener("click", () => {
    paused = !paused;
    resetKey();
    pause.setAttribute("aria-pressed", String(paused));
    pause.title = paused ? "Reanudar animación" : "Pausar animación";
    pause.setAttribute("aria-label", pause.title);
    sync();
  });
  document.addEventListener("visibilitychange", sync);
  reduced.addEventListener("change", sync);
  sync();
}
const machine = document.querySelector(".machine");
if (machine) renderOrbits(machine.querySelector(".key-art"));

// Simulaciones locales. Cada excepción cambia la decisión y el resultado.
const flow = document.querySelector(".flow");
if (flow) {
  const scenarios = [
    {
      sender: "Camila · Visita", message: "¿Pueden venir el martes a las 10:30 a cotizar unas ventanas?",
      exception: "Horario ocupado", topic: "visita",
      manual: ["Buscas el mensaje", "Copias los datos", "Revisas la agenda", "Escribes una respuesta"],
      auto: ["Solicitud recibida", "Cliente registrado", "Horario disponible", "Visita agendada"],
      fallback: ["Horario ocupado", "Alternativa preparada"],
      result: ["Martes · 10:30", "Proponer el martes a las 11:30"]
    },
    {
      sender: "Felipe · Cotización", message: "Quiero cotizar una terraza de 5 × 3 m en Tomé.",
      exception: "Faltan las medidas", alternate: "Quiero cotizar una terraza en Tomé.", topic: "cotizar",
      manual: ["Abres el correo", "Anotas la comuna", "Compruebas las medidas", "Reenvías la consulta"],
      auto: ["Consulta recibida", "Ficha creada en Tomé", "Medidas verificadas", "Asignada a ventas"],
      fallback: ["Ficha incompleta", "Pregunta preparada"],
      result: ["Terraza · 15 m² · Por cotizar", "¿Cuánto mide la terraza?"]
    },
    {
      sender: "Paula · Restaurante", message: "¿Tienen mesa para cuatro el viernes a las 21:00?",
      exception: "Salón completo", topic: "reserva",
      manual: ["Lees el chat", "Anotas el grupo", "Cuentas las mesas", "Confirmas la reserva"],
      auto: ["Solicitud recibida", "Grupo de 4 personas", "Mesa 6 disponible", "Reserva registrada"],
      fallback: ["Sin mesas libres", "Alternativa preparada"],
      result: ["Mesa 6 · Viernes · 21:00", "Ofrecer mesa a las 22:00"]
    },
    {
      sender: "Diego · Local centro", message: "Mostremos el 2×1 en jugos de 16:00 a 18:00.",
      exception: "Ya son las 18:00", topic: "promo",
      manual: ["Buscas el anuncio", "Seleccionas la TV", "Publicas la oferta", "Recuerdas retirarla"],
      auto: ["Aviso recibido", "Pantalla seleccionada", "Promoción vigente", "2×1 en pantalla"],
      fallback: ["Promoción finalizada", "Menú restaurado"],
      result: ["TV Centro · 2×1 hasta las 18:00", "TV Centro · Menú del día"]
    }
  ];
  const picker = flow.querySelector("select");
  const decisions = {
    visita: "M3 5h18v16H3zM7 3v5M17 3v5M3 10h18M8 15l3 3 5-5",
    cotizar: "M3 16 16 3l5 5L8 21zM7 12l3 3m0-6 2 2m1-5 3 3",
    reserva: "M3 8h18v4H3zM5 12v8m14-8v8M7 4v4m10-4v4",
    promo: "M2 4h20v14H2zM8 21h8M12 18v3M10 8l5 3-5 3z"
  };
  const examples = document.querySelector(".examples");
  const buttons = examples.querySelectorAll("button");
  examples.hidden = false;
  buttons.forEach((button, index) => button.addEventListener("click", () => {
    picker.selectedIndex = index;
    picker.dispatchEvent(new Event("change"));
  }));
  const exception = flow.querySelector("input");
  const [manual, automate] = flow.querySelectorAll(".flow-switch button");
  const steps = [...flow.querySelectorAll("li")];
  const status = flow.querySelector("[role=status]");
  const contact = document.querySelector('[data-call="demo"]');
  let timer;
  function run(active, fromHero = false, initial = false) {
    clearTimeout(timer);
    const example = scenarios[picker.selectedIndex];
    const blocked = exception.checked;
    buttons.forEach((button, index) => button.setAttribute("aria-pressed", String(index === picker.selectedIndex)));
    if (!initial) measure("demo_interaction", {scenario:example.topic, mode:active ? "auto" : "manual", exception:blocked});
    delete status.dataset.state;
    steps[2].querySelector("path").setAttribute("d", decisions[example.topic]);
    const outputs = blocked ? [...example.auto.slice(0,2), ...example.fallback] : example.auto;
    flow.querySelector(".flow-from").textContent = example.sender;
    flow.querySelector(".flow-message").textContent = "“" + (blocked && example.alternate || example.message) + "”";
    flow.querySelector(".exception span").textContent = example.exception;
    configureCall(contact, example.topic);
    manual.setAttribute("aria-pressed", String(!active));
    automate.setAttribute("aria-pressed", String(active));
    flow.classList.toggle("automatic", active);
    steps.forEach((step,i) => {
      step.classList.remove("done", "needs-review");
      step.querySelector("span").textContent = active ? "Pendiente" : example.manual[i];
    });
    status.textContent = active ? "Procesando…" : "4 pasos manuales · Prueba Automatizar";
    if (!active) return;
    function advance(i) {
      steps[i].classList.add("done");
      steps[i].querySelector("span").textContent = outputs[i];
      if (i === steps.length - 1) {
        const review = blocked && example.topic !== "promo";
        if (review) steps[3].classList.add("needs-review");
        status.dataset.state = review ? "review" : "complete";
        status.textContent = (review ? "Revisar · " : "✓ ") + example.result[Number(blocked)];
        measure("demo_result", {scenario:example.topic, result:status.dataset.state});
      } else if (reduced.matches) advance(i+1);
      else timer = setTimeout(() => advance(i+1), 510);
    }
    if (fromHero && !reduced.matches) timer = setTimeout(() => advance(0), 650);
    else advance(0);
  }
  flow.querySelectorAll("[hidden]").forEach(el => el.hidden = false);
  run(false, false, true);
  manual.addEventListener("click", () => run(false));
  automate.addEventListener("click", () => run(true));
  picker.addEventListener("change", () => {
    exception.checked = false;
    run(true);
  });
  exception.addEventListener("change", () => run(true));
  machine.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (!reduced.matches) {
      const key = machine.querySelector("img");
      key.animate([{scale: "1"}, {scale: ".91",translate:"0 6%"}, {scale:"1"}], {duration:320});
      machine.querySelector("canvas").animate([{filter:"none"}, {filter:"brightness(3)",scale:"1.12"}, {filter:"none"}], {duration:480});
    }
    run(true, true);
  });
}

// El acceso se reserva para pausas con espacio libre. Nunca se mueve el texto al mostrarlo.
const dock = document.querySelector(".dock");
if (dock) {
  const mobile = matchMedia("(max-width: 720px)");
  const intro = document.querySelector(".hero, .offering, .case-hero, .nfc-overview");
  const blockers = document.querySelectorAll("main [data-call], footer, .demo, .experiment, #demo-nfc, .flow, .showcase, .sample, .gallery, .case figure");
  const reading = document.querySelectorAll("main :is(h1,h2,h3,p,a,li,dd,dt,summary,button,svg,img,video,figcaption)");
  let timer;
  function updateDock() {
    if (document.activeElement === dock) return;
    dock.hidden = true;
    if (!mobile.matches || !intro || intro.getBoundingClientRect().bottom > 0) return;
    const overlaps = (el, top) => {
      const rect = el.getBoundingClientRect();
      return rect.height && rect.top < innerHeight && rect.bottom > top;
    };
    for (const el of blockers) if (overlaps(el, 0)) return;
    for (const el of reading) {
      if (overlaps(el, innerHeight - 78)) {
        header.classList.add("contact-ready");
        return;
      }
    }
    dock.hidden = false;
  }
  function scheduleDock() {
    clearTimeout(timer);
    header.classList.remove("contact-ready");
    if (document.activeElement !== dock) dock.hidden = true;
    if (mobile.matches) timer = setTimeout(updateDock, 320);
  }
  window.addEventListener("scroll", scheduleDock, {passive:true});
  window.addEventListener("resize", scheduleDock);
  document.addEventListener("toggle", scheduleDock, true);
  dock.addEventListener("blur", scheduleDock);
  scheduleDock();
}

// Las simulaciones usan ejemplos locales y nunca envían datos.
const experiment = document.querySelector(".experiment");
if (experiment) {
  const choices = experiment.querySelector("[role=group]");
  const results = experiment.querySelectorAll(".result");
  choices.hidden = false;
  choices.querySelectorAll("button").forEach((button, index, buttons) => {
    button.addEventListener("click", () => {
      buttons.forEach((item, i) => item.setAttribute("aria-pressed", String(i === index)));
      results.forEach((item, i) => item.hidden = i !== index);
    });
  });
}

const timeline = document.querySelector(".timeline");
if (timeline && "IntersectionObserver" in window && !reduced.matches) {
  const progress = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    timeline.classList.add("in-view");
    progress.disconnect();
  }, {threshold: 0.18});
  progress.observe(timeline);
}
