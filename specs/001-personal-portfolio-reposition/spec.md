# Feature Specification: Personal Portfolio Repositioning

**Feature Branch**: `001-personal-portfolio-reposition`

**Created**: 2026-12-27

**Status**: Clarified & Ready for Planning

**Input**: User description: "Necesito perfeccionar mi Portafolio personal, ahora mismo esta dirigido como agencia, pero quiero cambiar el enfoque."

## Clarifications

### Session 2026-12-27

- Q: ¿A quién apunta principalmente tu nuevo portafolio personal y cuál es el objetivo número 1? → A: Apunta a que la gente vea mis trabajos y las tecnologías con las que he trabajado; el objetivo número 1 es dar confianza en cuanto a la calidad del trabajo.
- Q: ¿Qué nombre personal querés usar en lugar de "Sadoc Studio" y qué hacemos con las 5 páginas de servicios de agencia? → A: Usar mi nombre "Joaquín Sadoc Moreno L."; eliminar las 4 páginas orientadas a agencia (`software.html`, `automatizacion.html`, `web.html`, `integraciones.html`) y conservar las que corresponden a trabajo personal (`index.html`, `caso-oam.html`, `caso-restaurante.html`, `nfc.html`) reescribiéndolas en enfoque personal.
- Q: ¿Qué idioma y canales de contacto principales debe mostrar el portafolio? → A: Español (`es-CL`); contacto principal por Email (`joakom41@gmail.com`) y WhatsApp (`+56 9 3762 3670`), más acceso a GitHub (`https://github.com/joakom41`).
- Q: Cambios en el catálogo de proyectos → A: Reemplazar el proyecto `Caramba Screens` (`caso-caramba.html`) por **Cartelín** (`https://github.com/joakom41/Cartelin`), un SaaS multi-tenant de cartelería digital para locales gastronómicos en Chile (evolución real de Caramba Screens), reflejando su arquitectura, funcionalidades y stack reales verificados directamente en el código del repositorio (sin copiar enlaces desactualizados del README).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Immediate Personal Identity, Quality Signal & Tech Stack (Priority: P1)

A first-time visitor opens the homepage and immediately sees **Joaquín Sadoc Moreno L.** as an individual software developer—understanding what he builds, the real technologies he works with, and the engineering quality behind his shipped work, with zero agency framing.

**Why this priority**: The primary objective is shifting the first impression from an agency ("Sadoc Studio") to a trustworthy personal engineering portfolio whose #1 goal is communicating quality of work and real technical depth.

**Independent Test**: Open `index.html` on desktop (1280px+) and mobile (360px); verify within 5 seconds that the brand, headline, intro, navigation, metadata, and structured data present Joaquín Sadoc Moreno L., highlight real projects and technologies, and contain zero agency phrasing.

**Acceptance Scenarios**:

1. **Given** a visitor lands on the homepage, **When** they inspect the header, hero, and above-the-fold proof links, **Then** they see "Joaquín Sadoc Moreno L.", a concise developer positioning statement focused on software quality and real work, direct links to featured projects (`Cartelín`, `OAMBChile`), and direct contact/GitHub entry points.
2. **Given** a visitor wants to evaluate Joaquín's technical capabilities, **When** they scroll to the Technologies & Engineering Capabilities section, **Then** they see the real technologies he uses (e.g., React, TypeScript, Vite, Tailwind CSS, Node.js, HTML/CSS/JS vanilla, Supabase/PostgreSQL/RLS, Cloudflare Workers, IndexedDB/Service Workers, Git, NFC/vCard) grounded directly in the projects shown—without generic agency sales pitches.
3. **Given** someone shares any active page on social media or messaging apps, **When** the link preview renders, **Then** the `<title>`, `<meta name="description">`, Open Graph tags, Twitter Card, and `Person` JSON-LD reflect Joaquín Sadoc Moreno L. rather than Sadoc Studio.

---

### User Story 2 - Featured Projects Including Cartelín SaaS & Case Studies (Priority: P1)

A visitor explores Joaquín's portfolio of real projects—headed by **Cartelín** (replacing Caramba Screens), **OAMBChile**, **Carta y reservas**, and **Tarjetas y pulseras NFC**—with real visual captures, interactive demos, honest project status, clear technical architecture highlights, and links to source repositories or live sites where available.

