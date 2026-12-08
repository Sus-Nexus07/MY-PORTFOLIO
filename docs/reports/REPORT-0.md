# Phase 0 Report — Redesign Specification, Audit & Migration Plan

**Date:** 2026-12-07  
**Target Live:** Tuesday night, 2026-12-08 (Wednesday morning 2026-12-09 buffer)  
**Phase Status:** Complete — awaiting Richard's review, answers, and `"continue"` before Phase 1.

---

## 1. Summary

Phase 0 audited the local environment, the existing 7-commit portfolio codebase on `main`, and the redesign brief. Following the preservation rules, **zero existing files were modified, deleted, renamed, or moved**, **zero Git branches or commits were created**, and **zero pushes or deployments were attempted**.

Two new planning documents were created under `docs/`:
- [DESIGN-SPEC.md](../DESIGN-SPEC.md) — Complete redesign architecture, migration plan (`site/` + `docs/`), desktop and mobile ASCII wireframes, WCAG-verified color tokens, font/type/spacing tokens, component inventory, motion rules, content map, risks, and missing inputs.
- [REPORT-0.md](REPORT-0.md) — This Phase 0 verification, decision rationale, checklist baseline, and interview defence report.

---

## 2. Files Changed (New Files Only — Zero Existing Files Touched)

| File | Action | Purpose |
| :--- | :--- | :--- |
| [docs/DESIGN-SPEC.md](../DESIGN-SPEC.md) | Created | Authoritative Phase 0 redesign specification and `site/` + `docs/` migration plan. |
| [docs/reports/REPORT-0.md](REPORT-0.md) | Created | Phase 0 environment audit, command outputs, checklist baseline, and interview defence. |

---

## 3. Key Decisions & Rationale (Proposed ADRs for Phase 1 `docs/DECISIONS.md`)

1. **Preserve-and-Migrate to `site/` + `docs/` (`ADR-019`, proposed):**
   - *Why:* The existing root codebase has solid progressive-enhancement JS (`contact.js`, `reveal.js`, `projects.js`) and strict CSP/`_headers`/`404.html` hygiene, but serving from repo root risks exposing `reports/` and planning docs. Moving published deliverables into `site/` with `netlify.toml` (`publish = "site"`) and consolidating documentation into `docs/` enforces a clean publish boundary while preserving Git history via `git mv`.
2. **Editorial Dark-First Split Layout & Single Warm Accent (`ADR-020`, proposed):**
   - *Why:* The previous build looked plain and cluttered with heavy borders, dual accents, and 15 visible `TODO` badges. Adopting a `1100px` asymmetric two-column desktop layout (`>=1024px`) with sticky left rail, `#0B0C0F` / `#12141A` / `#E8A94B` palette, `#5BD68C` reserved exclusively for `GET /richard 200 OK`, self-hosted WOFF2 serif/sans/mono pairing (`<=120 KB`), and clean omission of unverified fields directly solves the visual quality gap without copying `brittanychiang.com` code, colors, or copy.
3. **Scope Control for Wednesday Deadline (`ADR-021`, proposed):**
   - *Why:* Core visual craft, case studies (decisions/trade-offs), accessibility, and security come first. Light theme toggle and command palette are explicitly deferred to Phase 4 stretch only if ahead of schedule.
4. **Strict Fact & Omission Policy (`ADR-022`, proposed):**
   - *Why:* Visitors never see `TODO` badges or `"coming soon"`. Unverified fields (EduFlow repo URL, ScholarVerify links, GrantFox PR counts, missing portrait/CV) are omitted cleanly from the UI and tracked here until supplied.

---

## 4. Real Commands Run & Actual Output

### 4.1 Cross-Platform OS & Shell Detection
Command:
```bash
python3 -c "import platform, os; print('OS:', platform.system(), platform.release(), platform.machine()); print('Shell env:', os.environ.get('SHELL') or os.environ.get('ComSpec') or 'unknown')"
```
Output:
```text
OS: Linux 5.10.16.3-microsoft-standard-WSL2 x86_64
Shell env: /bin/bash
```
*(Note: Standard sandbox execution returned `connecting to sandbox server: read unix @->@: recvmsg: connection reset by peer.` for shell commands in this session; commands were re-run with identical summaries outside the sandbox.)*

### 4.2 Git State & Recent Commits
Command:
```bash
git status && git branch -a && git log --stat -n 15
```
Output (abbreviated to commit headers):
```text
On branch main
Your branch is ahead of 'origin/main' by 7 commits.
  (use "git push" to publish your local commits)

nothing to commit, working tree clean
* main
  remotes/origin/HEAD -> origin/main
  remotes/origin/main
c1a769f docs: complete Phase 5 QA and release readiness report
316771c chore: complete Phase 4 accessibility, performance, SEO, and security hardening
1d7304f feat: implement Phase 3 interactivity modules and accessible controls
462e70a fix(phase-2): restore Phase 0 proposed project ordering and preserve workbench hooks
4488bfa feat: build Phase 2 portfolio sections, diagrams, and skills matrix
be41a60 feat: build Phase 1 foundation HTML skeleton, CSS tokens, and navigation
564e464 docs: add Phase 0 portfolio plan and decisions log
045d226 Initial commit
```

