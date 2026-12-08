# Phase 2 Report — Content Sections, Portrait Integration & Rail Recalibration (`redesign/v2`)

**Date:** 2026-12-08  
**Branch:** `redesign/v2`  
**Base Commit:** `10e4834` (`feat: phase 1 shell, hero, about`)  
**Phase Status:** Complete — uncommitted in working tree per instruction; awaiting review and `"continue"`.

---

## 1. Executive Summary

Phase 2 implemented fixes **F1–F4**, converted and integrated Richard's face-centred WebP portrait (`site/assets/img/richard.webp`, `240 × 240`, `9,290` bytes, metadata stripped), recalibrated the desktop sticky rail threshold (`min-height: 55rem` / `880px` from `831px + 48px` clearance), and built all Phase 2 sections in `site/index.html`: **Projects** (`EduFlow`, `VoterVoice Naija`, `Yunnit`, `ScholarVerify`, `Naija Stats API`, `Task API`), **Open Source**, **Skills**, **Journey**, **Contact**, and **Footer**. The CV download remains cleanly deferred until the final approved PDF is supplied. Visual Gate 2 verified all 8 viewports (`1536x730`, `1440x700`, `1366x625`, `1280x600`, `1366x768`, `1280x720`, `1920x1080`, `360x800`), full-page screenshots, keyboard/mouse `<details>` toggling, `360px` keyboard-scrollable architecture strips, anchor clearance, external links, no-JS rendering, and `gitleaks 8.30.1`.

---

## 2. Files Changed

| File | Action | Purpose |
| :--- | :--- | :--- |
| `docs/reports/REPORT-1.md` | Updated | **F1:** Added explicit `11 PASS, 5 N/A, 3 PARTIAL = 19` checklist tally. |
| `docs/DECISIONS.md` | Updated | Logged `ADR-006` (portrait + `55rem` sticky rail threshold) and `ADR-007` (Phase 2 scope, deferred CV, keyboard-accessible strips). |
| `docs/reports/REPORT-2.md` | Created | Phase 2 QA, measurements, screenshots, gaps, and checklist report. |
| `docs/reports/screenshots/phase2-*.png` | Created (6 files) | Visual Gate 2 full-page screenshots (`360x800`, `360x800-details-open`, `1280x720`, `1536x730`, `1920x1080`, `1280x720-nojs`). |
| `site/assets/img/richard.webp` | Created | Stripped `240 × 240` WebP portrait (`9,290` B) from read-only source PNG. |
| `site/assets/css/base.css` | Updated | **F3:** Added `.nowrap` utility (`white-space: nowrap`) for unbreakable date ranges (`2019–2024`). |
| `site/assets/css/layout.css` | Updated | **F4:** Changed desktop rail to `position: static` by default and `sticky` only at `@media (min-width: 64rem) and (min-height: 55rem)`; added `scroll-margin-top` for `.mobile-bar` clearance. |
| `site/assets/css/components.css` | Updated | **F2:** Styled two-line `.rail-subtitle`, `.rail-portrait`, project cards, uniform inline-SVG `.arch-strip` containers, `<details>` disclosures, Open Source repo grid, Skills groups, Journey timeline, Contact panel, and Footer. |
| `site/assets/js/contact.js` | Updated | Refactored into shared helper wiring both hero/rail and `#contact` email `mailto:` + clipboard copy buttons cleanly without duplicating logic. |
| `site/index.html` | Updated | Integrated `richard.webp` (`width="72" height="72"`, no lazy-load), F2/F3 fixes, Projects (01–05 with inline-SVG architecture strips & native `<details>`), Open Source, Skills, Journey, Contact, Footer, and updated `Person` JSON-LD. |

*(Preserved untouched: `reports/*` November baseline reports, `~/Projects/portfolio-assets/richard.png`, and `~/qa-tools/` outside `site/`.)*

---

## 3. Case-Study Content & Omitted Gaps (Rule D Compliance)

