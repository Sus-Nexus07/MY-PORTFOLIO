# Design Specification — Richard Pereama Obodo Portfolio Redesign

**Version:** 2.1 (Approved with Amendments A1–A10)  
**Date:** 2026-12-08  
**Target Live:** Tuesday night, 2026-12-08 (Wednesday morning 2026-12-09 buffer)  
**Author:** Senior Front-End Engineer & Visual Designer (with Richard Pereama Obodo)

---

## 1. Brief Restatement & Priorities

- **Owner:** Richard Pereama Obodo (`GitHub: Sus-Nexus07`), Lagos, Nigeria.
- **Role:** Full-Stack Software Developer (Backend-focused: Go, PostgreSQL, TypeScript, JavaScript).
- **Audience & Purpose:** Technical recruiters and engineering reviewers evaluating Richard for an internship alongside his CV and LinkedIn (URL due Wednesday 9 Dec 2026).
- **Ordered Priorities:**
  1. **Visual quality and first impression** — editorial restraint, confident hierarchy, and craftsmanship that stands apart from generic developer templates.
  2. **Evidence and clarity of content** — every project framed around engineering decisions, trade-offs, and verified facts, with zero visible placeholders or `TODO` tags.
  3. **Engineering rigor** — semantic HTML, zero frameworks/bundlers, strict CSP, WCAG AA accessibility, fast mobile paint, and full readability with JavaScript disabled.
- **Hard Content & Voice Rules:**
  - Concrete, first-person, short sentences.
  - Forbidden: `"Welcome to my portfolio"`, `"passionate about"` (outside the verbatim approved bio), skill percentage bars, emoji icons, gradient blobs, purple gradients, stock illustrations, centered-everything hero, glassmorphism, lorem ipsum, fake testimonials, fake metrics, phone numbers, or any visible `TODO` / `"coming soon"` text.
  - Approved hero line: **"I build backend systems in Go and PostgreSQL."**
  - Nobel Global Internship: **omitted** from bio and Journey everywhere until verified proof is supplied.

---

## 2. Environment & Tooling Baseline

- **OS:** Linux (`5.10.16.3-microsoft-standard-WSL2 x86_64`)
- **Shell:** `/bin/bash`
- **Available local tools:** `git`, `python3`, `node`, `npm`
- **Missing local tools (flagged in Risks):** `gitleaks`, headless browser binaries (`chromium`, `google-chrome`, `firefox`, `playwright`), `lighthouse`, image conversion CLI (`cwebp`, `convert`), and Chrome DevTools MCP session in the browser agent.

---

## 3. Existing Repository Audit & Migration Plan

The repository currently holds 7 local commits on `main` (Phases 0–5 of the November 2026 workbench build). No existing files were altered during Phase 0.

### 3.1 What Is Reusable, Sound, vs. Needs Redesign

| Area | Current State | Assessment | Action in Redesign |
| :--- | :--- | :--- | :--- |
| **Vanilla JS modules** (`js/contact.js`, `js/reveal.js`, `js/projects.js`, `js/trace.js`) | Clean ES modules, zero `innerHTML`, zero `eval`, zero `console.*`, reduced-motion guards, `[at]`/`[dot]` no-JS fallback | **Reusable & technically sound** | Port and adapt into `site/assets/js/` (`contact.js`, `reveal.js`, `projects.js`), replacing trace stepper with simplified `GET /richard 200 OK` status + adding `spotlight.js` and `nav.js`. |
| **Security & SEO scaffolding** (`_headers`, `404.html`, `robots.txt`, `<meta>` CSP, `Person` JSON-LD) | Strict CSP, `rel="noopener noreferrer"` discipline, host-neutral `_headers`, valid JSON-LD | **Reusable & technically sound** | Move into `site/`, update `<meta>`/`_headers` `font-src 'self'` for WOFF2 fonts, finalize canonical/`og:url`/`sitemap.xml` once URL is known. |
| **Factual guardrails** (`reports/DECISIONS.md`) | Enforces PowerWatch private-repo rules, EduFlow Railway trial explanation, withheld unverified PR counts | **Reusable & essential** | Preserve all factual constraints; align project order & skill groupings with updated brief. |
| **Command palette & Theme toggle** (`js/palette.js`, `js/theme.js`, `js/theme-init.js`) | Technically solid (`<dialog>` + `inert`, zero-FOUC bootstrap) | **Out of core scope** | Defer to Phase 4 **stretch only**; keep core UX focused without header clutter. |
| **Visual layout & cards** (`index.html`, `css/*.css`) | Stacked top-bar layout, multi-badge bordered boxes, dual accent (`#E09F3E` + `#4EA8B8`), system fonts only, 15 visible `TODO` badges | **Needs full redesign** | Replace with asymmetric two-column desktop layout (`>=1024px`), refined dark-first palette (`#0B0C0F` + `#E8A94B` + `#5BD68C` status-only), self-hosted WOFF2 serif/sans/mono pairing, hover sibling dimming, cursor spotlight, and clean omission of missing fields. |