**Why this priority**: Showing real, high-craft shipped software—especially replacing Caramba Screens with the full multi-tenant SaaS evolution **Cartelín**—is the strongest way to build confidence in work quality.

**Independent Test**: Navigate from `index.html` to `caso-cartelin.html`, `caso-oam.html`, `caso-restaurante.html`, and `nfc.html`; interact with every demo and image gallery; verify Cartelín accurately presents its verified SaaS architecture (multi-tenant Supabase RLS, 6-char Smart TV pairing, 100% offline-first IndexedDB + Service Worker, Cloudflare Edge Security Worker, Ley 21.719 compliance, live TV simulator) with real screenshots and working GitHub link (`https://github.com/joakom41/Cartelin`).

**Acceptance Scenarios**:

1. **Given** a visitor browses the Projects section on `index.html`, **When** they inspect the featured projects, **Then** they see **Cartelín** (SaaS de cartelería digital multi-tenant), **OAMBChile** (sitio en producción con cotización por WhatsApp y NFC), **Carta y reservas** (web + panel administrativo, claramente etiquetado como prototipo en pausa), and **Tarjetas y pulseras NFC** (demo interactiva + video real), with zero remaining "Caramba Screens" project cards.
2. **Given** a visitor opens `caso-cartelin.html`, **When** they read the case study and inspect its captures, **Then** they see real screenshots of Cartelín, the engineering problems solved (multi-tenancy with PostgreSQL RLS, 6-character TV pairing, offline-first Smart TV playback, Cloudflare Workers edge security, Ley 21.719 privacy/2FA), the real verified stack (`React 19`, `TypeScript`, `Vite`, `Tailwind CSS`, `Supabase`, `Cloudflare Workers`, `Vitest`, `IndexedDB`), a link to the GitHub repository (`https://github.com/joakom41/Cartelin`), and zero outdated Caramba/Vercel links from the old README.
3. **Given** a visitor opens `caso-oam.html`, `caso-restaurante.html`, or `nfc.html`, **When** they read the narrative and test the interactive elements (OAMBChile quote builder, Cartelín TV schedule demo, automation flow demo, NFC interactive phone demo + video, image lightboxes), **Then** all copy uses personal first-person engineering voice and all interactive controls work smoothly via mouse, touch, and keyboard.

---

### User Story 3 - Personal About, Engineering Standards & Direct Contact (Priority: P2)

A visitor who wants to reach out to Joaquín reviews how he approaches software quality (architecture, testing, security, performance, clarity) and contacts him directly via **Email** or **WhatsApp** (plus GitHub profile) without an agency sales funnel or commercial pricing FAQ.

**Why this priority**: Trust in work quality is reinforced by transparent engineering standards and a clean, low-friction personal contact experience centered on Email and WhatsApp.

**Independent Test**: Navigate to the About / Quality Approach and Contact sections from any page; verify Email (`mailto:joakom41@gmail.com`), WhatsApp (`https://wa.me/56937623670?...`), vCard (`assets/joaquin-sadoc.vcf`), and GitHub (`https://github.com/joakom41`) links work cleanly with personal Spanish messages (no mention of "Sadoc Studio").

**Acceptance Scenarios**:

1. **Given** a visitor scrolls to the About & Quality sections on `index.html`, **When** they read the content, **Then** they see Joaquín Sadoc Moreno L.'s personal profile, how he guarantees quality (real testing, security, clean code, maintainable architecture), and concise answers to relevant portfolio questions (replacing commercial agency pricing FAQs).
2. **Given** a visitor clicks any contact CTA across the homepage or project pages, **When** they choose Email or WhatsApp, **Then** the action opens `mailto:joakom41@gmail.com` or WhatsApp with a natural personal message addressed to Joaquín (never mentioning "Sadoc Studio" or "agencia").

---

### User Story 4 - Clean Site Architecture & Removal of Agency Pages (Priority: P2)

A visitor navigates every link on the site without encountering any deleted agency pages (`software.html`, `automatizacion.html`, `web.html`, `integraciones.html`), legacy `caso-caramba.html` references, broken anchors, or inconsistent headers/footers.

**Why this priority**: Removing all agency-only pages and dead references keeps the portfolio cohesive, honest, and easy to maintain.

