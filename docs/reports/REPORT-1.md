# Phase 1 Report — Shell, Design System, Hero & About (`redesign/v2`)

**Date:** 2026-12-08  
**Branch:** `redesign/v2`  
**Starting Commit:** `9864b0b` (`chore: migrate published deliverables to site/ and add netlify.toml`)  
**Phase Status:** Complete (Visual Gate passed; awaiting `"continue"` before Phase 2)

---

## 1. Executive Summary

Phase 1 delivered the redesigned portfolio shell, design tokens, self-hosted OFL typography, responsive sticky rail, mobile sticky bar and horizontal chip navigation, Hero identity block, and real About section inside `site/`, while preserving all November 2026 files in `reports/` untouched. Visual Gate verification ran in headless Chromium (`133.0.6943.16`) via Playwright (`1.50.1`) across five standard viewports (`360x800`, `768x1024`, `1280x720`, `1366x768`, `1920x1080`) plus `1280x720` with JavaScript disabled and `360x800` with `prefers-reduced-motion: reduce`. The initial capture caught a `172px` rail-height clipping defect at `1366x768`, three-line desktop `<h1>` wrapping, an empty `.status-note` vertical gap, and an awkward footer wrap — all four were fixed and verified cleanly on recapture.

---

## 2. Phase 1 Implementation Details

- **Design Tokens (`site/assets/css/tokens.css`):** Dark-first obsidian palette (`--bg: #0B0C0F`, `--surface: #12141A`, `--surface-raised: #181B23`, `--border: #23262F`, `--text: #E8E6E1`, `--text-secondary: #C4C6CE`, `--muted: #8B909C`, warm amber `--accent: #E8A94B`, and status green `--status: #5BD68C` reserved exclusively for the live indicator dot). Defined an 8px spacing scale, modular type scale (`--text-2xl: clamp(2.35rem, 4.4vw, 2.95rem)`), and layout container widths (`1200px` max centered container, `360–380px` rail, `680px` max right column per **A1**, **A5**).
- **Base & Accessibility (`site/assets/css/base.css`):** Box-sizing reset, `.skip-link` to `#main`, `2px` `#E8A94B` `:focus-visible` ring, `[hidden] { display: none !important; }`, and `@media (prefers-reduced-motion: reduce)` animation/transition suppression.
- **Responsive Layout (`site/assets/css/layout.css`):**
  - `< 1024px`: Sticky `.mobile-bar` (`56px` tall, brand + `● 200 OK` status only per **A3**), stacked single-column `.page-shell`, horizontally scrollable `<nav>` chip row inside its own overflow container (**A3**).
  - `>= 1024px`: Centered `1200px` 2-column CSS grid with sticky `<header class="site-rail">` (`min-height: 100vh`) and fluid `<main>` (`max-width: 680px`) (**A1**, **A6**).
  - `>= 1024px` and `<= 760px` viewport height: `.site-rail` switches to `position: static; min-height: auto` (**A2**), tested at `1280x720`.
- **Hero, Rail, About & Footer (`site/index.html`, `site/assets/css/components.css`, `site/assets/js/`):**
  - Two-line serif `<h1>` (`Richard Pereama` / `Obodo`), role, stack subtitle, approved hero line (`"I build backend systems in Go and PostgreSQL."`), `GET /richard 200 OK` status line, 6-item `<nav aria-label="Primary navigation">`, hero action buttons (`Copy email` primary CTA + `Email` `mailto:` ghost button with `[at]`/`[dot]` no-JS fallback), and external profile links (`GitHub`, `LinkedIn`, `X` with `rel="noopener noreferrer"`).
  - Missing assets (`richard.webp`, sanitized CV PDF) omitted cleanly with zero `TODO` badges.
  - `#about` rendered with mono `GET /about` route eyebrow (`aria-hidden="true"`, **A4**), serif `<h2>`, the approved 3-paragraph bio (**Nobel Global Internship omitted**), and Lagos / B.Sc. metadata row.
  - Removed superseded November JS modules (`palette.js`, `projects.js`, `reveal.js`, `theme-init.js`, `theme.js`, `trace.js`) from `site/assets/js/` so zero dead JS exists in Phase 1 (they remain preserved in Git history; Phase 2/3 interaction modules will be added in Phases 2–3).

