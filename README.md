# Benchproof (`benchproof.org`)

Static scientific verification platform, browser-side research integrity tools, forensic retraction case archive, and audited AI workflow hub built with **Astro 5** and deployed on **Cloudflare Pages**.

## Local Development

```bash
npm install
npm run dev      # Local dev server at http://localhost:4321
npm run build    # Static build into ./dist (includes sitemap-index.xml)
npm run preview  # Preview built ./dist locally
```

## Architecture

- **Framework:** Astro 5 (`output: 'static'`, `trailingSlash: 'always'`, `@astrojs/sitemap`)
- **Zero-Upload Browser Tools:**
  - `/retraction-check/` (Bulk Reference Retraction Checker via Crossref + Retraction Watch + OpenAlex)
  - `/figure-check/` (HTML5 Canvas Western Blot & Gel Contrast Scanner + Flip/Rotate Comparator)
  - `/checklist/` (9-Point Pre-Submission Integrity SOP + Printable 1-Page Lab PDF)
  - `/pubmed-query/` (PubMed MeSH + Boolean Query Builder & PRISMA Logger)
  - `/audit-prompt/` (Anti-Hallucination PDF Audit Prompt Builder)
- **SEO Content Layer (`src/content/cases/`):** Markdown-driven Forensic Case Archive rendered at `/cases/` and `/cases/<slug>/` with Article + Breadcrumb JSON-LD.
- **Growth & Trust Hubs:** `/workflows/`, `/stack/`, `/kit/`, `/sponsor/`, `/about/`, `/privacy/`.
- **Static Files (`public/`):** `_redirects`, `_headers`, `robots.txt`, `llms.txt`, `downloads/`, `figure-check/demo/`, OpenGraph cards, and brand SVGs.

## Cloudflare Pages Deployment Settings

- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Node version:** `20` or `22` (`NODE_VERSION=22` optional env var)
- **Primary custom domain:** `https://benchproof.org` (configure `www.benchproof.org` and legacy `benchproof.pages.dev` 301 redirect rules to `https://benchproof.org` in Cloudflare).
