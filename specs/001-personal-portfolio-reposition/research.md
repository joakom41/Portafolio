# Research Findings: Personal Portfolio Repositioning

**Feature**: `001-personal-portfolio-reposition`  
**Date**: 2026-12-27

## 1. Cartelín SaaS Real Codebase Audit (`https://github.com/joakom41/Cartelin`)

- **Decision**: Replace `Caramba Screens` (`caso-caramba.html`) with **Cartelín** (`caso-cartelin.html`) using only technical facts verified directly in Cartelín's source code (`package.json`, `src/`, `supabase/migrations/`, `worker/index.js`, `wrangler.jsonc`, `docs/adr/`), explicitly ignoring outdated Caramba/Vercel URLs from its stale `README.md`.
- **Verified Capabilities & Architecture**:
  - **Product**: Multi-tenant SaaS digital signage platform for restaurants, cafés, and bars in Chile (`version 2.0.0`), evolved from the original single-venue deployment at Espacio Caramba.
  - **Frontend**: React 19, TypeScript 6 (strict), Vite 8, Tailwind CSS 3, React Router 7, `@dnd-kit` drag-and-drop playlists, `browser-image-compression` (client-side WebP conversion & thumbnails), `idb` (IndexedDB offline media storage), Service Worker (`public/sw.js`), Screen Wake Lock API, live 16:9 TV simulator (`TvPreviewModal.tsx`), horizontal `16:9` and vertical `9:16` layouts, and shared media library across branches/screens.
  - **Smart TV Pairing (ADR-002)**: Netflix-style 6-character pairing code at `/tv` (`request_tv_pairing_code` → `claim_tv_pairing_code` → `check_tv_pairing_status` polling → automatic redirect to `/display/:device_token`).
  - **Multi-Tenant Backend (ADR-001)**: Supabase PostgreSQL with Pool multi-tenancy (`organization_id` across all tables), Row Level Security (RLS), private schema helpers, 13 SQL migrations, `SECURITY DEFINER` RPCs with explicit org validation, and `{organization_id}/`-prefixed Storage policies (up to 50 MB images/video with MIME validation).
  - **Edge Security & Privacy**: Cloudflare Workers (`worker/index.js`) wrapping `env.ASSETS` to enforce CSP, HSTS, `X-Frame-Options: DENY`, `Permissions-Policy`, edge bot/scanner probe blocking, and optimal caching; Ley N° 21.719 (Chile) compliance including 2FA/TOTP, anti-brute-force lockout, 30-min session inactivity timeout, cookie consent controls, ARCOP rights portal, and audit logging.
  - **Quality Tooling**: Vitest unit test suites (`compliance.test.ts`, `storage.test.ts`, `validation.test.ts`), Oxlint, and strict TypeScript typechecking.
- **Rationale**: Demonstrating real multi-tenant architecture, ADRs, edge security, offline-first Smart TV engineering, and legal compliance directly serves the #1 goal: giving visitors strong confidence in Joaquín's engineering quality.
- **Alternatives Considered**: Summarizing Cartelín from its `README.md` (rejected because the user warned its README and links are outdated — verified true, as the README still says `Caramba Screens` and links to `caramba-screens.vercel.app`).

## 2. Capturing Real Screenshots of Cartelín

- **Decision**: Install dependencies in the scratch clone of `Cartelin`, configure a local placeholder `.env` (never committed or exposed), run Vite locally, and capture real high-resolution screenshots of Cartelín's actual UI (`/`, `/guia`, `/login`, plus mocked `/tv` pairing display) with headless Chrome into `assets/img/cartelin-landing.webp` (or `.jpg`) and `assets/capturas/cartelin-*.jpg`, while clearly labeling any simulator/panel views that use sample data.
- **Rationale**: Replacing `caramba-panel.webp` (which visibly displays "CarambaScreens CMS") with authentic Cartelín screenshots eliminates brand mismatch and proves real craft.
- **Alternatives Considered**: Reusing `caramba-panel.webp` (rejected due to visible "CarambaScreens" branding in the image).

## 3. Site Architecture & Agency Page Cleanup

- **Decision**: Keep 5 active personal pages (`index.html`, `caso-cartelin.html`, `caso-oam.html`, `caso-restaurante.html`, `nfc.html`) and delete the 5 legacy agency/superseded pages (`software.html`, `automatizacion.html`, `web.html`, `integraciones.html`, `caso-caramba.html`). Update `preparar.mjs`, `script.js`, `nfc.js`, `style.css`, and `assets/joaquin-sadoc.vcf` in lockstep.
- **Rationale**: Matches user direction ("elimina las paginas que tengan que ver con agencia y deja las que tengan que ver con mi trabajo personal solo reescribriendolas") and ensures `node preparar.mjs` validates a clean, self-consistent site graph.
- **Alternatives Considered**: Redirect stub HTML files (rejected to keep sitemap and navigation clean; Netlify/static hosting serves clean 5-page portfolio).

## 4. Visual System & Personal Portfolio Polish

- **Decision**: Retain the strong dark editorial visual identity (`#090909` canvas, `#151515` surface, `#ff692d` accent, `Inter` + `Cormorant` italic, 3D orbital canvas, WebGL NFC card, lightbox dialog) while adding lightweight, cohesive CSS components for:
  - Technology stack badges (`tech-list`) on each project and in a dedicated "Tecnologías y arquitectura" section.
  - Secondary project cards grid (`more-work`) on `index.html` so visitors immediately discover **Carta y reservas** and **Tarjetas y pulseras NFC** right below **Cartelín** and **OAMBChile**.
  - Dual primary contact actions (**Email** + **WhatsApp**) plus **GitHub** profile link across hero and footer without clutter.
- **Rationale**: Elevates trust and technical clarity while adhering strictly to Constitution Principle III (Zero-Bloat Static Architecture).