---

## 3. Files Created and Modified

| File | Action | Purpose |
| :--- | :--- | :--- |
| `docs/DESIGN-SPEC.md` | Updated | Applied Amendments A1–A10 (`1200px` container, short-viewport rail rule, mobile chip nav, mono route eyebrows, `aria-current="location"`, `:has()` dimming floor `0.6`, GitHub PR search link). |
| `docs/DECISIONS.md` | Created | Recorded `ADR-001`–`ADR-005` for Redesign v2 while preserving `reports/DECISIONS.md`. |
| `docs/FONTS.md` | Created | Documented exact byte sizes (`93,048` B) and SIL OFL-1.1 licences for the 3 self-hosted WOFF2 files (**A9**). |
| `docs/reports/REPORT-0b.md` | Created | Recorded pre-migration baseline, migration commit `9864b0b`, `gitleaks` `8.30.1` check, and Playwright setup. |
| `docs/reports/REPORT-1.md` | Created | Phase 1 Visual Gate report, real browser measurements, 19-item checklist, and interview defence. |
| `docs/reports/screenshots/phase1-*.png` | Created (7 files) | Visual Gate screenshots (`360x800`, `768x1024`, `1280x720`, `1366x768`, `1920x1080`, `1280x720-nojs`, `360x800-reduced-motion`). |
| `README.md` | Updated | Documented `site/` vs `docs/` vs `reports/`, `netlify.toml`, local HTTP preview, and engineering summary. |
| `site/index.html` | Rebuilt | Phase 1 semantic HTML shell, preloaded fonts, `Person` JSON-LD, strict `<meta>` CSP, sticky rail, mobile bar, Hero, About, Footer. |
| `site/404.html` | Updated | Updated to match Phase 1 tokens, serif/sans/mono styles, and favicon. |
| `site/_headers` | Updated | Added `Cache-Control` for `/assets/fonts/*`, retained strict CSP with `frame-ancestors 'none'`. |
| `site/assets/css/{tokens,base,layout,components}.css` | Rebuilt | Phase 1 design system and responsive layout stylesheets. |
| `site/assets/fonts/*.woff2` | Created (3 files) | Self-hosted latin-subset OFL-1.1 WOFF2 fonts (`Newsreader`, `Inter`, `JetBrains Mono`). |
| `site/assets/img/favicon.svg` | Created | Custom geometric `R.` dark/amber SVG favicon. |
| `site/assets/js/{main,contact}.js` | Updated | Minimal Phase 1 module entrypoint and email assembly/copy interaction. |
| `site/assets/js/{palette,projects,reveal,theme-init,theme,trace}.js` | Removed from `site/` | Removed unused/superseded modules from published `site/` (preserved in Git history). |

---

## 4. Important Design & Engineering Decisions (and Why)

1. **Responsive `clamp(2.35rem, 4.4vw, 2.95rem)` for `<h1>` (`47.2px` desktop, `37.6px` mobile):** Keeps `"Richard Pereama"` on one line and `"Obodo"` on the second line inside the `360–380px` rail across all desktop widths (`1280`, `1366`, `1920`) without wrapping into a 3-line stack.
2. **Collapsing empty `.status-note:empty` and tightening `.rail-top` gaps:** Prevents the sticky rail from exceeding `768px` height at `1366x768` (`railHeight: 768`, zero clipping) while preserving `>= 44px` hit targets on all links and buttons.
3. **CSS `:not(:has(> :not([hidden])))` guard on `.hero-actions`:** Eliminates an empty spacing block above the `[at]`/`[dot]` fallback when JavaScript is disabled.
4. **Right-edge linear mask on `.rail-nav` (`<1024px`):** Gives mobile visitors an immediate visual cue that the chip row scrolls horizontally within its own container without page-level overflow.

---

## 5. Design-Study Observations (`brittanychiang.com`)

