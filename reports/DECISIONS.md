# Architecture & Design Decisions Log

Running log of key architectural, UX, design, security, and content decisions across phases for Richard Pereama Obodo's developer portfolio.

---

## Phase 0 — Plan & Discovery (2026-11-26)

### D-001: Single-page core architecture with progressive enhancement
- **Decision:** Build the portfolio as a single semantic `index.html` document with dedicated CSS (`tokens.css`, `base.css`, `layout.css`, `components.css`) and small vanilla ES module JS files (`main.js`, `theme.js`, `trace.js`, `projects.js`, `palette.js`, `contact.js`), plus `404.html`, `robots.txt`, and `sitemap.xml`.
- **Why:** Meets the hard constraint of zero frameworks, zero bundlers, zero build steps, and zero npm runtime dependencies. Ensures a recruiter can scan the entire narrative in under 60 seconds and every core section renders cleanly with JavaScript disabled.
- **Alternatives rejected:** Multi-page static site (splits recruiter attention across page loads for a concise portfolio); Single monolithic CSS/JS file (harder to explain module boundaries in an interview).

### D-002: "Backend Engineer's Workbench" dark-first palette with accessible copper-amber & slate-teal accents
- **Decision:** Default to a dark-first neutral slate canvas (`#0D1117` / `#151B23`) paired with two brand colors: warm copper-amber (`#E09F3E`) reserved strictly for primary CTAs/focal emphasis (Von Restorff effect), and calm slate-teal (`#4EA8B8`) for technical/architecture signal lines. Provide an accessible light theme variant (`#F6F7F9` canvas, `#A85B0A` amber, `#1D6E7D` teal) toggled and persisted via `localStorage` wrapped in `try/catch`.
- **Why:** Differentiates from generic neon/purple developer templates while preserving WCAG AA/AAA text contrast in both modes.
- **Alternatives rejected:** Neon green/cyan terminal clichés (reads like a template and hurts editorial readability); pure monochrome (lacks clear visual hierarchy for primary CTAs).

