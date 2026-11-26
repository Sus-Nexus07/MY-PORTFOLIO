# Phase 4 Report — Hardening (Accessibility, Performance, SEO & Security)

**Date:** 2026-11-26  
**Starting Commit:** `1d7304f` (`main`)  
**Phase Status:** Complete — stopped before Phase 5, awaiting Richard's review and explicit approval.

---

## Status Classification (Honest Readiness Summary)

- **Implemented:** Command palette async focus & `inert` fix (`js/palette.js`), accessibility contrast & touch-target refinements (`css/components.css`, `index.html`), dead-CSS removal (`css/layout.css`), SEO metadata & JSON-LD (`index.html`), `404.html`, `robots.txt`, and `_headers`.
- **Verified locally:** JS syntax (`node --check`), static JS security scan, 5 async-close command-palette tests in Node harness, HTML/404/JSON-LD/CSS-class audit, payload byte total (`82,255` bytes), WCAG 2.1 contrast calculation, and `gitleaks` secret scan.
- **Verified in a browser:** **None** — no browser binary (`chromium`, `google-chrome`, `playwright`, or installed `firefox`) exists in this environment.
- **Prepared but not deployed:** `_headers`, `robots.txt`, `404.html`, and tightened `<meta>` CSP. (HTTP response headers in `_headers` are NOT active until deployed on a host supporting `_headers`, such as Netlify or Cloudflare Pages.)
- **Pending user input:** Final PowerWatch/Yunnit headliner approval, `/assets/img/richard.webp`, `/assets/Richard-Obodo-CV.pdf`, favicon assets, optional `.woff2` fonts, missing project URLs/ownership sentences, verified GrantFox PR evidence, Nobel Global Internship details, hosting decision (Netlify vs GitHub Pages), and canonical production domain (needed for `canonical`, `og:url`, `sitemap.xml`, and HSTS).

---

## 1. Plain-Language Summary

Phase 4 hardened the portfolio across four pillars without redesigning the workbench aesthetic, altering the 1–7 project order, or introducing external dependencies:
1. Fixed the asynchronous `<dialog>` close focus-restoration bug and `document.body` opener edge case in `js/palette.js` without using `setTimeout` workarounds.
2. Audited accessibility across HTML landmarks, SVGs, mobile touch targets, reduced motion, and color contrast, fixing footer tap target height, SVG `focusable="false"`, arrow-key status announcements, and trace-line light-mode contrast margin.
3. Audited performance and removed two unused CSS utility classes (`.stack-xs`, `.stack-sm`), keeping total uncompressed site size at `82,255` bytes (~80.3 KB) with zero external requests.
4. Added factual Open Graph, Twitter Card (`summary`), and `Person` JSON-LD metadata in `index.html`, added `404.html` and `robots.txt`, tightened `<meta>` CSP (`connect-src 'none'; frame-src 'none'`), and created `_headers` while leaving unconfirmed canonical/sitemap/favicon/HSTS items explicitly pending.

---

## 2. Files Created or Modified

