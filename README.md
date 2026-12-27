# Portafolio personal — Joaquín Sadoc Moreno L.

Sitio estático personal enfocado en proyectos reales, claridad de uso y calidad técnica. Construido sin frameworks pesados en HTML5, CSS3 y JavaScript puro, con validación automática de compilación y despliegue continuo en **GitHub Pages**.

## Proyectos incluidos

- **Cartelín** — Plataforma para controlar pantallas de restaurantes y cafeterías desde el celular, con modo sin internet, vinculación por código de 6 dígitos, PostgreSQL RLS, Cloudflare Workers y 20 pruebas en Vitest ([ver repo](https://github.com/joakom41/Cartelin)).
- **OAMBChile** — Sitio web en producción con galería filtrable, formulario de cotización estructurado para WhatsApp y ficha móvil NFC ([oambchileltda.cl](https://oambchileltda.cl/)).
- **Carta y reservas** — Prototipo de carta digital buscable, editor en borrador y agenda unificada.
- **Pulseras y tarjetas NFC** — Demo interactiva en WebGL 3D escrita sin librerías externas + video real de uso en terreno.

## Desarrollo local y validación

```powershell
# Compilar y validar enlaces internos, anclas, IDs únicos y recursos en dist/
node preparar.mjs

# Levantar servidor local en http://127.0.0.1:8080
node servidor.mjs
```

## Publicación

El flujo [.github/workflows/deploy-pages.yml](.github/workflows/deploy-pages.yml) compila y publica `dist/` automáticamente en GitHub Pages (`https://joakom41.github.io/Portafolio/`) en cada push a `main`.