Inspected external reference captures `~/qa-tools/reference/brittany-1280x800.png` and `~/qa-tools/reference/brittany-390x844.png`:
- **Composition & Whitespace:** At `1280x800`, generous outer margin and horizontal alignment place the top of the left `<h1>` and the top of the right About prose on the same baseline (~`96px` top padding).
- **Left Column Restraint:** Keeps the sticky left rail calm by limiting text to Name, Role, one short sentence, 3 nav links, and icon-only socials anchored to the bottom.
- **Typography Scale & Hierarchy:** Relies on tight weight/ink contrast (bright off-white headings vs muted slate prose, `~16px` body) rather than borders or boxes around every paragraph.
- **Desktop-to-Mobile Adaptation:** At `390x844`, the sticky sidebar collapses into a stacked header (`Name`, `Role`, 1-line pitch, social icons) followed directly by uppercase sticky section labels (`ABOUT`), with zero horizontal overflow (`scrollWidth: 390 === clientWidth: 390`).
- **Distinction in Richard's Design:** Rather than copying her navy/teal palette, sans-only type, or uppercase-only section headers, Richard's portfolio uses `#0B0C0F` obsidian + `#E8A94B` warm amber + `Newsreader`/`Inter`/`JetBrains Mono`, `GET /richard 200 OK` live status indicator (`#5BD68C` dot), mono route eyebrows (`GET /about`), a sticky mobile bar + scrollable nav chips, and inline hero action CTAs (`Copy email`, `Email`).

---

## 6. Actual Commands Executed & Relevant Output

### 6.1 Git & Environment Baseline
```text
$ git branch --show-current && git rev-parse HEAD && git config user.email
redesign/v2
9864b0b7b1f7f8e954dcbf825882d09c367d9901
richieobodo1738@gmail.com
```

### 6.2 Payload Budget & Font Sizes
```text
HTML+CSS+JS raw=28338 B, gz=9728 B (9.50 KiB)
Fonts=93048 B (90.87 KiB)
```
- `newsreader-latin-500-normal.woff2`: `23,624` B
- `inter-latin-wght-normal.woff2`: `48,256` B
- `jetbrains-mono-latin-400-normal.woff2`: `21,168` B

### 6.3 Static CSS/HTML/JS & Security Checks
```text
site/assets/css/tokens.css braces: 4 / 4 OK
site/assets/css/base.css braces: 23 / 23 OK
site/assets/css/layout.css braces: 18 / 18 OK
site/assets/css/components.css braces: 48 / 48 OK
undefined_css_vars: []
nobel_hits: 0
todo_hits: 0
raw_email_hits: False
inline_styles: []
inline_events: []
h1_count: 1
json_ld: VALID
ESM SYNTAX OK: site/assets/js/contact.js
ESM SYNTAX OK: site/assets/js/main.js
```

### 6.4 Logged-Out GitHub PR Search Check (A8)
```text
curl -4 -s -o /dev/null -w "github_search_status=%{http_code}\n" "https://github.com/search?q=is%3Apr+is%3Amerged+author%3ASus-Nexus07+-user%3ASus-Nexus07&type=pullrequests"
-> github_search_status=200
```

### 6.5 Directory Structure & Preserved November Reports (A10)
```text
$ git diff --name-only main -- reports/
(no output — zero November report files modified)

$ ls -R docs reports
docs:
DECISIONS.md  DESIGN-SPEC.md  FONTS.md  reports

docs/reports:
REPORT-0.md  REPORT-0b.md  screenshots

docs/reports/screenshots:
phase1-1280x720-nojs.png  phase1-360x800-reduced-motion.png
phase1-1280x720.png       phase1-360x800.png
phase1-1366x768.png       phase1-768x1024.png
phase1-1920x1080.png

reports:
DECISIONS.md  REPORT-1.md  REPORT-3.md  REPORT-5.md
REPORT-0.md   REPORT-2.md  REPORT-4.md
```
- **Where `REPORT-0` lives:** Redesign Phase 0 lives at `docs/reports/REPORT-0.md` (and pre-migration baseline at `docs/reports/REPORT-0b.md`); historical November 2026 Phase 0–5 reports remain untouched under `reports/`.

