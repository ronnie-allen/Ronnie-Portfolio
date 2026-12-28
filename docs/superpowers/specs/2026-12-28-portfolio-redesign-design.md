# Portfolio Redesign Design Spec — Abyssal Studio Teal

**Date:** 2026-12-28  
**Status:** Pending User Approval  
**Approach:** Approach A (Modified) — Fluid Editorial Lookbook inspired by the reference deck, built as a modern responsive web experience rather than rigid presentation slides.

---

## 1. Intent & Direction
Redesign Ronnie A Jeffrey's portfolio from its current pure-black + crimson-red (`#000` / `#EF4444` / `Inter`) developer layout into an **editorial, studio-lit Abyssal Teal web portfolio**. The design takes direct inspiration from the reference image's lighting, condensed typography, warm-cream display titles, and structured `01–05` storytelling—while keeping fluid web scrolling, responsive grids, and interactive polish.

## 2. Visual System

### Color Palette ("Abyssal Studio Teal")
- **Deep Canvas (`--bg-abyss`):** `#061B24` (page background & vignette edges)
- **Mid Teal (`--bg-surface`):** `#123C4D` (card & panel base)
- **Studio Spotlight (`--bg-spotlight`):** `#356E82` → `#558EA1` (soft radial softbox highlights)
- **Warm Cream Display (`--text-display`):** `#EDE8DF` (hero `PORTFOLIO`, section headers)
- **Ice White (`--text-primary`):** `#F2F7F9` (body headings, primary copy)
- **Mist Teal (`--text-muted`):** `#9BBAC7` (descriptions, wide-tracked subtitles, metadata)
- **Ink Accent (`--text-ink`):** `#07161D` (high-contrast numerals/badges on light or cream pills)
- **Hairline Border:** `rgba(173, 216, 230, 0.14)` (crisp `1px` card borders)

### Typography
- **Display / Section Titles & Numerals:** `Big Shoulders Display` (weights 700, 800, 900) — tall, ultra-condensed editorial presence matching the reference's `PORTFOLIO`, `INTRODUCTION`, and `01–05` index.
- **Wide-Tracked Labels & Subtitles:** `Space Grotesk` (weights 300, 400, 500) with generous tracking (`0.22em–0.32em`) for role tags and category labels.
- **Body & UI:** `Plus Jakarta Sans` (weights 400, 500, 600, 700) for clean, legible paragraphs, descriptions, and form inputs.

### Surface, Lighting & Motion
- **Studio Lighting:** Subtle radial gradients (`radial-gradient(circle at 25% 20%, rgba(85, 142, 161, 0.25), transparent 65%)`) on section backdrops and cards, replacing harsh red neon shadows.
- **Motion:** Framer Motion scroll-triggered editorial reveals (`y: 20 -> 0`, `opacity: 0 -> 1`), subtle parallax depth on the hero cutout/typography, and smooth hover elevation on project cards.

---

## 3. Site Architecture & Sections

1. **Navbar (`Navbar.tsx`)**
   - Floating glassmorphic teal bar (`rgba(6, 27, 36, 0.72)` + `backdrop-blur-md` + mist-teal hairline).
   - Quick-jump links (`01 About`, `02 Experience`, `03 Projects`, `04 Beyond`, `05 Contact`) + `/me` link.

2. **Hero (`Hero.tsx`)**
   - Full-viewport studio-lit teal spotlight canvas.
   - Giant `PORTFOLIO` in Warm Cream (`#EDE8DF`, `Big Shoulders Display`) split subtly behind Ronnie's cutout (`ra1.png`) with soft rim-lighting/drop-shadow.
   - Wide-tracked role subtitle underneath: `RONNIE A JEFFREY` · `FULL-STACK DEVELOPER` · `AI & DATA SCIENCE`, plus the Proverbs 16:3 verse and a subtle scroll indicator.

3. **Content Index Strip (New `ContentIndex.tsx`)**
   - Horizontal `CONTENT` bar featuring bold condensed numerals `01` through `05` with uppercase micro-labels underneath for instant jump navigation.

4. **01 / Introduction & Tech Stack (`About.tsx` + `TechCarousel.tsx`)**
   - Inspired by the reference's `INTRODUCTION` panel, adapted for fluid web scrolling:
     - Left column: `HELLO.` narrative bio + key stats (`8+ Projects`, `3+ Years`, `30+ Tech`, `Hackathon Winner`).
     - Right column: Structured `EDUCATION` (B.Tech AI & Data Science), `FOCUS AREAS`, and integrated `TechCarousel` marquee/grid in matching teal glass styling.

5. **02 / Experience (`Experience.tsx`)**
   - Editorial timeline/cards for `FlickAI`, `CoreInsightsAI`, `KIDS`, and `Nandha Infotech` using studio-teal surfaces, mist-teal dates, and warm-cream role titles.

6. **03 / Projects (`Projects.tsx`)**
   - Studio-lit showcase cards with radial teal lighting, crisp image framing, subtle hover lift, tech tags, and GitHub/live links—using `src/data/content.json`.

7. **04 / Beyond the Code & Blog (`BeyondTheCode.tsx` + `Blog.tsx`)**
   - Creative pursuits (Electronic Music, Cinematic Videos, Photography) and Blog articles restyled into cohesive teal editorial cards.

8. **05 / Contact & Footer (`Contact.tsx` + `Footer.tsx`)**
   - Studio-lit contact card preserving existing form validation and backend/Netlify email submission, followed by a clean abyssal-teal footer.

9. **Secondary Routes (`Me.tsx`, `NotFound.tsx`)**
   - Updated to the same Abyssal Studio Teal palette and typography so every route feels unified.

---

## 4. Constraints & Non-Goals
- **Preserve Existing Functionality:** Keep `src/data/content.json`, React Router routes (`/`, `/me`, `*`), `Contact` API/Resend integration, and SEO/OpenGraph metadata intact.
- **No Rigid Slide-Locking:** Keep natural vertical web scrolling and mobile responsiveness rather than fixed-viewport presentation slides.
