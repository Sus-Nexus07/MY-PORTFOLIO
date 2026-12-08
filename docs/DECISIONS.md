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

## ADR-006: Portrait Processing & Sticky Rail Recalibration Threshold (`min-height: 55rem`) (2026-12-08)
- **Context:** Adding the `72x72` above-the-fold portrait (`site/assets/img/richard.webp`, `240x240` WebP, `9,290` B, stripped of EXIF/ICC/IPTC/XMP) increased natural desktop rail height to `759–831px`, causing sticky-rail clipping at `1366x768`.
- **Options:**
  1. Keep `position: sticky` on `768px`-tall viewports or truncate rail content.
  2. Set the desktop rail `position: static` by default and enable `position: sticky` strictly at `@media (min-width: 64rem) and (min-height: 55rem)` (`880px >= 831px + 48px` clearance).
- **Decision:** Option 2 (per Rule C & Fix F4).
- **Consequence:** Zero clipped rail content across all 8 tested viewports (`1536x730`, `1440x700`, `1366x625`, `1280x600`, `1366x768`, `1280x720`, `1920x1080`, `360x800`), with sticky behavior preserved on tall `1920x1080` displays.

## ADR-007: Phase 2 Case-Study Ordering, Deferred CV & Keyboard-Scrollable Architecture Strips (2026-12-08)
- **Context:** Phase 2 introduces Projects (`EduFlow`, `VoterVoice Naija`, `Yunnit`, `ScholarVerify`, `Naija Stats API`, `Task API`), Open Source, Skills, Journey, Contact, and Footer while the final CV PDF remains pending.
- **Options:**
  1. Include a placeholder CV link or fill incomplete EduFlow `[FILL IN]` prompts with inferred details.
  2. Defer the Download CV button completely until the final approved PDF exists, omit missing EduFlow role-enforcement/incident `[FILL IN]` items cleanly, distinguish team-wide product scope from individual contribution on VoterVoice Naija, verify every ScholarVerify claim and link directly against `Sus-Nexus07/scholar-verify`, label roadmap items explicitly as **Planned**, and wrap each inline-SVG architecture strip in a `tabindex="0"` scrollable region (`min-width: 28rem` SVG) with an external mobile scroll cue.
- **Decision:** Option 2.
- **Consequence:** Zero broken links, zero overclaiming, keyboard-scrollable architecture diagrams (`ArrowRight` verified at `360px`), and full readability with JavaScript disabled.

## ADR-008: Phase 3 Progressive Interactions, Pass-Through Reveal Guard & ARIA Diagram Semantics (2026-12-08)
- **Context:** Phase 3 adds cursor spotlight, sibling card hover dimming, active-section scroll-spy (`aria-current="location"`), and `IntersectionObserver` section reveals while preserving strict CSP (`style-src 'self'`), reduced-motion safety, no-JS readability, and concise screen-reader semantics on the six scrollable architecture diagrams.
- **Options:**
  1. Hide `[data-reveal]` elements in CSS by default and track hover dimming via JS mouseenter/mouseleave listeners.
  2. Implement sibling dimming purely in CSS (`@media (hover: hover) and (pointer: fine)` + `:has()`, floor `opacity: 0.6`, disabled under `prefers-reduced-motion: reduce` with zero fallback dimming); update `--mx`/`--my` via `element.style.setProperty` inside `requestAnimationFrame` only on fine pointers; reveal `[data-reveal]` below the fold after `IntersectionObserver` setup with a `scroll`/`hashchange` pass-through check (`revealVisibleOrPassed`) and `focusin` safeguard; and split `aria-label` (concise `role="region"` name) from `<svg><title>` (full architecture flow) to avoid duplicate screen-reader speech.
- **Decision:** Option 2.
- **Consequence:** Zero CSP violations under `style-src 'self'`, zero elements left invisible after fast anchor jumps, full keyboard & reduced-motion compliance, and clean screen-reader announcements across all 6 architecture strips.

## ADR-009: Phase 4 Hardening — Exact 2x Portrait, Mobile Landmark Region & Detached `404` Shell (2026-12-08)
- **Context:** Local Phase 4 Lighthouse and `axe-core` baseline audits flagged `uses-responsive-images` on the `240x240` portrait rendered at `72x72`, font preloads competing ahead of CSS links, one moderate `axe` `region` violation on `.mobile-bar` (`360px`), an active pulse animation on `.status-dot` under `prefers-reduced-motion`, and `404.html` sharing `.page-shell`'s desktop two-column grid.
- **Options:**
  1. Keep baseline files unchanged and document the warnings.
  2. Re-encode `site/assets/img/richard.webp` cleanly from the untouched source PNG to exact `2x` (`144x144`, `4,188` B, metadata stripped), place stylesheet links ahead of font preloads, add `role="region" aria-label="Status bar"` to `.mobile-bar`, stop `.status-dot` animation cleanly under `@media (prefers-reduced-motion: reduce)`, add `.not-found-shell` for `404.html`, add `/assets/img/*` cache headers in `site/_headers`, and document domain-dependent items (`canonical`, `og:url`, `og:image`, `sitemap.xml`, `HSTS`) as pending final hosted URL.
- **Decision:** Option 2.
- **Consequence:** Mobile Lighthouse Performance improved from `98` to `99` (`TBT: 0 ms`, `Accessibility: 100`, `Best Practices: 100`, `SEO: 100`), Desktop achieved `100/100/100/100`, `axe-core` dropped to `0` violations across desktop index, mobile index, and `404.html`, and zero third-party or build dependencies were introduced.