### 6.6 Gitleaks Secret Scan
```text
$ ~/qa-tools/bin/gitleaks detect --source . --no-banner -v
11:18AM INF 8 commits scanned.
11:18AM INF scanned ~237033 bytes (237.03 KB) in 411ms
11:18AM INF no leaks found
```
*(Re-run after Phase 1 commit; see handoff output for final post-commit scan.)*

---

## 7. Playwright, Chromium & Tool Versions

- **Playwright:** `1.50.1`
- **Chromium:** `133.0.6943.16` (Playwright build `v1155`)
- **gitleaks:** `8.30.1`

---

## 8. Screenshot Filenames & Locations

**Inside repository (`docs/reports/screenshots/`):**
1. `docs/reports/screenshots/phase1-360x800.png`
2. `docs/reports/screenshots/phase1-768x1024.png`
3. `docs/reports/screenshots/phase1-1280x720.png`
4. `docs/reports/screenshots/phase1-1366x768.png`
5. `docs/reports/screenshots/phase1-1920x1080.png`
6. `docs/reports/screenshots/phase1-1280x720-nojs.png`
7. `docs/reports/screenshots/phase1-360x800-reduced-motion.png`

**Outside repository (`~/qa-tools/reference/`):**
1. `~/qa-tools/reference/brittany-1280x800.png`
2. `~/qa-tools/reference/brittany-390x844.png`

---

## 9. Browser Measurements (All Viewports)

| Viewport / Mode | `scrollWidth` | `clientWidth` | Page Overflow | `navOverflowX` | `h1` Computed Size | `body` Computed Size |
| :--- | ---: | ---: | :--- | :--- | :--- | :--- |
| `360x800` | `360` | `360` | `false` | `true` (chip container only) | `37.6px` | `16px` |
| `768x1024` | `768` | `768` | `false` | `false` | `37.6px` | `16px` |
| `1280x720` | `1280` | `1280` | `false` | `false` | `47.2px` | `16px` |
| `1366x768` | `1366` | `1366` | `false` | `false` | `47.2px` | `16px` |
| `1920x1080` | `1920` | `1920` | `false` | `false` | `47.2px` | `16px` |
| `1280x720` (No-JS) | `1280` | `1280` | `false` | `false` | `47.2px` | `16px` |
| `360x800` (Reduced Motion) | `360` | `360` | `false` | `true` (chip container only) | `37.6px` | `16px` |

---

## 10. Rail-Height & Clipping Findings

| Viewport | `viewportHeight` | `railHeight` | `railScrollHeight` | `railPosition` | Clipped? | Notes |
| :--- | ---: | ---: | ---: | :--- | :--- | :--- |
| `1280x720` | `720` | `749.3` | `749` | `static` | `false` | Short-viewport rule (`max-height: 47.5rem`) switches rail to `static`; full rail accessible on page scroll. |
| `1366x768` | `768` | `768` | `768` | `sticky` | `false` | **Initially failed** at `940.4px` (`railClipsViewport: true`); resolved by tuning H1 clamp (`47.2px`), tightening `.rail-top` gaps, and collapsing `:empty` `.status-note`. |
| `1920x1080` | `1080` | `1080` | `1080` | `sticky` | `false` | Comfortable vertical breathing room inside sticky `100vh` rail. |

---

## 11. Font-Loading Verification & Total Budget

- **Browser `document.fonts` output (all 7 runs):**
  - `Newsreader:500:loaded` (`23,624` B)
  - `Inter:100 900:loaded` (`48,256` B)
  - `JetBrains Mono:400:loaded` (`21,168` B)
- **Total Font Payload:** `93,048` bytes (`90.87 KiB`), within the `120 KB` limit.

---

## 12. Console Errors, Page Errors, Failed Requests & CSP Findings

Across all 7 Playwright runs (`360x800`, `768x1024`, `1280x720`, `1366x768`, `1920x1080`, `1280x720-nojs`, `360x800-reduced-motion`):
- `consoleErrors`: `[]` (0)
- `pageErrors`: `[]` (0)
- `failedRequests`: `[]` (0)
- `cspViolations`: `[]` (0)

