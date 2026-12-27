---

description: "Actionable, dependency-ordered tasks for Personal Portfolio Repositioning"
---

# Tasks: Personal Portfolio Repositioning

**Input**: Design documents from `specs/001-personal-portfolio-reposition/`  
**Prerequisites**: `plan.md` (required), `spec.md` (required), `research.md`, `data-model.md`, `quickstart.md`

**Tests**: Automated static build/link validation via `node preparar.mjs` plus grep and visual verification per `quickstart.md`.

**Organization**: Tasks are grouped by user story so each increment can be validated independently.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies on incomplete tasks)
- **[Story]**: Maps task to user story (`US1`, `US2`, `US3`, `US4`)

---

## Phase 1: Setup (Cartelín Real Assets & Cleanup Preparation)

**Purpose**: Capture authentic high-resolution screenshots directly from the Cartelín codebase and prepare shared personal identity assets.

- [X] T001 Capture real Cartelín UI screenshots (landing hero + live TV demo, Smart TV guide/pairing flow, login/security view, and client-verified visuals) from the scratch Cartelín run into `assets/img/cartelin-portada.jpg` and `assets/capturas/cartelin-*.jpg`
- [X] T002 [P] Update personal vCard in `assets/joaquin-sadoc.vcf` matching `data-model.md` (`DeveloperProfile.fullName`, `DeveloperProfile.email`, `DeveloperProfile.whatsappNumber`)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Update shared styles, interaction scripts, and the static build validator before rewriting pages.

- [X] T003 Update `style.css` to replace `#caramba` / `#demo-caramba` selectors with `#cartelin` / `#demo-cartelin`, add clean styling for technology stack badges (`.tech-tags`, `.tech-grid`), secondary portfolio cards (`.more-work`), and dual Email + WhatsApp + GitHub contact actions
- [X] T004 [P] Update `script.js` to remove agency WhatsApp/Sadoc Studio copy, switch showcase/hash/demo hooks from `caramba` / `#demo-caramba` to `cartelin` / `#demo-cartelin`, prune deleted agency page tracking, and keep all demos + lightboxes functional
- [X] T005 [P] Update `nfc.js` WebGL card canvas text to align with `data-model.md` (`DeveloperProfile.fullName` / `DeveloperProfile.shortBrand`) and software engineering role
- [X] T006 Update `preparar.mjs` per `data-model.md` (`ActiveSiteManifest.pages`, `ActiveSiteManifest.bundles`, `ActiveSiteManifest.invariants`, `DeveloperProfile.schemaType`) to build the 5 personal pages and emit `Person` JSON-LD for Joaquín Sadoc Moreno L.

**Checkpoint**: Shared styles, scripts, and build gate ready for user story page updates.

---

## Phase 3: User Story 1 & User Story 3 - Personal Homepage, Tech Stack & Contact (Priority: P1/P2) 🎯 MVP

**Goal**: Transform `index.html` into the personal engineering portfolio of Joaquín Sadoc Moreno L., highlighting real work (`Cartelín`, `OAMBChile`, `Carta y reservas`, `NFC`), verified technologies, engineering quality standards, personal bio, and Email + WhatsApp + GitHub contact.

**Independent Test**: Open `index.html` on desktop and mobile; verify personal identity, technology stack section, all 4 portfolio works, interactive automation + quote + Cartelín TV demos, and Email + WhatsApp + GitHub contact links with zero agency strings.

- [X] T007 [US1] Rewrite `index.html` head metadata, sticky header (`DeveloperProfile.shortBrand`), hero section (`DeveloperProfile.fullName`), above-the-fold proof links (`Cartelín`, `OAMBChile`), and interactive 3D orbital trigger per `data-model.md`
- [X] T008 [US1] Build the Technologies & Engineering Capabilities section (`TechnologyGroup` in `data-model.md`) and reframe the 4-scenario interactive automation demo inside `index.html`
- [X] T009 [US2] Build the Featured Projects showcase in `index.html` (`PortfolioProject` in `data-model.md`): feature **Cartelín** (with live TV schedule simulator `#demo-cartelin` and real captures) and **OAMBChile** (with quote preview), plus secondary cards for **Carta y reservas** and **Pulseras y tarjetas NFC**
- [X] T010 [US3] Rewrite the Engineering Quality standards, Personal About ("Joaquín Sadoc Moreno L."), concise technical FAQ, and Direct Contact footer (Email + WhatsApp + GitHub) in `index.html`

**Checkpoint**: `index.html` delivers the full personal portfolio experience independently.

---

## Phase 4: User Story 2 - Cartelín SaaS Case Study & Rewritten Personal Project Pages (Priority: P1)

**Goal**: Create `caso-cartelin.html` backed by real verified architecture and screenshots, and rewrite `caso-oam.html`, `caso-restaurante.html`, and `nfc.html` in first-person engineering voice with consistent personal navigation/footer.

**Independent Test**: Open `caso-cartelin.html`, `caso-oam.html`, `caso-restaurante.html`, and `nfc.html`; verify consistent personal branding, real screenshots, working galleries/demos/video, and accurate repository/live links (`https://github.com/joakom41/Cartelin`, `https://oambchileltda.cl/`).

