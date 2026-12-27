# Quickstart & Verification Guide: Personal Portfolio Repositioning

**Feature**: `001-personal-portfolio-reposition`  
**Date**: 2026-12-27

## Prerequisites

- Node.js 24+ (verified installed locally)
- Repository root: `D:\Joaquin Moreno\Desktop\Proyectos\Proyectos 2026\Portafolio`

## Validation Scenarios

### 1. Automated Build, Link & Semantic Integrity Gate

Run the repository build and validator:

```powershell
node preparar.mjs
```

**Expected outcome**:
- Exit code `0`
- Reports `5 páginas` built cleanly into `dist/` with `0` errors
- All internal links, `#id` anchors, assets, single `<h1>` per page, and unique IDs pass validation
- Re-run with `$env:SITE_URL = "https://example.com/"` (optional dry-run) to confirm `sitemap.xml`, `robots.txt`, canonical links, and `Person` JSON-LD render properly without `Organization` or `Sadoc Studio`.

### 2. Legacy Agency & Superseded Project Audit

Verify deleted pages are absent and no active file contains agency or legacy Caramba Screens branding:

```powershell
Select-String -Path index.html, caso-cartelin.html, caso-oam.html, caso-restaurante.html, nfc.html, script.js, nfc.js, preparar.mjs, assets\joaquin-sadoc.vcf -Pattern "Sadoc Studio|Soluciones para pymes|Fundador del estudio|Detrás del estudio|Caramba Screens|caramba-screens|caso-caramba|software\.html|automatizacion\.html|web\.html|integraciones\.html"
```

**Expected outcome**: Zero matches across all active portfolio files.

### 3. Local Preview & Interactive Smoke Test

Serve the site locally and verify desktop (`1280×800`) and mobile (`360×800`) rendering:

```powershell
node servidor.mjs
```

Check:
1. `index.html`: Hero displays **Joaquín Sadoc Moreno L.**, technology stack section renders cleanly, all 4 projects (`Cartelín`, `OAMBChile`, `Carta y reservas`, `NFC`) are accessible, Cartelín TV 2×1 simulator toggles states, OAMBChile quote switcher works, automation flow demo runs manual/auto/exception modes, and Email + WhatsApp + GitHub links work.
2. `caso-cartelin.html`: Real Cartelín screenshots load cleanly, lightbox/tour opens and navigates via arrows/keyboard, GitHub link points to `https://github.com/joakom41/Cartelin`.
3. `caso-oam.html`, `caso-restaurante.html`, `nfc.html`: First-person engineering copy, consistent header/footer, working galleries, and working NFC interactive demo + video.