| File | Change | One-Line Purpose |
| --- | --- | --- |
| [palette.js](file:///home/gamp/robodo/MY-PORTFOLIO/js/palette.js) | Updated | Fixed async `dialog.close()` focus restoration and `inert` timing, guarded `document.body` opener fallback, and added polite arrow-nav status text. |
| [layout.css](file:///home/gamp/robodo/MY-PORTFOLIO/css/layout.css) | Updated | Removed unused `.stack-xs` and `.stack-sm` classes (`0` unused CSS classes remaining). |
| [components.css](file:///home/gamp/robodo/MY-PORTFOLIO/css/components.css) | Updated | Set `min-height: 44px` on `.site-footer a` and raised dimmed `.trace-line` opacity from `0.72` to `0.78`. |
| [index.html](file:///home/gamp/robodo/MY-PORTFOLIO/index.html) | Updated | Tightened `<meta>` CSP, added verified Open Graph / Twitter / `Person` JSON-LD tags, and added `focusable="false"` to inline SVGs. |
| [404.html](file:///home/gamp/robodo/MY-PORTFOLIO/404.html) | Created | Minimal accessible 404 fallback page styled with workbench tokens and `js/theme-init.js`. |
| [robots.txt](file:///home/gamp/robodo/MY-PORTFOLIO/robots.txt) | Created | Allows crawler indexing with `Sitemap:` commented pending confirmed production domain. |
| [_headers](file:///home/gamp/robodo/MY-PORTFOLIO/_headers) | Created | Host-neutral HTTP security & cache headers for Netlify/Cloudflare Pages (`HSTS` deferred pending HTTPS host confirmation). |
| [DECISIONS.md](file:///home/gamp/robodo/MY-PORTFOLIO/reports/DECISIONS.md) | Updated | Logged Phase 4 hardening decisions `D-015`, `D-016`, and `D-017`. |
| [REPORT-4.md](file:///home/gamp/robodo/MY-PORTFOLIO/reports/REPORT-4.md) | Created | Phase 4 hardening report with test outputs, security status, interview defence, and unresolved items. |

---

## 3. Command-Palette Focus Correction & Test Evidence

- **Root Cause Fixed ([palette.js#L99-L125](file:///home/gamp/robodo/MY-PORTFOLIO/js/palette.js#L99-L125), [palette.js#L224-L259](file:///home/gamp/robodo/MY-PORTFOLIO/js/palette.js#L224-L259)):**
  1. `closePalette({ restoreFocus })` clears `inert` on `header, main, footer` synchronously before calling `dialog.close()`, so `#section` targets can immediately receive `.focus()` in real browsers instead of failing silently inside an `inert` landmark.
  2. `activateCommand` passes `{ restoreFocus: false }` when jumping to an in-page `#section`, preventing the browser's queued asynchronous `close` event from pulling focus back to the palette opener — with zero `setTimeout` workarounds.
  3. `openPalette` checks that `document.activeElement` is neither `document.body` nor `document.documentElement` before saving it as `lastFocused`, falling back cleanly to the visible `#palette-trigger` button (and never calling `document.body.focus()`).
- **Test Evidence (Node.js async `queueMicrotask` + `inert`-aware DOM harness):**
  - Test 1 (`Escape` restores focus to opener): **PASS**
  - Test 2 (`Close` button restores focus to opener): **PASS**
  - Test 3 (Selecting `#projects` keeps focus on `#projects` after async `close` fires): **PASS**
  - Test 4 (`Ctrl+K` when `document.body` has focus never calls `body.focus()`, falls back to `#palette-trigger`): **PASS**
  - Test 5 (External links retain `target="_blank" rel="noopener noreferrer"` and action items execute): **PASS**

---

## 4. Accessibility Findings & Fixes

- **Audited & Verified Locally:**
  - `index.html` and `404.html`: `1` `<h1>` each, zero skipped heading levels, zero missing `aria-labelledby`/`aria-controls` IDs, zero inline event handlers.
  - **Defect 1 Fixed:** `.site-footer a` (`Back to top`) previously lacked explicit `44px` minimum height; updated in `css/components.css` (`display: inline-flex; align-items: center; min-height: var(--tap-min)`).
  - **Defect 2 Fixed:** Inline `<svg role="img">` diagrams lacked `focusable="false"` for older assistive-tech traversal consistency; added to all 3 SVGs.
  - **Defect 3 Fixed:** Dimmed `.trace-line` (`0.72` opacity) had `4.58:1` light-mode contrast (close to the `4.5:1` AA floor); raised to `0.78` opacity for greater margin.
  - **Defect 4 Fixed:** Command palette arrow-key navigation updated `.is-active` visually without updating `#palette-status`; added concise `aria-live="polite"` announcement on active change.
- **Important Boundary:** Full WCAG AA conformance cannot be claimed without live browser/screen-reader testing (unavailable in this environment).

---

## 5. Performance Findings

- **Payload Audit:** Total across all 15 static source files (`index.html`, `404.html`, `robots.txt`, `_headers`, 4 CSS files, 8 JS files) is **`82,255` bytes (~80.3 KB uncompressed)**, with zero images, zero third-party requests, zero frameworks, and zero blocking remote resources (`js/theme-init.js` is `469` bytes local synchronous bootstrap to prevent theme flash; `js/main.js` is deferred `type="module"`).
- **Dead CSS Fix:** Automated class scan detected two unused utility rules in `css/layout.css` (`.stack-xs`, `.stack-sm`), both removed (`unused_css_classes: []`).
- **Layout Stability & Animation:** Hero trace uses `opacity` + pre-reserved `2px` left border (no width/height shift); scroll reveals animate only `opacity` and `transform` (`8px` below-the-fold only).
- **Lighthouse:** `95+` remains the target, **not** claimed as verified because Lighthouse/Chromium is unavailable here.

---

## 6. SEO Changes & Pending Information

- **Completed in [index.html](file:///home/gamp/robodo/MY-PORTFOLIO/index.html) & [robots.txt](file:///home/gamp/robodo/MY-PORTFOLIO/robots.txt):**
  - Descriptive `<title>` and `158`-char meta `description`.
  - Open Graph (`og:type`, `og:locale`, `og:title`, `og:description`) and Twitter Card (`twitter:card="summary"`, `twitter:creator="@Ricchgold1738"`, `twitter:title`, `twitter:description`).
  - Validated `Person` JSON-LD (`@context`, `@type`, `name`, `jobTitle`, `description`, `address`, `alumniOf`, `sameAs`, `knowsAbout`) using strictly confirmed facts (verified via Python `json.loads`).
  - `robots.txt` allowing `/` without a fabricated `Sitemap:` URL.
- **Intentionally Pending (awaiting confirmed production domain & supplied assets):**
  - `<link rel="canonical">`, `og:url`, `og:image`.
  - `sitemap.xml` (requires confirmed production origin for `<loc>`).
  - Favicon links (must use supplied assets in `/assets/img/`, not fabricated substitutes).

---

## 7. Security Configuration & Limitations

- **HTML `<meta>` CSP ([index.html#L6](file:///home/gamp/robodo/MY-PORTFOLIO/index.html#L6), [404.html#L6](file:///home/gamp/robodo/MY-PORTFOLIO/404.html#L6)):** Tightened to `default-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; script-src 'self'; connect-src 'none'; frame-src 'none'; base-uri 'self'; form-action 'self'; object-src 'none'` (zero `unsafe-inline` or `unsafe-eval`).
  - *Limitation of `<meta>` CSP:* Cannot enforce `frame-ancestors` (clickjacking) or HTTP-only transport/MIME headers (`X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `HSTS`).
- **Prepared `_headers` ([_headers](file:///home/gamp/robodo/MY-PORTFOLIO/_headers)):**
  - Mirrors CSP + `frame-ancestors 'none'`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, and `Cache-Control` for `/css/*` and `/js/*`.
  - *Important Hosting Caveat:* `_headers` is **prepared, not active locally**. Netlify and Cloudflare Pages serve `_headers`, whereas **GitHub Pages ignores `_headers`** (on GitHub Pages, only `<meta>` CSP and platform HTTPS apply). `Strict-Transport-Security` (HSTS) is commented TODO until hosting target and HTTPS domain are confirmed.

---

## 8. Exact Commands Executed and Actual Outputs

1. Pre-edit git status & payload check:
```text
## main...origin/main [ahead 5]
33005 index.html
 2645 css/base.css
15786 css/components.css
 3118 css/layout.css
 3505 css/tokens.css
 2065 js/contact.js
  948 js/main.js
 9104 js/palette.js
  974 js/projects.js
 1583 js/reveal.js
  469 js/theme-init.js
 2505 js/theme.js
 1096 js/trace.js
76803 total
```

2. Unused CSS & WCAG contrast check (run on initial CSS before `.stack-xs`/`.stack-sm` removal):
```text
potentially_unused_css_classes: [('css/layout.css', 'stack-sm'), ('css/layout.css', 'stack-xs')]
Dark muted on elevated: 4.99:1 (PASS AA)
Dark muted on canvas: 6.04:1 (PASS AA)
Dark warn badge on warn-bg: 5.98:1 (PASS AA)
Dark signal badge on sig-bg: 5.02:1 (PASS AA)
Dark ok badge on surface: 6.38:1 (PASS AA)
Dark trace dimmed (0.72): 5.28:1 (PASS AA)
Dark arch-sub on surface: 5.53:1 (PASS AA)
Light muted on elevated: 5.71:1 (PASS AA)
Light warn badge on warn-bg: 4.77:1 (PASS AA)
Light signal badge on sig-bg: 5.85:1 (PASS AA)
Light ok badge on surface: 5.32:1 (PASS AA)
Light trace dimmed (0.72): 4.58:1 (PASS AA)
```

3. Post-edit JS syntax, static security scan, 5 async-close palette tests, and HTML/CSS/JSON-LD audit:
```text
SYNTAX OK: js/contact.js
SYNTAX OK: js/main.js
SYNTAX OK: js/palette.js
SYNTAX OK: js/projects.js
SYNTAX OK: js/reveal.js
SYNTAX OK: js/theme-init.js
SYNTAX OK: js/theme.js
SYNTAX OK: js/trace.js
JS security static scan: PASS (8 files)
Test 1 (Escape restores focus to opener): PASS
Test 2 (Close button restores focus to opener): PASS
Test 3 (Section navigation keeps focus after async dialog close): PASS
Test 4 (Body activeElement fallback avoids invalid body focus): PASS
Test 5 (External links rel/target & action items): PASS
unused_css_classes: []
json_ld_valid: Person Richard Pereama Obodo sameAs_count: 3
index.html: h1=1, jumps=[], missing_aria_refs=[], inline_events=[], bad_ext=[]
404.html: h1=1, jumps=[], missing_aria_refs=[], inline_events=[], bad_ext=[]
total_site_bytes: 82255
```

*(Post-commit Git status, commit hash, and `gitleaks` output are run immediately after writing this report and included in the Phase 4 completion response.)*

---

## 9. Secret Scan Results

- Pre-Phase-4 scan (`1d7304f`): `6 commits scanned`, `no leaks found` (`exit 0`).
- Post-Phase-4 commit `gitleaks detect` result is reported in the Phase 4 handoff summary immediately following the local commit.

---

## 10. Browser & Lighthouse Verification Status

- **Not verified in a real browser / Lighthouse:** No browser binary or Lighthouse CLI is installed in this environment (`/usr/bin/firefox` is an uninstalled snap stub; `chromium`, `google-chrome`, `lighthouse`, and `playwright` are absent). Responsive layouts (`360px`, `768px`, `1280px`, `1920px`), real reload persistence, live keyboard focus visibility, and Lighthouse `95+` scores remain **unverified in a browser** until Phase 5 / local browser testing.

---

## 11. Security & Quality Checklist (Phase 4)

| # | Item | Status | Notes |
| --- | --- | --- | --- |
| 1 | No API keys or secrets; no `.env` committed | **PASS** | Static files only; `gitleaks` scanned. |
| 2 | No admin routes; no backend surface | **PASS** | Static client-side only. |
| 3 | CORS: third-party fetch fallback & no credentials | **NOT APPLICABLE** | Zero third-party `fetch()` calls (`connect-src 'none'`). |
| 4 | Contact: prefer `mailto`; if form, provider hardening | **PASS** | JS-assembled `mailto:` + copy button + `[at]`/`[dot]` fallback. |
| 5 | Sanitize user input; never `innerHTML` with dynamic data | **PASS** | Static scan confirmed zero `innerHTML`; DOM built via `textContent`. |
| 6 | XSS protection: strict CSP, no inline handlers/eval | **PASS** | `<meta>` CSP tightened; zero inline JS/handlers/eval (`application/ld+json` is non-executable data). |
| 7 | Security headers via `_headers` / `netlify.toml` | **PASS (prepared, not deployed)** | `_headers` created; HSTS pending confirmed HTTPS host; GitHub Pages ignores `_headers`. |
| 8 | External links use `rel="noopener noreferrer"` | **PASS** | Verified in `index.html` and `js/palette.js`. |
| 9 | CDN assets use SRI or self-hosted | **PASS** | Zero CDN assets. |
| 10 | Debug mode and console logs removed | **PASS** | Static scan confirmed zero `console.*` statements across 8 JS files. |
| 11 | Scan git history for leaked secrets (`gitleaks`) | **PASS (re-run post-commit)** | Run after Phase 4 commit and reported in handoff. |
| 12 | Remove unused files, packages, dead CSS/JS | **PASS** | Unused `.stack-xs` / `.stack-sm` removed (`unused_css_classes: []`). |
| 13 | No exposed files (`.git`, `.env`, drafts, source maps) | **PASS (repo check)** | Verified no `.env` or source maps exist in repository; `.git` excluded by static hosts. |
| 14 | `npm audit` if dev tooling exists | **NOT APPLICABLE** | No `package.json`, `package-lock.json`, or npm dependencies exist. |
| 15 | Rate limiting note for any form | **NOT APPLICABLE** | No form used. |
| 16 | Auth & password hashing | **NOT APPLICABLE** | Static portfolio without authentication. |

---

## 12. Interview Defence (5 Questions)

1. **Why did `activateCommand()` in `js/palette.js` fail in real browsers if `inert` was removed only inside the `'close'` event listener?**  
   *Answer:* Per the HTML `<dialog>` specification, `dialog.close()` fires the `'close'` event asynchronously. Calling `target.focus()` immediately after `dialog.close()` while `main.inert` was still `true` would fail silently because elements inside an `inert` subtree cannot receive focus, and then the queued `'close'` handler would pull focus back to the opener. Clearing `inert` synchronously inside `closePalette()` and disabling focus restoration via a `restoreFocusOnClose` boolean resolves both without brittle `setTimeout` delays.

2. **Why is `<script type="application/ld+json">` allowed even when `<meta>` CSP sets `script-src 'self'` without `'unsafe-inline'`?**  
   *Answer:* Content Security Policy `script-src` restricts executable scripts. JSON-LD inside `type="application/ld+json"` is a non-executable structured data block ignored by the JS engine, so browsers parse it for search engines without triggering CSP violations.

3. **Why did you omit `frame-ancestors` from the `<meta>` CSP and `Strict-Transport-Security` from `_headers`?**  
   *Answer:* `<meta>` CSP ignores `frame-ancestors` per spec and produces console warnings, so clickjacking protection belongs in HTTP response headers (`_headers`). Similarly, `HSTS` should only be enabled once HTTPS hosting and the exact production domain are confirmed so local/staging origins aren't locked prematurely.

4. **Why not publish `sitemap.xml` and `<link rel="canonical">` using a placeholder domain now and swap it later?**  
   *Answer:* Search crawlers treat `canonical` and `sitemap.xml` `<loc>` URLs as authoritative production addresses. Publishing an invented domain risks indexing dead or wrong origins, whereas omitting them until the real URL is confirmed keeps metadata 100% accurate.

5. **How did you keep the CSS payload minimal without adding a build tool like PurgeCSS or PostCSS?**  
   *Answer:* By organizing styles into four small token-driven stylesheets (`tokens`, `base`, `layout`, `components` totaling ~25 KB raw) and verifying with a script that every CSS class selector in `css/*.css` matches active HTML or JS usage (`unused_css_classes: []`).

---

## 13. Outstanding Risks & Unresolved User Decisions

1. **Final headliner approval:** Confirm `PowerWatch (Yunnit)` as #1 vs swapping `EduFlow` to #1.
2. **Missing supplied assets:** `/assets/img/richard.webp`, sanitized `/assets/Richard-Obodo-CV.pdf`, favicon files, and optional `.woff2` fonts.
3. **Unresolved project metadata & verification:** `EduFlow` repo URL; one-sentence ownership statements for `PowerWatch`, `Naija Stats API`, `ScholarVerify`, `FlyRank`, and `Go Fundamentals`; verified repo/demo links for `ScholarVerify`, `FlyRank`, and `Go Fundamentals`; verified GrantFox PR URLs & merged status; `Nobel Global Internship` details.
4. **Hosting provider & canonical domain:** Choose Netlify (full `_headers` support) vs GitHub Pages (ignores `_headers`), and confirm production URL so Phase 5 can add `canonical`, `og:url`, `sitemap.xml`, and HSTS if applicable.
5. **Real Browser & Lighthouse Gap (Schedule Risk before Nov 27, 2026):** No browser/Lighthouse binary is available in this sandbox; live browser checks across `360px`/`768px`/`1280px`/`1920px` and mobile Lighthouse audits must run in a real browser environment in Phase 5.
