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

### D-003: Recommended Headliner & Project Ordering (Pending Richard's Approval)
- **Decision (Proposed):** Rank **PowerWatch (Yunnit)** #1 (headliner) and **EduFlow** #2, followed by **Naija Stats API**, **ScholarVerify**, **Open-Source (GrantFox Bounties)**, **FlyRank (`todo-crud-api`)**, and **Go Fundamentals (`ascii-art`, `go-reloaded`)**. Surface the GrantFox open-source proof early in a compact credibility band above or at the top of Projects.
- **Why:** For backend-leaning roles, PowerWatch highlights production-grade Go + PostgreSQL 16 engineering concepts (forecasting, replay testing, trusted-anchor validation, migrations, timeouts, graceful shutdown) and already has a confirmed repo identifier (`Sus-Nexus07/powerwatch`). EduFlow sits immediately at #2 as full-stack proof with auth and Railway deployment—or can be swapped to #1 if Richard prefers leading with a live interactive Railway URL.
- **Alternatives rejected:** Leading with ScholarVerify (frontend-heavy React/Vite rather than primary Go/PostgreSQL stack); leading with Open-Source PRs alone (strong social proof, but owned systems better demonstrate end-to-end architecture).

### D-004: Static-first contact & obfuscated email without a backend surface
- **Decision:** Use `mailto:` + copy-to-clipboard button as the primary contact mechanism, assembling `richieobodo1738@gmail.com` in JS from split parts while rendering a human-readable `[at]` / `[dot]` fallback in HTML when JS is off. Omit any phone number.
- **Why:** Zero backend surface, zero third-party form data collection, immune to form-endpoint downtime, and compliant with Checklist items #2 and #4.
- **Alternatives rejected:** Custom backend contact endpoint (violates static-only constraint); third-party form provider by default (unnecessary dependency unless Richard explicitly requests a form).

### D-005: Strict separation of confirmed facts vs. TODO placeholders
- **Decision:** Never infer or invent project URLs, ownership claims, Docker proficiency, Nobel Global Internship details, or asset sizes. Every unconfirmed item is explicitly logged in `REPORT-0.md` and marked with a visible `TODO` until Richard confirms.
- **Why:** Protects interview integrity—Richard must be able to defend every line, metric, link, and technology on the site honestly.
