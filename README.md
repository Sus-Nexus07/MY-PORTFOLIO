# Richard Pereama Obodo — Developer Portfolio

Personal developer portfolio for **Richard Pereama Obodo** (`Sus-Nexus07`), Full-Stack Software Developer (backend-focused: Go, PostgreSQL, TypeScript, JavaScript) based in Lagos, Nigeria.

## Repository Structure

- `site/` — **Sole published static directory** (`index.html`, `404.html`, `_headers`, `robots.txt`, `assets/`). Built with vanilla HTML, CSS, and ES modules with zero frameworks, zero bundlers, and zero runtime dependencies.
- `docs/` — Internal design specification (`DESIGN-SPEC.md`), font inventory (`FONTS.md`), architecture decisions (`DECISIONS.md`), and phase reports (`reports/`). Never published.
- `reports/` — Preserved November 2026 baseline phase reports (`REPORT-0.md`–`REPORT-5.md`, `DECISIONS.md`). Never published.
- `netlify.toml` — Configures Netlify (`publish = "site"`).

## Running Locally

Serve the published `site/` directory over HTTP (required for ES modules and font preloads):

```bash
python3 -m http.server 8000 --directory site --bind 127.0.0.1
```

Then open `http://127.0.0.1:8000/` in your browser.

## Summary of Key Engineering Decisions

- **Static progressive enhancement:** All core content, navigation, and `[at]`/`[dot]` contact details work with JavaScript disabled; JS enhances clipboard copy, scroll-spy, and subtle pointer-fine interactions.
- **Self-hosted typography:** 3 open-licence (SIL OFL 1.1) latin-subset `.woff2` fonts (`Newsreader`, `Inter`, `JetBrains Mono`) totaling ~91 KiB with `font-display: swap` and zero external CDN requests.
- **Security hygiene:** Strict same-origin Content Security Policy (`<meta>` + `site/_headers` with `frame-ancestors 'none'`), zero `innerHTML` or `eval`, `rel="noopener noreferrer"` on external links, and secret-scanned Git history (`gitleaks`).
