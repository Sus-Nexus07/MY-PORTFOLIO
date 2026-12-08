# Phase 4 Production Hardening & Audit Report (`redesign/v2`)

**Date:** 2026-12-08  
**Branch:** `redesign/v2` (uncommitted working tree atop base commit `10e4834`)  
**Published directory:** `site/` (`netlify.toml`: `publish = "site"`)  
**Test server:** Local Node.js static HTTP server bound exclusively to `127.0.0.1` serving `site/`  
**Scope:** Lighthouse mobile & desktop audits, accessibility hardening (`axe-core 4.10.2` + Playwright), performance/resource hygiene, SEO & security-header readiness, and screenshot verification. No commits, pushes, merges, PRs, or deployments were executed.

---

## 1. Testing Environment & Methodology

- **OS / Runtime:** Linux (Ubuntu 24.04 WSL2), Node `v18.19.1`
- **Lighthouse:** `12.2.1` invoked programmatically against headless Playwright Chromium `133.0.6943.16` (`v1155`) via Chrome DevTools Protocol (`--remote-debugging-port=19222`) using external QA tooling installed outside the repository
- **Accessibility Engine:** `axe-core 4.10.2` (`wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `best-practice`), run with `bypassCSP: true` in the Playwright audit context solely so the script injector could load `axe.min.js` without weakening `site/`'s strict `script-src 'self'` policy
- **Browser QA:** Playwright `1.50.1` (`Chromium 133.0.6943.16`)
- **Secrets Scan:** `gitleaks 8.30.1` (`detect --source . --no-git --redact`)
- **Saved Machine-Readable & Visual Reports:**
  - `docs/reports/lighthouse/lighthouse-mobile.report.json` / `.html`
  - `docs/reports/lighthouse/lighthouse-desktop.report.json` / `.html`
  - `docs/reports/screenshots/phase4-1280x720-full.png`
  - `docs/reports/screenshots/phase4-360x800-full.png`
  - `docs/reports/screenshots/phase4-1280x720-404.png`
  - `docs/reports/screenshots/phase4-360x800-reduced-motion.png`

---

## 2. Lighthouse Audit Results (`P4.1`)

### Category Scores (Before Hardening -> After Hardening)

| Mode | Performance | Accessibility | Best Practices | SEO |
|---|---:|---:|---:|---:|
| Mobile (baseline) | 98 | 100 | 100 | 100 |
| Mobile (post-hardening) | **99** | **100** | **100** | **100** |
| Desktop (baseline) | 100 | 100 | 100 | 100 |
| Desktop (post-hardening) | **100** | **100** | **100** | **100** |

### Core Web Vitals & Transfer Metrics (Post-Hardening)

| Metric | Mobile | Desktop |
|---|---:|---:|
| First Contentful Paint (FCP) | `1.4 s` | `0.4 s` |
| Largest Contentful Paint (LCP) | `2.1 s` | `0.5 s` |
| Cumulative Layout Shift (CLS) | `0.01` | `0.002` |
| Total Blocking Time (TBT) | `0 ms` | `0 ms` |
| Speed Index (SI) | `1.9 s` | `0.4 s` |
| Time to Interactive (TTI) | `2.1 s` | — |
| Total Requests / Failed Requests | `14` / `0` | `14` / `0` |
| Total Transfer Size (local raw HTTP) | `178,481 B` | `178,481 B` |
| Console Errors (`errors-in-console`) | `0` (`score: 1`) | `0` (`score: 1`) |
| LCP Element | `main#main > section#about > div.prose-stack > p` | `main#main > section#about > div.prose-stack > p` |

### Remaining Lighthouse Diagnostics & Honest Explanation

All non-passing items in the post-hardening Lighthouse output originate from serving raw uncached files from `http://127.0.0.1` in Node rather than Netlify's production CDN:
1. `render-blocking-resources` (`300 ms` mobile, `40 ms` desktop): Four local modular CSS stylesheets (`tokens.css`, `base.css`, `layout.css`, `components.css`, totaling `26,817 B` transferred locally / `6,511 B` gzipped). Preserving the zero-build modular vanilla architecture avoids bundling overhead while staying well under budget.
2. `uses-text-compression` (`58,020 B` potential savings): Local Node test server does not compress responses with gzip/Brotli; Netlify serves gzip/Brotli at the edge in production.
3. `uses-long-cache-ttl` (`13` resources): Local Node test server returns no `Cache-Control` headers; production caching rules are configured in `site/_headers`.
4. `unminified-css` (`3,961 B` potential savings across `26,088 B` raw CSS): Intentionally preserved to keep the codebase human-readable with zero build step.
5. `uses-responsive-images`: **Resolved** (baseline mobile flagged `7 KiB` savings on the `240x240` portrait; re-encoding to exact `2x` `144x144` removed this warning completely).

---

## 3. Hardening Changes Implemented (`P4.2` – `P4.4`)

1. **Exact `2x` Portrait Optimization (`site/assets/img/richard.webp`):**
   - Re-encoded from the untouched read-only source PNG (`sharp 0.33.5`, square crop centred on the face, `lanczos3` resize to `144x144` for `width="72" height="72"` `2x` Retina sharpness, `webp({ quality: 92, effort: 6 })`, zero EXIF/ICC/GPS metadata).
   - Output verified at **`4,188` bytes**, **`144x144`**, `hasExif: false`, `hasIcc: false`, and visually crisp without smoothing or retouching.
2. **Mobile Landmark Region (`site/index.html`):**
   - Baseline `axe-core` flagged one moderate `region` violation on mobile (`360x800`) because `.mobile-bar` (`<span>200 OK</span>` and brand link) sat outside ARIA landmarks. Added `role="region" aria-label="Status bar"` to `.mobile-bar`.
3. **Reduced-Motion Compliance (`site/assets/css/base.css`):**
   - Added `.status-dot { animation: none !important; }` inside `@media (prefers-reduced-motion: reduce)` so `.status-dot` stops cleanly (`animationName: "none"`, `animationDuration: "0s"`) rather than compressing keyframes into `0.01ms`.
4. **Detached `404.html` Layout & Metadata (`site/404.html`, `site/assets/css/layout.css`):**
   - Added `<meta name="description" content="404 page not found on Richard Pereama Obodo's developer portfolio.">`.
   - Replaced `<main class="page-shell">` with `<main class="not-found-shell">` (`width: min(100% - var(--space-4), var(--content-max)); margin-inline: auto; padding-block: var(--space-7);`) so `404.html` renders centered (`680px` content width on desktop) instead of sitting inside the left column track of the two-column grid.
5. **Head Resource Ordering & Headers/Robots Polish (`site/index.html`, `site/_headers`, `site/robots.txt`):**
   - Placed the four `<link rel="stylesheet">` tags ahead of the three `<link rel="preload" as="font">` tags in `site/index.html` to reduce early bandwidth contention before CSS parsing.
   - Added `/assets/img/*` (`Cache-Control: public, max-age=86400`) to `site/_headers`.
   - Replaced the `# TODO:` comment in `site/robots.txt` with `# Pending: Add Sitemap: https://<confirmed-production-domain>/sitemap.xml once final hosted URL is confirmed`.

---

## 4. Accessibility Verification (`P4.2`)

### Automated `axe-core 4.10.2` Results (`wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `best-practice`)

| Target | Violations | Passes | Incomplete | Notes |
|---|---:|---:|---:|---|
| Desktop `index.html` (`1280x800`) | **0** | 44 | 1 | `incomplete`: `color-contrast` check on `<text class="arch-label">` / `<text class="arch-sub">` inside inline `<svg>` nodes where automated background pixel sampling defers to manual inspection (verified crisp on `#12141A` / `#181B22` nodes in screenshots) |
| Mobile `index.html` (`360x800`) | **0** | 45 | 0 | Baseline `region` violation resolved |
| Desktop `404.html` (`1280x800`) | **0** | 28 | 0 | — |

### Playwright Keyboard, Landmark & Interaction Checks

- **Headings & Landmarks:** `1` `<h1>`, `21` total headings with `0` skipped heading levels (`skippedHeadings: []`); `1` `<header>`, `1` `<main>`, `1` `<nav>`, `1` `<footer>`, plus `.mobile-bar[role="region"][aria-label]`.
- **Architecture Diagrams (`360x800`):** All `6` `.arch-strip` containers (`EduFlow`, `VoterVoice Naija`, `Yunnit`, `ScholarVerify`, `Naija Stats API`, `Task API`) have `tabindex="0"`, `role="region"`, distinct `aria-label`, `scrollWidth: 480`, `clientWidth: 284`, and advance `scrollLeft` (`26–33px`) when pressing `ArrowRight`.
- **Tap Targets (`360x800`):** `29` visible interactive controls checked (`below44: []`).
- **Reduced Motion (`reducedMotion: 'reduce'`):** `.status-dot` reports `animationName: "none"`, `animationDuration: "0s"`; `0` `[data-reveal="pending"]` elements and `0` invisible sections.
- **No-JS Fallback (`javaScriptEnabled: false`):** All `16` `[data-reveal]` blocks render at `opacity: 1` (`invisibleReveals: 0`), `#contact-copy-btn` stays `hidden`, and `#contact-email-fallback` stays visible (`Email: richieobodo1738 [at] gmail [dot] com`).
- **Direct Hash & `focusin` Reveal Safeguards:** Navigating to `/#contact` reveals `#contact` (`opacity: 1`, `hiddenRevealsAtContact: 0`, `aria-current="location"` on `#contact`). Focusing an element inside an off-screen `[data-reveal="pending"]` block transitions it cleanly from `"pending"` to `"visible"`.
- **Mobile Nav & Contact Clipboard:** Clicking a mobile nav chip updates `aria-current="location"`; clicking `#contact-copy-btn` writes to clipboard and announces `"Copied richieobodo1738@gmail.com to clipboard."` in `#contact-copy-status`.
- **Unverified Manual Scope:** Real screen-reader verification with **NVDA** or **VoiceOver** was **not** executed in this headless Linux environment and remains a manual pre-submission / post-deploy spot-check if desired.

---

## 5. Performance, Payload & Layout Checks (`P4.3`)

- **Core HTML + CSS + JS Payload:** `80,367 B` uncompressed / **`20,062 B` gzipped** (`site/index.html` + CSS + JS alone = `78,707 B` raw / `19,320 B` gzipped), well within the `<= 50 KB` gzipped target.
  - HTML (`index.html` + `404.html`): `44,356 B` raw / `9,574 B` gzipped
  - CSS (`4` files): `26,088 B` raw / `6,511 B` gzipped
  - JS (`5` ES modules): `9,923 B` raw / `3,977 B` gzipped
- **Self-Hosted Fonts (`3` WOFF2 files):** `93,048 B` raw (`<= 120 KB` budget); all three load cleanly (`Newsreader:500`, `Inter:100 900`, `JetBrains Mono:400`).
- **Images (`2` assets):** `site/assets/img/favicon.svg` (`482 B`) + `site/assets/img/richard.webp` (`4,188 B`, `144x144`, eager above-the-fold with `width="72" height="72" fetchpriority="high"`).
- **Responsive Overflow & Short-Viewport Rail Rule:** Zero horizontal overflow (`scrollWidth === innerWidth`) across all tested viewports (`360x800`, `768x1024`, `1280x720`, `1366x768`, `1280x960`, `1920x1080`). Measured `.site-rail` height on desktop is `831px`: rail stays `static` at `1280x720` and `1366x768`, and engages `sticky` cleanly at `1280x960` and `1920x1080`.
- **Runtime Hygiene:** Zero console errors, zero uncaught page errors, zero failed requests, and zero CSP violations.

---

## 6. SEO, Security Headers & Deployment Distinction (`P4.4`)

### Verified In-Repo Security & Metadata
- **CSP Distinction (Local vs Host):**
  - Locally (`http://127.0.0.1`), Chromium enforced **only** the `<meta http-equiv="Content-Security-Policy">` present in `site/index.html` and `site/404.html` (`default-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; script-src 'self'; connect-src 'none'; frame-src 'none'; base-uri 'self'; form-action 'self'; object-src 'none'`), returning zero CSP violations.
  - Host HTTP headers defined in `site/_headers` (`frame-ancestors 'none'`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, and asset `Cache-Control` rules) are **not** evaluated by the local static server and remain to be verified against the live Netlify response once deployed.
- **Links & Content Integrity:** Zero broken internal `#anchor` links, all external `target="_blank"` links enforce `rel="noopener noreferrer"`, zero `.pdf` or CV download links remain while the CV is deferred, and `gitleaks 8.30.1` scanned `3.18 MB` with **0 leaks found**.
- **Hosting Config:** `netlify.toml` sets `publish = "site"`.

### Items Awaiting Decisions / Final Hosted URL (Not Invented)
1. **Production URL-dependent SEO & Security Headers:** `rel="canonical"`, `og:url`, `og:image`, `sitemap.xml`, `Sitemap:` in `site/robots.txt`, and `Strict-Transport-Security` (HSTS) in `site/_headers` are intentionally omitted / commented as pending until the final Netlify/custom domain is confirmed.
2. **Deferred CV PDF:** Download CV button remains omitted without placeholder files or broken links until the approved final CV PDF is provided.
3. **Post-Deploy Checks Needed:** Confirm HTTP response headers from `site/_headers` (`curl -I`), test live external links (GitHub, LinkedIn, X, ScholarVerify Preprod demo), and optionally verify with NVDA/VoiceOver.
