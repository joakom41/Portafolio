# Data Model: Personal Portfolio Content & Metadata

**Feature**: `001-personal-portfolio-reposition`  
**Date**: 2026-12-27

## Entities

### 1. DeveloperProfile
Represents Joaquín's canonical personal identity used consistently across headers, footers, metadata, JSON-LD, WebGL NFC card, and vCard.

| Field | Value / Constraint |
| ----- | ------------------ |
| `fullName` | `Joaquín Sadoc Moreno L.` (required, non-empty; used in `<title>`, `Person` JSON-LD, About, Footer, vCard) |
| `shortBrand` | `Joaquín Sadoc` (concise header mark text paired with `assets/sadoc.svg` so navbar stays balanced on all viewports) |
| `locale` | `es-CL` (required across all `<html lang="es-CL">` and `og:locale`) |
| `email` | `joakom41@gmail.com` (primary contact channel 1, `mailto:` link) |
| `whatsappNumber` | `+56937623670` (primary contact channel 2, `https://wa.me/56937623670?text=...` with personal Spanish copy) |
| `githubUrl` | `https://github.com/joakom41` (public code profile) |
| `schemaType` | `Person` (replaces `Organization` in `preparar.mjs` JSON-LD) |

### 2. PortfolioProject
Represents each showcased work item on `index.html` and its dedicated case study page.

| Field | Constraints |
| ----- | ----------- |
| `id` | Unique HTML anchor (`cartelin`, `oam`, `restaurante`, `nfc`) |
| `title` | Verified project name (`Cartelín`, `OAMBChile`, `Carta y reservas`, `Pulseras y tarjetas NFC`) |
| `category` | Concise engineering discipline (`SaaS · Cartelería digital`, `Desarrollo web · Producción`, `Web + Panel · Prototipo`, `Hardware NFC · WebGL`) |
| `status` | Honest real state (`SaaS multi-tenant · En evolución`, `En producción · Biobío`, `Prototipo en pausa · Datos de prueba`, `Demo interactiva · Video real`) |
| `techStack` | Non-empty array of verified technologies actually used in the project (no invented tools) |
| `casePath` | Relative `.html` route validated by `preparar.mjs` (`caso-cartelin.html`, `caso-oam.html`, `caso-restaurante.html`, `nfc.html`) |
| `externalUrl` | Optional verified URL (`https://github.com/joakom41/Cartelin`, `https://oambchileltda.cl/`); NEVER outdated README links |
| `captures` | Real visual assets under `assets/img/` or `assets/capturas/` with descriptive `alt` and `data-title` |

### 3. TechnologyGroup
Represents the structured technology inventory displayed on `index.html` to communicate engineering breadth and trust.

| Group | Verified Technologies (backed by portfolio projects) |
| ----- | ---------------------------------------------------- |
| `Frontend e interfaces` | React 19, TypeScript, Vite, Tailwind CSS, HTML/CSS/JS Vanilla, WebGL / Canvas 2D, Responsive & Accesibilidad |
| `Backend y datos` | Supabase, PostgreSQL, Row Level Security (RLS), RPCs `SECURITY DEFINER`, Node.js, IndexedDB / Service Workers |
| `Seguridad e infraestructura` | Cloudflare Workers, CSP / HSTS / Edge hardening, Auth 2FA (TOTP), Cumplimiento Ley 21.719, Netlify / Hosting estático |
| `Calidad y flujo de ingeniería` | Vitest, Oxlint, TypeScript estricto, ADRs (Architecture Decision Records), Validación automática de builds, Git / GitHub |

### 4. ActiveSiteManifest (`preparar.mjs`)
Canonical list of built and validated pages.

| Field | Constraint |
| ----- | ---------- |
| `pages` | Exactly `["index.html", "caso-cartelin.html", "caso-oam.html", "caso-restaurante.html", "nfc.html"]` |
| `bundles` | `["style.css", "script.js", "nfc.css", "nfc.js", "analitica.js"]` |
| `invariants` | Exactly 1 `<h1>` per page, 0 duplicate `id`s per page, 100% of relative `src`/`href`/`poster` targets and `#hash` anchors resolve cleanly |