### D-003: Proposed First Project & Ordering Policy (Amended 2026-11-26)
- **Decision (Amended per Phase 0 Review):** Keep **EduFlow** as the proposed **first project**, subject to confirmation of its repository URL and live demo status. Do **not** finalize project ordering yet. Retain EduFlow's existing Railway URL (`https://school-platform-production-62be.up.railway.app/`) labeled **temporarily unavailable** because the Railway free trial expired (`"Trial Ended"`, `0/2` production services online) — never describe it as a code failure, never claim it is live, and defer reactivation/migration.
- **PowerWatch (Yunnit) Scope:** PowerWatch is a **PRIVATE** repository. Do **not** link `Sus-Nexus07/powerwatch` publicly or expose private source code; present it strictly as an approved, non-sensitive technical case study.
- **Open-Source Proof Strip Deferred:** Do **not** publish the open-source proof strip or claim seven merged PRs until individual PR URLs and merged status are verified.
- **Why:** Prevents publishing broken/private links, misrepresenting Railway trial expiration as live availability or a code bug, or making unverified open-source claims in an interview.
- **Alternatives rejected:** Leading with PowerWatch before EduFlow links are resolved (rejected per Richard's review); claiming 7 merged PRs before verification.

### D-004: Static-first contact & obfuscated email without a backend surface
- **Decision:** Use `mailto:` + copy-to-clipboard button as the primary contact mechanism, assembling `richieobodo1738@gmail.com` in JS from split parts while rendering a human-readable `[at]` / `[dot]` fallback in HTML when JS is off. Omit any phone number.
- **Why:** Zero backend surface, zero third-party form data collection, immune to form-endpoint downtime, and compliant with Checklist items #2 and #4.
- **Alternatives rejected:** Custom backend contact endpoint (violates static-only constraint); third-party form provider by default (unnecessary dependency unless Richard explicitly requests a form).

### D-005: Strict separation of confirmed facts vs. TODO placeholders
- **Decision:** Never infer or invent project URLs, ownership claims, Docker proficiency, Nobel Global Internship details, canonical domain/sitemap hostname, or asset sizes. Every unconfirmed item is explicitly logged and marked with a visible `TODO` until Richard confirms.
- **Why:** Protects interview integrity—Richard must be able to defend every line, metric, link, and technology on the site honestly.

### D-006: Skill classifications pending & zero substitute assets (2026-11-26)
- **Decision:** Do not automatically classify skills as `Strong` (only `Rust` is confirmed as `Learning`, and `Graphic design` as secondary); leave all other proficiency tiers pending Richard's confirmation. Use `RO` initials and system-font fallbacks for missing image/font assets without fetching or generating substitutes.
- **Why:** Avoids overclaiming proficiency in interviews or introducing unapproved third-party assets.

---

## Phase 1 — Foundation (2026-11-26)

### D-007: Dark-first tokens with OS `prefers-color-scheme` respect and zero-JS navigation
- **Decision:** Define dark-first surface/accent tokens on `:root`, apply light tokens when `[data-theme="light"]` is set or when `@media (prefers-color-scheme: light)` matches without an explicit dark override (`:root:not([data-theme="dark"])`), and omit non-functional JS-only buttons (theme toggle, command palette trigger) from the visible Phase 1 UI until Phase 3 wires them.
- **Why:** Meets dark-first design direction while honoring `prefers-color-scheme` and guaranteeing 100% functional navigation and core content with zero JavaScript.
- **Alternatives rejected:** Rendering inert Theme/Command Palette buttons in Phase 1 (would look broken if clicked before Phase 3); using a JS-only hamburger menu for 4 nav links on mobile (unnecessary complexity when 4 short links wrap cleanly with >= 44px tap targets).

---

## Phase 2 — Sections (2026-11-26)

### D-008: Confirmed skill tiers & zero proficiency bars
- **Decision:** Structured `#skills` strictly around Richard's confirmed tiers (`Strong`: Go, Python, JavaScript; `Working`: PostgreSQL, SQL migrations, REST APIs, TypeScript, Node.js/Express, Git/GitHub, Railway; `Learning`: Rust, Docker; `Secondary`: Graphic design) using clean monospace cards with zero percentage or progress bars.
- **Why:** Directly implements Richard's confirmed stack levels and avoids arbitrary numeric self-ratings that fail interviewer scrutiny.
- **Alternatives rejected:** Percentage bars or star ratings; grouping PostgreSQL or TypeScript under `Strong`.

### D-009: Architecture diagrams scoped strictly to verified implementations
- **Decision:** Rendered inline-SVG architecture diagrams (styled via CSS custom properties so dark and light themes adapt automatically) only for **EduFlow**, **PowerWatch (Yunnit)**, and **Naija Stats API** (Go REST API → File-Based Persistence, with no database box). Withheld architecture diagrams from **ScholarVerify**, **Open-Source Contributions**, **FlyRank / `todo-crud-api`**, and **Go Fundamentals**.
- **Why:** Prevents inventing unverified database layers, cloud hosts, or ZK/smart-contract boundaries where implementation details or repos are not yet verified.
- **Alternatives rejected:** Adding generic Client → API → DB → Deploy diagrams on every card.

### D-010: Native `<details>` / `<summary>` progressive disclosure and CSS-only hero trace
- **Decision:** Implemented project deep-dive notes (`EduFlow` Railway trial status, `PowerWatch` engineering practices) using native `<details>`/`<summary>`, and built the `GET /richard 200 OK` workbench trace panel in pure HTML/CSS honoring `prefers-reduced-motion`.
- **Why:** Guarantees progressive disclosure and hero telemetry remain fully usable with JavaScript disabled, while leaving Phase 3 free for interactive enhancements (theme toggle, command palette, scroll reveals, email copy).
- **Alternatives rejected:** JS-only accordions or JS-rendered SVG/trace widgets that break when JS is off.

### D-011: Authoritative Phase 0 Specification & Restored Proposed Project Ordering (2026-11-26)
- **Decision:** Reaffirmed the original portfolio brief and Phase 0 "Backend Engineer's Workbench" design direction as authoritative (request-trace hero, inline-SVG architecture diagrams, command palette, theme toggle, scroll reveals, UX psychology, accessibility, SEO, security, performance), while retaining all subsequent confirmed content additions from Richard. Restored the Phase 2 project ordering to the Phase 0 proposal (`1. PowerWatch (Yunnit)` — proposed headliner; `2. EduFlow`; `3. Naija Stats API`; `4. ScholarVerify`; `5. Open-source contributions`; `6. FlyRank / todo-crud-api`; `7. Go fundamentals`), keeping final headliner approval pending Richard's explicit confirmation. Added `hidden` Phase 3 control slots (`#palette-trigger`, `#theme-toggle`) and `[hidden] { display: none !important; }` in CSS so no inert JS buttons appear before Phase 3.
- **Why:** Prevents accidental drift from the original workbench architecture while respecting Richard's pending headliner decision and factual guardrails.
- **Alternatives rejected:** Keeping EduFlow #1 after the ordering correction; dropping any Phase 0 workbench requirement simply because it was not repeated in Phase 2 prompts.

---

## Phase 3 — Interactivity (2026-11-26)

### D-012: Synchronous `js/theme-init.js` bootstrap + CSS `:root:not([data-theme="dark"])` for zero-flash theme persistence
- **Decision:** Added a tiny external `<script src="js/theme-init.js">` in `<head>` (strictly same-origin, zero inline script) that reads `localStorage` inside `try/catch` and sets `document.documentElement.dataset.theme` before CSS paint, paired with `js/theme.js` for toggling and OS `prefers-color-scheme: light` fallback when no stored preference exists.
- **Why:** Prevents a flash of dark/light theme on reload under `script-src 'self'` CSP, preserves dark mode as default when no preference is set, respects `prefers-color-scheme` only when unoverridden, and degrades safely if `localStorage` throws.
- **Alternatives rejected:** Inline `<script>` in `<head>` (would violate strict `script-src 'self'` CSP); setting theme only after `DOMContentLoaded` (causes visible FOUC on reload).

### D-013: Native `<dialog>` Command Palette with `inert` background & semantic `<a>`/`<button>` entries
- **Decision:** Built the `Ctrl/Cmd+K` Command Palette (`js/palette.js`) around native `<dialog>.showModal()` with `inert` applied to `header`, `main`, `footer` while open, constructing filtered rows via `createElement` and `textContent` using native `<a>` (section/external links) and `<button>` (actions) inside `<ul>`, with `ArrowUp`/`ArrowDown`/`Enter`/`Escape` keyboard navigation and focus restoration to the triggering control on close.
- **Why:** Native `<dialog>` provides top-layer stacking and modal isolation without third-party libraries; semantic `<a>`/`<button>` items avoid invalid ARIA `listbox` children violations and avoid popup-blocker issues on external links.
- **Alternatives rejected:** Third-party command palette libraries; `div[role="dialog"]` custom focus-trap hacks; injecting HTML strings with `innerHTML`.

### D-014: Post-init, below-the-fold-only `IntersectionObserver` scroll reveals & mobile static header
- **Decision:** `js/reveal.js` only marks elements `[data-reveal="pending"]` *after* `IntersectionObserver` initializes successfully, skips elements already above/inside the viewport (`rect.top < window.innerHeight * 0.92`), reveals immediately on `focusin` for keyboard tabbing, and skips entirely when `prefers-reduced-motion: reduce` is set. Additionally, switched `.site-header` to `position: static` below `48rem` (sticky on `>= 48rem`) and hid only the `<kbd>Ctrl+K</kbd>` hint below `30rem` while keeping the `Search` button visible.
- **Why:** Guarantees zero hidden content when JS fails/is disabled, zero layout shift or obscured mobile viewport at 360px, and full keyboard accessibility.
- **Alternatives rejected:** Hiding `[data-reveal]` elements in CSS on initial parse (risks invisible page if JS fails); keeping a multi-row sticky header on 360px screens.

---

## Phase 4 — Hardening (2026-11-26)

### D-015: Command Palette async `dialog.close()` focus & `inert` race fix without timeouts
- **Decision:** Updated `js/palette.js` so `closePalette({ restoreFocus })` clears `inert` on `header, main, footer` synchronously before calling `dialog.close()`, sets a `restoreFocusOnClose` boolean (`false` for in-page `#section` jumps, `true` otherwise), and avoids capturing `document.body` / `document.documentElement` as `lastFocused` (falling back to `#palette-trigger` when visible). Also updates `#palette-status` politely on arrow navigation.
- **Why:** In real browsers, `HTMLDialogElement.close()` queues the `close` event asynchronously. Clearing `inert` synchronously lets `#section` receive focus immediately, while `restoreFocusOnClose = false` prevents the queued `close` listener from pulling focus back to the palette opener without relying on arbitrary `setTimeout` delays.
- **Alternatives rejected:** `setTimeout(..., 0)` hacks after `dialog.close()`; storing `document.body` and calling `document.body.focus()` on `Ctrl+K` dismissal.

### D-016: Evidence-strict SEO metadata & deferred `sitemap.xml` / favicon / HSTS
- **Decision:** Added verified Open Graph tags, Twitter Card (`summary`, `@Ricchgold1738`), `Person` JSON-LD (verified facts only), `robots.txt` (without a fake `Sitemap:` hostname), and `404.html`. Intentionally left `<link rel="canonical">`, `og:url`, `og:image`, `sitemap.xml`, favicon links, and `Strict-Transport-Security` (HSTS) unpopulated/pending until Richard confirms the hosting target, production domain, and supplied image assets.
- **Why:** Publishing invented hostnames or unconfirmed assets would fabricate production metadata and violate the strict no-invention rule.
- **Alternatives rejected:** Writing `https://example.com/` placeholders in `canonical` or `sitemap.xml`; generating substitute favicon files.

### D-017: Host-neutral `_headers` configuration without choosing a host
- **Decision:** Created `_headers` (supported by Netlify and Cloudflare Pages; ignored harmlessly by GitHub Pages) mirroring a tightened CSP (`connect-src 'none'; frame-src 'none'; frame-ancestors 'none'`) plus `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, and 24-hour CSS/JS `Cache-Control`, omitting `netlify.toml` and HSTS until hosting and HTTPS domain are confirmed.
- **Why:** Prepares HTTP security headers without making an unapproved hosting decision or claiming headers are active locally.
- **Alternatives rejected:** Adding `netlify.toml` or HSTS before Netlify vs GitHub Pages is chosen.

---

## Phase 5 — QA & Release Preparation (2026-11-26)

### D-018: Release classification ("Conditionally ready") & Netlify vs. GitHub Pages technical recommendation
- **Decision:** Classified the portfolio as **B. Conditionally ready** rather than ready for immediate public deployment. Recommended **Netlify** as the preferred static host (while keeping the codebase 100% compatible with **GitHub Pages** and making no provider account/DNS/deployment changes).
- **Why:** Local HTTP serving, static HTML/CSS/JS audits, Node async-close/accessibility harness tests, and `gitleaks` secret scans show zero blocking code defects, **but** four real gaps remain before public launch: (1) real-browser rendering & Lighthouse audits could not execute in this environment (no Chromium/Firefox/Chrome remote-debugging session available), (2) supplied assets (`/assets/img/richard.webp`, `/assets/Richard-Obodo-CV.pdf`, favicons) are missing, (3) 15 `TODO` markers remain in `index.html` for unconfirmed links/ownership/training details + final headliner sign-off, and (4) hosting/canonical domain choice is undecided. Netlify is recommended strictly because it enforces `_headers` HTTP security headers (`frame-ancestors 'none'`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, and post-domain HSTS), whereas GitHub Pages ignores `_headers`.
- **Alternatives rejected:** Marking the site "Ready for release preparation approval" despite unverified browser rendering and 15 unresolved `TODO`s; selecting or deploying to a host without Richard's authorization.
