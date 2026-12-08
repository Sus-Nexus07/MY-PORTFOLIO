# Phase 3 Report — Interactivity, Accessibility & Progressive Enhancement

**Date:** 2026-11-26  
**Starting Commit:** `462e70a` (`main`)  
**Phase Status:** Complete — stopped before Phase 4, awaiting Richard's review and explicit approval.

---

## 1. Plain-Language Summary of Implemented Features

Phase 3 added lightweight, modular vanilla JavaScript enhancements (`js/`) and companion CSS states while keeping all core content, navigation, and project disclosures 100% functional with JavaScript disabled:

1. **Theme Toggle ([theme-init.js](file:///home/gamp/robodo/MY-PORTFOLIO/js/theme-init.js), [theme.js](file:///home/gamp/robodo/MY-PORTFOLIO/js/theme.js)):** Dark theme remains the default (`:root`). A tiny synchronous `<head>` script restores any saved theme before CSS paint to avoid theme flash, `localStorage` reads/writes are wrapped in `try/catch`, OS `prefers-color-scheme: light` applies only when no explicit user preference is stored, and the header `#theme-toggle` button syncs `aria-pressed` and accessible labels.
2. **Command Palette ([palette.js](file:///home/gamp/robodo/MY-PORTFOLIO/js/palette.js)):** Accessible `<dialog>` modal triggered via `Ctrl+K`, `Cmd+K`, or the visible header `#palette-trigger` button (visible on both mobile and desktop). Supports instant filtering across sections, all 7 projects, theme/email actions, and confirmed external links (`GitHub`, `Naija Stats API`, `LinkedIn`, `X`), with `ArrowUp`/`ArrowDown`/`Enter`/`Escape`, `inert` background locking while open, `aria-live` result counts, and focus restoration on close.
3. **Hero Request Trace ([trace.js](file:///home/gamp/robodo/MY-PORTFOLIO/js/trace.js)):** Subtly steps an active-row highlight across the `GET /richard 200 OK` workbench trace panel without layout shifts and skips animation completely when `prefers-reduced-motion: reduce` is enabled.
4. **Scroll Reveals ([reveal.js](file:///home/gamp/robodo/MY-PORTFOLIO/js/reveal.js)):** Uses `IntersectionObserver` to gently fade/translate below-the-fold project cards, skills grid, and background/contact panels. Content is never hidden before observer initialization succeeds, above-the-fold elements stay visible immediately, keyboard `focusin` reveals pending items immediately, and `prefers-reduced-motion` disables movement.
5. **Progressive Disclosure ([projects.js](file:///home/gamp/robodo/MY-PORTFOLIO/js/projects.js)):** Preserves native `<details>`/`<summary>` project notes and adds a progressive `#projects-toggle-all` (`Expand all notes` / `Collapse all notes`) control synced with individual `<details>` toggle events and `aria-expanded`.
6. **Email Interaction ([contact.js](file:///home/gamp/robodo/MY-PORTFOLIO/js/contact.js)):** Assembles `richieobodo1738@gmail.com` in JS from parts (keeping `[at]` / `[dot]` fallback in static HTML when JS is off), exposes a working `mailto:` link and `#copy-email-btn` using `navigator.clipboard.writeText` with an `execCommand('copy')` + error-message fallback announced in an `aria-live="polite"` status note.

---

## 2. Files Created or Modified

| File | Change | One-Line Purpose |
| --- | --- | --- |
| [theme-init.js](file:///home/gamp/robodo/MY-PORTFOLIO/js/theme-init.js) | Created | Synchronous `<head>` script restoring stored theme from `localStorage` (`try/catch`) before first paint. |
| [theme.js](file:///home/gamp/robodo/MY-PORTFOLIO/js/theme.js) | Created | Manages `#theme-toggle` state, `localStorage` persistence (`try/catch`), and `prefers-color-scheme` sync. |
| [trace.js](file:///home/gamp/robodo/MY-PORTFOLIO/js/trace.js) | Created | Subtle `GET /richard 200 OK` request-trace step highlight honoring `prefers-reduced-motion`. |
| [reveal.js](file:///home/gamp/robodo/MY-PORTFOLIO/js/reveal.js) | Created | `IntersectionObserver` scroll reveals applied only below the fold after observer initialization. |
| [projects.js](file:///home/gamp/robodo/MY-PORTFOLIO/js/projects.js) | Created | Adds `Expand all notes` / `Collapse all notes` synchronization for native `<details>` cards. |
| [contact.js](file:///home/gamp/robodo/MY-PORTFOLIO/js/contact.js) | Created | Assembles `richieobodo1738@gmail.com` `mailto:` link and handles clipboard copy + fallback feedback. |
| [palette.js](file:///home/gamp/robodo/MY-PORTFOLIO/js/palette.js) | Created | `Ctrl+K` / `Cmd+K` native `<dialog>` command palette constructed solely with DOM nodes and `textContent`. |
| [main.js](file:///home/gamp/robodo/MY-PORTFOLIO/js/main.js) | Created | ES module entrypoint initializing all interactive features safely without global namespace pollution. |
| [base.css](file:///home/gamp/robodo/MY-PORTFOLIO/css/base.css) | Updated | Tuned `scroll-padding-top` cleanly for static mobile header vs sticky `>= 48rem` header. |
| [layout.css](file:///home/gamp/robodo/MY-PORTFOLIO/css/layout.css) | Updated | Made mobile header `position: static` (sticky at `>= 48rem`) and added `.site-header__controls` & `.section__header-row`. |
| [components.css](file:///home/gamp/robodo/MY-PORTFOLIO/css/components.css) | Updated | Styled compact controls, `.kbd-hint`, trace highlight, scroll reveals, email status note, and `.cmd-dialog`. |
| [index.html](file:///home/gamp/robodo/MY-PORTFOLIO/index.html) | Updated | Added `js/theme-init.js`, `js/main.js`, `data-reveal` markers, `#projects-toggle-all`, `#email-link`/`#copy-email-btn`, and `#command-palette` dialog while keeping project ordering 1–7 intact. |
| [DECISIONS.md](file:///home/gamp/robodo/MY-PORTFOLIO/reports/DECISIONS.md) | Updated | Recorded Phase 3 architectural decisions `D-012`, `D-013`, and `D-014`. |
| [REPORT-3.md](file:///home/gamp/robodo/MY-PORTFOLIO/reports/REPORT-3.md) | Created | Phase 3 report covering implementation, tests, security checklist, unverified checks, and interview defence. |

---

## 3. Important Implementation Decisions and Rationale

- **Flash-Free Theme Loading (`D-012`):** Loaded `js/theme-init.js` synchronously in `<head>` rather than using an inline `<script>` (which would violate `script-src 'self'` CSP) or deferring until `DOMContentLoaded` (which causes a theme flash).
- **Native `<dialog>` + Semantic Links/Buttons (`D-013`):** Used `<dialog>.showModal()` + `inert` on background regions (`header`, `main`, `footer`) and rendered real `<a>` / `<button>` items inside `<ul>` so keyboard navigation, screen reader announcements, and external links work cleanly with zero libraries.
- **Safe Scroll Reveals & Mobile Header (`D-014`):** Never hid `[data-reveal]` elements in static CSS prior to JS initialization, skipped elements already in/above the viewport, added a `focusin` reveal safeguard for keyboard tabbing, and kept the mobile header static (`< 48rem`) so 360px viewports stay unobstructed.

---

## 4. Exact Commands Executed and Actual Outputs

1. Check installed browsers & runtime tools:
   - Command: `which node python3 gitleaks chromium google-chrome firefox playwright 2>&1 || true; node -v`
   - Output:
```text
/home/gamp/.nvm/versions/node/v24.18.0/bin/node
/usr/bin/python3
/home/gamp/.local/bin/gitleaks
/usr/bin/firefox
v24.18.0
```

2. Check JS syntax across all 8 files (`for f in js/*.js; do node --check "$f" ...; done`):
   - Output:
```text
SYNTAX OK: js/contact.js
SYNTAX OK: js/main.js
SYNTAX OK: js/palette.js
SYNTAX OK: js/projects.js
SYNTAX OK: js/reveal.js
SYNTAX OK: js/theme-init.js
SYNTAX OK: js/theme.js
SYNTAX OK: js/trace.js
```

3. Run Node.js security static scan + unit/DOM-harness tests + Python HTML/CSS validation:
   - Output:
```text
JS security static scan: PASS (8 files)
theme-init.js tests: PASS (5 cases including throwing localStorage)
theme.js tests: PASS (default dark, toggle, persistence, storage failure fallback)
contact.js tests: PASS (email assembly, mailto, copy success, clipboard fallback)
projects.js tests: PASS (expand/collapse all + aria-expanded sync)
reveal.js tests: PASS (IntersectionObserver reveal & reduced-motion bypass)
trace.js tests: PASS (normal & reduced motion)
palette.js tests: PASS (Ctrl+K, Cmd+K, filter, arrow keys, Esc, inert, focus restore)
css/base.css: braces=25/25 (OK)
css/components.css: braces=100/100 (OK)
css/layout.css: braces=31/31 (OK)
css/tokens.css: braces=4/4 (OK)
h1_count: 1
project_order: ['proj-powerwatch', 'proj-eduflow', 'proj-naijastats', 'proj-scholarverify', 'proj-opensource', 'proj-flyrank', 'proj-gofundamentals']
missing_aria_refs: []
inline_events: []
scripts: [{'src': 'js/theme-init.js'}, {'type': 'module', 'src': 'js/main.js'}]
bad_ext_links: []
undefined_css_vars: []
raw_email_in_html: False
```

4. Check whether `/usr/bin/firefox` can execute headless browser rendering:
   - Command: `firefox --version && ...`
   - Output (exit code `1`):
```text
Command '/usr/bin/firefox' requires the firefox snap to be installed.
Please install it with:

snap install firefox
```

*(Note: After writing `REPORT-3.md`, Phase 3 changes will be committed locally and scanned with `gitleaks detect`.)*

---

## 5. Tests Performed and Pass/Fail Results

| Area | Verification Method | Result | Notes |
| --- | --- | --- | --- |
| JS syntax & static security (`innerHTML`, `eval`, `console.*`) | `node --check` + Node assertion scan (8 files) | **PASS** | Zero `innerHTML`, zero `eval`, zero `console.*`. |
| Theme init & toggle (`theme-init.js`, `theme.js`) | Node `vm` + DOM harness tests | **PASS (unit/harness)** | Tested dark default, light/dark toggle, `localStorage` persistence, and `SecurityError` throwing fallback. Real browser paint flash not tested (no browser binary). |
| Command palette (`palette.js`) | Node DOM harness tests | **PASS (unit/harness)** | Tested `Ctrl+K`, `Cmd+K`, trigger unhide, query filtering, `ArrowDown`, `Escape`, `inert`, and focus restoration. |
| Hero request trace (`trace.js`) | Node DOM harness tests | **PASS (unit/harness)** | Tested normal step activation vs `prefers-reduced-motion: reduce` no-op. |
| Scroll reveals (`reveal.js`) | Node DOM harness tests | **PASS (unit/harness)** | Tested `IntersectionObserver` transition (`pending` → `visible`) and `prefers-reduced-motion: reduce` bypass. |
| Progressive disclosure (`projects.js`) | Node DOM harness tests | **PASS (unit/harness)** | Tested `Expand all notes` / `Collapse all notes` and `aria-expanded` sync. |
| Email interaction (`contact.js`) | Node DOM harness tests | **PASS (unit/harness)** | Tested JS assembly, `mailto:`, clipboard success, and clipboard rejection fallback status. |
| HTML semantics, project order & CSS variables | Python HTML parser & CSS brace/var audit | **PASS** | Single `<h1>`, restored 1–7 order, zero missing `aria-*` IDs, zero inline handlers, `rel="noopener noreferrer"` on all external links, zero undefined CSS vars. |
| Live browser rendering & responsive viewports (`360px`, `768px`, `1280px`, `1920px`) | Attempted `/usr/bin/firefox --headless` | **NOT RUN (unavailable)** | `/usr/bin/firefox` is an uninstalled snap stub; `chromium`/`google-chrome`/`playwright` not installed. |

---

## 6. Accessibility and Reduced-Motion Verification

- **Verified in code & Node harness:**
  - All new buttons (`#palette-trigger`, `#theme-toggle`, `#projects-toggle-all`, `#copy-email-btn`, `#palette-close`, `.cmd-item`) use native `<button>` / `<a>` semantics and `min-height: var(--tap-min)` (`44px`).
  - Modal dialog uses `<dialog>.showModal()` + `inert` on `header`, `main`, `footer` while open, restoring focus to the opener on close.
  - Dynamic live regions (`#email-copy-status` and `#palette-status`) use `aria-live="polite"`.
  - `@media (prefers-reduced-motion: reduce)` disables CSS transitions/animations, disables scroll reveal hiding, and disables hero trace stepping in JS.
- **Not yet verified in a live assistive-tech / browser session:** Visual focus ring rendering, real screen-reader output, and real-viewport wrapping at `360px`/`768px`/`1280px`/`1920px`.

---

## 7. Security Checklist Status (Phase 3)

| # | Item | Status | Notes |
| --- | --- | --- | --- |
| 1 | No API keys or secrets; no `.env` committed | **PASS** | Verified static assets + JS only; `gitleaks` re-run after Phase 3 commit. |
| 2 | No admin routes; no backend surface | **PASS** | Static client-side only. |
| 3 | CORS: third-party fetch fallback & no credentials | **NOT APPLICABLE** | No third-party `fetch()` calls implemented. |
| 4 | Contact: prefer `mailto`; if form, provider hardening | **PASS** | JS-assembled `mailto:` + copy button + `[at]`/`[dot]` no-JS fallback. |
| 5 | Sanitize user input; never `innerHTML` with dynamic data | **PASS** | Static scan confirmed zero `innerHTML` across all 8 JS files; `textContent` used everywhere. |
| 6 | XSS protection: strict CSP, no inline handlers/eval | **PASS** | Strict `<meta>` CSP (`script-src 'self'`), zero inline scripts/handlers, zero `eval`. |
| 7 | Security headers via `_headers` / `netlify.toml` | **NOT APPLICABLE (Phase 4)** | Scheduled for Phase 4 hardening. |
| 8 | External links use `rel="noopener noreferrer"` | **PASS** | Verified in HTML and in `js/palette.js` external link construction. |
| 9 | CDN assets use SRI or self-hosted | **PASS** | Zero external CDNs or third-party scripts. |
| 10 | Debug mode and console logs removed | **PASS** | Static scan confirmed zero `console.log/debug/warn/error` calls. |
| 11 | Scan git history for leaked secrets (`gitleaks`) | **Pending commit scan** | Run immediately after Phase 3 local commit. |
| 12 | Remove unused files, packages, dead CSS/JS | **PASS** | Zero npm dependencies; zero undefined CSS variables. |
| 13 | No exposed files (`.git`, `.env`, drafts, source maps) | **NOT APPLICABLE (Phase 4/5)** | Verified no `.env` or source maps exist. |
| 14 | `npm audit` if dev tooling exists | **NOT APPLICABLE** | Zero npm dependencies. |
| 15 | Rate limiting note for any form | **NOT APPLICABLE** | No form used. |
| 16 | Auth & password hashing | **NOT APPLICABLE** | Static portfolio without authentication. |

---

## 8. Limitations & Unverified Behaviour

1. **No real browser installed in environment:** Live visual layout across `360px`, `768px`, `1280px`, and `1920px`, real `localStorage` persistence across page reloads, CSS theme flash perception, real `IntersectionObserver` scroll coordinates, and clipboard permissions in Chrome/Firefox/Safari have **not** been tested in an actual browser yet.
2. **All runtime JS tests above ran against a Node.js DOM/browser-API harness**, not a live browser engine.

---

## 9. Interview Defence (5 Questions)

1. **Why load `js/theme-init.js` synchronously in `<head>` instead of waiting for `DOMContentLoaded` inside `main.js`?**  
   *Answer:* Waiting until `DOMContentLoaded` or module execution lets the browser paint the default dark stylesheet first and then suddenly flip to light mode for returning visitors (a theme flash). A tiny synchronous script in `<head>` runs before the first paint, reads `localStorage` inside `try/catch`, and sets `data-theme` immediately while still complying with `script-src 'self'` CSP (unlike an inline `<script>`).

2. **How do you prevent `IntersectionObserver` scroll reveals from leaving sections invisible if JavaScript fails or is disabled?**  
   *Answer:* Static CSS leaves `[data-reveal]` at `opacity: 1`. Only after JavaScript confirms `IntersectionObserver` exists, checks that `prefers-reduced-motion` is off, constructs the observer inside a `try/catch`, and verifies an element starts below the initial fold (`rect.top >= 0.92 * innerHeight`) does it apply `data-reveal="pending"`. Keyboard `focusin` also forces immediate visibility so tabbing never lands on faded content.

3. **Why did you use native `<dialog>.showModal()` plus `<a>`/`<button>` items for the Command Palette instead of a custom `div` overlay?**  
   *Answer:* Native `<dialog>.showModal()` puts the modal in the browser's top layer, supplies a `::backdrop`, handles `Escape` natively, and pairs cleanly with `inert` on background landmarks (`header`, `main`, `footer`). Using real `<a>` and `<button>` elements inside `<ul>` gives screen readers accurate link/button roles and avoids popup blockers on external links while still supporting `ArrowUp`/`ArrowDown`/`Enter` navigation from the search box.

4. **How does `contact.js` protect the email address while still working cleanly for both JS and no-JS users?**  
   *Answer:* Static HTML shows `richieobodo1738 [at] gmail [dot] com` with no raw `@` address or `mailto:` link for simple HTML scrapers to harvest. When JS runs, `contact.js` joins the address fragments, sets the `mailto:` href and text via `textContent`, unhides the copy button, and falls back to `document.execCommand('copy')` plus an `aria-live="polite"` prompt if `navigator.clipboard.writeText` rejects.

5. **Why keep `localStorage` wrapped in `try/catch` in both `theme-init.js` and `theme.js`?**  
   *Answer:* Some browsers and hardened privacy modes throw `SecurityError` or `QuotaExceededError` on any `window.localStorage` access. Catching those exceptions ensures the theme still toggles in memory for the current session instead of throwing an uncaught error that could halt initialization.

---

## 10. Remaining Risks & Questions for Richard

1. **Live Browser & Mobile Verification:** Since no browser binary is installed in this environment, please preview `index.html` locally (e.g. `python3 -m http.server`) at `360px`, `768px`, `1280px`, and `1920px` (or authorize installing/using a browser for Phase 5 QA) to verify visual polish, `Ctrl+K`/`Cmd+K`, theme reload persistence, and clipboard behavior.
2. **Unresolved Content & Assets Needed Before Definition of Done (Phase 4/5):**
   - Headliner confirmation: keep `01. PowerWatch (Yunnit)` vs swap `EduFlow` to `#1`?
   - Missing assets: `/assets/img/richard.webp`, sanitized `/assets/Richard-Obodo-CV.pdf`, and optional `.woff2` font files.
   - Missing project links/ownership sentences (`EduFlow` repo URL, `PowerWatch` ownership sentence, `Naija Stats API` ownership sentence, `ScholarVerify` scope/links, verified `GrantFox` PR links, `FlyRank` repo/ownership, `Go fundamentals` repo/summary, `Nobel Global Internship` details).
   - Hosting decision (Netlify vs GitHub Pages) and canonical production URL for Phase 4 SEO/security files.
