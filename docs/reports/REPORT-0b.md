# Phase 0b Report — Pre-Migration Baseline, `site/` Migration & QA Tooling

**Date:** 2026-12-08  
**Branch:** `redesign/v2`  
**Migration Commit:** `9864b0b` (`chore: migrate published deliverables to site/ and add netlify.toml`)  
**Status:** Complete (superseded into Phase 1 per subsequent Phase 0 Approval With Amendments).

---

## 1. Pre-Migration Baseline (Recorded Before Any Relocation)

- **Starting Branch & `HEAD`:** `main` at `c1a769f26609f261e3036fae0cf035cc7b4204b2`
- **Pre-Migration Working Tree:** Clean except untracked Phase 0 documents under `docs/` (`DESIGN-SPEC.md`, `reports/REPORT-0.md`).
- **Existing 7 Local Commits Preserved (`main`, ahead of `origin/main` `045d226`):**
  1. `564e464` — `docs: add Phase 0 portfolio plan and decisions log`
  2. `be41a60` — `feat: build Phase 1 foundation HTML skeleton, CSS tokens, and navigation`
  3. `4488bfa` — `feat: build Phase 2 portfolio sections, diagrams, and skills matrix`
  4. `462e70a` — `fix(phase-2): restore Phase 0 proposed project ordering and preserve workbench hooks`
  5. `1d7304f` — `feat: implement Phase 3 interactivity modules and accessible controls`
  6. `316771c` — `chore: complete Phase 4 accessibility, performance, SEO, and security hardening`
  7. `c1a769f` — `docs: complete Phase 5 QA and release readiness report`
- **November Reports Preservation:** All files in `reports/` (`DECISIONS.md`, `REPORT-0.md` through `REPORT-5.md`) were left untouched outside `site/`.

---

## 2. Migration Executed (`9864b0b` on `redesign/v2`)

- Created feature branch `redesign/v2` from `c1a769f`.
- Relocated published files via `git mv` with zero visual, copy, or feature alterations:
  - `index.html`, `404.html`, `_headers`, `robots.txt` → `site/`
  - `css/*` → `site/assets/css/`
  - `js/*` → `site/assets/js/`
- Updated relative asset references in `site/index.html`, `site/404.html`, and cache path rules in `site/_headers` (`/css/*` → `/assets/css/*`, `/js/*` → `/assets/js/*`).
- Created `netlify.toml` with `[build] publish = "site"`, isolating `docs/` and `reports/` outside the Netlify publish directory.

---

## 3. Isolated QA Tooling Setup (Outside Repository)

- **Location:** Dedicated user-space `qa-tools` directory outside the portfolio repository (zero `package.json`, `package-lock.json`, `node_modules`, or browser binaries inside the repo; zero `sudo` used).
- **`gitleaks` `v8.30.1`:** Downloaded Linux x64 release tarball + checksum manifest, verified SHA-256 checksum (`gitleaks_8.30.1_linux_x64.tar.gz: OK`), verified `gitleaks version` → `8.30.1`.
- **`playwright` `1.50.1`:** Pinned `1.50.1` (Node `v18.19.1` compatible after `1.65.2` reported `engines: node >= 20`). npm package installation succeeded (`added 2 packages`). Chromium `v1155` (`163.5 MiB`) download started in background; pre-redesign screenshots and `brittanychiang.com` study screenshots were deferred until Chromium download finishes in Phase 1.

---

## 4. Real Commands & Verification Outputs

### 4.1 Post-Migration Static HTTP & Path Check (`site/`)
Command:
```bash
python3 -c "...ThreadingHTTPServer(directory='site')..."
```
Output:
```text
/ 200 34944
/404.html 200 1890
/robots.txt 200 128
/_headers 200 865
/assets/css/tokens.css 200 3505
/assets/css/base.css 200 2645
/assets/css/layout.css 200 2956
/assets/css/components.css 200 15883
/assets/js/theme-init.js 200 469
/assets/js/main.js 200 948
/assets/js/contact.js 200 2065
/assets/js/reveal.js 200 1583
/assets/js/projects.js 200 974
/assets/js/theme.js 200 2505
/assets/js/trace.js 200 1096
/assets/js/palette.js 200 9890
old_paths_remaining: []
```

### 4.2 Secret Scan (`gitleaks`)
Command:
```bash
~/qa-tools/bin/gitleaks detect --source . --no-banner -v
```
Output:
```text
11:18AM INF 8 commits scanned.
11:18AM INF scanned ~237033 bytes (237.03 KB) in 411ms
11:18AM INF no leaks found
```

### 4.3 Git Identity Note
- `git config user.email` remains `richieobodo1738@gmail.com` because the Phase 0 reply left `[PASTE MY NOREPLY EMAIL HERE]` unpopulated; no placeholder string was written to Git config.