**Independent Test**: Confirm `software.html`, `automatizacion.html`, `web.html`, `integraciones.html`, and `caso-caramba.html` are removed; run `node preparar.mjs` and confirm 0 broken links, 0 missing assets, 0 duplicate IDs, and clean `dist/` output containing only the 5 active portfolio pages (`index.html`, `caso-cartelin.html`, `caso-oam.html`, `caso-restaurante.html`, `nfc.html`).

**Acceptance Scenarios**:

1. **Given** any of the 5 active HTML pages, **When** a visitor inspects navigation links, breadcrumbs, "next project" links, and footer links, **Then** every internal link points exclusively to active personal portfolio pages and valid section anchors.
2. **Given** `node preparar.mjs` is executed, **When** the static build and link validator runs, **Then** it succeeds with exit code 0 for the 5 active pages, validates every asset and anchor, and generates `Person` JSON-LD for Joaquín Sadoc Moreno L.

---

### Edge Cases

- **JavaScript disabled**: Core hero copy, technology stack, project cards, case study text, images, and Email/WhatsApp/GitHub links MUST remain readable and functional without JS.
- **Mobile viewport (360px)**: Navigation menu, project showcases, tech badges, interactive demos, and dual Email/WhatsApp actions MUST stack cleanly with zero horizontal overflow.
- **Reduced motion (`prefers-reduced-motion: reduce`)**: Canvas animations and 3D transitions MUST respect user preferences while keeping demos interactive.
- **Cartelín README drift**: Outdated links or names from Cartelín's README (such as `caramba-screens.vercel.app` or old `Caramba Screens` title) MUST NOT be copied into the portfolio; only facts verified in Cartelín's actual source code (`src/`, `supabase/`, `worker/`, `docs/adr/`, `package.json`) may be cited.
- **vCard consistency**: `assets/joaquin-sadoc.vcf` MUST be updated to reflect "Joaquín Sadoc Moreno L." with accurate personal details.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The portfolio MUST be positioned in Spanish (`es-CL`) as the personal engineering portfolio of **Joaquín Sadoc Moreno L.**, focused on showcasing his real projects, the technologies he has worked with, and building strong confidence in the quality of his work.
- **FR-002**: The 4 legacy agency service pages (`software.html`, `automatizacion.html`, `web.html`, `integraciones.html`) and the superseded `caso-caramba.html` MUST be deleted from the repository and removed from `preparar.mjs`.
- **FR-003**: The active site structure MUST consist of 5 cohesive personal pages: `index.html`, `caso-cartelin.html`, `caso-oam.html`, `caso-restaurante.html`, and `nfc.html`, all sharing a consistent personal header, navigation, footer, and metadata.
- **FR-004**: Every active page, script (`script.js`, `nfc.js`), vCard (`assets/joaquin-sadoc.vcf`), and build script (`preparar.mjs`) MUST remove all legacy agency framing ("Sadoc Studio", "Soluciones para pymes", "Fundador del estudio", "Detrás del estudio", commercial pricing FAQs, agency WhatsApp copy).
- **FR-005**: The homepage (`index.html`) MUST feature a clear personal hierarchy:
  1. Hero introducing **Joaquín Sadoc Moreno L.**, his focus on software quality and real shipped systems, quick links to featured projects (`Cartelín`, `OAMBChile`), and direct Email + WhatsApp contact actions.
  2. Featured Projects section highlighting **Cartelín** (primary SaaS showcase with live interactive TV demo), **OAMBChile** (production web + quote message preview), plus clear access to **Carta y reservas** and **Tarjetas y pulseras NFC**, each showing its real tech stack tags and status.
  3. Technologies & Engineering Capabilities section presenting the real technologies Joaquín works with (Frontend, Backend/Data, Infra/Edge/Security, Architecture & Quality), backed by concrete project examples and the interactive automation demo reframed as an engineering demonstration.
  4. Engineering Quality Standards ("Cómo trabajo / Calidad técnica") & Personal About section ("Sobre mí — Joaquín Sadoc Moreno L.").
  5. Direct Contact footer prioritizing **Email** (`joakom41@gmail.com`) and **WhatsApp** (`+56 9 3762 3670`) alongside **GitHub** (`https://github.com/joakom41`).