### 3.2 Migration Plan: Current Root Layout vs. `site/` + `docs/` Architecture

| Current Repository Structure | Proposed Target Structure | Migration Action (Phase 1, upon approval) |
| :--- | :--- | :--- |
| `index.html`, `404.html`, `_headers`, `robots.txt` (repo root) | `site/index.html`, `site/404.html`, `site/_headers`, `site/robots.txt`, `site/sitemap.xml` | Move & rebuild cleanly inside `site/` via `git mv` / targeted edits. |
| `css/*.css` (repo root) | `site/assets/css/{tokens,base,layout,components}.css` | Move & rewrite for new design system; preserve tokens/reset discipline. |
| `js/*.js` (repo root) | `site/assets/js/*.js` | Move reusable modules (`contact.js`, `reveal.js`, `projects.js`), add `spotlight.js` & `nav.js`, archive/defer stretch modules (`theme*.js`, `palette.js`) unless stretch phase is reached. |
| *(missing)* | `site/assets/fonts/*.woff2`, `site/assets/img/*.webp` + `favicon.svg` | Add <=3 self-hosted WOFF2 fonts (<=120 KB total), optimized portrait WebP (<=60 KB once supplied), and SVG favicon. |
| `reports/DECISIONS.md`, `reports/REPORT-0..5.md` | `docs/DECISIONS.md`, `docs/DESIGN-SPEC.md`, `docs/reports/REPORT-*.md` | Relocate existing `reports/*` into `docs/` via `git mv` (scrubbing any legacy local machine paths from `docs/` if desired, or preserving prior reports verbatim in `docs/reports/archive/`). |
| *(none)* | `netlify.toml` (`[build] publish = "site"`) | Add minimal `netlify.toml` pointing publish directory to `site`. |
| `.gitignore`, `README.md` | `.gitignore`, `README.md` | Keep at root; update `README.md` to explain `site/` vs `docs/` and local preview (`python3 -m http.server --directory site`). |

