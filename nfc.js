// Dos mallas con perfiles redondeados. Se dibujan al interactuar o cambiar el tamaño.
function makeModel(canvas) {
  const gl = canvas.getContext("webgl", {alpha: true, antialias: true});
  if (!gl) return null;
  const program = gl.createProgram();
  function shader(type, source) {
    const unit = gl.createShader(type);
    gl.shaderSource(unit, source);
    gl.compileShader(unit);
    if (!gl.getShaderParameter(unit, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(unit));
    gl.attachShader(program, unit);
    gl.deleteShader(unit);
  }
  shader(gl.VERTEX_SHADER, `
    attribute vec3 position, normal;
    attribute vec2 uv;
    uniform vec3 rotation;
    uniform float reach;
    varying vec2 tex;
    varying vec3 n, p;
    vec3 rotate(vec3 v) {
      vec3 c=cos(rotation), s=sin(rotation);
      v.xz=mat2(c.y,-s.y,s.y,c.y)*v.xz;
      v.yz=mat2(c.x,s.x,-s.x,c.x)*v.yz;
      v.xy=mat2(c.z,s.z,-s.z,c.z)*v.xy;
      return v;
    }
    void main() {
      p=rotate(position)-vec3(0.,0.,reach*1.22);
      n=rotate(normal);
      tex=uv;
      gl_Position=vec4(p.xy, -p.z*0.35, 1.-p.z*0.18);
    }`);
  shader(gl.FRAGMENT_SHADER, `
    precision highp float;
    varying vec3 n,p;
    varying vec2 tex;
    uniform float card;
    uniform sampler2D artwork;
    float edge(float d, float w) { return 1.-smoothstep(w,w+.005,abs(d)); }
    void main() {
      vec3 N=normalize(n), V=normalize(vec3(0.,0.,5.56)-p);
      vec3 R=reflect(-V,N);
      vec3 orange=vec3(1.,.34,.075);
      vec3 base=vec3(.116,.115,.121);
      float shine=1.;
      if(card>0.5) {
        vec4 print=texture2D(artwork,tex);
        base=mix(base, print.rgb, print.a);
        shine=1.3;
      } else {
        float y=abs(tex.y);
        vec2 mark=vec2(tex.x,tex.y*.242);
        float distance=length(mark);
        if(y<1.) {
          // Aro de la antena, surcos y dos líneas de borde.
          float outline=edge(distance-.173,.006);
          float arcs=0.;
          for(int i=0;i<4;i++) {
            vec2 v=mark+vec2(.161,0.);
            arcs=max(arcs,edge(length(v)-(.105+float(i)*.037),.008)*smoothstep(-.01,.0,v.x-abs(v.y)*1.58));
          }
          float grooves=smoothstep(.27,.32,abs(mark.x))*smoothstep(.7,.96,cos(mark.x*163.));
          base*=1.-.35*grooves;
          base=mix(base,vec3(.04),1.-smoothstep(.165,.17,distance));
          base=mix(base,orange,max(outline,edge(y-.85,.019)));
          base=mix(base,vec3(.96,.91,.82),arcs);
        } else {
          base*=.71;
        }
      }
      float light=max(0.,dot(N,normalize(vec3(-.45,.84,.65))));
      float rim=pow(1.-max(0.,dot(V,N)),3.);
      vec3 color=base*(.56+.98*light);
      color+=vec3(.88,.91,1.)*shine*(.32*pow(max(0.,dot(R,normalize(vec3(-.57,.72,.32)))),18.)
          +.46*pow(max(0.,R.y),14.)+.14*rim);
      color+=orange*(.9*pow(max(0.,dot(R,normalize(vec3(.95,.22,-.3)))),8.)+.24*rim);
      color+=vec3(.023)*(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.54)-.5);
      gl_FragColor=vec4(color,1.);
    }`);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);

  // El diseño de la tarjeta es una textura local, sin dependencias de red.
  const sheet = document.createElement("canvas");
  sheet.width = 1024;
  sheet.height = 640;
  const ink = sheet.getContext("2d");
  ink.fillStyle = "#151517";
  ink.fillRect(0,0,1024,640);
  ink.strokeStyle = "#ff682b";
  ink.lineWidth = 5;
  for (let i = 0; i < 22; i++) {
    ink.beginPath();
    ink.ellipse(1035,660,160+i*20,280+i*12,-.56,0,Math.PI*2);
    ink.stroke();
  }
  ink.fillStyle = "#ff682b";
  ink.font = "italic 900 112px Arial";
  ink.fillText("JS",65,150);
  ink.strokeStyle = "#fffaf0";
  ink.lineCap = "round";
  ink.lineWidth = 10;
  for (let i = 0; i < 4; i++) {
    ink.beginPath();
    ink.arc(833,113,45+i*20,-.55,.55);
    ink.stroke();
  }
  ink.fillStyle = "#fffaf0";
  ink.font = "bold 52px Arial";
  ink.fillText("Joaquín Sadoc Moreno L.",65,505);
  ink.font = "34px Arial";
  ink.fillText("Desarrollador de software",68,560);
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D,texture);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,sheet);

  const vertices = [], indices = [];
  function grid(cols,rows,point) {
    const first = vertices.length/8;
    for (let row=0;row<=rows;row++) {
      for (let col=0;col<=cols;col++) {
        const a=vertices.length/8, b=a+cols+1;
        vertices.push(...point(col,row));
        if (row<rows && col<cols) indices.push(a,b,a+1,a+1,b,b+1);
      }
    }
    return first;
  }

  // Sección transversal de silicona con bisel interior y exterior.
  const profile=[];
  for (let corner=0;corner<4;corner++) {
    for(let i=0;i<=7;i++) {
      const angle=(corner+i/7)*Math.PI/2;
      const u=Math.cos(angle), v=Math.sin(angle);
      profile.push([.747+(corner===0||corner===3 ? .034:-.034)+u*.018,
        (corner<2 ? .192:-.192)+v*.018,u,v]);
    }
  }
  profile.push(profile[0]);
  grid(224,profile.length-1,(i,j)=>{
    const a=(i/224-.5)*Math.PI*2;
    const [radius,height,u,v]=profile[j];
    const pad=Math.exp(-Math.pow(a/.33,4));
    const r=radius+.045*pad, h=height*(1+.26*pad);
    const x=Math.sin(a),z=Math.cos(a);
    const slope=4*a**3*pad/.33**4*(u*.045+v*height*.26)/r;
    // Separa las coordenadas del reverso para que la marca solo aparezca por fuera.
    const outer = j === 0 || j >= profile.length - 2;
    return [r*x,h,r*z, u*x+slope*z,v,u*z-slope*x,
      outer ? a*.79 : 4+a*.79, outer ? height/.193 : Math.sign(height)*1.001];
  });
  const bandCount=indices.length;

  // Contorno extruido de la tarjeta, con radio de esquina y grosor visibles.
  grid(68,3,(i,j)=>{
    const corner=Math.floor(i/17)%4, angle=(corner+(i%17)/16)*Math.PI/2;
    const x=(corner===0||corner===3 ? .76:-.76)+Math.cos(angle)*.069;
    const y=(corner<2 ? .45:-.45)+Math.sin(angle)*.069;
    const side=j===1||j===2, sign=j<2?1:-1;
    return [side?x:0,side?y:0,sign*.024,0,0,sign,
      side ? .5+sign*x/1.66:.5,side ? .5-y/1.04:.5];
  });

  function buffer(type,data) {
    gl.bindBuffer(type,gl.createBuffer());
    gl.bufferData(type,data,gl.STATIC_DRAW);
  }
  buffer(gl.ARRAY_BUFFER,new Float32Array(vertices));
  buffer(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(indices));
  for (const [name,length,offset] of [["position",3,0],["normal",3,12],["uv",2,24]]) {
    const slot=gl.getAttribLocation(program,name);
    gl.enableVertexAttribArray(slot);
    gl.vertexAttribPointer(slot,length,gl.FLOAT,false,32,offset);
  }
  const rotation=gl.getUniformLocation(program,"rotation");
  const card=gl.getUniformLocation(program,"card");
  const reach=gl.getUniformLocation(program,"reach");
  return (isCard,angle,tilt,t)=>{
    gl.uniform1f(reach,t);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform1f(card,isCard?1:0);
    gl.uniform3f(rotation, (isCard ? .23-t*.19 : .64-t*.33)+tilt,
      (isCard ? -.31+t*.98 : -.17+t*1.52)+angle, isCard ? .18-t*.27 : .40-t*.24);
    gl.drawElements(gl.TRIANGLES,isCard?indices.length-bandCount:bandCount,gl.UNSIGNED_SHORT,isCard?bandCount*2:0);
  };
}