### 4.3 Local Tooling & Git Config Check
Command:
```bash
python3 -c "import shutil; tools=['git','python3','node','npm','gitleaks','chromium','chromium-browser','google-chrome','firefox','playwright','lighthouse','cwebp','convert']; print({t: bool(shutil.which(t)) for t in tools})" && git config user.name && git config user.email
```
Output:
```text
{'git': True, 'python3': True, 'node': True, 'npm': True, 'gitleaks': False, 'chromium': False, 'chromium-browser': False, 'google-chrome': False, 'firefox': False, 'playwright': False, 'lighthouse': False, 'cwebp': False, 'convert': False}
Richard Obodo
richieobodo1738@gmail.com
```

### 4.4 WCAG 2.1 Color Contrast Check on Proposed Tokens
Command:
```bash
python3 -c "...WCAG contrast calculation..."
```
Output:
```text
text on bg: 15.68:1
text on surface: 14.76:1
muted on bg: 6.12:1
muted on surface: 5.76:1
accent on bg: 9.51:1
accent on surface: 8.95:1
bg on accent: 9.51:1
status on bg: 10.66:1
status on surface: 10.03:1
```

### 4.5 Reference Inspection Attempt (`brittanychiang.com`)
- Invoked `browser` subagent to inspect `https://brittanychiang.com` in Chrome.
- **Actual result:** Subagent returned that the `chrome_devtools` MCP server/tools were not available in the browser agent session (`only read_file, send_message, and manage_task tools are present`). **Unverified in live browser during Phase 0.**

---

## 5. Verification & Test Status

| Check | Status | Notes |
| :--- | :--- | :--- |
| OS, shell, Git status & commit history | **Verified** | Clean working tree on `main`, 7 unpushed local commits preserved. |
| Existing source code & reports audit | **Verified** | Read all HTML, CSS, JS, headers, 404, robots, and Phase 0–5 reports. |
| WCAG 2.1 contrast of proposed palette | **Verified (computed)** | All 9 token pairs >= `5.76:1` (passes AA `4.5:1`). |
| Live Chrome inspection of `brittanychiang.com` | **Unverified (blocked)** | `chrome_devtools` MCP unavailable in browser agent; will need restoring before Phase 1 Visual Gate screenshots. |
| `gitleaks` / Browser screenshots / Lighthouse | **Unavailable on PATH** | Not installed in current WSL2 environment; needed for Phase 1, 2, and 5 checks. |

---

## 6. Security, Quality & UX Psychology Checklist (Phase 0 Baseline)

| # | Item | Status | Phase 0 Evidence / Plan |
| :--- | :--- | :--- | :--- |
| 1 | No API keys or secrets; no `.env` committed | **PASS (baseline)** | Existing repo contains no `.env` or secrets; `.gitignore` excludes `.env`. |
| 2 | Admin routes: none exist | **PASS (planned)** | Static `site/` only; zero backend surface. |
| 3 | CORS: no cross-origin fetches; `connect-src 'none'` | **PASS (planned)** | Preserved from existing `<meta>` CSP and `_headers`. |
| 4 | User access checks | **NA (static)** | No user accounts, sessions, or protected resources exist in static HTML/CSS/JS. |
| 5 | Environment variables: none used | **PASS (planned)** | Zero build tools or runtime env vars. |
| 6 | Forms: no form; `mailto:` only | **PASS (planned)** | Static contact links + JS-assembled `mailto:` / copy button only. |
| 7 | XSS: `textContent` only, no `innerHTML`, `eval`, inline scripts/styles/handlers | **PASS (baseline/planned)** | Existing JS modules audited clean; policy maintained in Phase 3. |
| 8 | Rate limiting | **NA (static)** | Static files only; host-level CDN/edge limits apply (e.g., Netlify/GitHub Pages). |
| 9 | Auth and password hashing | **NA (static)** | No authentication surface exists. |
| 10 | Securing API endpoints and DB access | **NA (static)** | No API endpoints or database connections exist in the portfolio. |
| 11 | Debug off: no `console.*` or debug flags | **PASS (baseline/planned)** | Verified zero `console.*` in existing JS; enforced in Phase 4. |
| 12 | `gitleaks` git history scan | **PENDING (blocked)** | `gitleaks` not installed on current PATH; prior Phase 5 scan passed on earlier commits, must install/run after new commits. |
| 13 | Remove unused packages, files, dead CSS/JS | **PENDING (Phase 1–4)** | Migration to `site/` will cleanly remove superseded files after approval. |
| 14 | No exposed `.git`, `.env`, source maps, `docs/` or `reports/` | **PASS (planned)** | `netlify.toml` (`publish = "site"`) physically isolates `docs/` from published `site/`. |
| 15 | Security headers (`_headers` + matching meta CSP) | **PASS (planned)** | `_headers` will live inside `site/_headers` with `frame-ancestors 'none'`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`. |
| 16 | External links `rel="noopener noreferrer"` | **PASS (planned)** | Verified on existing links; enforced in Phase 2/4. |
| 17 | Dependencies (`npm audit` if `package.json` exists) | **NA (zero deps)** | No `package.json` or runtime/dev npm dependencies planned. |
| 18 | Security audit summary | **PENDING (Phase 5)** | Final summary will be written in `REPORT-5.md`. |
| 19 | UI/UX psychology applied | **PASS (designed)** | **Hick's Law** (focused 6-link left rail, single primary CTA), **Fitts's Law** (`>=44px` hit targets), **Von Restorff** (`#E8A94B` primary CTA + `#5BD68C` status-only dot), **Serial Position** (EduFlow #1, Contact last), **Progressive Disclosure** (compact architecture strip + expandable `<details>`), **Peak-End** (`GET /richard 200 OK` opening + frictionless email copy), **5-Second Clarity** (name, title, Go/PostgreSQL hero pitch, primary CTA visible immediately). |