---

## 13. Smallest Interactive Target Measurement

- **Smallest rendered target across all viewports:** `<a class="skip-link">Skip to main content</a>` at **`190 × 44` px** (`minDim: 44`).
- **Elements below `44px` (`targetsBelow44`):** `[]` (none — meets the `44px` accessibility target-size requirement across nav items, buttons, and social links).

---

## 14. Accessibility, Responsive & Security Check Results

- **Keyboard & Visible Focus:** Verified 6 consecutive `Tab` stops in Chromium at `1280x720` (skip link → nav links); every focused element rendered `outline: solid 2px rgb(232, 169, 75)` (`#E8A94B`).
- **Reduced Motion:** Emulating `prefers-reduced-motion: reduce` at `360x800` dropped `.status-dot` `animationDuration` from `2.8s` to `1e-05s` (`0.01ms`).
- **JavaScript Disabled:** Tested at `1280x720` (`javaScriptEnabled: false`): `emailFallbackHidden: false` (`richieobodo1738 [at] gmail [dot] com` rendered), `copyBtnHidden: true`, full hero & About content visible, zero horizontal overflow.
- **Copy Email Interaction:** Clicking `#copy-email-btn` in headless Chromium triggered `contact.js` fallback announcement (`"Clipboard unavailable — use richieobodo1738@gmail.com directly."`) cleanly in `#email-copy-status` (`aria-live="polite"`).
- **WCAG 2.1 Contrast (computed on token pairs):** `--text` on `--bg` `15.68:1`; `--text` on `--surface` `14.76:1`; `--text-secondary` on `--bg` `11.47:1`; `--muted` on `--bg` `6.12:1` / `--surface` `5.76:1`; `--accent` on `--bg` `9.51:1`; `--on-accent` on `--accent` `9.51:1`; `--status` on `--bg` `10.66:1`.
- **Limitation:** Automated DOM/CSS/contrast checks do not substitute for a manual screen-reader walkthrough (NVDA / VoiceOver), which has not been run yet.

---

## 15. Security & Quality Checklist Status (19 Items)

**Tally:** `11 PASS, 5 N/A, 3 PARTIAL = 19`

