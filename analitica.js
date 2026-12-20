(() => {
  const id = document.querySelector('meta[name="studio-ga4"]')?.content;
  const containerId = document.querySelector('meta[name="studio-gtm"]')?.content;
  if (!id && !containerId) return;
  const storageKey = "sadoc-analytics-preference";
  let preference;
  try { preference = localStorage.getItem(storageKey); } catch {}
  let started = false;
  let allowed = preference === "yes";
  const layer = window.dataLayer ||= [];
  const tag = (...args) => {
    function send() { layer.push(arguments); }
    send(...args);
  };
  const cleanUrl = new URL(location.pathname, location.origin).href;
  let referrer = "";
  try { referrer = new URL(document.referrer).origin; } catch {}

  function start() {
    if (id) window["ga-disable-" + id] = false;
    if (started) {
      tag("consent", "update", {analytics_storage: "granted"});
      if (!containerId) tag("event", "page_view");
      return;
    }
    started = true;
    tag("consent", "default", {analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied"});
    if (containerId) {
      layer.push({"gtm.start": Date.now(), event: "gtm.js"});
      const script = document.createElement("script");
      script.async = true;
      script.src = "https://www.googletagmanager.com/gtm.js?id=" + encodeURIComponent(containerId);
      document.head.append(script);
      return;
    }
    tag("js", new Date());
    tag("config", id, {
      page_location: cleanUrl, page_referrer: referrer,
      allow_google_signals: false, allow_ad_personalization_signals: false
    });
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
    document.head.append(script);
  }
  document.addEventListener("call_intent", ({detail}) => {
    if (!allowed || !started || detail.channel !== "whatsapp") return;
    const parameters = {cta_section: detail.placement, cta_page: detail.page, cta_topic: detail.topic};
    if (containerId) layer.push({event: "whatsapp_click", ...parameters});
    else tag("event", "whatsapp_click", parameters);
  });

  const panel = document.createElement("dialog");
  panel.className = "analytics-dialog";
  panel.setAttribute("aria-label", "Preferencias de medición");
  panel.innerHTML = '<p><strong>Medición de visitas</strong></p><p>Google Analytics nos ayuda a saber qué páginas se visitan y desde qué sección se inicia el contacto por WhatsApp. Puedes elegir si quieres participar.</p><form method="dialog"><button value="no">Rechazar</button><button value="yes">Permitir medición</button></form>';
  document.body.append(panel);
  const preferences = document.createElement("button");
  preferences.className = "analytics-settings";
  preferences.type = "button";
  preferences.textContent = "Preferencias de medición";
  document.querySelector(".credits")?.append(preferences);
  preferences.addEventListener("click", () => { panel.returnValue = ""; panel.showModal(); });
  panel.addEventListener("close", () => {
    if (!["yes", "no"].includes(panel.returnValue)) return;
    const previouslyAllowed = allowed;
    allowed = panel.returnValue === "yes";
    try { localStorage.setItem(storageKey, panel.returnValue); } catch {}
    if (allowed && !previouslyAllowed) start();
    if (!allowed && previouslyAllowed && started) {
      if (id) window["ga-disable-" + id] = true;
      tag("consent", "update", {analytics_storage: "denied"});
    }
  });
  if (allowed) start();
  if (!preference) panel.show();
})();
