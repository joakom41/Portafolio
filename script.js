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

function createGlassSpherePainter(canvas) {
  const gl = canvas.getContext("webgl", {alpha: true, premultipliedAlpha: false});
  if (!gl) return null;

  function compile(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
  }

  const vertex = compile(gl.VERTEX_SHADER, `
    attribute vec2 position;
    void main() { gl_Position = vec4(position, 0.0, 1.0); }
  `);
  const fragment = compile(gl.FRAGMENT_SHADER, `
    precision highp float;
    uniform float resolution;
    uniform float angle;

    float gaussian(float x, float width) {
      return exp(-width * x * x);
    }

    void main() {
      vec2 point = gl_FragCoord.xy / resolution * 2.0 - 1.0;
      float distanceFromCenter = length(point);
      float edge = 2.5 / resolution;
      float alpha = 1.0 - smoothstep(1.0 - edge, 1.0, distanceFromCenter);
      vec3 normal = vec3(point, sqrt(max(0.0, 1.0 - dot(point, point))));
      float facing = normal.z;
      float longitude = atan(point.x, facing) + angle;
      float wave = -0.06 + 0.17 * sin(2.0 * longitude + 0.3) + 0.075 * sin(3.0 * longitude - 0.8);
      float band = point.y - wave;

      float rim = pow(1.0 - facing, 3.2);
      float crown = gaussian(point.y - 0.91, 31.0);
      float highlight = pow(max(dot(normal, normalize(vec3(-0.37, 0.76, 0.53))), 0.0), 33.0);
      float bounce = gaussian(point.y + 0.83, 15.0) * gaussian(point.x - 0.12, 4.0);
      float ribbon = gaussian(band, 116.0) * (0.3 + 0.7 * facing);
      float glint = gaussian(band - 0.025, 730.0) * (0.55 + 0.45 * cos(longitude - 0.8));
      float shadow = gaussian(band + 0.14, 39.0) * facing;

      vec3 color = vec3(0.066, 0.092, 0.12) + vec3(0.028, 0.037, 0.044) * facing;
      color += vec3(0.58, 0.61, 0.63) * crown * (0.56 + 0.44 * facing);
      color += vec3(0.23, 0.30, 0.34) * rim;
      color += vec3(0.32, 0.35, 0.35) * highlight;
      color += vec3(0.12, 0.20, 0.24) * bounce;
      color += vec3(0.14, 0.39, 0.57) * ribbon + vec3(0.18, 0.32, 0.42) * glint;
      color -= vec3(0.042, 0.046, 0.05) * shadow;
      gl_FragColor = vec4(color, alpha);
    }
  `);
  if (!vertex || !fragment) return null;

  const program = gl.createProgram();
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "position");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  const resolution = gl.getUniformLocation(program, "resolution");
  const rotation = gl.getUniformLocation(program, "angle");

  function resize(width) {
    const pixels = Math.min(1536, Math.max(1, Math.ceil(width * window.devicePixelRatio)));
    if (canvas.width !== pixels || canvas.height !== pixels) {
      canvas.width = canvas.height = pixels;
      gl.viewport(0, 0, pixels, pixels);
      gl.uniform1f(resolution, pixels);
    }
  }

  resize(canvas.clientWidth || 420);
  return {
    resize,
    paint(angle) {
      gl.uniform1f(rotation, angle);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}

function createFallbackSpherePainter(canvas) {
  const context = canvas.getContext("2d");
  if (!context) return () => {};

  const size = 420;
  canvas.width = canvas.height = size;
  const image = context.createImageData(size, size);
  const samples = [];
  const radius = (size - 3) / 2;
  for (let row = 0; row < size; row++) {
    for (let column = 0; column < size; column++) {
      const x = (column + .5 - size / 2) / radius;
      const y = (size / 2 - row - .5) / radius;
      const depth = 1 - x * x - y * y;
      if (depth <= 0) continue;
      const z = Math.sqrt(depth);
      const crown = Math.exp(-((y - .87) ** 2) * 22) * (.66 + z * .34);
      const rim = (1 - z) ** 3;
      const foot = Math.exp(-((y + .87) ** 2 + (x - .14) ** 2) * 11);
      const light = .14 + crown * .69 + rim * .27 + foot * .24;
      const offset = (row * size + column) * 4;
      image.data[offset + 3] = Math.min(255, depth * 85 * 255);
      samples.push({offset, y, z, light, longitude: Math.atan2(x, z)});
    }
  }

  return (angle) => {
    for (const {offset, y, z, light, longitude} of samples) {
      const phase = longitude + angle;
      const wave = -.05 + Math.sin(phase * 2 + .3) * .17 + Math.sin(phase * 3 - .8) * .075;
      const distance = y - wave;
      const glow = Math.exp(-((distance - .018) ** 2) * 105) * (.34 + .66 * z);
      const shade = Math.exp(-((distance + .13) ** 2) * 33) * .13 * z;
      const value = light - shade;
      image.data[offset] = value * 235 + glow * 75;
      image.data[offset + 1] = value * 242 + glow * 131;
      image.data[offset + 2] = value * 247 + glow * 166;
    }
    context.putImageData(image, 0, 0);
  };
}

function createServiceSphere(canvas, serviceCount, onTurn) {
  const renderer = createGlassSpherePainter(canvas) || {paint: createFallbackSpherePainter(canvas)};
  const step = Math.PI * 2 / serviceCount;
  let angle = 0;
  let target = 0;
  let velocity = 0;
  let frame = 0;
  let previousTime = 0;
  let response = 12;

  function paint() {
    renderer.paint(angle);
    onTurn(angle);
  }

  if (renderer.resize && "ResizeObserver" in window) {
    new ResizeObserver(([entry]) => {
      renderer.resize(entry.contentRect.width);
      paint();
    }).observe(canvas);
  }

  function tick(now) {
    const elapsed = Math.min((now - previousTime) / 1000, .05);
    previousTime = now;
    // Retain angular velocity when a click or drag redirects the spring.
    const offset = angle - target;
    const direction = velocity + response * offset;
    const decay = Math.exp(-response * elapsed);
    angle = target + (offset + direction * elapsed) * decay;
    velocity = (velocity - response * direction * elapsed) * decay;
    if (Math.abs(angle - target) < .003 && Math.abs(velocity) < .03) {
      angle = target;
      velocity = 0;
      frame = 0;
      paint();
      return;
    }
    paint();
    frame = requestAnimationFrame(tick);
  }

  return {
    getPosition() { return angle / step; },
    turnTo(position, animate, dragging = false) {
      target = position * step;
      response = dragging ? 30 : 12;
      if (!animate || (!frame && target === angle)) {
        cancelAnimationFrame(frame);
        frame = 0;
        angle = target;
        velocity = 0;
        paint();
      } else if (!frame) {
        previousTime = performance.now();
        frame = requestAnimationFrame(tick);
      }
    },
  };
}

const serviceDisplay = document.querySelector(".service-display");
if (serviceDisplay) {
  const serviceList = document.querySelector(".service-list");
  const carousel = serviceList.closest(".service-carousel");
  const detail = serviceDisplay.querySelector(".service-detail");
  const serviceCount = serviceList.children.length;
  const services = Array.from(serviceList.children).map((item, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = item.querySelector("h3").textContent;
    button.setAttribute("aria-controls", detail.id);
    item.style.setProperty("--orbit-offset", `${index * 360 / serviceCount}deg`);
    const panel = document.createElement("div");
    panel.append(...item.children);
    detail.append(panel);
    item.append(button);
    return {button, panel};
  });
  const sphere = carousel.querySelector(".service-scene");
  const rotation = createServiceSphere(sphere, serviceCount, (angle) => {
    serviceList.style.setProperty("--orbit-angle", `${90 - angle * 180 / Math.PI}deg`);
  });
  sphere.hidden = false;
  let position = 0;
  let gesture;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function serviceIndex(index) {
    return ((index % serviceCount) + serviceCount) % serviceCount;
  }

  function selectService(index) {
    position = index;
    const selected = serviceIndex(index);
    rotation.turnTo(position, !reducedMotion.matches);
    services.forEach(({button, panel}, i) => {
      button.setAttribute("aria-pressed", String(i === selected));
      panel.setAttribute("aria-hidden", String(i !== selected));
    });
  }

  services.forEach(({button}, i) => {
    button.addEventListener("click", () => {
      const delta = serviceIndex(i - position);
      selectService(position + (delta > serviceCount / 2 ? delta - serviceCount : delta));
    });
  });

  serviceDisplay.querySelectorAll("[data-service-step]").forEach((button) => {
    button.addEventListener("click", () => selectService(position + Number(button.dataset.serviceStep)));
  });

  carousel.addEventListener("pointerdown", (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    gesture = {id: event.pointerId, x: event.clientX, y: event.clientY, dragging: false};
  });

  carousel.addEventListener("pointermove", (event) => {
    if (gesture?.id !== event.pointerId) return;
    const distance = event.clientX - gesture.x;
    if (!gesture.dragging && Math.abs(distance) > 10 && Math.abs(distance) > Math.abs(event.clientY - gesture.y)) {
      gesture.dragging = true;
      gesture.start = rotation.getPosition();
      carousel.setPointerCapture(event.pointerId);
      carousel.classList.add("is-dragging");
    }
    if (gesture.dragging && !reducedMotion.matches) {
      const slide = distance / Math.min(150, carousel.clientWidth * .4);
      const preview = Math.max(-1, Math.min(1, slide));
      rotation.turnTo(gesture.start + preview, true, true);
    }
  });

  function finishGesture(event) {
    if (gesture?.id !== event.pointerId) return;
    const distance = event.clientX - gesture.x;
    const {dragging} = gesture;
    gesture = undefined;
    carousel.classList.remove("is-dragging");
    if (event.type === "pointerup" && dragging && Math.abs(distance) >= 36) {
      selectService(position + Math.sign(distance));
    } else if (dragging) {
      rotation.turnTo(position, !reducedMotion.matches);
    }
  }

  carousel.addEventListener("pointerup", finishGesture);
  carousel.addEventListener("pointercancel", finishGesture);
  carousel.addEventListener("lostpointercapture", finishGesture);
  serviceDisplay.hidden = false;
  carousel.classList.add("is-enhanced");
  selectService(0);
}

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.remove("is-awaiting");
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        entry.target.classList.add("did-enter");
      }
      observer.unobserve(entry.target);
    }
  }, {threshold: 0.12});
  document.querySelectorAll("[data-reveal]").forEach((section) => {
    if (section.dataset.reveal === "catalog") section.classList.add("is-awaiting");
    observer.observe(section);
  });
}

