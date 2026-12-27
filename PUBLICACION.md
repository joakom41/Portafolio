# Publicar Portafolio — Joaquín Sadoc Moreno L.

El sitio funciona con archivos estáticos sin dependencias externas en tiempo de ejecución y está preparado para publicarse automáticamente en **GitHub Pages** (`https://joakom41.github.io/Portafolio/`).

## Publicación automática en GitHub Pages

Cada `git push` a la rama `main` ejecuta el flujo [deploy-pages.yml](.github/workflows/deploy-pages.yml):

1. Configura Node.js 24 y obtiene la URL pública de GitHub Pages (`SITE_URL`).
2. Ejecuta `node preparar.mjs`, que valida todos los enlaces internos, anclas `#id`, encabezados `<h1>` únicos, recursos gráficos, genera `sitemap.xml`, `robots.txt`, URLs absolutas Open Graph y datos estructurados `Person` (JSON-LD) en `dist/`.
3. Agrega `dist/.nojekyll` y publica `dist/` directamente en GitHub Pages con HTTPS automático.

## Preparación y vista local

```powershell
node preparar.mjs
node servidor.mjs
```

Abre `http://127.0.0.1:8080`. Para probar localmente con la URL de producción:

```powershell
$env:SITE_URL = "https://joakom41.github.io/Portafolio/"
node preparar.mjs
```
