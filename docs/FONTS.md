# Self-Hosted Fonts Inventory & Licence Verification

**Date:** 2026-12-08  
**Budget Limit:** `<= 120 KB` (`122,880` bytes) across at most 3 WOFF2 files (latin subset)  
**Actual Total:** **`93,048` bytes (`90.87 KiB`, `93.05 KB`)** — **PASS**

---

## Selected WOFF2 Assets (`site/assets/fonts/`)

| File | Family & Weight | Subset | Source Package | Licence | Actual Size (Bytes) | Size (KiB) |
| :--- | :--- | :--- | :--- | :--- | ---: | ---: |
| `newsreader-latin-500-normal.woff2` | **Newsreader** (`500`, display serif for `<h1>` and `<h2>` headings) | `latin` | `@fontsource/newsreader@5.3.1` | **SIL Open Font License 1.1 (OFL-1.1)** | `23,624` | `23.07 KiB` |
| `inter-latin-wght-normal.woff2` | **Inter** (variable `100 900`, clean body & UI sans) | `latin` | `@fontsource-variable/inter@5.3.1` | **SIL Open Font License 1.1 (OFL-1.1)** | `48,256` | `47.12 KiB` |
| `jetbrains-mono-latin-400-normal.woff2` | **JetBrains Mono** (`400`, route eyebrows, status line, badges, architecture strips) | `latin` | `@fontsource/jetbrains-mono@5.3.1` | **SIL Open Font License 1.1 (OFL-1.1)** | `21,168` | `20.67 KiB` |
| **Total (3 files)** | — | — | — | **All OFL-1.1** | **`93,048`** | **`90.87 KiB`** |

---

## Loading & CSS Strategy

- **Preloading (`<head>`):** All 3 WOFF2 files are preloaded with `<link rel="preload" as="font" type="font/woff2" crossorigin>` to prevent FOUT/CLS on first paint.
- **Swap Policy:** Every `@font-face` rule specifies `font-display: swap`.
- **Fallback Stacks:**
  - `--font-serif`: `"Newsreader", Georgia, "Times New Roman", serif`
  - `--font-sans`: `"Inter", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`
  - `--font-mono`: `"JetBrains Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace`
- **CSP Compatibility:** Strictly same-origin (`font-src 'self'`), zero external Google Fonts or third-party CDN requests.