| # | Checklist Item | Status | Notes |
| :--- | :--- | :--- | :--- |
| 1 | No API keys or secrets; no `.env` committed | **PASS** | Verified working tree and repo; `.gitignore` excludes `.env*`. |
| 2 | Admin routes: none exist, confirm no backend surface | **PASS** | Static `site/` files only; zero backend routes. |
| 3 | CORS: no cross-origin fetches; `connect-src 'none'` | **PASS** | Enforced in `<meta>` CSP and `site/_headers`; zero `fetch()` calls. |
| 4 | User access checks: NA (static), state why | **NOT APPLICABLE** | Static portfolio with no user accounts, sessions, or gated endpoints. |
| 5 | Environment variables: none used, confirm | **PASS** | Zero build steps or runtime environment variables used. |
| 6 | Forms: no form; `mailto:` only. If one is ever added, sanitise and use a provider with a honeypot | **PASS** | No `<form>` element; JS-assembled `mailto:` + copy button + `[at]`/`[dot]` fallback. |
| 7 | XSS: `textContent` only, never `innerHTML` with dynamic data, no `eval`, no inline scripts, styles or event handlers | **PASS** | Audited `site/index.html`, `404.html`, `contact.js`, `main.js`: `0` inline styles, `0` inline events, `0` `innerHTML`/`eval`. |
| 8 | Rate limiting: NA for static; note host-level limits | **NOT APPLICABLE** | Static assets only; edge rate limiting is handled by Netlify CDN. |
| 9 | Authentication and password hashing: NA, state why | **NOT APPLICABLE** | No authentication or password handling exists in a static portfolio. |
| 10 | Securing API endpoints and database access: NA, state why | **NOT APPLICABLE** | No API endpoints or database connections exist in the portfolio. |
| 11 | Debug off: no console calls or debug flags in production | **PASS** | Zero `console.*` calls or debug flags in `site/assets/js/*`. |
| 12 | Git history scanned for leaked secrets (`gitleaks`), paste the real output | **PASS** | `gitleaks 8.30.1` scanned 8 commits (`no leaks found`); re-run on Phase 1 commit in handoff. |
| 13 | Remove unused packages, files, dead CSS/JS | **PASS** | Removed 6 superseded JS files from `site/assets/js/`; `0` undefined CSS vars; zero `package.json`/`node_modules` in repo. |
| 14 | No exposed files: `.git`, `.env`, source maps, `docs/` or `reports/` | **PASS** | `netlify.toml` sets `publish = "site"`; `docs/`, `reports/`, screenshots, and `~/qa-tools/` sit strictly outside `site/`. |
| 15 | Security headers in `site/_headers`: strict CSP (self only), `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `frame-ancestors` none, plus a matching meta CSP. Note HSTS handled by host; verify after deploy | **PARTIAL** | `site/_headers` and matching `<meta>` CSP are authored and verified in source; HTTP header enforcement and HSTS cannot be verified until deployed to Netlify. |
| 16 | External links use `rel="noopener noreferrer"` | **PASS** | All 3 external profile links (`GitHub`, `LinkedIn`, `X`) carry `target="_blank" rel="noopener noreferrer"`. |
| 17 | Dependencies: update and audit any dev tooling (`npm audit` if a `package.json` exists) | **NOT APPLICABLE** | Zero `package.json` or npm runtime/dev dependencies inside the repository. |
| 18 | Security audit summary in the final report | **PARTIAL** | Phase 1 security summary documented here; full end-to-end audit summary belongs in Phase 5 `REPORT-5.md`. |
| 19 | UI/UX psychology applied and named in reports: Hick's law, Fitts's law, von Restorff (one standout CTA), serial position (strongest project first, contact last), progressive disclosure, peak-end, 5-second clarity test (who I am, what I do, what to click) | **PARTIAL** | Phase 1 applies **5-Second Clarity** (name, Go/PostgreSQL pitch, `Copy email` CTA above the fold), **Hick's Law** (6 nav items, 1 primary `#E8A94B` CTA), **Fitts's Law** (`>=44px` hit targets), **Von Restorff** (`#E8A94B` button + `#5BD68C` status dot). **Serial Position** and **Progressive Disclosure** for projects apply in Phase 2. |

---

## 16. Defects Discovered & Resolved

1. **`1366x768` Sticky Rail Clipping (`940.4px` > `768px`):** Fixed by tightening desktop `<h1>` clamp (`47.2px`), reducing `.rail-top` vertical gaps, and collapsing `:empty` `.status-note` (`railHeight` reduced to `768px`, `railClipsViewport: false`).
2. **Three-line `<h1>` Wrap on Desktop:** `"Richard Pereama"` wrapped onto two lines at `56px`; adjusting clamp ceiling to `2.95rem` (`47.2px`) restored a clean 2-line `<h1>` (`Richard Pereama` / `Obodo`) across all viewports.
3. **Unnecessary Blank Space in No-JS `.hero-actions`:** Added `.hero-actions:not(:has(> :not([hidden]))) { display: none; }` so the `[at]`/`[dot]` fallback aligns cleanly when JS is disabled.
4. **Abrupt Right-Edge Cut on `360px` Nav Chip Row + Footer Wrap:** Added a right-edge fade mask on `.rail-nav` (`<1024px`) and shortened the secondary footer text so desktop footers stay on one line.

---

## 17. Honest Visual Critique

1. **Orphan `"JavaScript"` word in `.rail-subtitle`:** At `360px` and `1280px+`, `"Backend-focused · Go · PostgreSQL · TypeScript · JavaScript"` wraps `"JavaScript"` onto its own line (`phase1-1280x720.png`). Tightening or grouping the subtitle slightly (e.g., `0.7rem` or line break after `PostgreSQL`) would balance the two lines better.
2. **Large open space below `#about` at `1920x1080`:** Expected in Phase 1 because `#projects`, `#open-source`, `#skills`, `#journey`, and `#contact` populate in Phase 2, leaving `#about` alone on the right column for now.
3. **Mobile `.about-meta` year wrap at `360x800`:** `"B.Sc. Human Kinetics & Health Education (2019–2024)"` wraps `(2019-` / `2024)` across lines at `360px`; adding `white-space: nowrap` on `(2019–2024)` would avoid splitting the year range.
4. **Pending Phase 2 Nav Targets:** Five `<nav>` links (`#projects`, `#open-source`, `#skills`, `#journey`, `#contact`) are rendered in Phase 1 so the rail height and mobile chip bar could be tested accurately, and their target sections will land in Phase 2.