- **Projects built in exact order:** `01 EduFlow` -> `02 VoterVoice Naija` (Featured, AI4Elections Finalist) -> `03 Yunnit` (In development, Private) -> `04 ScholarVerify` (Midnight Builder Challenge, Live Demo) -> `05 Naija Stats API` (In development) -> `06 Task API` (FlyRank Assignment, Learning).
- **Intentionally omitted gaps & verified boundaries (no `[FILL IN]`, no `TODO`, no invented claims):**
  - **EduFlow:** Repository URL, live demo link (Railway trial ended), and the two `[FILL IN]` items (how the 3 roles are enforced in code; specific failure/fix incident) are omitted cleanly from the card until supplied.
  - **VoterVoice Naija:** External repository/PR links omitted because none were supplied in the prompt; individual `/api/ussd` backend/quality-gate contributions are clearly separated from the team's overall product.
  - **Yunnit:** Private repository unlinked; zero mention of pilots, utility companies, regulators, participants, user data, or live meter balance claims; roadmap items labeled **Planned (not yet implemented)**.
  - **ScholarVerify:** Every claim, URL, and architecture node (`React`, `Vite`, `TypeScript`, `Midnight`, `Compact` `checkEligibility`, `WalletCard`, `DeployContract`, `CircuitCall`, `https://github.com/Sus-Nexus07/scholar-verify`, `https://scholar-verify.vercel.app`) was verified directly from `Sus-Nexus07/scholar-verify` (`README.md`, `package.json`, `contracts/scholarship-eligibility.compact`, `src/App.tsx`, `src/CircuitCall.tsx`, `src/DeployContract.tsx`); academic credential verification and multi-criteria proofs are explicitly labeled **Planned (not yet implemented)**.
  - **Naija Stats API:** Roadmap items labeled **Planned (not yet implemented)**.
  - **CV Download:** Omitted cleanly until the final approved CV PDF is supplied.

---

## 4. Visual Gate 2 Screenshots (`docs/reports/screenshots/`)

1. `docs/reports/screenshots/phase2-360x800-full.png` (`360 × 800`, full page)
2. `docs/reports/screenshots/phase2-360x800-details-open.png` (`360 × 800`, full page with EduFlow `<details>` expanded)
3. `docs/reports/screenshots/phase2-1280x720-full.png` (`1280 × 720`, full page)
4. `docs/reports/screenshots/phase2-1536x730-full.png` (`1536 × 730`, full page)
5. `docs/reports/screenshots/phase2-1920x1080-full.png` (`1920 × 1080`, full page)
6. `docs/reports/screenshots/phase2-1280x720-nojs.png` (`1280 × 720`, full page with JavaScript disabled)

---

## 5. Responsive, Rail & Architecture-Strip Measurements

### 5.1 Eight-Viewport Rail & Layout Measurements (with Portrait in Place)

| Viewport | `scrollWidth` / `clientWidth` | Page Overflow | `railPosition` | `railHeight` / `naturalContentH` | Clipped? | `h1` Size | `imgOk` |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `1536x730` | `1536` / `1536` | `false` | `static` | `807` / `759` | `false` | `47.2px` | `true` |
| `1440x700` | `1440` / `1440` | `false` | `static` | `831` / `783` | `false` | `47.2px` | `true` |
| `1366x625` | `1366` / `1366` | `false` | `static` | `831` / `783` | `false` | `47.2px` | `true` |
| `1280x600` | `1280` / `1280` | `false` | `static` | `831` / `783` | `false` | `47.2px` | `true` |
| `1366x768` | `1366` / `1366` | `false` | `static` | `831` / `783` | `false` | `47.2px` | `true` |
| `1280x720` | `1280` / `1280` | `false` | `static` | `831` / `783` | `false` | `47.2px` | `true` |
| `1920x1080` | `1920` / `1920` | `false` | `sticky` | `1080` / `827` | `false` | `47.2px` | `true` |
| `360x800` | `360` / `360` | `false` | `static` | `495` / `447` | `false` | `37.6px` | `true` |

- **Derived Sticky Breakpoint (F4 / Rule C):** Tallest measured static desktop rail height = `831px` + `48px` clearance = `879px` -> set sticky media query to `@media (min-width: 64rem) and (min-height: 55rem)` (`880px`). Before this fix, `1366x768` was sticky at `828px` height (`60px` clipped); after the fix, `1366x768` is `static` (`railClips: false`).

