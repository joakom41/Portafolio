# Implementation Plan: Personal Portfolio Repositioning

**Branch**: `001-personal-portfolio-reposition` | **Date**: 2026-12-27 | **Spec**: [spec.md](./spec.md)

## Summary

Reposition the repository from the agency site ("Sadoc Studio") into the personal engineering portfolio of **Joaquín Sadoc Moreno L.** in Spanish (`es-CL`), prioritizing confidence in engineering quality, real shipped work, and verified technologies. Remove the 4 legacy agency service pages (`software.html`, `automatizacion.html`, `web.html`, `integraciones.html`) and replace `Caramba Screens` (`caso-caramba.html`) with **Cartelín** (`caso-cartelin.html`), backed by real screenshots captured from the live Cartelín codebase and accurate architecture/stack details. Rewrite `index.html`, `caso-oam.html`, `caso-restaurante.html`, `nfc.html`, `script.js`, `nfc.js`, `assets/joaquin-sadoc.vcf`, `preparar.mjs`, and `PUBLICACION.md` to maintain 100% personal consistency and pass `node preparar.mjs`.

## Technical Context

**Language/Version**: HTML5, CSS3, Vanilla ES Modules JavaScript (Node.js 24+ for `preparar.mjs` / `servidor.mjs`)

**Primary Dependencies**: Zero frontend runtime libraries or frameworks; native WebGL (NFC demo), Canvas 2D (hero orbits), `<dialog>` (image/video lightboxes), standard Node.js `fs`/`path`/`url` for static build validation

**Storage**: Static filesystem assets (`assets/`); optional JSON counter in `servidor.mjs`

**Testing**: Automated static build & link/ID/heading integrity gate via `node preparar.mjs` + visual & functional verification in headless/real browser at desktop (1280px+) and mobile (360px) viewports + zero-legacy-string grep audit

**Target Platform**: Modern desktop and mobile browsers (`es-CL`), deployed to static HTTPS hosting (`dist/` via Netlify or equivalent)

**Project Type**: Static personal portfolio web application

**Performance Goals**: Zero third-party runtime dependencies, preloaded local fonts (`inter.woff2`, `cormorant-italic.woff2`), lazy-loaded secondary images, smooth `prefers-reduced-motion` compliance

**Constraints**: Single `<h1>` per page, unique element `id`s per page, zero broken internal links/assets, progressive enhancement (core content works without JS), honest project status labeling

**Scale/Scope**: 5 active HTML pages (`index.html`, `caso-cartelin.html`, `caso-oam.html`, `caso-restaurante.html`, `nfc.html`), 2 shared stylesheets (`style.css`, `nfc.css`), 3 scripts (`script.js`, `nfc.js`, `analitica.js`), 1 build script (`preparar.mjs`), 1 vCard (`assets/joaquin-sadoc.vcf`), and real Cartelín captures

## Constitution Check

*GATE: Evaluated before and after Phase 1 design against `.specify/memory/constitution.md` (v1.0.0).*

| Principle | Status | Verification Strategy |
| --------- | ------ | --------------------- |
| I. Personal-First Positioning | PASS | Replace all "Sadoc Studio" / agency framing with "Joaquín Sadoc Moreno L." in first-person engineering voice; verify 0 legacy strings via grep. |
| II. Real-Work Proof Over Claims | PASS | Ground Cartelín entirely in verified source code (`src/`, `supabase/`, `worker/`, `docs/adr/`), capture real screenshots, keep honest status badges (`SaaS multi-tenant`, `En producción`, `Prototipo en pausa`, `Demo interactiva`). |
| III. Zero-Bloat Static Architecture | PASS | Pure HTML/CSS/vanilla JS; no frameworks or external trackers added; core content works without JS. |
| IV. Accessibility & Semantic Integrity | PASS | Single `<h1>` and unique IDs enforced by `preparar.mjs`; keyboard navigation, ARIA states, descriptive `alt` text, and `prefers-reduced-motion` preserved and verified. |
| V. Automated Build & Link Verification Gate | PASS | `preparar.mjs` updated to the 5 active pages + `Person` JSON-LD and executed until exit code 0 with 0 broken links/assets. |

## Project Structure

### Documentation (this feature)

```text
specs/001-personal-portfolio-reposition/
├── plan.md              # This implementation plan
├── research.md          # Cartelín codebase audit & technical decisions
├── data-model.md        # Portfolio entities, project catalog, and validation rules
├── quickstart.md        # End-to-end verification & preview runbook
├── checklists/
│   └── requirements.md  # Specification quality checklist (16/16 passing)
└── tasks.md             # Actionable dependency-ordered implementation tasks
```

### Source Code (repository root)

```text
Portafolio/
├── index.html                  # Personal portfolio homepage (hero, projects, tech stack, demo, quality/about, contact)
├── caso-cartelin.html          # NEW: Cartelín SaaS case study (replaces caso-caramba.html)
├── caso-oam.html               # REWRITTEN: OAMBChile personal engineering case study
├── caso-restaurante.html       # REWRITTEN: Carta y reservas personal prototype case study
├── nfc.html                    # REWRITTEN: NFC bracelets/cards personal interactive project
├── style.css                   # Shared dark editorial styles + tech tags, secondary projects grid, dual contact CTAs
├── nfc.css                     # NFC page styles (preserved)
├── script.js                   # Personal copy/topics, Cartelín TV demo hooks, cleaned page tracking & lightbox
├── nfc.js                      # WebGL card label updated to Joaquín Sadoc Moreno L.
├── analitica.js                # Preserved optional privacy-first analytics loader
├── preparar.mjs                # Updated 5-page build/validator + Person JSON-LD schema
├── servidor.mjs                # Preserved optional local static server
├── PUBLICACION.md              # Updated publishing notes for personal portfolio
└── assets/
    ├── joaquin-sadoc.vcf       # Updated personal vCard ("Joaquín Sadoc Moreno L.")
    ├── capturas/
    │   ├── cartelin-*.jpg      # NEW: Real screenshots captured from Cartelín app
    │   ├── oam-*.jpg           # Existing OAMBChile captures
    │   └── restaurante-*.jpg   # Existing Carta y reservas captures
    └── img/
        ├── cartelin-*.jpg/webp # NEW: Real hero/panel captures for Cartelín
        └── ...                 # Existing project/NFC/font assets
```

Removed legacy files:
- `software.html`
- `automatizacion.html`
- `web.html`
- `integraciones.html`
- `caso-caramba.html`

**Structure Decision**: Keep the repository's flat static root structure required by `preparar.mjs` and Netlify (`netlify.toml`), pruning the 5 agency/superseded HTML pages so only the 5 personal portfolio pages exist and are published to `dist/`.

## Complexity Tracking

No constitution violations; zero extra complexity or dependencies introduced.