- [X] T011 [P] [US2] Create `caso-cartelin.html` per `data-model.md` (`PortfolioProject.id`, `PortfolioProject.title`, `PortfolioProject.status`, `PortfolioProject.techStack`, `PortfolioProject.externalUrl`, `PortfolioProject.captures`) documenting Cartelín's multi-tenant Supabase RLS, 6-char Smart TV pairing, offline-first IndexedDB + Service Worker, Cloudflare Workers edge security, Ley 21.719 compliance, and real screenshots
- [X] T012 [P] [US2] Rewrite `caso-oam.html` in first-person personal engineering voice with tech stack tags, consistent personal header/footer, updated metadata, and next-case link to `caso-cartelin.html`
- [X] T013 [P] [US2] Rewrite `caso-restaurante.html` in first-person personal engineering voice with tech stack tags, honest paused-prototype status, consistent personal header/footer, and updated back-link to `index.html#proyectos`
- [X] T014 [P] [US2] Rewrite `nfc.html` in first-person personal project voice (hardware NFC + WebGL 3D demo + real video), updated contact card for Joaquín Sadoc Moreno L., and consistent personal header/footer

**Checkpoint**: All 4 project/case pages are consistent, personal, and rich with real proof.

---

## Phase 5: User Story 4 - Remove Legacy Agency Pages & Update Docs (Priority: P2)

**Goal**: Delete superseded agency/Caramba HTML pages and align repository docs so zero dead pages or agency references remain.

**Independent Test**: Confirm deleted files no longer exist, `node preparar.mjs` builds only the 5 personal pages cleanly, and legacy string grep returns 0 matches.

- [X] T015 [US4] Delete legacy agency and superseded HTML pages: `software.html`, `automatizacion.html`, `web.html`, `integraciones.html`, and `caso-caramba.html`
- [X] T016 [P] [US4] Update `PUBLICACION.md` to reflect the personal portfolio of Joaquín Sadoc Moreno L. and the 5-page build workflow

---

## Phase 6: Polish & Verification

**Purpose**: Run full build, legacy-string audit, and visual/interactive verification across desktop and mobile viewports.

- [X] T017 Run `node preparar.mjs` (both default and with `SITE_URL` set) to verify exit code 0, 5 active pages, 0 broken internal links/assets, valid `Person` JSON-LD, and clean `sitemap.xml`
- [X] T018 Run legacy agency & Caramba Screens grep audit across all active files per `quickstart.md`
- [X] T019 Visually inspect rendered desktop (`1280×800`) and mobile (`360×800`) screenshots of `index.html` and `caso-cartelin.html` (via local `servidor.mjs` + headless Chrome) to verify layout polish, contrast, zero overflow, and crisp Cartelín captures

---

## Phase 7: Agency Audit Remediation, Clean Icon CTAs & Cartelín Admin Captures

**Purpose**: Remove remaining agency funnel patterns (Option A), replace raw email/URL button labels with clean icons (`Email`, `WhatsApp`, GitHub logo button), switch to personal `JS` monogram (`assets/js.svg`), and integrate authentic privacy-clean Cartelín CMS admin screenshots.

- [X] T020 Remove `#automatizacion` agency demo, `.invite`, `.flow-contact`, `.dock`, `.outcomes`, and 4-step agency timeline across `index.html`, `caso-cartelin.html`, `caso-oam.html`, `caso-restaurante.html`, `nfc.html`, and `script.js`
- [X] T021 Replace raw email/URL button text with clean `Email` (mail icon), `WhatsApp` (WhatsApp icon), and logo-only `GitHub` icon buttons (`.icon-btn`) across all 5 active pages and `style.css`
- [X] T022 Switch brand logo and favicon from `assets/sadoc.svg` to personal monogram `assets/js.svg` across all 5 pages
- [X] T023 Capture authentic privacy-clean Cartelín CMS admin screenshots (`cartelin-admin-pantallas.png`, `cartelin-admin-vincular.png`, `cartelin-admin-negocio.png`) and integrate them into `index.html` and `caso-cartelin.html`
- [X] T024 Rebuild `dist/` via `node preparar.mjs` and visually verify updated pages

---

## Dependencies & Execution Order

- **Phase 1 (Setup)**: T001 (Cartelín screenshots) must complete before `index.html` (T009) and `caso-cartelin.html` (T011) finalize image references; T002 runs in parallel.
- **Phase 2 (Foundational)**: T003, T004, T005, T006 can run in parallel.
- **Phase 3 (Homepage)**: T007–T010 modify `index.html` sequentially in a single cohesive write after Phase 1 & 2.
- **Phase 4 (Case Studies)**: T011, T012, T013, T014 touch distinct HTML files and run in parallel.
- **Phase 5 (Cleanup)**: T015 and T016 run in parallel once all references to deleted pages are removed.
- **Phase 6 (Verification)**: T017–T019 run after Phases 1–5 complete.

## Implementation Strategy

1. Complete Phase 1 (capture real Cartelín screenshots + update vCard).
2. Complete Phase 2 (shared CSS, JS, WebGL NFC card, `preparar.mjs`).
3. Complete Phase 3 & 4 in parallel batches (`index.html` + all 4 project pages).
4. Complete Phase 5 (delete agency pages + update `PUBLICACION.md`).
5. Complete Phase 6 (build verification, grep audit, desktop/mobile visual verification) followed by `/speckit-converge` check.
