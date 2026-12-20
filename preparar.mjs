import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

process.chdir(dirname(fileURLToPath(import.meta.url)));
const site = process.env.SITE_URL || (process.env.NETLIFY === "true" ? process.env.URL : undefined);
const base = site ? new URL(site.endsWith("/") ? site : site + "/") : null;
if (base && (base.protocol !== "https:" || base.search || base.hash || base.username || base.password)) {
  throw Error("SITE_URL debe ser una URL pública HTTPS sin credenciales, parámetros ni fragmentos.");
}
const pages = ["index","automatizacion","software","web","integraciones","nfc","caso-oam","caso-caramba","caso-restaurante"].map(name => name + ".html");
const bundles = ["style.css","script.js","nfc.css","nfc.js"];
const assets = new Set();
const files = new Map();
for (const name of [...pages,...bundles]) {
  let data = readFileSync(name, "utf8");
  for (const [path] of data.matchAll(/assets\/[\w/-]+\.[a-z0-9]+/gi)) assets.add(path);
  if (pages.includes(name)) {
    if (base) {
      const canonical = new URL(name === "index.html" ? "" : name, base);
      data = data.replace('content="assets/sadoc-studio.jpg"', 'content="' + new URL("assets/sadoc-studio.jpg", base) + '"')
        .replace("</head>", '  <link rel="canonical" href="' + canonical + '">\n  <meta property="og:url" content="' + canonical + '">\n</head>');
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