- **FR-006**: `caso-cartelin.html` MUST replace `caso-caramba.html` as a comprehensive personal engineering case study of **Cartelín** (`https://github.com/joakom41/Cartelin`), documenting its verified multi-tenant SaaS architecture (PostgreSQL + RLS, 6-character Smart TV pairing, offline-first IndexedDB + Service Worker, Cloudflare Workers Edge Security, Ley 21.719 compliance, Vitest/Oxlint/TypeScript strict), with real screenshots captured directly from Cartelín and zero outdated README links.
- **FR-007**: `caso-oam.html`, `caso-restaurante.html`, and `nfc.html` MUST be rewritten in first-person personal portfolio voice—highlighting technical implementation, architecture decisions, and real artifacts—while preserving all existing interactive demos, galleries, and video players.
- **FR-008**: All retained interactive demos (Cartelín TV schedule simulator on `index.html`, OAMBChile quote preview, 4-scenario automation demo, NFC interactive handset + video, and image lightboxes) MUST remain functional via mouse, touch, and keyboard, with updated personal copy and clean event tracking in `script.js`.
- **FR-009**: `preparar.mjs` MUST update its `pages` array to `["index", "caso-cartelin", "caso-oam", "caso-restaurante", "nfc"]`, emit `Person` JSON-LD schema for **Joaquín Sadoc Moreno L.** (with `sameAs` GitHub link and email), validate every internal link/anchor/ID/asset, and pass cleanly.
- **FR-010**: The visual design MUST preserve and polish the existing dark editorial aesthetic (Inter + Cormorant Italic typography, contrast, layout rhythm) while adding clean styling for technology stack tags, project tech metadata, dual Email + WhatsApp contact CTAs, and secondary project cards (`Carta y reservas` and `NFC`) on the homepage.

### Key Entities *(include if feature involves data)*

- **Developer Profile**: Display name (`Joaquín Sadoc Moreno L.`), role/focus, location (`Chile`), engineering quality principles, primary contact channels (`Email`, `WhatsApp`), and public code profile (`GitHub`).
- **Portfolio Project**: Title, category/type, honest status (`SaaS multi-tenant`, `En producción`, `Demo interactiva + video real`, `Prototipo en pausa`), tech stack list, problem & engineering solution summary, visual captures, interactive demo (optional), repository/live link (optional), and case study page path.
- **Technology Group**: Category (`Frontend & UI`, `Backend & Datos`, `Infraestructura & Seguridad`, `Calidad & Flujo`) containing verified technologies backed by real projects in the portfolio.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: `node preparar.mjs` exits with code 0, validating all 5 active pages with 0 broken internal links, 0 missing assets, and 0 duplicate IDs.
- **SC-002**: 0 occurrences of `"Sadoc Studio"`, `"Soluciones para pymes"`, `"Caramba Screens"`, `"Fundador del estudio"`, or links to deleted agency pages (`software.html`, `automatizacion.html`, `web.html`, `integraciones.html`, `caso-caramba.html`) exist across all active HTML, JS, CSS, vCard, and build files.
- **SC-003**: A first-time visitor can see Joaquín Sadoc Moreno L.'s name, his real technology stack, all 4 portfolio works (`Cartelín`, `OAMBChile`, `Carta y reservas`, `NFC`), and direct Email + WhatsApp + GitHub links from the homepage without broken paths or horizontal overflow on mobile (360px) and desktop (1280px+).
- **SC-004**: `caso-cartelin.html` displays real screenshots of Cartelín's UI, accurately documents its verified architecture and stack, links to `https://github.com/joakom41/Cartelin`, and contains 0 outdated Vercel/Caramba URLs.
- **SC-005**: All retained interactive demos (Cartelín TV simulator, OAMBChile quote sample, automation flow, NFC demo + video, lightboxes) work without console errors and remain keyboard-accessible.

## Assumptions

- `joakom41@gmail.com`, WhatsApp `+56 9 3762 3670`, and GitHub `https://github.com/joakom41` are Joaquín's active personal contact channels.
- Because Cartelín's README has outdated deployment URLs, `caso-cartelin.html` will link directly to the verified GitHub repository (`https://github.com/joakom41/Cartelin`) and will NOT invent or copy outdated production URLs.
- Real screenshots of Cartelín can be captured by running the cloned Cartelín repository locally with Vite + headless Chrome and saving optimized assets into `assets/capturas/` and `assets/img/`.
- Legacy folders like `auditoria-capturas/`, `auditoria-conversion/`, and `referencias/` are non-published repo documentation (excluded from `dist/` by `preparar.mjs`) and do not need deletion unless requested.