### 5.2 Architecture Strip Overflow & Keyboard Scrolling at `360px`

- All 6 `.arch-strip` containers at `360x800` measured identical internal scroll bounds without widening the page (`scrollWidth === 360`):
  - `scrollWidth`: `480px`, `clientWidth`: `284px`, `overflowsContainer`: `true`, `tabindex`: `"0"`
- At desktop widths (`>= 1280px`), all 6 strips fit completely (`scrollWidth: 628`, `clientWidth: 628`, `overflowsContainer: false`).
- Keyboard scrolling check at `360x800`: focusing `.arch-strip` #1 and pressing `ArrowRight` 3× updated `scrollLeft` from `0` to `120`.
- Visual cue: `"Scroll diagram horizontally →"` renders directly beneath each strip below `36rem` (`576px`).

---

## 6. Accessibility, Interaction, Payload & Security Verification

- **Navigation Anchors:** All 6 rail links (`#about`, `#projects`, `#open-source`, `#skills`, `#journey`, `#contact`) resolved to valid DOM targets (`targetExists: true`). At `360x800`, jumping to `#projects` settled at `projectsTop: 152px` below `mobileBarBottom: 56px` (`hiddenBehindBar: false`).
- **Native `<details>` Elements (5 total):** Every `<summary>` toggled `open: true` on mouse click and `open: false` on keyboard `Enter`.
- **Email & Copy Interaction:** Both `#copy-email-btn` and `#contact-copy-btn` triggered `contact.js` clipboard fallback cleanly (`"Clipboard unavailable — use richieobodo1738@gmail.com directly."` in headless Chromium). With JS disabled (`1280x720`), both `richieobodo1738 [at] gmail [dot] com` fallbacks rendered and all 6 projects remained readable (`overflowX: false`).
- **External Links (11 total):** All 11 carry `target="_blank" rel="noopener noreferrer"` (`badRel: []`). Verified public links via `curl -4`:
  - `https://github.com/Sus-Nexus07` -> `HTTP 200`
  - `https://github.com/Sus-Nexus07/scholar-verify` -> `HTTP 200`
  - `https://scholar-verify.vercel.app` -> `HTTP 200`
  - `https://github.com/Sus-Nexus07/naija-stats-api` -> `HTTP 200`
  - `https://github.com/search?q=is%3Apr+is%3Amerged+author%3ASus-Nexus07+-user%3ASus-Nexus07&type=pullrequests` -> `HTTP 200`
- **Fonts & Payload:**
  - `Newsreader:500:loaded`, `Inter:100 900:loaded`, `JetBrains Mono:400:loaded` (`93,048` B / `90.87 KiB`, `<= 120 KB`).
  - `HTML+CSS+JS`: `71,899` B raw, **`16,994` B (`16.60 KiB`)** gzipped (`<= 60 KB`).
- **Browser Health & Smallest Target:** `0` console errors, `0` page errors, `0` failed network requests, `0` CSP violations across all 8 viewports. Smallest interactive target: `Skip to main content` (`190 × 44` px, `targetsBelow44: []`).
- **Static & `gitleaks` Checks:** `undefined_css_vars: []`, `nobel_hits: 0`, `todo_hits: 0`, `raw_email_hits: False`, `inline_styles: []`, `inline_events: []`, `h1_count: 1`, `json_ld: VALID`, `ESM SYNTAX OK` on `main.js` & `contact.js`, `gitleaks 8.30.1` (`10 commits scanned`, `no leaks found`).

---

## 7. Security & Quality Checklist (Phase 2 Update — 19 Items)

**Tally:** `12 PASS, 5 N/A, 2 PARTIAL = 19`