// La lectura es una simulación local. Las acciones de contacto requieren otro toque.
function activateNfc(stage) {
  stage.hidden = false;
  const devices = [...stage.querySelectorAll(".devices button")];
  const uses = stage.querySelectorAll(".use");
  const apps = stage.querySelectorAll(".app");
  const phone = stage.querySelector(".phone");
  const model = stage.querySelector(".model");
  const token = model.querySelector(".token");
  const canvas = model.querySelector("canvas");
  const photo = model.querySelector("img");
  const counter = stage.querySelector(".step-count");
  const swipe = stage.querySelector(".swipe-tip");
  const tap = stage.querySelector(".tap-tip");
  const retry = stage.querySelector(".retry");
  const status = stage.querySelector(".nfc-status");
  const lock = phone.querySelector(".lock-screen");
  const notice = phone.querySelector(".nfc-notice");
  const page = phone.querySelector(".phone-page");
  const close = page.querySelector("button");
  const labels = ["Tarjeta digital", "Carta digital", "Reservas", "Opiniones"];
  const actions = ["Abrir contacto de Joaquín Sadoc", "Abrir carta del restaurante", "Ver horarios disponibles", "Dejar una reseña"];
  const quiet = matchMedia("(prefers-reduced-motion: reduce)");
  let current = 0, isCard = false, draw, frame, drag, path, progress = 0;
  let phase = "ready", moved = false;

  const date = new Intl.DateTimeFormat("es-CL",{weekday:"long",day:"numeric",month:"long"});
  const time = new Intl.DateTimeFormat("es-CL",{hour:"2-digit",minute:"2-digit",hourCycle:"h23"});
  function updateClock() {
    const now = new Date();
    phone.querySelector(".lock-date").textContent = date.format(now);
    phone.querySelector(".lock-time").textContent = phone.querySelector(".tiny-clock").textContent = time.format(now);
  }
  const details = stage.closest("details");
  let timer;
  function syncClock() {
    clearInterval(timer);
    if (details.open && !document.hidden) {
      updateClock();
      timer = setInterval(updateClock, 60000);
    } else {
      reset();
    }
  }

  // La antena de la demo está detrás del tercio superior de la pantalla.
  function measure() {
    const from = model.getBoundingClientRect(), to = phone.getBoundingClientRect();
    path = {
      x: to.left + to.width*.2 - from.left - from.width*.80,
      y: to.top + to.height*.24 - from.top - from.height*.5,
      arc: Math.min(48,from.width*.12)
    };
  }
  function pose(t, angle=0, tilt=0) {
    progress = t;
    const x = path.x*t, y = path.y*t - Math.sin(Math.PI*t)*path.arc;
    token.style.transform = `translate3d(${x}px,${y}px,0) scale(${draw ? 1 : 1-t*.34})`;
    token.style.setProperty("--lift",t);
    phone.style.setProperty("--reach",t);
    if (draw) draw(isCard,angle,tilt,t);
  }
  function rest() {
    cancelAnimationFrame(frame);
    measure();
    pose(0);
  }
  function travel(target, duration, done, turn=0) {
    cancelAnimationFrame(frame);
    const start = progress, t0 = performance.now();
    function step(now) {
      const p = quiet.matches ? 1 : Math.min(1,Math.max(0,(now-t0)/duration));
      const ease = p*p*(3-2*p);
      pose(start+(target-start)*ease,turn*(1-ease));
      if (p<1) frame=requestAnimationFrame(step);
      else if (done) done();
    }
    step(t0);
  }

  function show(next) {
    phase = stage.dataset.phase = next;
    const notified = next==="notified", open = next==="open";
    notice.hidden = tap.hidden = !notified;
    page.hidden = retry.hidden = !open;
    lock.setAttribute("aria-hidden",String(open));
    swipe.hidden = notified || open;
    model.setAttribute("aria-label", "Acercar la "+(isCard?"tarjeta":"pulsera")+" al celular");
    status.textContent = notified ? "Etiqueta NFC detectada. Toca la notificación." :
      open ? "Se abrió la página de "+labels[current].toLowerCase()+"." : "";
  }
  function reset(focus=false) {
    drag = null;
    show("ready");
    rest();
    if (focus) model.focus({preventScroll:true});
  }
  function detect() {
    show("notified");
    if (document.activeElement===model || document.activeElement===swipe || document.activeElement===document.body) {
      notice.focus({preventScroll:true});
    }
    // Mantener el contacto un instante antes de separar el objeto y el teléfono.
    const start = performance.now();
    function separate(now) {
      if (now-start<230 && !quiet.matches) frame=requestAnimationFrame(separate);
      else travel(0,660);
    }
    separate(start);
  }
  function scan() {
    if (phase==="moving") return;
    if (phase!=="ready") reset();
    measure();
    show("moving");
    travel(1,Math.max(100,640*(1-progress)),detect);
  }
  notice.addEventListener("click",()=>{
    if (phase!=="notified") return;
    show("open");
    travel(0,Math.max(100,480*progress));
    close.focus({preventScroll:true});
  });
  close.addEventListener("click",()=>reset(true));
  retry.addEventListener("click",()=>reset(true));
  swipe.addEventListener("click",scan);
  model.addEventListener("click",event=>{
    if (event.detail && moved) return;
    scan();
  });

  function select(index) {
    current = (index+uses.length)%uses.length;
    counter.textContent = "0" + (current+1) + " / 0" + uses.length;
    uses.forEach((item,i) => item.hidden = apps[i].hidden = i !== current);
    notice.querySelector(".notice-action").textContent = actions[current];
    page.querySelector(".page-bar span").textContent = labels[current];
    reset(phone.contains(document.activeElement));
  }
  function fallback() {
    photo.src = isCard ? "assets/img/nfc-tarjetas-estudio.webp" : "assets/img/nfc-pulsera-estudio.webp";
    photo.hidden=false;
    canvas.hidden=true;
  }
  devices.forEach((button,i) => button.addEventListener("click",()=>{
    isCard = i===1;
    devices.forEach((item,n)=>item.setAttribute("aria-pressed",String(n===i)));
    if (!draw) fallback();
    reset();
    travel(0,500,null,-1.25);
  }));
  stage.querySelectorAll("[data-step]").forEach(button=>{
    button.addEventListener("click",()=>select(current+Number(button.dataset.step)));
  });
  stage.addEventListener("keydown",event=>{
    if (event.key==="Escape") reset(true);
    if (event.key==="ArrowRight" || event.key==="ArrowLeft") {
      event.preventDefault();
      select(current+(event.key==="ArrowRight"?1:-1));
    }
  });

  // El botón conserva su área de captura mientras la malla se mueve hacia el teléfono.
  model.addEventListener("pointerdown", event=>{
    if (event.button!==0 || !event.isPrimary) return;
    moved = false;
    if (phase==="moving") return;
    if (phase!=="ready") reset();
    rest();
    drag = {id:event.pointerId,x:event.clientX,y:event.clientY};
    model.setPointerCapture(event.pointerId);
  });
  model.addEventListener("pointermove",event=>{
    if (!drag) {
      if (phase==="ready" && !quiet.matches && event.pointerType==="mouse") {
        const box=model.getBoundingClientRect();
        cancelAnimationFrame(frame);
        pose(0,((event.clientX-box.left)/box.width-.5)*.82,((event.clientY-box.top)/box.height-.5)*.44);
      }
      return;
    }
    if (event.pointerId!==drag.id) return;
    const dx=event.clientX-drag.x, dy=event.clientY-drag.y;
    if (!moved && Math.hypot(dx,dy)<6) return;
    moved=true;
    const t=Math.min(1,Math.max(0,dx/path.x));
    if (!quiet.matches) pose(t);
    if (t>=.96) {
      drag=null;
      scan();
    }
  });
  model.addEventListener("pointerleave",()=>{
    if (!drag && phase==="ready" && !progress) pose(0);
  });
  function release(event) {
    if (event.pointerId!==drag?.id) return;
    const dx = event.clientX-drag.x;
    drag = null;
    if (event.type==="pointerup" && dx>=Math.min(42,path.x*.27)) {
      moved=true;
      scan();
    } else if (progress) travel(0,280);
  }
  model.addEventListener("pointerup",release);
  model.addEventListener("pointercancel",release);
  model.addEventListener("lostpointercapture",release);
  select(0);
  details.addEventListener("toggle", syncClock);
  document.addEventListener("visibilitychange", syncClock);
  syncClock();
  if ("ResizeObserver" in window) {
    new ResizeObserver(()=>{measure();pose(progress)}).observe(stage);
  } else window.addEventListener("resize",()=>{measure();pose(progress)});

  function options(selector, action) {
    const buttons=[...stage.querySelectorAll(selector+" button")];
    buttons.forEach((button,index) => button.addEventListener("click",()=>{
      buttons.forEach((item,i)=>item.setAttribute("aria-pressed",String(index===i)));
      action(index,button,buttons);
    }));
  }
  options(".menu-app", index=>{
    const items=index ? [["Limonada","$2.900"],["Agua","$1.500"]] : [["Pesca del día","$9.900"],["Ostiones","$8.500"]];
    stage.querySelectorAll(".prices p").forEach((row,i)=>{
      row.firstChild.textContent=items[i][0]+" ";
      row.querySelector("b").textContent=items[i][1];
    });
  });
  options(".booking-app", (_,button)=>{
    stage.querySelector(".booking-app [role=status]").textContent="Mesa para dos a las "+button.textContent+". Solo demo.";
  });
  options(".review-app",(index,_,buttons)=>{
    buttons.forEach((item,i)=>item.classList.toggle("lit",i<=index));
    stage.querySelector(".review-app [role=status]").textContent="Tu valoración: "+(index+1)+" de 5.";
  });

  function init() {
    try { draw=makeModel(canvas); }
    catch (error) { console.warn("Modelo NFC",error); }
    if (!draw) return fallback();
    photo.hidden=true;
    canvas.hidden=false;
    measure();
    pose(progress);
  }
  canvas.addEventListener("webglcontextlost",event=>{
    event.preventDefault();
    draw=null;
    fallback();
  });
  canvas.addEventListener("webglcontextrestored",init);
  quiet.addEventListener("change",()=>reset(phone.contains(document.activeElement)));
  if ("IntersectionObserver" in window) {
    const observer=new IntersectionObserver(([entry])=>{
      if (!entry.isIntersecting) return;
      observer.disconnect();
      init();
    },{rootMargin:"500px"});
    observer.observe(stage);
  } else init();
}
const nfcDetails = document.querySelector("#demo-nfc");
const stage = nfcDetails.querySelector(".nfc-stage");
nfcDetails.querySelector(".nfc-help").hidden = false;
nfcDetails.querySelector("summary span").textContent = "Probar la pulsera o tarjeta";
function openStage() {
  if (nfcDetails.open && stage.hidden) activateNfc(stage);
}
nfcDetails.addEventListener("toggle", openStage);
openStage();

