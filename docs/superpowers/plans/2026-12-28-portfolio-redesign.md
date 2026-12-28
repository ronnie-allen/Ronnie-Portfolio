# Abyssal Studio Teal Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign Ronnie A Jeffrey's portfolio into a fluid, studio-lit Abyssal Teal editorial lookbook inspired by the reference design while preserving all existing content, routes, and contact functionality.

**Architecture:** Replace the pure-black + red-neon theme with a cohesive Abyssal Studio Teal design system (`#061B24` canvas, `#123C4D` surfaces, `#356E82`/`#558EA1` radial spotlights, `#EDE8DF` warm cream display type) powered by `Big Shoulders Display`, `Space Grotesk`, and `Plus Jakarta Sans`. Refactor each section component in `src/sections/` and route pages in `src/pages/` to use shared Tailwind tokens and radial studio-lighting utility classes while keeping `src/data/content.json`, `/api/contact`, and React Router routes intact.

**Tech Stack:** React 19, TypeScript, Vite 6, Tailwind CSS 3, Framer Motion 12, React Router DOM 7, React Icons 5.

**Spec:** [2026-12-28-portfolio-redesign-design.md](file:///C:/Users/SISARonnieJeffrey/Documents/Projects/Ronnie-Portfolio/docs/superpowers/specs/2026-12-28-portfolio-redesign-design.md)

## Global Constraints
- Deep Canvas `#061B24`, Mid Teal `#123C4D`, Studio Spotlight `#356E82` / `#558EA1`, Warm Cream Display `#EDE8DF`, Ice White `#F2F7F9`, Mist Teal `#9BBAC7`, Ink Accent `#07161D`, Hairline Border `rgba(173, 216, 230, 0.14)`.
- Font stack: `Big Shoulders Display` (display & `01–05` numerals), `Space Grotesk` (wide-tracked labels/subtitles), `Plus Jakarta Sans` (body/UI).
- Preserve all data from `src/data/content.json`, all routes (`/`, `/me`, `*`), SEO/OpenGraph tags in `index.html`, and `/api/contact` form submission.
- Keep fluid vertical web scrolling and mobile responsiveness (no rigid fixed-height slide locking).

## Review Focus
- **Hero text/image overlap on mobile vs desktop:** Giant `PORTFOLIO` split-text behind `ra1.png` must remain legible and never clip awkwardly on `375px` mobile screens or `1440px` desktop screens.
- **Horizontal overflow:** Wide-tracked subtitles, `ContentIndex` `01–05` strip, and `TechCarousel` must not cause horizontal page overflow (`overflow-x-hidden` on root, responsive wrap/scroll inside containers).
- **Contrast & legibility:** Warm cream `#EDE8DF` and ice white `#F2F7F9` text over radial teal spotlights `#356E82`–`#558EA1` must maintain readable contrast, especially on buttons and form inputs.
- **Preserved interactivity:** `Contact` form validation + `/api/contact` POST + `toast` feedback, `TechCarousel` category filtering, `BeyondTheCode` photo slider, and `/me` vCard/QR download must all continue working.
- **Clean build & lint:** `npm run build` (`tsc -b && vite build`) and `npm run lint` must pass with zero TypeScript or ESLint errors.

---

### Task 1: Design Tokens, Fonts & Studio Canvas

**Files:**
- Modify: `index.html`
- Modify: `tailwind.config.js`
- Modify: `src/index.css`
- Modify: `src/App.tsx`

**Interfaces:**
- Produces Tailwind font utilities `font-display` (`Big Shoulders Display`), `font-label` (`Space Grotesk`), `font-sans` (`Plus Jakarta Sans`) and custom colors `abyss` (`#061B24`), `teal-surface` (`#123C4D`), `teal-spot` (`#356E82`), `teal-glow` (`#558EA1`), `cream` (`#EDE8DF`), `ice` (`#F2F7F9`), `mist` (`#9BBAC7`), `ink` (`#07161D`).
- Produces CSS utility classes in `src/index.css`: `.studio-card`, `.studio-spotlight`, `.hairline-teal`.

- [ ] **Step 1: Load Google Fonts and update initial loader in `index.html`**
  - Add `Big Shoulders Display:wght@700;800;900`, `Space Grotesk:wght@300;400;500;600`, and `Plus Jakarta Sans:wght@400;500;600;700` `<link>` in `<head>` (preserving all existing meta, OG, Twitter, GA, and JSON-LD tags).
  - Update `#initial-loader` background from `#000` to `#061B24` and spinner top-border from `#EF4444` to `#EDE8DF`.

- [ ] **Step 2: Configure fonts and Abyssal Teal color tokens in `tailwind.config.js`**
  - Extend `theme.extend.fontFamily` with `display`, `label`, `sans` and `theme.extend.colors` with `abyss`, `tealSurface`, `tealSpot`, `tealGlow`, `cream`, `ice`, `mist`, `ink`.

- [ ] **Step 3: Add base styles and studio lighting utilities in `src/index.css`**
  - Set `body` background `#061B24`, text `#F2F7F9`, font-family `'Plus Jakarta Sans', sans-serif`.
  - Add `.studio-card` (gradient `#123C4D` → `#061B24` with `rgba(173, 216, 230, 0.14)` 1px border and soft radial top-left spotlight) and `.studio-spotlight` radial backdrop helper.

- [ ] **Step 4: Update `src/App.tsx` root canvas & section layout**
  - Replace `bg-black` and white/gray grid/radial glow with `#061B24` Abyssal Teal canvas + subtle studio radial spotlights.
  - Import and mount `ContentIndex` directly below `Hero`, and give sections clean `id` anchors (`about`, `experience`, `projects`, `beyond-code`, `contact`).

- [ ] **Step 5: Verify build**
  - Run: `npm run build`
  - Expected: Exits 0 with no TypeScript or Vite errors.

---

### Task 2: Navigation & Content Index

**Files:**
- Modify: `src/sections/Navbar.tsx`
- Create: `src/sections/ContentIndex.tsx`

**Interfaces:**
- `ContentIndex` renders `01`–`05` editorial jump links (`#about`, `#experience`, `#projects`, `#beyond-code`, `#contact`) with `Big Shoulders Display` numerals and `Space Grotesk` uppercase micro-labels.

- [ ] **Step 1: Redesign `src/sections/Navbar.tsx`**
  - Replace `bg-transparent` + `hover:text-red-400` with floating glassmorphic teal pill (`bg-[#061B24]/75 backdrop-blur-md border border-[rgba(173,216,230,0.14)]`), warm cream brand mark, `01–05` / section links, `/me` link, and GitHub icon.
  - Ensure mobile hamburger drawer uses `#061B24/95` backdrop-blur and closes on link click.

- [ ] **Step 2: Create `src/sections/ContentIndex.tsx`**
  - Render a studio-lit horizontal `CONTENT` index strip inspired by the reference's `01 02 03 04 05` panel:
    - `01` `ABOUT` -> `#about`
    - `02` `EXPERIENCE` -> `#experience`
    - `03` `PROJECTS` -> `#projects`
    - `04` `BEYOND & BLOG` -> `#beyond-code`
    - `05` `CONTACT` -> `#contact`
  - Responsive grid (`grid-cols-2 sm:grid-cols-5`) with hover spotlight & smooth anchor scroll.

- [ ] **Step 3: Verify build**
  - Run: `npm run build`
  - Expected: Exits 0.

---

### Task 3: Hero & Introduction Dossier

**Files:**
- Modify: `src/sections/Hero.tsx`
- Modify: `src/sections/About.tsx`
- Modify: `src/sections/TechCarousel.tsx`

- [ ] **Step 1: Redesign `src/sections/Hero.tsx`**
  - Keep `<Helmet>` metadata and Proverbs 16:3 quote (styled in `font-label` mist-teal `#9BBAC7`).
  - Build studio-lit teal spotlight backdrop (`#356E82` / `#558EA1` radial glow over `#061B24`).
  - Place giant `PORTFOLIO` in `font-display` `#EDE8DF` centered behind `ra1.png` (using responsive `text-[22vw] sm:text-[18vw] md:text-[15vw] leading-none tracking-tight`), with `ra1.png` overlapping the center and subtle Framer Motion parallax/entrance.
  - Underscore with wide-tracked `RONNIE A JEFFREY` and `Typewriter` roles (`Full-stack Developer`, `Mobile App Developer`, `AI Enthusiast`, `ML Explorer`, `Singer & Musician`) in `font-label` `#9BBAC7`, plus subtle action links (`Explore Work`, `Resume`) and scroll cue.

- [ ] **Step 2: Redesign `src/sections/About.tsx` as the `01 / INTRODUCTION` Dossier**
  - Section header with `01` mist-teal index tag and `INTRODUCTION` in `font-display` `#EDE8DF`.
  - 2-column editorial layout inside `.studio-card`:
    - Left column: `HELLO.` narrative bio + 4 stat tiles (`8+ Projects`, `3+ Years`, `30+ Technologies`, `Hackathon Winner`) in clean teal glass pills.
    - Right column: Structured `EDUCATION` (`B.Tech in AI & Data Science`), `FOCUS AREAS` (`Agentic AI`, `Full-Stack Web`, `Cross-Platform Mobile`), and `CONNECT` quick links.

- [ ] **Step 3: Restyle `src/sections/TechCarousel.tsx`**
  - Replace `bg-black` and `text-red-500` with transparent/Abyssal Teal section styling, `font-display` `#EDE8DF` heading, and mist-teal / cream active category pills while preserving category filtering and skill cards.

- [ ] **Step 4: Verify build**
  - Run: `npm run build`
  - Expected: Exits 0.

---

### Task 4: Experience & Projects Showcase

**Files:**
- Modify: `src/sections/Experience.tsx`
- Modify: `src/sections/Projects.tsx`

- [ ] **Step 1: Redesign `src/sections/Experience.tsx`**
  - Add `02` index label + `EXPERIENCE` in `font-display` `#EDE8DF`.
  - Style the timeline & cards (`FlickAI`, `CoreInsightsAI`, `KIDS`, `Nandha Infotech`, etc.) with `.studio-card`, mist-teal duration badges, `#EDE8DF` role titles, and subtle teal timeline line (replacing red accents).

- [ ] **Step 2: Redesign `src/sections/Projects.tsx`**
  - Add `03` index label + `PROJECTS` in `font-display` `#EDE8DF`.
  - Render projects from `src/data/content.json` in `.studio-card` containers with radial studio lighting, crisp image framing with subtle hover scale, category/tech tags, and GitHub/live action links in `#EDE8DF` / `#9BBAC7`.

- [ ] **Step 3: Verify build**
  - Run: `npm run build`
  - Expected: Exits 0.

---

### Task 5: Beyond the Code, Blog, Contact & Footer

**Files:**
- Modify: `src/sections/BeyondTheCode.tsx`
- Modify: `src/sections/Blog.tsx`
- Modify: `src/sections/Contact.tsx`
- Modify: `src/sections/Footer.tsx`

- [ ] **Step 1: Restyle `src/sections/BeyondTheCode.tsx`**
  - Add `04` index label + `BEYOND THE CODE` in `font-display` `#EDE8DF`.
  - Replace dark-black/red styling with `.studio-card` and mist-teal/cream accents while keeping the interactive photo slider and slide badges (`AI Club`, `Hackathon`, `Music`, `Recognition`).

- [ ] **Step 2: Restyle `src/sections/Blog.tsx`**
  - Style `LATEST WRITING` header in `font-display` `#EDE8DF` and blog cards from `content.json` with `.studio-card`, mist-teal hover highlights, and `Read on Medium →` links.

- [ ] **Step 3: Redesign `src/sections/Contact.tsx`**
  - Add `05` index label + `GET IN TOUCH` in `font-display` `#EDE8DF`.
  - Style form inputs, submit button (`#EDE8DF` warm cream button with `#07161D` ink text), CV download button, and social links in Abyssal Teal while preserving `react-hook-form`, `/api/contact` POST, and `react-hot-toast`.

- [ ] **Step 4: Restyle `src/sections/Footer.tsx`**
  - Update footer text/border to mist-teal hairline and restyle the Back-to-Top button from `bg-red-600` to `#EDE8DF` / `#123C4D` studio-teal pill.

- [ ] **Step 5: Verify build**
  - Run: `npm run build`
  - Expected: Exits 0.

---

### Task 6: Secondary Pages & Final Verification

**Files:**
- Modify: `src/pages/Me.tsx`
- Modify: `src/pages/NotFound.tsx`

- [ ] **Step 1: Restyle `src/pages/Me.tsx`**
  - Update background, card surfaces, QR code container, vCard download CTA, and social links to the Abyssal Studio Teal palette and `Big Shoulders Display` / `Plus Jakarta Sans` typography, keeping all vCard & QR functionality intact.

- [ ] **Step 2: Restyle `src/pages/NotFound.tsx`**
  - Replace `bg-black` and `text-red-500` / `bg-red-600` with `#061B24` studio-lit canvas, `#EDE8DF` `404` display numeral, and `#EDE8DF` / `#07161D` `Go Home` button.

- [ ] **Step 3: Run full build and lint verification**
  - Run: `npm run build; npm run lint`
  - Expected: Both `tsc -b && vite build` and `eslint .` exit 0 with zero errors.