**Benefits of migrating to `site/` + `docs/`:**
1. **Strict publish boundary (Checklist #14):** `docs/`, `reports/`, `README.md`, and `.git` can never be served publicly on Netlify when `publish = "site"`.
2. **Clean asset hierarchy:** `site/assets/{css,js,fonts,img}` separates published static deliverables from project documentation and ADRs.
3. **History preservation:** Using `git mv` on a feature branch preserves Git history without rewriting existing commits.

**Risks & Mitigations:**
1. **Relative path breakage:** Moving CSS/JS under `site/assets/` changes references from `css/tokens.css` to `assets/css/tokens.css` (and `404.html` relative links). *Mitigation:* Audit every `href`/`src` and verify `200 OK` over local HTTP with `--directory site`.
2. **Hosting target alignment:** `netlify.toml` (`publish = "site"`) works natively on Netlify and Cloudflare Pages, whereas GitHub Pages serving from `main` root expects root `index.html` unless configured with a GitHub Actions Pages deploy of `site/`. *Mitigation:* Confirm Netlify (recommended for `_headers` support) or add a tiny Pages deploy workflow if GitHub Pages is chosen.
3. **Deadline impact (Tue Dec 8 night target):** Restructuring adds ~15–20 minutes once at Phase 1 start and *saves* time in Phase 4/5 by eliminating public-exposure risks for `docs/`.

**Recommendation:** **Proceed with migrating to `site/` + `docs/` + `netlify.toml` on a feature branch at the start of Phase 1** once this Phase 0 spec is approved.

---

## 4. Design Reference Analysis (`brittanychiang.com` Patterns & Original Differentiation)

> **Honest verification note:** In this Phase 0 session, the `chrome_devtools` MCP connection was unavailable in the browser agent, so live interactive inspection of `brittanychiang.com` in Chrome could not be executed. The structural and interaction patterns below are drawn from verified architectural references and mapped strictly as behavioral patterns — zero code, copy, colors, assets, or branding are copied.

| Pattern Borrowed (Structure & Motion) | How We Adapt It for Richard | Original Backend Differentiator |
| :--- | :--- | :--- |
| **Sticky Left / Scrolling Right Desktop Split (`>=1024px`)** | Asymmetric `360px–380px` sticky left `<header>` identity rail + fluid right `<main>` column (`max ~680px`) inside a centered `1200px` max container (**A1**). Below `~760px` viewport height, compress the rail or switch it to non-sticky (`position: static`) so content never clips (`1280x720` and `1366x768` tested, **A2**). | Left column includes a compact `GET /richard 200 OK` live status line with the green `#5BD68C` dot (the *only* place green appears), plus mono route eyebrows (`GET /about`, `GET /projects`, etc., `aria-hidden="true"`) above section titles (**A4**). |
| **Active Section Nav Indicator** | Minimal uppercase mono `<nav aria-label="Primary navigation">` items with a horizontal hairline rule before each label; scroll-spy sets `aria-current="location"` (**A6**) and smoothly extends the rule (`24px` → `56px`) to `#E8E6E1` / `#E8A94B`. | Works with plain `<a href="#section">` anchors when JS is off; `IntersectionObserver` enhances `aria-current="location"` tracking when JS is on. |
| **Subtle Cursor Spotlight** | Faint radial glow (`rgba(232, 169, 75, 0.06)` warm amber tint over `#0B0C0F`) tracking pointer coordinates on `pointer: fine` devices only. | Disabled completely under `prefers-reduced-motion: reduce` and touch/coarse pointers. |
| **Sibling Card Dimming on Hover** | Under `@media (hover: hover) and (pointer: fine)` and `:has()`, hovering/focusing one project card keeps it crisp (`opacity: 1`, subtle `#12141A` surface lift) while sibling cards dim to floor `opacity: 0.6` (**A7**). No-`:has()` fallback = no dimming. | Disabled (`opacity: 1`) under `prefers-reduced-motion: reduce`. Each project card integrates a uniform inline-SVG **architecture strip** (`client > API > DB > host`) and decision/trade-off structure. |

---

## 5. Layout Wireframes (Desktop & Mobile)

### 5.1 Desktop (`>= 1024px`, max-width `1200px` centered, rail `360–380px`, right column fluid max `~680px`)

```text
+-----------------------------------------------------------------------------------+
|  [Skip to content] (visible on focus)                                             |
|                                                                                   |
|  STICKY LEFT <header> RAIL (360-380px)   SCROLLABLE RIGHT <main> (max ~680px)     |
|  (Non-sticky below ~760px height)        ====================================     |
|  =====================================                                            |
|                                          GET /about              (mono eyebrow)   |
|  Richard Pereama                         ABOUT                                    |
|  Obodo                  (Serif H1 ~3.5rem) Paragraph 1..3 (concrete, no Nobel)    |
|  Full-Stack Software Developer                                                    |
|  I build backend systems in Go and       ---------------------------------------- |
|  PostgreSQL.                             GET /projects           (mono eyebrow)   |
|                                          PROJECTS                                 |
|  [●] GET /richard 200 OK   (mono)        +--------------------------------------+ |
|                                          | 01  EduFlow               [Offline]  | |
|  <nav aria-label="Primary navigation">   |     [Browser]>[Go API]>[PG]>[Host]   | |
|  ───────  ABOUT    (aria-current=loc)    +--------------------------------------+ |
|  ───      PROJECTS                       | 02  PowerWatch (Yunnit)   [In Dev]   | |
|  ───      OPEN SOURCE                    +--------------------------------------+ |
|  ───      SKILLS                         | 03  Naija Stats API       [In Dev]   | |
|  ───      JOURNEY                        +--------------------------------------+ |
|  ───      CONTACT                        | 04  ScholarVerify       [Project]    | |
|                                          +--------------------------------------+ |
|  [ Download CV ] (omitted if no PDF)     ---------------------------------------- |
|  [ Copy Email ]  [mailto link]           GET /open-source        (mono eyebrow)   |
|                                          OPEN SOURCE (repo names + search link)   |
|  GitHub · LinkedIn · X                   ---------------------------------------- |
|                                          GET /skills · GET /journey · GET /contact|
+-----------------------------------------------------------------------------------+
```

### 5.2 Mobile (`360px` – `1023px`, single column, zero horizontal overflow)

```text
+-----------------------------------+
| [Sticky Mobile Bar: brand+status] |
| R. Obodo            [● 200 OK]    |  <- Brand + status only (A3)
+-----------------------------------+
| [ About ] [ Projects ] [ Skills ]>|  <- Horizontally scrollable chip row
|                                   |     in its own overflow container
| Richard Pereama                   |
| Obodo         (H1 clamp to ~3.5rem)
| Full-Stack Software Developer     |
| I build backend systems in Go and |
| PostgreSQL.                       |
| [Download CV*]  [Copy Email]      |  <- Hero block CTAs (*omitted if missing)
| GitHub · LinkedIn · X             |
|-----------------------------------|
| GET /about  (aria-hidden mono)    |
| ABOUT                             |
| ...                               |
|-----------------------------------|
| GET /projects · /open-source · ...|
+-----------------------------------+
```

---

## 6. Design Tokens (`site/assets/css/tokens.css`)

### 6.1 Color Tokens (Dark-First, WCAG AA Verified)

| Token | Hex / Value | Role | Verified Contrast |
| :--- | :--- | :--- | :--- |
| `--bg` | `#0B0C0F` | Primary page canvas | — |
| `--surface` | `#12141A` | Card hover / surface fill | — |
| `--surface-raised` | `#181B23` | Code strip / subtle chip fill | — |
| `--border` | `#23262F` | Hairlines, card dividers, diagram strokes | — |
| `--border-strong` | `#343947` | Hover borders, focus containers | — |
| `--text` | `#E8E6E1` | Primary body & headings | `15.68:1` on `--bg`, `14.76:1` on `--surface` |
| `--muted` | `#8B909C` | Metadata, dates, labels, secondary copy | `6.12:1` on `--bg`, `5.76:1` on `--surface` |
| `--accent` | `#E8A94B` | Interactive hover/active, focus ring, primary CTA | `9.51:1` on `--bg`, `8.95:1` on `--surface` |
| `--on-accent` | `#0B0C0F` | Text inside primary `--accent` CTA button | `9.51:1` on `--accent` |
| `--status` | `#5BD68C` | **ONLY** for `GET /richard 200 OK` live indicator | `10.66:1` on `--bg`, `10.03:1` on `--surface` |
| `--spotlight` | `rgba(232, 169, 75, 0.055)` | Pointer-fine radial cursor spotlight | Subtle ambient depth only |

*(All text/surface pairs exceed WCAG 2.1 AA `4.5:1`. Light theme toggle is strictly a Phase 4 stretch item, not core.)*

### 6.2 Typography Tokens (Max 3 Self-Hosted Open-Licence WOFF2 Files, `<= 120 KB` Total)

| Role | Proposed Open-Licence Font (Latin Subset) | Fallback Stack | Preload & Display |
| :--- | :--- | :--- | :--- |
| `--font-serif` | **Instrument Serif** (400) or **Newsreader** (500) — *verify exact KB size in Phase 1* | `Georgia, "Times New Roman", serif` | `<link rel="preload" as="font" type="font/woff2" crossorigin>`, `font-display: swap` |
| `--font-sans` | **Plus Jakarta Sans** or **Inter** (400 & 600, or subset variable) | `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif` | Preload body regular, `font-display: swap` |
| `--font-mono` | **JetBrains Mono** (400 & 500) | `ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace` | Preload or swap, `font-display: swap` |

> **Hard Font Budget Guardrail:** Combined size of all `.woff2` files in `site/assets/fonts/` MUST be `<= 120 KB`. If a 3-family set exceeds `120 KB`, reduce weights (e.g., single regular weight for display serif, 400+600 latin-subset sans, 400 latin-subset mono) or drop to 2 WOFF2 files before exceeding budget.

**Modular Type Scale (`~1.2` minor-third progression, with larger serif H1 per A5):**
- `--text-xs`: `0.75rem` (12px — mono tags, rank numbers, route eyebrows)
- `--text-sm`: `0.875rem` (14px — status line, nav, metadata)
- `--text-base`: `1rem` (16px — body copy, `line-height: 1.65`, `max-width: 62ch`)
- `--text-lg`: `1.1875rem` (19px — card titles, pitch)
- `--text-xl`: `1.5rem` (24px — section headings)
- `--text-2xl`: `clamp(2.35rem, 5vw, 3.5rem)` (37.6px–56px — two-line serif `<h1>` name, **A5**)

### 6.3 8px Spacing Scale & Container Dimensions

- `--space-1`: `0.25rem` (4px half-step)
- `--space-2`: `0.5rem` (8px)
- `--space-3`: `1rem` (16px)
- `--space-4`: `1.5rem` (24px)
- `--space-5`: `2rem` (32px)
- `--space-6`: `3rem` (48px)
- `--space-7`: `4rem` (64px)
- `--space-8`: `6rem` (96px)
- `--container-max`: `75rem` (`1200px`, centered — **A1**)
- `--rail-min`: `22.5rem` (`360px`), `--rail-max`: `23.75rem` (`380px`) (**A1**)
- `--content-max`: `42.5rem` (`680px`) (**A1**)

*(All font licenses and exact byte sizes are documented in `docs/FONTS.md` per **A9**.)*

---

## 7. Component Inventory

1. **Skip Link (`.skip-link`):** First focusable element, jumps to `#main`.
2. **Sticky Identity Rail (`<header class="identity-rail">`, desktop `360–380px` left / mobile stacked hero, **A1, A2, A3, A5, A6**):**
   - Optional circular/rounded portrait (`richard.webp`, `<=60 KB`, omitted cleanly if absent).
   - `<h1>` Display Serif two-line name (`Richard Pereama` / `Obodo`) scaled with `clamp(2.35rem, 5vw, 3.5rem)` (**A5**).
   - Role (`Full-Stack Software Developer`), subtitle (`Backend-focused · Go · PostgreSQL · TypeScript · JavaScript`), approved hero line (`I build backend systems in Go and PostgreSQL.`).
   - Live status badge (`● GET /richard 200 OK`) — green `#5BD68C` dot only here.
   - `<nav aria-label="Primary navigation">` (`About`, `Projects`, `Open Source`, `Skills`, `Journey`, `Contact`): vertical indicator-rule list on desktop (scroll-spy `aria-current="location"`), horizontally scrollable chip row in its own overflow container on `<1024px` (**A3, A6**).
   - Action row in hero/rail: **CV Download button** (Von Restorff primary `--accent` CTA — omitted cleanly if CV PDF not yet supplied; `View Projects` primary CTA until CV arrives), **Copy Email button** + `mailto:` fallback (**A3**), and social links (`GitHub`, `LinkedIn`, `X` with `44px` hit areas and `rel="noopener noreferrer"`).
3. **Mobile Sticky Top Bar (`.mobile-bar`, `<1024px`, **A3**):** Compact `56px` bar containing **brand + `● 200 OK` status only** (nav lives as a horizontally scrollable chip row with its own overflow container; zero horizontal page overflow).
4. **Section Block (`.content-section`):** Consistent vertical rhythm (`padding-block: var(--space-7)`), mono route eyebrow (`GET /about`, `GET /projects`, `GET /open-source`, `GET /skills`, `GET /journey`, `GET /contact` with `aria-hidden="true"`, **A4**), and accessible heading (`<h2>`).
5. **Project Case-Study Card (`.project-card`):**
   - Header row: Title + Status badge (`Offline` / `In development` / `Private` / `Learning`).
   - **Compact Inline-SVG Architecture Strip (`.arch-strip`):** Uniform height (`~56px`), clean monospace nodes connected by `>` arrows (`[Client] > [Go API] > [PostgreSQL] > [Host]`), rendered via CSS custom properties, `focusable="false"`, `<title>` for screen readers.
   - Concise structured case-study fields (**Problem**, **What I built**, **Key decisions & trade-offs**, **Stack**, **Links**, **What I would do next**) — *any unverified field is cleanly omitted*.
   - Native `<details class="case-disclosure">` for deeper trade-off notes (progressive disclosure, works without JS).
6. **Compact Secondary Work List (`.compact-list`):** For **FlyRank (`todo-crud-api`)** and **Go fundamentals (`ascii-art`, `go-reloaded`)**, keeping page scannable without inflating minor exercises into full cards.
7. **Open Source Section (`.oss-section`):** Verified repository names + direct link to logged-out GitHub PR search (`is:pr is:merged author:Sus-Nexus07 -user:Sus-Nexus07`) with **no PR counts** (**A8**).
8. **Skills Group List (`.skills-groups`):** Clean editorial rows/columns for `Strong`, `Working`, `Learning`, `Secondary` — zero progress bars, zero percentages.
9. **Journey Section (`.journey-list`):** Education (`B.Sc. Human Kinetics and Health Education`, 2019–2024) + Programmes (`Stanford Code in Place`, `Learn2Earn`; `Nobel Global Internship` omitted unless confirmed).
10. **Contact Block & Footer (`.contact-block`, `.site-footer`):** JS-assembled email + copy button + `[at]`/`[dot]` no-JS fallback, profile links, zero phone numbers.

---

## 8. Motion & Interaction Specification

| Interaction | Trigger / Scope | Reduced-Motion & No-JS Behavior |
| :--- | :--- | :--- |
| **Cursor Spotlight** | `pointermove` on `(pointer: fine)` & `(hover: hover)` devices updates `--mx` / `--my` via `requestAnimationFrame`. | Off on touch devices, off under `prefers-reduced-motion: reduce`, omitted when JS disabled. |
| **Card Hover Dimming** | Pure CSS `@media (hover: hover) and (pointer: fine)` using `:has(.project-card:hover)` / `:has(.project-card:focus-within)` dims sibling cards to floor `opacity: 0.6` (`180ms ease`) (**A7**). Browsers without `:has()` gracefully show no dimming. | Disabled (`opacity: 1`) under `prefers-reduced-motion: reduce`. |
| **Active Nav Indicator** | `IntersectionObserver` tracks visible right-column sections, toggling `aria-current="location"` (**A6**) and expanding the nav indicator rule (`24px` → `56px`). | Under `prefers-reduced-motion`, width changes instantly; without JS, links remain standard anchor jumps. |
| **Section Reveals** | `IntersectionObserver` marks below-the-fold sections `pending` → `visible` (`opacity` + `8px` translateY). Never hides elements before observer initializes. | Disabled under `prefers-reduced-motion: reduce` and when JS is off (all sections visible immediately). |
| **Status Indicator Pulse** | Gentle opacity pulse on the `#5BD68C` dot in `GET /richard 200 OK` (`2.6s` ease-in-out). | Static dot (`animation: none`) under `prefers-reduced-motion: reduce`. |
| **Email Assembly & Copy** | Assembles `richieobodo1738@gmail.com` in JS from split arrays; copies via `navigator.clipboard.writeText` with `execCommand` fallback and `aria-live="polite"` feedback. | No-JS renders `richieobodo1738 [at] gmail [dot] com`. |

---

## 9. Content Map & Omission Rules

- **Hero & Identity:** Richard Pereama Obodo | Full-Stack Software Developer | Backend-focused. Go, PostgreSQL, TypeScript, JavaScript | Lagos, Nigeria | Approved line: *"I build backend systems in Go and PostgreSQL."*
- **About:** Approved 3-paragraph bio with **Nobel Global Internship omitted** (`Stanford Code in Place and Learn2Earn`).
- **Projects (strict order):**
  1. **EduFlow** — Google Classroom-style school platform (`Go`, `PostgreSQL`, `Vanilla JS`, `Railway`). Multi-role auth, built end to end. Status: **Offline** (live demo temporarily offline — hosting trial ended; never presented as live). *Repo URL & screenshots: awaiting input.*
  2. **PowerWatch (working name Yunnit)** — Prepaid electricity forecasting & low-balance alerts for Nigerian households (`Go`, `PostgreSQL 16`). Status: **In development** / **Private**. *Public-safe facts only:* replay testing of prediction logic, trusted-anchor validation (verified meter readings & confirmed-empty readings only), SQL migrations, explicit HTTP & DB timeouts with graceful shutdown. *Never link repo; never mention pilots, utility companies, regulators, participants, or user data.*
  3. **Naija Stats API** — Go REST API for football team and player data, file-based persistence. Status: **In development**. Verified link: `https://github.com/Sus-Nexus07/naija-stats-api`.
  4. **ScholarVerify** — Zero-knowledge scholarship eligibility checker for the Midnight Builder Challenge (`React`, `Vite`). Status badge per verified info (`Project` / pending confirmation). *Do not overclaim ZK or contract ownership; omit unconfirmed links/decisions.*
  5. **Compact Work:** FlyRank (`todo-crud-api`, `Node.js/Express`, internship-track work, not formal employment) + Go fundamentals (`ascii-art` series, `go-reloaded`, learning work).
- **Open Source:** GrantFox bounty contributions — list verified repository names + link to logged-out GitHub search `https://github.com/search?q=is%3Apr+is%3Amerged+author%3ASus-Nexus07+-user%3ASus-Nexus07&type=pullrequests`. **No PR counts** (**A8**).
- **Skills:**
  - **Strong:** Go
  - **Working:** JavaScript, TypeScript, Python, PostgreSQL, SQL migrations, REST APIs, Node.js/Express, Git/GitHub, Railway
  - **Learning:** Rust, Docker
  - **Secondary:** graphic design
- **Journey:** B.Sc. Human Kinetics and Health Education, Delta State College of Education, Mosogar (affiliated with Delta State University, Abraka), 2019–2024; Stanford Code in Place; Learn2Earn. *(Nobel Global Internship included ONLY if confirmed.)*
- **Contact:** `richieobodo1738@gmail.com` (assembled in JS; `[at]`/`[dot]` fallback), LinkedIn (`https://www.linkedin.com/in/richard-obodo-9195723b4`), X (`https://x.com/Ricchgold1738`), GitHub (`https://github.com/Sus-Nexus07`). Zero phone numbers.

---

## 10. Risks & Missing Inputs Needed Before Full Implementation

### Key Risks
1. **Tight Deadline (Due Wed 9 Dec 2026; target live Tue 8 Dec night):** Two days total across Phases 1–5. *Mitigation:* Prioritize core visual design & verified content first; defer light-mode toggle and command palette strictly to Phase 4 stretch only if ahead of schedule.
2. **No Headless Browser / Chrome DevTools MCP in Current Environment:** Visual Gates in Phases 1–2 (`360`, `768`, `1280`, `1920` screenshots) and Lighthouse in Phase 5 require either installing Playwright/Chromium locally (with approval) or restoring Chrome DevTools remote debugging, plus `gitleaks` is currently missing from PATH.
3. **Font Payload Budget (`<= 120 KB`):** Self-hosting 3 WOFF2 families requires careful subsetting/weight selection so total font bytes stay under `120 KB`.
4. **Asset & Link Dependencies:** Missing `richard.webp`, sanitized CV PDF, EduFlow repo URL/screenshots, ScholarVerify details, and GrantFox PR table. By rule, unverified fields are omitted cleanly rather than stubbed.

### Exact Inputs Needed From Richard
1. **Approve Phase 0 spec & `site/` + `docs/` migration plan** (and confirm branch name / `"continue"` to start Phase 1).
2. **Approve hero line & bio/Nobel clarification:**
   - Approve `"I build backend systems in Go and PostgreSQL."` (or provide edit).
   - Confirm whether **Nobel Global Internship** should be included or removed from both Journey and paragraph 2 of the bio.
   - Confirm Skills grouping (`Strong: Go`, `Working: JavaScript, TypeScript, Python, PostgreSQL, ...`, `Learning: Rust, Docker`, `Secondary: graphic design`).
3. **Supply assets (in your assets folder):** `richard.jpg` (to optimize to WebP `<= 60 KB`) and sanitized CV PDF (phone number removed).
4. **Supply verified project details (as available):**
   - **EduFlow:** GitHub repo URL, screenshots (if any), and 1–2 key decisions/trade-offs + "what I would do next".
   - **PowerWatch (Yunnit):** Any additional public-safe decisions/trade-offs or "what I would do next" you want highlighted.
   - **Naija Stats API:** Key decisions/trade-offs (e.g., why file-based persistence first) + "what I would do next".
   - **ScholarVerify:** Repo/demo URLs, exact ownership scope, and verified facts.
   - **FlyRank (`todo-crud-api`) & Go fundamentals:** Repo URLs (if you want them linked).
   - **GrantFox Open Source:** Table of merged PR URLs (so we can verify and publish exact counts).
5. **Hosting & Git Identity:**
   - Confirm target host (**Netlify** recommended for `_headers` + `site/` publish directory vs **GitHub Pages**) and final domain/URL once known (for `canonical`, `og:url`, `sitemap.xml`).
   - Confirm your GitHub `@users.noreply.github.com` email (`git config user.email` is currently your Gmail address).