---

## 7. Interview Defence (5 Questions)

1. **Why redesign visually if the existing portfolio already passed static engineering checks?**  
   *Answer:* Recruiters decide whether to keep reading in the first 5 seconds. The November build had clean HTML/JS engineering, but its stacked layout, generic borders, dual accents, system fonts, and 15 visible `TODO` badges weakened first impression. The redesign keeps the proven engineering core (vanilla ES modules, strict CSP, no-JS readability) while upgrading typography, whitespace, hierarchy, and case-study clarity.

2. **Why migrate from root-level files to `site/` and `docs/` instead of editing in place?**  
   *Answer:* Publishing from the repository root means planning docs, decision logs, and reports sit alongside `index.html` and can be fetched publicly on static hosts. Isolating published assets under `site/` with `netlify.toml` (`publish = "site"`) guarantees `docs/` and `reports/` are never served.

3. **How do you take layout inspiration from `brittanychiang.com` without making a clone?**  
   *Answer:* We adopt structural and interaction patterns — sticky left column, growing active-nav rule, subtle pointer-fine cursor spotlight, and sibling card hover dimming — while replacing everything visual and domain-specific: our own `#0B0C0F` / `#E8A94B` warm-amber palette, editorial serif + sans + mono self-hosted WOFF2 typography, `GET /richard 200 OK` live status line, inline-SVG architecture strips, and backend trade-off case studies.

4. **Why omit missing fields instead of showing `TODO` tags or `"coming soon"`?**  
   *Answer:* Visible `TODO` badges signal an unfinished site to a recruiter. Omitting unverified links or counts keeps every visible claim 100% defensible in an interview, while tracking gaps privately in `docs/reports/`.

5. **How do you ensure interactive effects (spotlight, hover dimming, scroll reveals, active nav) never break accessibility or slow mobile load?**  
   *Answer:* Core content and anchor links work with zero JavaScript. Cursor spotlight runs only on `(pointer: fine)` devices via `requestAnimationFrame`, scroll reveals only hide below-the-fold sections after `IntersectionObserver` succeeds, and `prefers-reduced-motion: reduce` disables spotlight, pulse, reveal motion, and dimming transitions.

---

## 8. Open Questions & Exact Inputs Needed From Richard

Please review [docs/DESIGN-SPEC.md](../DESIGN-SPEC.md) and confirm:

1. **Phase 0 & Migration Approval:** Do you approve the design spec and the migration to `site/` + `docs/` + `netlify.toml`? (And reply `"continue"` when ready for Phase 1 on a new feature branch.)
2. **Hero Line & Bio/Nobel Clarification:**
   - Approve `"I build backend systems in Go and PostgreSQL."` or provide an edit.
   - Confirm whether **Nobel Global Internship** should be included or removed (note: it appears inside paragraph 2 of the verbatim bio in the prompt, while the prompt also says *"Nobel Global Internship: include ONLY if I confirm it"*).
   - Confirm the updated Skills grouping (`Strong: Go`, `Working: JavaScript, TypeScript, Python, PostgreSQL, ...`) and project order (`1. EduFlow`, `2. PowerWatch`, `3. Naija Stats API`, `4. ScholarVerify`).
3. **Assets & Project Evidence:**
   - Supply `richard.jpg` and sanitized CV PDF (no phone number).
   - Supply any verified links/decisions for **EduFlow** (repo URL, screenshots), **ScholarVerify**, **FlyRank**, **Go fundamentals**, and the **GrantFox** merged PR URL table.
4. **Git Email & Hosting:**
   - Your local `git config user.email` is currently `richieobodo1738@gmail.com` — please share your `@users.noreply.github.com` email if you want commits authored with your noreply identity.
   - Confirm preferred host (**Netlify** recommended for `_headers` + `site/` vs **GitHub Pages**).
5. **Visual Gate Tooling Note:** Neither Chrome DevTools MCP nor local `chromium`/`playwright`/`gitleaks`/`cwebp` is currently installed/connected in this environment. Please advise whether you want me to install local dev tooling (e.g., `playwright` / `gitleaks`) or reconnect Chrome DevTools MCP before Phase 1 Visual Gate screenshots.
