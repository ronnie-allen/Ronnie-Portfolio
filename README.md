# ronnieaj.dev — The Work Index

A lean, static React + TypeScript + Vite site for **Ronnie A Jeffrey** (`ronnieaj.dev`). Built as a paper-index single-page record of what has been shipped, piloted, or shelved—with honest status labels and verifiable links.

![Ronnie A Jeffrey Work Index OG Cover](./public/og-image.png)

## Structure

One semantic page (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`) with four numbered sections:

- **01 Now** (`#now`) — Single-line current focus with an `Asia/Kolkata` month check (`No update for this month yet.` fallback when stale or unapproved).
- **02 Work** (`#work`) — Ordered index (`work-001`, `work-002`, ...) with `SHIPPED`, `PILOT`, or `SHELVED` status badges, one-sentence summaries, optional context/stack, and verified HTTPS links.
- **03 Notes** (`#notes`) — Chronological list of published engineering notes.
- **04 Contact** (`#contact`) — Direct email link (`ronnieallen2005@gmail.com`).

## Design & Typography

- **Palette**: Paper (`#F4F1EA`), Ink (`#151515`), Muted (`#55524D`), Rule (`#C8C2B8`), Accent (`#AD221C`).
- **Self-Hosted Fonts** (`src/assets/fonts/`, SIL OFL 1.1):
  - `Barlow Condensed` (700, 800) for display headings
  - `Inter` (400, 600) for reading and titles
  - `IBM Plex Mono` (600) for IDs, eyebrows, and status badges
- Zero runtime font, analytics, or animation-library dependencies.

## Content Model & Validation

All public copy lives in `src/content/`:

```text
src/content/
├── site.ts           # Masthead, hero, section headings, contact, footer
├── now.ts            # Current month entry + Asia/Kolkata resolver
├── work.ts           # WorkEntry records ('SHIPPED' | 'PILOT' | 'SHELVED')
├── notes.ts          # Published notes (newest first)
├── validate.ts       # Build-time schema & HTTPS URL validator
└── validate.test.ts  # Unit tests (node:test)
```

Keep unverified drafts and private evidence outside `src/` and `public/`.

## Scripts

```bash
npm install        # Install dependencies
npm run dev        # Start local Vite dev server
npm test           # Run content & timezone unit tests
npm run validate   # Validate content IDs, statuses, HTTPS links, and Now month
npm run build      # Validate content, type-check (tsc -b), and build static dist/
npm run preview    # Preview built dist/ locally
```

## Deployment

Configured for static output (`dist/`) via [netlify.toml](netlify.toml) (`npm run build`).
