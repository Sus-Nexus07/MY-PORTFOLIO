# Phase 0 Report — Plan, Architecture, Risks & Missing Inputs

**Date:** 2026-11-26  
**Target Deadline:** Friday, Nov 27, 2026  
**Phase Status:** Reviewed and amended per Richard's Phase 0 corrections — Phase 1 authorized.

> **Phase 0 Review Clarifications (Applied 2026-11-26):**
> 1. **PowerWatch/Yunnit** is a **PRIVATE** repository — do not link publicly or expose private source code; present only as an approved non-sensitive technical case study.
> 2. **EduFlow** remains the proposed first project (ordering not finalized yet). Existing Railway URL `https://school-platform-production-62be.up.railway.app/` is **temporarily unavailable** because the Railway free trial expired (`"Trial Ended"`, `0/2` production services online) — not an application code failure, not claimed live, reactivation/migration deferred.
> 3. **Open-source proof strip** and claims of "7 merged PRs" are **withheld** until individual PRs and merged status are verified.
> 4. **Skill proficiency classifications** (`Strong` / `Working` / `Learning`) are **pending Richard's confirmation** (do not auto-classify skills as `Strong`; `Rust` remains `Learning`, `Graphic design` secondary).
> 5. **Missing assets** use `RO` initials and system-font fallbacks only — do not fetch or generate substitute assets.
> 6. **No guessed metadata:** Do not guess canonical domain, sitemap hostname, unconfirmed project URLs, or missing contact details.

---

## 1. Summary of What Was Built (Plain Language)