function setupClip(clip) {
  const video = clip.querySelector("video");
  const open = clip.querySelector(".clip-open");
  const toggle = clip.querySelector(".clip-toggle");
  const dialog = clip.querySelector("dialog");
  let inView = false;
  let expanded = false;

  video.controls = false;
  video.muted = true;
  open.hidden = toggle.hidden = false;

  function reflectPlayback() {
    toggle.classList.toggle("playing", !video.paused);
    toggle.setAttribute("aria-label", video.paused ? "Reproducir vista previa" : "Pausar vista previa");
  }
  function play() {
    video.play().catch(reflectPlayback);
  }
  function syncPreview() {
    if (expanded) return;
    video.muted = true;
    if (!inView || document.hidden) video.pause();
  }
  video.addEventListener("play", reflectPlayback);
  video.addEventListener("pause", reflectPlayback);
  toggle.addEventListener("click", () => {
    if (video.paused) play();
    else video.pause();
  });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= .25;
      syncPreview();
    }, {threshold: .25}).observe(clip);
  } else {
    const checkPosition = () => {
      const {top, bottom, height} = clip.getBoundingClientRect();
      inView = Math.min(bottom, innerHeight) - Math.max(top, 0) >= height * .25;
      syncPreview();
    };
    window.addEventListener("scroll", checkPosition, {passive: true});
    window.addEventListener("resize", checkPosition);
    checkPosition();
  }
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) video.pause();
    else syncPreview();
  });

  function restorePreview() {
    if (!expanded) return;
    expanded = false;
    video.pause();
    video.muted = true;
    video.controls = false;
    if (video.parentElement !== clip) clip.prepend(video);
    open.focus({preventScroll: true});
    syncPreview();
  }
  function openInWindow() {
    if (!expanded || dialog.open) return;
    dialog.append(video);
    dialog.showModal();
    play();
  }
  dialog.querySelector("button").addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", restorePreview);
  document.addEventListener("fullscreenchange", () => {
    if (!document.fullscreenElement && !dialog.open) restorePreview();
  });
  video.addEventListener("webkitendfullscreen", () => {
    if (!dialog.open) restorePreview();
  });
  open.addEventListener("click", () => {
    if (expanded) return;
    expanded = true;
    video.controls = true;
    video.currentTime = 0;
    video.muted = false;
    // Reproduce y pide pantalla completa en el mismo gesto, también en Safari móvil.
    play();
    try {
      if (video.requestFullscreen && document.fullscreenEnabled) {
        video.requestFullscreen().catch(openInWindow);
      } else if (video.webkitEnterFullscreen) {
        video.webkitEnterFullscreen();
      } else openInWindow();
    } catch {
      openInWindow();
    }
  });
}
setupClip(document.querySelector(".nfc-clip"));
