import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

process.chdir(dirname(fileURLToPath(import.meta.url)));
const site = process.env.SITE_URL || (process.env.NETLIFY === "true" ? process.env.URL : undefined);
const base = site ? new URL(site.endsWith("/") ? site : site + "/") : null;
if (base && (base.protocol !== "https:" || base.search || base.hash || base.username || base.password)) {
  throw Error("SITE_URL debe ser una URL pública HTTPS sin credenciales, parámetros ni fragmentos.");
}
const containerId = process.env.GTM_CONTAINER_ID;
if (containerId && !/^GTM-[A-Z0-9]{4,20}$/.test(containerId)) throw Error("GTM_CONTAINER_ID no válido.");
const measurementId = process.env.GA_MEASUREMENT_ID;
const verification = process.env.GOOGLE_SITE_VERIFICATION;
if (measurementId && !/^G-[A-Z0-9]{4,20}$/.test(measurementId)) throw Error("GA_MEASUREMENT_ID no válido.");
if (verification && !/^[A-Za-z0-9_-]+$/.test(verification)) throw Error("GOOGLE_SITE_VERIFICATION no válido.");
const pages = ["index","caso-cartelin","caso-oam","caso-restaurante","nfc"].map(name => name + ".html");
const bundles = ["style.css","script.js","nfc.css","nfc.js","analitica.js"];
const assets = new Set();
const files = new Map();
for (const name of [...pages,...bundles]) {
  let data = readFileSync(name, "utf8");
  for (const [path] of data.matchAll(/assets\/[\w/-]+\.[a-z0-9]+/gi)) assets.add(path);
  if (pages.includes(name)) {
    data = data.replace("style.css?v=21", "style.css?v=22");
    if (base) {
      const canonical = new URL(name === "index.html" ? "" : name, base);
      data = data.replace(/(property="og:image"\s+content=")(assets\/[^"]+)(")/g, (_, pre, rel, post) => pre + new URL(rel, base) + post)
        .replace("</head>", '  <link rel="canonical" href="' + canonical + '">\n  <meta property="og:url" content="' + canonical + '">\n</head>');
    }
    if (base && name === "index.html" && verification) {
      data = data.replace("</head>", '  <meta name="google-site-verification" content="' + verification + '">\n</head>');
    }
    if (containerId) {
      data = data.replace("</head>", '  <meta name="studio-gtm" content="' + containerId + '">\n  <script defer src="analitica.js?v=2"></script>\n</head>');
    } else if (measurementId) {
      data = data.replace("</head>", '  <meta name="studio-ga4" content="' + measurementId + '">\n  <script defer src="analitica.js?v=1"></script>\n</head>');
    }
    if (base && name === "index.html") {
      const person = {
        "@context": "https://schema.org", "@type": "Person",
        "@id": new URL("#joaquin", base).href, name: "Joaquín Sadoc Moreno L.", url: base.href,
        jobTitle: "Desarrollador de software",
        email: "mailto:joakom41@gmail.com",
        sameAs: ["https://github.com/joakom41"],
        homeLocation: { "@type": "Country", name: "Chile" },
        description: "Portafolio personal de Joaquín Sadoc Moreno L. Proyectos reales, arquitectura SaaS, interfaces web y automatización."
      };
      data = data.replace("</head>", '  <script type="application/ld+json">' + JSON.stringify(person) + '</script>\n</head>');
    }
    const ids = [...data.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
    if (new Set(ids).size !== ids.length || data.split("<h1").length !== 2) throw Error(name);
  }
  files.set(name, data);
}
let count = 0;
for (const page of pages) {
  for (const [,ref] of files.get(page).matchAll(/\s(?:src|href|poster)="([^"]+)"/g)) {
    if (/^[\w-]+:/.test(ref)) continue;
    const [target, id] = ref.split("#");
    const dest = target.split("?")[0] || page;
    if ((!files.has(dest) && !assets.has(dest)) || (id && !files.get(dest)?.includes('id="' + id + '"'))) {
      throw Error(page + " → " + ref);
    }
    count++;
  }
}
if (base) {
  const entries = pages.map(page => "<url><loc>" + new URL(page === "index.html" ? "" : page, base).href.replaceAll("&","&amp;") + "</loc></url>");
  files.set("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+entries.join("\n")+"\n</urlset>");
  files.set("robots.txt","User-agent: *\nAllow: /\nSitemap: "+new URL("sitemap.xml",base)+"\n");
}
mkdirSync("dist",{recursive:true});
for (const [name,data] of files) writeFileSync("dist/"+name,data);
for (const path of assets) {
  mkdirSync(dirname("dist/"+path),{recursive:true});
  copyFileSync(path,"dist/"+path);
}
console.log(pages.length, "páginas,",count,"enlaces internos,",assets.size,"recursos.",base?.href || "Falta SITE_URL para las URL absolutas.");
