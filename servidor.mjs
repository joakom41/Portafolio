// Servidor opcional con recuentos diarios. El paquete estático funciona sin este proceso.
import { createServer } from "node:http";
import { readFileSync, createReadStream, statSync, writeFileSync, existsSync, renameSync } from "node:fs";
import { extname } from "node:path";

const types = {".html":"text/html; charset=utf-8",".css":"text/css",".js":"text/javascript",".svg":"image/svg+xml",".jpg":"image/jpeg",".webp":"image/webp",".png":"image/png",".woff2":"font/woff2",".vcf":"text/vcard",".mp4":"video/mp4",".xml":"application/xml",".txt":"text/plain"};
const root = new URL("./dist/",import.meta.url);
const counters = process.env.METRICS_FILE || new URL("./metricas.json",import.meta.url);
const enabled = process.env.METRICS === "1";
const totals = enabled && existsSync(counters) ? JSON.parse(readFileSync(counters,"utf8")) : {};
const pages = "index software automatizacion web integraciones nfc restaurante oam caramba";
const services = "web.html automatizacion.html software.html integraciones.html nfc.html";
const scenarios = "visita cotizar reserva promo";
const schema = new Map(Object.entries({
  page_view_studio: {},
  contact_click: {placement:"portada demo casos contacto movil caso servicio", channel:"agenda whatsapp", topic:pages+" "+scenarios},
  service_open: {service:services}, service_click: {service:services},
  project_click: {project:"#caramba #oam #demo-caramba caso-oam.html caso-restaurante.html caso-caramba.html oam_live"},
  demo_interaction: {scenario:scenarios, mode:"auto manual", exception:"true false"},
  demo_result: {scenario:scenarios, result:"complete review"}
}));
function record(data) {
  if (!data || !schema.has(data.event)) return false;
  const fields = {page:pages, ...schema.get(data.event)};
  const key = [new Date().toISOString().slice(0,10), data.event];
  for (const [field,allowed] of Object.entries(fields)) {
    const value = data[field];
    if (!["string","boolean"].includes(typeof value) || !allowed.split(" ").includes(String(value))) return false;
    key.push(value);
  }
  const bucket = key.join("|");
  totals[bucket] = (totals[bucket] || 0) + 1;
  const temp = typeof counters === "string" ? counters+".tmp" : new URL("./metricas.json.tmp",import.meta.url);
  writeFileSync(temp, JSON.stringify(totals,null,2));
  renameSync(temp,counters);
  return true;
}

createServer(async (req,res) => {
  function end(code) { res.writeHead(code); res.end(); }
  try {
    const path = req.url.split("?")[0];
    if (path === "/events" && req.method === "POST" && enabled) {
      if (req.headers["sec-fetch-site"] && req.headers["sec-fetch-site"] !== "same-origin") return end(403);
      let raw = "";
      for await (const chunk of req) {
        raw += chunk;
        if (raw.length > 512) return end(413);
      }
      let data;
      try { data = JSON.parse(raw); } catch { return end(400); }
      return end(record(data) ? 204 : 400);
    }
    if (!["GET","HEAD"].includes(req.method)) return end(405);
    const name = path === "/" ? "index.html" : path.slice(1);
    const ext = extname(name);
    if (!/^(?:assets\/(?:[\w-]+\/)*)?[\w-]+\.[\w]+$/.test(name) || !types[ext]) return end(404);
    const file = new URL(name,root);
    if (!existsSync(file)) return end(404);
    res.setHeader("Content-Type",types[ext]);
    if (ext === ".html" && enabled) {
      return res.end(readFileSync(file,"utf8").replace("</head>",'<meta name="studio-metrics" content="aggregate"></head>'));
    }
    const size = statSync(file).size;
    if (ext === ".mp4" && req.headers.range) {
      const range = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range);
      if (!range) return end(416);
      const start = Number(range[1]), last = Math.min(Number(range[2] || size-1),size-1);
      if (start > last) return end(416);
      res.writeHead(206,{"Content-Range":"bytes "+start+"-"+last+"/"+size,"Content-Length":last-start+1,"Accept-Ranges":"bytes"});
      return createReadStream(file,{start,end:last}).pipe(res);
    }
    res.setHeader("Content-Length",size);
    createReadStream(file).on("error",()=>res.destroy()).pipe(res);
  } catch { if (!res.headersSent) end(500); else res.destroy(); }
}).listen(Number(process.env.PORT || 8080), process.env.HOST || "127.0.0.1");
