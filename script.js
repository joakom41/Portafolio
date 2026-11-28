const contact = {
  whatsappNumber: "56937623670",
  whatsappMessage: "Hola, Joaquín. Vi tu portafolio y me gustaría conversar sobre una idea para mi negocio.",
};

if (/^[1-9][0-9]{7,14}$/.test(contact.whatsappNumber)) {
  const url = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(contact.whatsappMessage)}`;
  document.querySelectorAll("[data-whatsapp]").forEach((link) => {
    link.href = url;
    link.firstChild.textContent = (link.dataset.whatsappLabel || "WhatsApp") + " ";
  });
}

const serviceDisplay = document.querySelector(".service-display");
if (serviceDisplay) {
  const serviceList = document.querySelector(".service-list");
  const detail = serviceDisplay.querySelector(".service-detail");
  const services = Array.from(serviceList.children).map((item) => {
    const title = item.querySelector("h3");
    const description = item.querySelector("p");
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = title.textContent;
    button.setAttribute("aria-controls", detail.id);
    item.replaceChildren(button);
    return {button, title: title.textContent, description: description.textContent, theme: item.dataset.service};
  });
  let selected = 0;

  function selectService(index, moveFocus = false) {
    selected = (index + services.length) % services.length;
    const current = services[selected];
    services.forEach(({button}, i) => button.setAttribute("aria-pressed", String(i === selected)));
    serviceDisplay.dataset.theme = current.theme;
    serviceDisplay.style.setProperty("--phase", `${selected * 31}deg`);
    detail.querySelector("h3").textContent = current.title;
    detail.querySelector("p").textContent = current.description;
    if (moveFocus) current.button.focus({preventScroll: true});
    if (serviceList.clientWidth < serviceList.scrollWidth) {
      serviceList.scrollLeft = current.button.offsetLeft - 5;
    }
  }

  services.forEach(({button}, index) => {
    button.addEventListener("click", () => selectService(index));
    button.addEventListener("keydown", (event) => {
      const targets = {ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: services.length - 1};
      if (!Object.hasOwn(targets, event.key)) return;
      event.preventDefault();
      selectService(targets[event.key], true);
    });
  });
  serviceDisplay.querySelectorAll("[data-service-step]").forEach((button) => {
    button.addEventListener("click", () => selectService(selected + Number(button.dataset.serviceStep)));
  });
  serviceDisplay.hidden = false;
  serviceList.classList.add("is-enhanced");
  selectService(0);
}

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        entry.target.classList.add("did-enter");
      }
      observer.unobserve(entry.target);
    }
  }, {threshold: 0.12});
  document.querySelectorAll("[data-reveal]").forEach((section) => observer.observe(section));
}

