# Architecture Decision Records (Redesign v2)

This log records architectural, visual-system, accessibility, and content-integrity decisions for the `redesign/v2` portfolio redesign.  
Prior November 2026 decisions (`D-001` through `D-018`) remain preserved untouched in `reports/DECISIONS.md`.

---

## ADR-001: Preserve-and-Migrate to `site/` + `docs/` + `netlify.toml` (2026-12-08)
- **Context:** The November build published from the repository root alongside `reports/`, creating a risk of serving internal planning files publicly on static hosts.
- **Options:**
  1. Continue editing files in the repository root.
  2. Move published deliverables (`index.html`, `404.html`, `_headers`, `robots.txt`, `assets/`) into `site/` via `git mv`, add `netlify.toml` (`publish = "site"`), keep redesign specs/reports in `docs/`, and leave historical November `reports/` untouched outside `site/`.
- **Decision:** Option 2.
- **Consequence:** `site/` is the sole published directory on Netlify, Git rename history is preserved on `redesign/v2`, and zero November report files are modified. Requires keeping relative paths inside `site/` aligned (`assets/css/...`, `assets/js/...`).

## ADR-002: Centered `1200px` Two-Column Split, Short-Viewport Rail Rule & Mobile Chip Nav (2026-12-08)
- **Context:** A stacked top-bar layout felt generic and crowded. Desktop reviewers need persistent navigation/identity while scanning case studies, yet shorter laptop screens (`1280x720`, `1366x768`) must never clip sticky sidebar content, and mobile (`360px`) must never overflow horizontally.
- **Options:**
  1. Single-column stacked layout across all viewports.
  2. Sticky left `<header>` rail (`360–380px`) + fluid `<main>` (`max ~680px`) inside a `1200px` centered container on `>=1024px`, switching the rail to non-sticky (`position: static`) below `~760px` viewport height; on `<1024px`, compact sticky mobile bar (brand + status only) paired with a horizontally scrollable nav chip row in its own overflow container and Hero-block CTAs.
- **Decision:** Option 2 (per Amendments A1–A3, A6).
- **Consequence:** Desktop screens get clear editorial pacing; laptops at `720px` height never lose access to rail CTAs; mobile stays clean at `360px` with zero page-level horizontal scroll.

## ADR-003: Self-Hosted Open-Licence WOFF2 Trio Within `<= 120 KB` Budget (2026-12-08)
- **Context:** System fonts alone lacked typographic character, while third-party font CDNs violate self-hosted/privacy/CSP goals (`font-src 'self'`).
- **Options:**
  1. System font stacks only.
  2. Self-host up to 3 OFL-licensed latin-subset WOFF2 files (display serif for `<h1>` and key headings, clean sans for body, mono for route eyebrows/tags/status), preloaded with `font-display: swap` and verified `<= 120 KB` total in `docs/FONTS.md`.
- **Decision:** Option 2 (per Amendment A9).
- **Consequence:** Distinct editorial personality with zero external font requests, zero CSP relaxation, and deterministic font payload documented in `docs/FONTS.md`.

## ADR-004: Dark-First Warm-Amber Tokens, Mono Route Eyebrows & Safe Interactions (2026-12-08)
- **Context:** Needed an unmistakable backend-engineer visual identity distinct from `brittanychiang.com` colors/copy and free of neon/purple templates, while keeping full readability without JavaScript or motion.
- **Options:**
  1. Dual-accent theme with JS-dependent widgets and light/dark toggle in Phase 1.
  2. Dark-first palette (`#0B0C0F` bg, `#12141A` surface, `#23262F` border, `#E8E6E1` text, `#8B909C` muted, single warm `#E8A94B` accent, `#5BD68C` reserved solely for `GET /richard 200 OK`), `aria-hidden="true"` mono route eyebrows (`GET /about`, etc.), `aria-current="location"` scroll-spy, pointer-fine spotlight, and `:has()` sibling dimming (`opacity: 0.6` floor, `@media (hover: hover) and (pointer: fine)` only, reduced-motion disabled). Light toggle & command palette deferred strictly to Phase 4 stretch.
- **Decision:** Option 2 (per Amendments A4, A6, A7).
- **Consequence:** High contrast (`>= 5.76:1` across all token pairs), clear focal hierarchy (Von Restorff), and safe graceful degradation.

## ADR-005: Strict Evidence & Clean Omission Policy (2026-12-08)
- **Context:** Visible `TODO` badges in the previous build signaled an incomplete site. Some assets (`richard.jpg`, CV PDF) and project URLs remain pending.
- **Options:**
  1. Show `TODO` badges or `"coming soon"` placeholders.
  2. Omit unverified or missing elements cleanly in HTML; omit Nobel Global Internship everywhere; list Open Source repositories with a verified logged-out GitHub PR search link (`is:pr is:merged author:Sus-Nexus07 -user:Sus-Nexus07`) and zero PR counts; track gaps privately in `docs/reports/`.
- **Decision:** Option 2 (per Amendment A8 & brief).
- **Consequence:** Every visible claim on the site is 100% accurate and interview-defensible.
