<!--
Sync Impact Report
- Version change: [unratified template] -> 1.0.0
- Modified principles: Initialized 5 core principles from template placeholders
  - [PRINCIPLE_1_NAME] -> I. Personal-First Positioning
  - [PRINCIPLE_2_NAME] -> II. Real-Work Proof Over Claims
  - [PRINCIPLE_3_NAME] -> III. Zero-Bloat Static Architecture
  - [PRINCIPLE_4_NAME] -> IV. Accessibility & Semantic Integrity
  - [PRINCIPLE_5_NAME] -> V. Automated Build & Link Verification Gate
- Added sections: Technical & Content Constraints, Development Workflow & Quality Gates
- Removed sections: None
- Follow-up TODOs: None
-->

# Portafolio Personal Constitution

## Core Principles

### I. Personal-First Positioning
Every page, heading, metadata tag, and call-to-action MUST represent an individual
software developer and builder—never an agency or multi-person studio. Copy MUST use
clear first-person voice, reflect real capabilities, and avoid corporate filler or
exaggerated agency claims.

### II. Real-Work Proof Over Claims
Every showcased project, demo, or capability MUST be grounded in real work with
honest status labeling (e.g., published in production, active private panel with
sample data, or paused prototype). Unverified metrics, fabricated testimonials, or
fictional clients MUST NOT appear anywhere on the site.

### III. Zero-Bloat Static Architecture
The portfolio MUST remain a fast, dependency-light static web site built on standard
HTML, CSS, and vanilla JavaScript with progressive enhancement. Core content and
navigation MUST remain readable and usable even if JavaScript is disabled or slow to
load, and third-party trackers or heavy frameworks MUST NOT be added without explicit
justification.

### IV. Accessibility & Semantic Integrity
Every page MUST contain exactly one `<h1>`, unique element `id` attributes, logical
heading hierarchy, keyboard-accessible interactive controls, valid ARIA states,
descriptive `alt` text on informative media, and respect for `prefers-reduced-motion`.
Layouts MUST work cleanly across mobile and desktop viewports without horizontal
overflow.

### V. Automated Build & Link Verification Gate
All changes to pages, styles, scripts, or assets MUST pass the repository's static
build and integrity verification (`node preparar.mjs`) with zero broken internal
links, zero missing assets, zero duplicate IDs, and valid output in `dist/` before
work is considered complete.

## Technical & Content Constraints

- **Hosting Compatibility**: The generated `dist/` output MUST work on standard static
  HTTPS hosting (such as Netlify or GitHub Pages) while preserving optional local
  Node server compatibility (`servidor.mjs`) if retained.
- **Metadata & Social Previews**: Every public page MUST maintain accurate `<title>`,
  `<meta name="description">`, Open Graph tags, Twitter Card tags, and structured
  data aligned with the personal brand rather than legacy agency branding.
- **Privacy by Default**: The site MUST NOT collect personal data, cookies, or
  third-party analytics without explicit opt-in configuration.

## Development Workflow & Quality Gates

- Every non-trivial change MUST follow the Spec Kit workflow: specification
  (`spec.md`), clarification of strategic ambiguities, implementation plan (`plan.md`),
  actionable tasks (`tasks.md`), implementation, and verification.
- Before claiming completion, verify `node preparar.mjs` passes cleanly, inspect
  modified pages for visual/responsive regressions, and confirm no leftover legacy
  agency references remain where personal positioning is required.

## Governance

This constitution supersedes ad-hoc styling or copy decisions for the repository.
Amendments require documenting the rationale, updating this file with a semantic
version bump (`MAJOR` for principle removal/redefinition, `MINOR` for new principles
or material expansions, `PATCH` for clarifications), and verifying that active specs
and templates remain aligned.

**Version**: 1.0.0 | **Ratified**: 2026-12-27 | **Last Amended**: 2026-12-27