Phase 0 established the full blueprint before writing any HTML, CSS, or JavaScript. I inspected the repository (`README.md`, `.gitignore`, git history, and local tools), audited every confirmed fact against unconfirmed gaps in the brief, designed the single-page sitemap and modular vanilla file structure, defined the "backend engineer's workbench" design token system (palette, typography, 8px spacing scale), mapped UX psychology principles to concrete UI components, and created the running decision log ([DECISIONS.md](file:///home/gamp/robodo/MY-PORTFOLIO/reports/DECISIONS.md)).

### Restated Brief
- **Who:** **Richard Pereama Obodo** (`Sus-Nexus07`), Full-Stack Software Developer (backend-focused) based in Lagos, Nigeria.
- **Goal:** Make a recruiter or hiring manager want to interview Richard for a backend-leaning or full-stack developer job/internship within 60 seconds.
- **Primary Stack:** Go and PostgreSQL, alongside TypeScript, JavaScript, Node.js/Express, Python, SQL migrations, REST APIs, Git/GitHub, and Railway (`Rust` as Learning; Graphic design as secondary; Docker pending confirmation).
- **Hard Constraints:** Vanilla HTML, CSS, and JavaScript only (no frameworks, bundlers, build step, or npm runtime dependencies); static deployment to Netlify or GitHub Pages; zero fabricated facts/metrics/links; works without JS for core content; small local commits with no pushes, deploys, or co-author trailers.

### Proposed Sitemap (`index.html` + Supporting Static Files)
1. **Skip Link & Header Nav (`<header>`, `<nav>`)**: Brand mark (`Richard Pereama Obodo`), 4 links (`Projects`, `Skills`, `Background`, `Contact`), light/dark theme toggle, and `Ctrl/Cmd+K` command palette trigger (all interactive targets >= 44×44px).
2. **Hero (`#hero`)**: Animated request-trace status line (`GET /richard 200 OK`, honoring `prefers-reduced-motion`), `<h1>` (`Richard Pereama Obodo`), role/subtitle, 1-line backend reliability pitch, profile photo (`/assets/img/richard.webp` or `RO` initials fallback), primary CTA (`View Projects`), secondary CTA (`Contact`).
3. **Open-Source Social Proof Band (`#open-source` / top of `#projects`)**: Early signal of merged PRs via GrantFox bounties across 7 external repositories.
4. **Projects (`#projects`)**: Ordered by engineering strength (headliner pending Richard's decision; see Section 3). Each card displays problem, stack chips, 1-sentence ownership, status badge, inline-SVG architecture diagram (`Client -> API -> DB -> Deploy`), and accessible expand/collapse details (`<details>` enhanced by JS).
5. **Skills (`#skills`)**: Grouped strictly into **Strong**, **Working**, and **Learning** (no percentage bars).
6. **About & Background (`#about`)**: Verbatim 3-paragraph bio; `B.Sc. Human Kinetics and Health Education` (2019–2024, Delta State College of Education, Mosogar / DELSU Abraka) framed as a strength (discipline, teaching, communication); training programmes (`Stanford Code in Place`, `Nobel Global Internship`, `Learn2Earn`).
7. **Contact & CV (`#contact`)**: Obfuscated `mailto:` link (JS assembly + `[at]` / `[dot]` no-JS fallback), copy-to-clipboard email button, CV download button (`/assets/Richard-Obodo-CV.pdf` with file size & `aria-label`), GitHub, LinkedIn, X links (`rel="noopener noreferrer"`). No phone number anywhere.
8. **Footer (`<footer>`)**: Location (`Lagos, Nigeria`), keyboard hint (`Ctrl/Cmd+K`), static privacy note.
9. **Auxiliary Files**: `404.html`, `robots.txt`, `sitemap.xml`, `_headers`, `netlify.toml`.

### Proposed File Structure
```text
MY-PORTFOLIO/
├── index.html
├── 404.html
├── robots.txt
├── sitemap.xml
├── _headers
├── netlify.toml
├── css/
│   ├── tokens.css        # Brand colors, neutrals, typography scale, 8px spacing scale
│   ├── base.css          # Reset, typography defaults, skip-link, focus-visible, reduced-motion
│   ├── layout.css        # Responsive containers & grids (360px, 768px, 1280px, 1920px)
│   └── components.css    # Header, trace widget, cards, SVG diagrams, skills, cmd-k modal, footer
├── js/
│   ├── main.js           # Module entrypoint
│   ├── theme.js          # Light/dark toggle + localStorage (try/catch)
│   ├── trace.js          # Hero GET /richard 200 OK request-trace animation
│   ├── projects.js       # Progressive disclosure helpers & optional GitHub API fallback
│   ├── palette.js        # Ctrl/Cmd+K command palette + focus management + mobile trigger
│   └── contact.js        # Email assembly & copy-to-clipboard feedback
├── assets/
│   ├── fonts/            # Self-hosted .woff2 (1 display + 1 mono)
│   ├── img/              # richard.webp, favicon set, og-image
│   └── Richard-Obodo-CV.pdf
└── reports/
    ├── DECISIONS.md
    └── REPORT-0.md
```

### Proposed Design Tokens (`css/tokens.css`)
- **Brand Colors (2) + Neutrals:**
  - **Dark (default):** Canvas `#0D1117`, Surface `#151B23`, Elevated `#1C2430`, Borders `#2A3444` / `#3D4B61`, Text `#EDF2F7` / `#A0AEC0` / `#7B8A9E`. Brand 1 (Primary CTA): `#E09F3E` (`#0D1117` text on accent, ~8.7:1 contrast). Brand 2 (System/Architecture Signal): `#4EA8B8` (~6.8:1 on `#0D1117`).
  - **Light:** Canvas `#F6F7F9`, Surface `#FFFFFF`, Elevated `#ECEFF4`, Borders `#D8DFE8` / `#AEB9C7`, Text `#111827` / `#374151` / `#5A6577`. Brand 1: `#A85B0A` (~5.3:1 with white text / white canvas). Brand 2: `#1D6E7D` (~5.7:1 on `#FFFFFF`).
- **Typography:** 1 Display face (proposed: `Space Grotesk` `.woff2` + `system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif`) and 1 Mono face (proposed: `JetBrains Mono` `.woff2` + `ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace`).
- **Spacing Scale (8px base):** `4px` (`--space-1` half-step), `8px` (`--space-2`), `16px` (`--space-3`), `24px` (`--space-4`), `32px` (`--space-5`), `48px` (`--space-6`), `64px` (`--space-7`), `96px` (`--space-8`).

### UX Psychology Plan
- **5-second clarity test:** Above the fold answers who (Richard Pereama Obodo), what (Go/PostgreSQL backend & full-stack developer), and what to click (`View Projects`).
- **Hick's Law:** Only 4 nav links and 1 primary CTA per viewport.
- **Fitts's Law:** Minimum 44×44px tap targets for nav items, theme toggle, palette trigger, copy button, and card toggles.
- **Von Restorff Effect:** Copper-amber (`#E09F3E` / `#A85B0A`) reserved for primary CTAs so the eye locks onto the primary action immediately.
- **Serial-Position Effect:** Strongest backend system first (`PowerWatch` or `EduFlow`), closing with a high-clarity `Contact + CV` block.
- **Social Proof:** Merged PRs across 7 GrantFox open-source repos surfaced early.
- **Progressive Disclosure:** Project cards stay scannable (problem, stack, role, inline SVG) and expand via `<details>` for deep architecture notes.
- **Peak-End Rule:** Memorable `GET /richard 200 OK` hero trace and frictionless email copy + CV download closing section.

---

## 2. Files Created or Changed

| File | Purpose |
| --- | --- |
| [DECISIONS.md](file:///home/gamp/robodo/MY-PORTFOLIO/reports/DECISIONS.md) | Running log of Phase 0 architectural, UX, design, and content decisions (`D-001` to `D-005`). |
| [REPORT-0.md](file:///home/gamp/robodo/MY-PORTFOLIO/reports/REPORT-0.md) | Phase 0 planning report covering brief restatement, sitemap, tokens, checks, interview defence, and missing inputs. |

---

## 3. Key Decisions and WHY

1. **Proposed First Project & Ordering Policy (`D-003` — Amended per Phase 0 Review):**
   - **Proposed Rank #1: EduFlow** — Go + PostgreSQL + vanilla JS school platform. Existing Railway URL (`https://school-platform-production-62be.up.railway.app/`) is retained and labeled **temporarily unavailable** (Railway free trial ended, `0/2` production services online — not an application code failure, not claimed live). Final project ordering remains open pending repo URL & ownership confirmation.
   - **PowerWatch (Yunnit)** — **PRIVATE** repository; no public repo link will be published and no source code exposed. Presented strictly as an approved, non-sensitive technical case study (Go + PostgreSQL 16: forecasting, replay testing, trusted-anchor validation, migrations, timeouts, graceful shutdown).
   - **Naija Stats API** — Go REST API (`In development`, `"Repo coming soon"` + TODO).
   - **ScholarVerify**, **FlyRank (`todo-crud-api`)**, **Go Fundamentals (`ascii-art`, `go-reloaded`)** — pending repo/live URLs, ownership summaries, and final ordering.
   - **Open-Source (GrantFox Bounties)** — proof strip and "7 merged PRs" claim **withheld** until individual PR URLs and merged statuses are verified.
2. **Dark-First Workbench Tokens (`D-002`):** High-contrast slate + copper-amber + slate-teal chosen over neon/gradient palettes to feel like an engineering tool and pass WCAG AA comfortably.
3. **Static Mailto + Obfuscated Email (`D-004`):** Chosen over a contact form backend to keep zero backend attack surface and avoid third-party rate-limit dependencies unless Richard wants a form added.

---

## 4. Commands Run and Actual Output

1. Inspect workspace and git status:
   - Command: `ls -la && git status -sb && git log -n 5 --oneline 2>/dev/null || true`
   - Output:
```text
total 16
drwxrwxr-x 3 gamp gamp 4096 Nov 26 11:31 .
dr-xr-xr-x 3 gamp gamp   60 Nov 26 11:35 ..
drwxrwxr-x 9 gamp gamp 4096 Nov 26 11:32 .git
-rw-rw-r-- 1 gamp gamp 2357 Nov 26 11:31 .gitignore
-rw-rw-r-- 1 gamp gamp  133 Nov 26 11:31 README.md
## main...origin/main
045d226 (HEAD -> main, origin/main, origin/HEAD) Initial commit
```

2. Check locally installed tooling and system fonts:
   - Command: `which python3 node npm git gitleaks lighthouse chromium google-chrome 2>&1 || true; ls /usr/share/fonts/ 2>/dev/null || true`
   - Output:
```text
/usr/bin/python3
/home/gamp/.nvm/versions/node/v24.18.0/bin/node
/home/gamp/.nvm/versions/node/v24.18.0/bin/npm
/usr/bin/git
/home/gamp/.local/bin/gitleaks
cmap  cMap  opentype  truetype	type1  X11
```

3. Check git identity and truetype font families:
   - Command: `git config user.name; git config user.email; ls -la /usr/share/fonts/truetype/ 2>/dev/null || true`
   - Output:
```text
Richard Obodo
richieobodo1738@gmail.com
total 48
drwxr-xr-x 8 nobody nogroup  4096 Aug 28 11:09 .
drwxr-xr-x 8 nobody nogroup  4096 Aug  5  2025 ..
drwxr-xr-x 2 nobody nogroup  4096 Aug  5  2025 dejavu
drwxr-xr-x 2 nobody nogroup  4096 Aug  5  2025 droid
drwxr-xr-x 2 nobody nogroup  4096 Aug 28 11:09 freefont
drwxr-xr-x 2 nobody nogroup  4096 Aug  5  2025 liberation
drwxr-xr-x 2 nobody nogroup 20480 Aug  5  2025 noto
drwxr-xr-x 2 nobody nogroup  4096 Aug  5  2025 ubuntu
```

*(Note: After writing `DECISIONS.md` and `REPORT-0.md`, the local Phase 0 git commit will be run and recorded in the next step/chat summary if needed, or verified via `git status`.)*

---

## 5. Tests and Checks Done

- **Repository state inspection:** Verified `.gitignore` already ignores `.env`, `.env.*` (except `.env.example`), `node_modules/`, and build outputs.
- **Tooling audit:** Verified `gitleaks`, `git`, `python3`, `node` (`v24.18.0`), and `npm` are available locally.
- **Not yet verified (scheduled for later phases):**
  - HTML/CSS/JS implementation does not exist yet (starts Phase 1).
  - `lighthouse`, `chromium`, and `google-chrome` are **not** installed on PATH in this environment; headless Lighthouse verification in Phase 5 will require installing/running Lighthouse in a browser environment or running PageSpeed Insights / local Chrome externally.
  - `gitleaks` secret scan on git history (scheduled for Phase 4/5).

---

## 6. Security & Quality Checklist Status (Phase 0 Baseline)

| # | Item | Phase 0 Status | Notes |
| --- | --- | --- | --- |
| 1 | No API keys or secrets; no `.env` committed | **PASS (baseline)** | Verified repo contains only `.gitignore` and `README.md`; `.gitignore` excludes `.env`. Re-verify in Phase 4/5. |
| 2 | No admin routes; no backend surface | **PASS (planned)** | Static-only architecture; no server endpoints planned. |
| 3 | CORS: third-party fetch fallback & no credentials | **NA (pending Phase 3)** | Will apply if optional GitHub API fetch is enabled; static fallback mandatory. |
| 4 | Contact: prefer `mailto`; if form, provider hardening | **PASS (planned)** | `mailto:` + copy button planned (`D-004`). |
| 5 | Sanitize user input; never `innerHTML` with dynamic data | **NA (pending Phase 3)** | Will enforce `textContent` across all JS modules. |
| 6 | XSS protection: strict CSP, no inline handlers/eval | **NA (pending Phase 1/4)** | Will configure `<meta>` CSP + `_headers` / `netlify.toml`. |
| 7 | Security headers via `_headers` / `netlify.toml` | **NA (pending Phase 4)** | Note: Netlify serves `_headers`; GitHub Pages ignores `_headers`. |
| 8 | External links use `rel="noopener noreferrer"` | **NA (pending Phase 2)** | Enforced on all external links. |
| 9 | CDN assets use SRI or self-hosted (preferred) | **NA (pending Phase 1/2)** | Self-hosted `.woff2` fonts planned; zero third-party CDNs. |
| 10 | Debug mode and console logs removed | **NA (pending Phase 4)** | Checked before Phase 5. |
| 11 | Scan git history for leaked secrets (`gitleaks`) | **NA (pending Phase 4)** | `gitleaks` binary confirmed available at `/home/gamp/.local/bin/gitleaks`. |
| 12 | Remove unused files, packages, dead CSS/JS | **NA (pending Phase 4/5)** | Verified clean starting repo. |
| 13 | No exposed files (`.git`, `.env`, drafts, source maps) | **NA (pending Phase 4/5)** | Deploy check in Phase 5. |
| 14 | `npm audit` if dev tooling exists | **NA** | Zero npm runtime or build dependencies planned. |
| 15 | Rate limiting note for any form | **NA** | No form planned unless requested (`mailto:` used). |
| 16 | Auth & password hashing | **NA** | Static portfolio with no authentication or user accounts. |

---

## 7. Interview Defence (5 Questions)

1. **Why build your portfolio in vanilla HTML, CSS, and JS instead of React or Next.js?**  
   *Answer:* A static portfolio has no complex client state that justifies a JS framework or build pipeline. Using vanilla semantic HTML, CSS custom properties, and small ES modules eliminates bundle overhead for instant mobile loads, guarantees the core content works with JavaScript disabled, and lets me explain every line of DOM, CSS, and accessibility code from first principles.

2. **How do your CSS design tokens make theming and maintenance clean without Sass or Tailwind?**  
   *Answer:* All brand colors, neutrals, typography sizes, and 8px-based spacing values live in `css/tokens.css` as CSS custom properties under `:root` and `[data-theme="light"]`. Components only reference semantic tokens like `--bg-surface` or `--brand-accent`, so switching themes updates one attribute without duplicating component rules.

3. **How do you make sure the site is safe from XSS if there is no backend?**  
   *Answer:* Static sites can still suffer DOM-based XSS if scripts inject URL fragments or third-party API strings into `innerHTML`. I enforce a strict Content Security Policy (blocking inline scripts and `eval`), avoid inline event handlers, and exclusively use `textContent` and `createElement` for any dynamic DOM updates such as command palette filtering or optional GitHub stats.

4. **Why did you structure the projects and CTAs around UX laws instead of just listing everything chronologically?**  
   *Answer:* Recruiters typically spend under a minute on an initial portfolio scan. Using Hick's Law (four nav links, one standout CTA color) reduces decision fatigue, serial-position ordering puts my strongest Go/PostgreSQL backend work first and contact/CV last, and progressive disclosure (`<details>`) keeps cards scannable while still giving engineering leads architectural depth on click.

5. **How does the email obfuscation work, and why keep a no-JS fallback?**  
   *Answer:* Basic HTML scrapers regex-scan raw markup for `mailto:` and `@` patterns. Assembling the email address from separate string fragments in JavaScript keeps raw `@` addresses out of static HTML while still giving real users a working `mailto:` link and copy button—and a `[at]` / `[dot]` text fallback ensures someone browsing with JavaScript disabled can still reach me.

---

## 8. Open Questions, Risks & Exact Inputs Needed From Richard

### Confirmed Facts vs. Assumptions Check
- **Confirmed:** Name (`Richard Pereama Obodo`), Title (`Full-Stack Software Developer`), Subtitle, Location (`Lagos, Nigeria`), Email (`richieobodo1738@gmail.com`), LinkedIn, X, GitHub handle/profile (`Sus-Nexus07` / `https://github.com/Sus-Nexus07`), Verbatim Bio, Education (`B.Sc. Human Kinetics and Health Education`, 2019–2024, Mosogar / DELSU Abraka), Training names (`Stanford Code in Place`, `Nobel Global Internship`, `Learn2Earn`), EduFlow Railway URL (`https://school-platform-production-62be.up.railway.app/`, temporarily unavailable due to expired Railway free trial, `0/2` services online), PowerWatch is a **PRIVATE** repository (case study only, no public link), Naija Stats API (`In development`, no repo link yet), `Rust` (`Learning`), `Graphic design` (secondary).
- **Assumptions / Unresolved (DO NOT GUESS — awaiting your answers):**

1. **Project Ordering & Headliner Confirmation:**
   - Confirm final ordering of all projects once EduFlow repository URL and live demo reactivation/migration status are decided.
   - For PowerWatch, confirm preferred card title wording (`PowerWatch (working product name: Yunnit)` vs `PowerWatch`).

2. **Missing Project Links, Ownership & Technical Clarifications:**
   - **EduFlow:** Repository URL? One-sentence "what I owned"? Any screenshots?
   - **PowerWatch (Yunnit):** One-sentence "what I owned" (remember: private repo, no public link)?
   - **Naija Stats API:** One-sentence "what I owned"? Any database/storage tech already chosen (or keep as "Go REST API" only)?
   - **ScholarVerify:** Repo URL? Live demo URL? One-sentence "what I owned" (e.g., React + Vite frontend only, or ZK/Midnight work too)?
   - **GrantFox Open-Source (`tributary-protocol`, `farmledge-labs-platform`, `synapse-web`, `Talenttrust-Frontend`, `scout-off-backend`, `Adamantine-guild`, `IoT-Billing-Service`):** Exact GitHub PR URLs and verified merged status for each PR before publishing any open-source proof strip or count.
   - **FlyRank (`todo-crud-api`):** Repo URL? One-sentence "what I owned" and persistence layer (if any)?
   - **Go Fundamentals (`ascii-art` series, `go-reloaded`):** Repo URL(s) and one-sentence "what I owned"?

3. **Missing Assets:**
   - `/assets/img/richard.webp`: Using `RO` initials placeholder until supplied.
   - `/assets/Richard-Obodo-CV.pdf`: Please supply the sanitized PDF (phone number removed) so we can render the download button with exact file size.
   - **Self-hosted `.woff2` fonts:** Using system font stacks until `.woff2` files are supplied/confirmed (no substitute assets fetched or generated).

4. **Skills & Background Details:**
   - **Docker:** Confirm whether to include Docker, and in which tier.
   - **Skill Tiers (`Strong` / `Working` / `Learning`):** Pending your exact classification for all skills other than `Rust` (`Learning`) and `Graphic design` (secondary).
   - **Nobel Global Internship (and Stanford Code in Place / Learn2Earn):** Please share the 1-line details/year you want shown for Nobel Global Internship (and optionally the other two).

5. **Deployment, Canonical Domain & Optional Features:**
   - **Hosting Target & Canonical Hostname:** Confirm **Netlify** vs **GitHub Pages** and your exact production domain/URL before generating `canonical`, `og:url`, or `sitemap.xml` (never guessed).
   - **Contact:** Keep `mailto:` + copy button only, or also add Netlify Forms / Formspree?
   - **Optional GitHub Stats (Phase 3):** Should we add a client-side public GitHub API fetch (with static fallback) or keep 100% static data?

### Risks
- **Schedule Risk:** Today is **2026-11-26** and the target date is **2026-11-27** (tomorrow). Fast confirmation on the inputs above will keep Phases 1–5 on track without leaving unresolved TODOs.
- **Lighthouse Verification Risk:** `chromium`, `google-chrome`, and `lighthouse` are not currently installed in this workspace environment, so Phase 5 Lighthouse 95+ mobile audits will need either Chrome/Lighthouse added or an external PageSpeed Insights / browser audit run.