---

## 18. Remaining Limitations & Unverified Checks

- **Phase 2–4 Scope Pending:** Projects, architecture strips, Open Source, Skills, Journey, Contact section, cursor spotlight, `:has()` card hover dimming, and `IntersectionObserver` scroll-spy (`aria-current="location"`) are not built yet (scheduled for Phases 2–3).
- **Screen Reader & Lighthouse Audits:** Not yet run in Phase 1 (scheduled for Phases 4–5).
- **Live HTTP Security Headers & HSTS:** `site/_headers` is authored, not yet served via Netlify.
- **User Assets Pending:** `richard.jpg` (for WebP portrait) and sanitized CV PDF (for CV download button) are omitted cleanly until supplied.

---

## 19. Interview-Defence Q&A (5 Questions)

1. **Why did you switch the sticky rail to `position: static` below `760px` viewport height (`1280x720`) while keeping it sticky at `1366x768`?**  
   *Answer:* A `position: sticky; top: 0` sidebar taller than the viewport traps its bottom CTAs and social links off-screen because the sidebar cannot scroll independently without an awkward inner scrollbar. At `1280x720` (`720px` height), switching to `position: static` lets the rail scroll naturally with the page, while at `1366x768` (`768px` height) we measured `railScrollHeight === 768px` in Chromium so nothing clips.
2. **Why self-host 3 WOFF2 files instead of linking Google Fonts, and how did you stay under `120 KB`?**  
   *Answer:* Google Fonts requires external DNS/TLS handshakes and relaxing `font-src`/`style-src` CSP, leaking visitor IP metadata. By self-hosting latin-subset SIL OFL-1.1 WOFF2 files (`Newsreader` 500 at `23.6 KB`, variable `Inter` at `48.3 KB`, and `JetBrains Mono` 400 at `21.2 KB`), the total font payload is `93,048` bytes (`90.87 KiB`), preloaded same-origin under `font-src 'self'`.
3. **Why does the mobile nav use a horizontally scrollable chip row instead of a hamburger drawer?**  
   *Answer:* A hamburger drawer requires JavaScript state, focus trapping, and extra clicks (violating Hick's/Fitts's efficiency for 6 short links). A horizontally scrollable chip row inside its own `overflow-x: auto` container works with zero JavaScript, preserves `44px` touch targets, and causes zero page-level horizontal overflow (`scrollWidth === 360`).
4. **How do you prevent email scrapers from harvesting your address without breaking accessibility or no-JS users?**  
   *Answer:* Static HTML contains no raw `@` address — only `richieobodo1738 [at] gmail [dot] com`. When JS loads, `contact.js` assembles the address from split arrays, reveals `#copy-email-btn` and the `mailto:` link, and announces clipboard results (or fallback instructions if Clipboard API is unavailable) via an `aria-live="polite"` region.
5. **What did your visual gate catch on the first render that static tests missed?**  
   *Answer:* Static CSS/HTML checks passed completely, yet headless Chromium revealed that `56px` `<h1>` forced `"Richard Pereama"` onto two lines (3 lines total) and pushed the `1366x768` sticky rail to `940.4px`, clipping the bottom links by `172px`. Real-browser pixel and bounding-box checks caught and verified the fix immediately.

---

## 20. Final Commit Hash & Git Status

- **Pre-commit `HEAD`:** `9864b0b7b1f7f8e954dcbf825882d09c367d9901` (`redesign/v2`).
- **Phase 1 Commit:** Created immediately after saving this report using `feat: phase 1 shell, hero, about` (reported alongside `git status --short --branch` in the Phase 1 handoff summary).
