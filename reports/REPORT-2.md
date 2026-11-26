# Phase 2 Report — Sections (Hero, Projects, Skills, About, Contact & Footer)

**Date:** 2026-11-26  
**Target Deadline:** Friday, Nov 27, 2026  
**Phase Status:** Complete — awaiting Richard's review and explicit approval before Phase 3.

---

## 1. Summary of What Was Built (Plain Language)

Phase 2 populated all core portfolio sections in [index.html](file:///home/gamp/robodo/MY-PORTFOLIO/index.html) and styled them in [layout.css](file:///home/gamp/robodo/MY-PORTFOLIO/css/layout.css) and [components.css](file:///home/gamp/robodo/MY-PORTFOLIO/css/components.css) using pure HTML and CSS, keeping every section readable and usable with JavaScript disabled:

- **Hero (`#hero`):** Exact identity (`Richard Pereama Obodo`, `Full-Stack Software Developer`, `Backend-focused · Go · TypeScript · JavaScript · PostgreSQL`, `Lagos, Nigeria`), backend reliability pitch, Von Restorff primary CTA (`View Projects`) + secondary CTA (`Contact`), pure-CSS `GET /richard 200 OK` workbench trace panel (honoring `prefers-reduced-motion`), and `RO` initials fallback card with a visible `TODO` for `/assets/img/richard.webp`.
- **Projects (`#projects`) restored to the Phase 0 proposed ordering (1–7, headliner decision still pending Richard's explicit approval):**
  1. **PowerWatch (working product name: Yunnit)** — *Proposed headliner (pending approval).* Private-repository technical case study (`Go`, `PostgreSQL 16`, `SQL migrations`) covering forecasting, replay testing, trusted-anchor validation, migrations, timeouts, and graceful shutdown; accurate 3-stage inline-SVG diagram; zero private repo links, zero pilot/DisCo/regulator/user data; visible `TODO` for ownership sentence.
  2. **EduFlow** — Google Classroom-style platform (`Go`, `PostgreSQL`, `Vanilla JavaScript`, `Railway`), multi-role auth, `"I built the application end-to-end."`, accurate 4-node inline-SVG architecture diagram, existing Railway URL (`https://school-platform-production-62be.up.railway.app/`) labeled **temporarily unavailable** due to expired Railway free trial (`Trial Ended`, `0/2` production services online — not a code failure), and visible `TODO` for repository URL.
  3. **Naija Stats API** — Go REST API (`In development`) with confirmed repo link `https://github.com/Sus-Nexus07/naija-stats-api`, CRUD functionality, accurate 3-node inline-SVG diagram showing file-based persistence (no unverified DB), and visible `TODO` for ownership sentence.
  4. **ScholarVerify** — Midnight blockchain scholarship eligibility checker (`React`, `Vite`, `Midnight Blockchain`, Midnight Builder Challenge); omits architecture diagram and ZK/smart-contract claims pending verification; visible `TODO`s for ownership scope and repo/demo links.
  5. **Open-Source Contributions (GrantFox)** — Lists the 7 GrantFox repositories without claiming merged PR counts or publishing the early proof strip; links to `https://github.com/Sus-Nexus07` with visible `TODO`s for individual PR verification.
  6. **FlyRank / `todo-crud-api`** — Node.js/Express internship-track project (no unverified staged-commits claim, not framed as professional employment); visible `TODO`s for ownership summary and repo verification.
  7. **Go Fundamentals (`ascii-art` series & `go-reloaded`)** — Explicitly presented as supporting Go learning exercises rather than production applications; visible `TODO`s for repo URLs and summary.
- **Skills (`#skills`):** Exact confirmed tiers (**Strong:** `Go`, `Python`, `JavaScript`; **Working:** `PostgreSQL`, `SQL migrations`, `REST APIs`, `TypeScript`, `Node.js/Express`, `Git/GitHub`, `Railway`; **Learning:** `Rust`, `Docker`; **Secondary:** `Graphic design`) with zero percentage or progress bars.
- **About & Background (`#about`):** Verbatim three-paragraph bio alongside Education (`B.Sc. Human Kinetics and Health Education`, 2019–2024, Mosogar / DELSU Abraka) and Continuous Learning (`Stanford Code in Place`, `Nobel Global Internship [TODO]`, `Learn2Earn`).
- **Contact (`#contact`) & Footer (`<footer>`):** No-JS obfuscated email fallback (`richieobodo1738 [at] gmail [dot] com`), zero phone numbers, confirmed GitHub/LinkedIn/X links (`rel="noopener noreferrer"`), honest pending CV `TODO` (no fake link or invented file size), and clean footer with back-to-top anchor.

---

## 2. Files Created or Changed

| File | Change | One-Line Purpose |
| --- | --- | --- |
| [base.css](file:///home/gamp/robodo/MY-PORTFOLIO/css/base.css) | Updated | Added `[hidden] { display: none !important; }` so Phase 3 progressive-enhancement controls stay hidden without JS. |
| [layout.css](file:///home/gamp/robodo/MY-PORTFOLIO/css/layout.css) | Updated | Added responsive grids for hero split, featured/standard project cards, 4-column skills matrix, and 2-column about/contact layouts. |
| [components.css](file:///home/gamp/robodo/MY-PORTFOLIO/css/components.css) | Updated | Styled `GET /richard 200 OK` trace panel, project cards, definition lists, inline-SVG architecture diagrams, `<details>` disclosure, and skills cards. |
| [index.html](file:///home/gamp/robodo/MY-PORTFOLIO/index.html) | Updated | Built full semantic content for Hero, Projects (1–7 in restored Phase 0 proposed order), Skills, About/Background, Contact, Footer, and `hidden` Phase 3 control slots. |
| [DECISIONS.md](file:///home/gamp/robodo/MY-PORTFOLIO/reports/DECISIONS.md) | Updated | Logged Phase 2 decisions `D-008`, `D-009`, `D-010`, and `D-011`. |
| [REPORT-2.md](file:///home/gamp/robodo/MY-PORTFOLIO/reports/REPORT-2.md) | Created | Documented Phase 2 implementation, commands, checks, unresolved TODOs, hosting header differences, and interview defence Q&A. |

---

## 3. Key Decisions and WHY

1. **Exact Confirmed Skill Tiers (`D-008`):** Replaced the ungrouped Phase 1 chip list with Richard's confirmed `Strong`, `Working`, `Learning`, and `Secondary` cards using monospace labels and zero percentage bars.
2. **Evidence-Scoped Architecture Diagrams (`D-009`):** Rendered inline SVGs strictly for EduFlow, PowerWatch, and Naija Stats API (explicitly showing `File-Based Persistence` instead of a DB for Naija Stats API), and withheld diagrams where implementations/boundaries are unverified (`ScholarVerify`, `Open-Source`, `FlyRank`, `Go Fundamentals`).
3. **Zero-JS Progressive Disclosure & Pure-CSS Trace (`D-010`):** Used native `<details>`/`<summary>` for EduFlow/PowerWatch notes and CSS-only pulsing status indicator for the hero request trace so every section works cleanly with JavaScript disabled before Phase 3 enhancements.
4. **Authoritative Phase 0 Specification & Restored Proposed Project Ordering (`D-011`):** Restored `1. PowerWatch (Yunnit)` (proposed headliner, pending Richard's explicit approval) and `2. EduFlow`, followed by `3. Naija Stats API`, `4. ScholarVerify`, `5. Open-source contributions`, `6. FlyRank / todo-crud-api`, and `7. Go fundamentals`. Kept `hidden` Phase 3 slots (`#palette-trigger`, `#theme-toggle`) in the header with `[hidden] { display: none !important; }` in `base.css` so no inert UI renders until Phase 3 JS initializes.
5. **Hosting Portability & Security Headers Note:** Kept all asset references relative (`css/...`) with zero host-specific routing or guessed domain metadata so the site deploys cleanly to either **Netlify** or **GitHub Pages**. *Platform difference:* Netlify serves custom HTTP response headers from `_headers` / `netlify.toml` (enabling server-enforced `CSP`, `frame-ancestors 'none'`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, and `HSTS`), whereas GitHub Pages does not serve `_headers` or custom HTTP security headers (relying on the HTML `<meta>` CSP tag plus GitHub Pages' platform TLS/HSTS).

---

## 4. Commands Run and Actual Output

1. Phase 2 HTML semantics, SVG/details counts, CSS syntax/variable validation, and content-policy assertions:
   - Command: Python validator checking `index.html` and `css/*.css`
   - Actual Output:
```text
css/base.css: 157 lines, braces=23/23 (OK)
css/components.css: 564 lines, braces=75/75 (OK)
css/layout.css: 154 lines, braces=27/27 (OK)
css/tokens.css: 137 lines, braces=4/4 (OK)
h1_count: 1
project_order: ['proj-powerwatch', 'proj-eduflow', 'proj-naijastats', 'proj-scholarverify', 'proj-opensource', 'proj-flyrank', 'proj-gofundamentals']
heading_jumps: []
missing_aria_refs: []
inline_events: []
inline_styles: []
scripts: []
svg_count: 3 details_count: 2
ext_links_count: 6 bad_ext_links: []
undefined_css_vars: []
powerwatch_public_repo_leak: False
merged_pr_count_claim: False
raw_email_in_html: False
```

*(Note: After writing `REPORT-2.md`, Phase 2 files will be committed locally and scanned with `gitleaks detect`.)*

---

## 5. Tests and Checks Done

- **Verified:**
  - Single `<h1>` and strict sequential heading outline (`[1, 2, 3..3, 2, 3..3, 2, 3..3, 2, 3..3]`), zero heading jumps.
  - All `aria-labelledby` targets resolve to valid DOM `id`s (`missing_aria_refs: []`).
  - Zero inline event handlers, zero `style="..."` attributes, zero `<script>` tags.
  - All 6 external `https://` links (`EduFlow` Railway URL, `Naija Stats API` GitHub repo, `Sus-Nexus07` GitHub profile, `LinkedIn`, `X`, plus `GitHub` in Contact) carry `rel="noopener noreferrer"`.
  - CSS braces balanced (`OK`) across all 4 stylesheets with `undefined_css_vars: []`.
  - Confirmed zero leaks/violations: no `Sus-Nexus07/powerwatch` public link, no `"7 merged"` PR claim, no raw email in static HTML, no phone number, no `<progress>` bars, and verbatim 3-paragraph bio intact.
- **Not Yet Verified (Scheduled for Phase 3/5 or Browser Environment):**
  - Visual browser inspection across `360px`, `768px`, `1280px`, and `1920px` viewports (no headless browser/Chromium available in this environment).
  - Keyboard and screen-reader testing of `<details>` disclosures and SVG diagram readability in a live browser.
  - Mobile Lighthouse 95+ audit (Phase 5).

---

## 6. Security & Quality Checklist Status (Phase 2)

| # | Item | Status | Notes |
| --- | --- | --- | --- |
| 1 | No API keys or secrets; no `.env` committed | **PASS** | Verified static HTML/CSS only; `gitleaks` re-run after commit. |
| 2 | No admin routes; no backend surface | **PASS** | Static site only. |
| 3 | CORS: third-party fetch fallback & no credentials | **NA** | No `fetch()` calls yet (optional in Phase 3). |
| 4 | Contact: prefer `mailto`; if form, provider hardening | **PASS (Phase 2)** | Static `[at]`/`[dot]` fallback visible; JS `mailto:` + copy button scheduled for Phase 3. |
| 5 | Sanitize user input; never `innerHTML` with dynamic data | **NA** | No JS yet (Phase 3). |
| 6 | XSS protection: strict CSP, no inline handlers/eval | **PASS** | Strict `<meta>` CSP, zero inline events, zero `style=` attributes, zero scripts. |
| 7 | Security headers via `_headers` / `netlify.toml` | **NA (Phase 4)** | Scheduled for Phase 4; Netlify vs GitHub Pages difference documented above. |
| 8 | External links use `rel="noopener noreferrer"` | **PASS** | All 6 `https://` links verified. |
| 9 | CDN assets use SRI or self-hosted | **PASS** | Zero external CDN assets; inline SVGs and system font stacks only. |
| 10 | Debug mode and console logs removed | **NA** | No JS yet. |
| 11 | Scan git history for leaked secrets (`gitleaks`) | **Pending commit scan** | Will run immediately after Phase 2 local commit. |
| 12 | Remove unused files, packages, dead CSS/JS | **PASS** | No unused files; zero undefined CSS variables. |
| 13 | No exposed files (`.git`, `.env`, drafts, source maps) | **NA (Phase 4/5)** | Verified no `.env` or source maps exist. |
| 14 | `npm audit` if dev tooling exists | **NA** | Zero npm dependencies. |
| 15 | Rate limiting note for any form | **NA** | No form used. |
| 16 | Auth & password hashing | **NA** | Static portfolio without authentication. |

---

## 7. Unresolved TODOs (Explicitly Preserved)

1. **Profile image:** Supply `/assets/img/richard.webp` (currently `RO` initials fallback).
2. **CV PDF:** Supply sanitized `/assets/Richard-Obodo-CV.pdf` (phone removed) so a real download button and exact file size can be rendered.
3. **EduFlow:** Confirm GitHub repository URL.
4. **PowerWatch (Yunnit):** Confirm one-sentence `"My Contribution"` statement (private repo remains unlinked).
5. **Naija Stats API:** Confirm one-sentence `"My Contribution"` statement.
6. **ScholarVerify:** Confirm exact contribution scope and verify repository/demo URLs.
7. **Open-Source Contributions (GrantFox):** Verify individual PR URLs, merged statuses, and per-repository contribution summaries before publishing any proof strip or PR counts.
8. **FlyRank / `todo-crud-api`:** Confirm repository URL, one-sentence ownership summary, and whether staged commits should be mentioned after verification.
9. **Go Fundamentals (`ascii-art` series & `go-reloaded`):** Confirm repository URLs and one-sentence summary.
10. **Training details:** Confirm details for `Nobel Global Internship` (and optional details/dates for `Stanford Code in Place` and `Learn2Earn`).
11. **Hosting & Domain:** Decide between Netlify and GitHub Pages and provide canonical production URL before Phase 4/5 SEO files (`canonical`, `og:url`, `sitemap.xml`).
12. **Fonts (optional):** Supply `.woff2` font files in `/assets/fonts/` if custom typography is desired over system stacks.

---

## 8. Interview Defence (5 Questions)

1. **Why did you style your inline-SVG architecture diagrams with CSS custom properties instead of hardcoding hex colors inside the SVG?**  
   *Answer:* Hardcoded SVG fills break when switching between dark and light themes. By giving `<rect>`, `<text>`, `<line>`, and `<polygon>` semantic classes that read `--bg-surface`, `--border-strong`, `--text-primary`, and `--brand-signal`, every diagram adapts automatically to both themes and OS `prefers-color-scheme` without duplicating markup or requiring JavaScript.

2. **Why did you omit architecture diagrams from ScholarVerify and FlyRank instead of drawing a generic diagram for every card?**  
   *Answer:* An architecture diagram is a technical claim. For EduFlow, PowerWatch, and Naija Stats API, every layer in the diagram corresponds to verified components (including showing file-based persistence rather than inventing a database for Naija Stats API). Drawing unverified backend or smart-contract boxes on ScholarVerify would risk misrepresenting the system in an interview.

3. **How does using `<details>` and `<summary>` support progressive disclosure better than a JavaScript-only accordion?**  
   *Answer:* Native HTML `<details>` elements handle keyboard activation (`Enter` and `Space`), built-in `open` state semantics for screen readers, and expand/collapse behavior natively in the browser with zero JavaScript—so recruiters or accessibility tools with JS disabled still get clean scannable cards with expandable engineering notes.

4. **Why avoid percentage bars or numeric ratings in the Skills section?**  
   *Answer:* "85% Go" has no objective scale and invites unnecessary scrutiny in technical interviews. Grouping skills into honest tiers (`Strong`, `Working`, `Learning`, `Secondary`) communicates readiness accurately and gives interviewers clear expectations of where I have depth versus where I am actively building proficiency.

5. **How do security headers differ if you deploy this static site to Netlify versus GitHub Pages?**  
   *Answer:* Both serve static files over HTTPS, and both honor `<meta http-equiv="Content-Security-Policy">` for script/style/XSS restrictions. However, Netlify supports `_headers` / `netlify.toml` to send real HTTP response headers like `frame-ancestors 'none'`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, and `Permissions-Policy`, whereas GitHub Pages does not support custom HTTP response headers.