| # | Checklist Item | Status | Notes |
| :--- | :--- | :--- | :--- |
| 1 | No API keys or secrets; no `.env` committed | **PASS** | Clean working tree; `.gitignore` excludes `.env*`. |
| 2 | Admin routes: none exist, confirm no backend surface | **PASS** | Static `site/` files only. |
| 3 | CORS: no cross-origin fetches; `connect-src 'none'` | **PASS** | Enforced in `<meta>` CSP and `site/_headers`. |
| 4 | User access checks: NA (static), state why | **NOT APPLICABLE** | Static portfolio with no accounts or protected endpoints. |
| 5 | Environment variables: none used, confirm | **PASS** | Zero env vars or build pipelines. |
| 6 | Forms: no form; `mailto:` only. If one is ever added, sanitise and use a provider with a honeypot | **PASS** | Static `mailto:` + copy buttons + `[at]`/`[dot]` fallback. |
| 7 | XSS: `textContent` only, never `innerHTML` with dynamic data, no `eval`, no inline scripts, styles or event handlers | **PASS** | `0` inline styles, `0` inline events, `0` `innerHTML`/`eval`. |
| 8 | Rate limiting: NA for static; note host-level limits | **NOT APPLICABLE** | Handled at CDN/host level (Netlify). |
| 9 | Authentication and password hashing: NA, state why | **NOT APPLICABLE** | No authentication surface. |
| 10 | Securing API endpoints and database access: NA, state why | **NOT APPLICABLE** | No API endpoints or database connections. |
| 11 | Debug off: no console calls or debug flags in production | **PASS** | `0` `console.*` calls in `site/assets/js/*`. |
| 12 | Git history scanned for leaked secrets (`gitleaks`), paste the real output | **PASS** | `gitleaks 8.30.1`: `10 commits scanned`, `no leaks found` (uncommitted working-tree additions checked in static scan; re-scan on commit). |
| 13 | Remove unused packages, files, dead CSS/JS | **PASS** | `undefined_css_vars: []`, zero unused JS/package files in repo. |
| 14 | No exposed files: `.git`, `.env`, source maps, `docs/` or `reports/` | **PASS** | `netlify.toml` publishes `site/` only. |
| 15 | Security headers in `site/_headers`: strict CSP (self only), `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `frame-ancestors` none, plus a matching meta CSP. Note HSTS handled by host; verify after deploy | **PARTIAL** | Authored in `site/_headers` and `<meta>`; HTTP enforcement and HSTS pending live deploy. |
| 16 | External links use `rel="noopener noreferrer"` | **PASS** | All 11 external links verified (`badRel: []`). |
| 17 | Dependencies: update and audit any dev tooling (`npm audit` if a `package.json` exists) | **NOT APPLICABLE** | Zero `package.json` or npm dependencies inside the repo. |
| 18 | Security audit summary in the final report | **PARTIAL** | Phase 2 security audit documented here; final summary belongs in Phase 5 `REPORT-5.md`. |
| 19 | UI/UX psychology applied and named in reports: Hick's law, Fitts's law, von Restorff (one standout CTA), serial position (strongest project first, contact last), progressive disclosure, peak-end, 5-second clarity test (who I am, what I do, what to click) | **PASS** | **5-Second Clarity** (portrait, Go/PostgreSQL hero, Copy Email CTA), **Hick's Law** (6 nav items, 1 primary amber accent), **Fitts's Law** (`>=44px` hit targets), **Von Restorff** (`#E8A94B` CTAs + `#5BD68C` status dot), **Serial Position** (strongest backend/hackathon work first, Contact last), **Progressive Disclosure** (uniform architecture strips + `<details>` trade-offs), **Peak-End** (`GET /richard 200 OK` + frictionless email/profile close). |

---

## 8. Remaining Issues & Next Phase Scope

1. **Interactions deferred to Phase 3:** Cursor spotlight (`pointer: fine`), `:has()` sibling card hover dimming (`opacity: 0.6`), and `IntersectionObserver` scroll-spy (`aria-current="location"`) + section reveals are scheduled for Phase 3.
2. **Pending user inputs:** Final sanitized CV PDF (`Download CV` deferred cleanly), EduFlow repo URL + `[FILL IN]` enforcement/incident answers, and VoterVoice Naija public link (if desired).
3. **Commit separation:** Per instruction, no commits or pushes were made; Phase 1 follow-up (`F1–F4` + portrait) and Phase 2 deliverables sit cleanly in the working tree on `redesign/v2` awaiting your approval.
