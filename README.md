# Benchproof (`benchproof.org`)

Static scientific verification platform, browser-side research integrity tools, forensic retraction case archive, and audited AI workflow hub built with **Astro 5** and deployed on **Cloudflare Workers Static Assets** (`benchproof-org`).

> **Full Architecture, Page Inventory, Engineering Decisions & Milestone State:** See [SITE-ARCHITECTURE.md](./SITE-ARCHITECTURE.md) before modifying pages, analytics events, OpenGraph cards, or deployment settings.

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
  - `/retraction-check/` (Bulk Reference Retraction Checker via Crossref + Retraction Watch + OpenAlex + 1-click Copy Lab Summary)
  - `/figure-check/` (HTML5 Canvas Western Blot & Gel Contrast Scanner + Flip/Rotate Comparator)
  - `/stat-check/` (100% Local Browser Statcheck recalculating exact APA p-values from `t`, `F`, `r`, `chi2`, `z`, and `Q` tests with rounding-interval tolerance + CSV export + Copy Lab Summary)
  - `/journal-check/` (Live OpenAlex + DOAJ Target Journal Indexing, APC, Volume Cliff, and Hijacked Clone Domain Checker)
  - `/checklist/` (9-Point Pre-Submission Integrity SOP + Printable 1-Page Lab PDF + 1-click Copy Lab Sign-Off Summary)
  - `/pubmed-query/` (PubMed MeSH + Boolean Query Builder & PRISMA Logger)
  - `/audit-prompt/` (Anti-Hallucination PDF Audit Prompt Builder)
- **SEO Content Layer (`src/content/cases/`):** Markdown-driven Forensic Case Archive rendered at `/cases/` and `/cases/<slug>/` with Article + Breadcrumb JSON-LD and optional inline interactive widgets (such as the live Fig 2B contrast scanner on `/cases/plos-one-hidden-blot-splice-box/`).
- **Growth & Trust Hubs:** `/workflows/`, `/stack/`, `/kit/`, `/sponsor/`, `/about/`, `/privacy/`.
- **Static Files (`public/`):** `_redirects`, `_headers`, `robots.txt`, `llms.txt`, `downloads/`, `figure-check/demo/`, page-specific OpenGraph cards (`public/og/`), and brand SVGs.

## Cloudflare Workers Deployment Settings

- **Worker:** `benchproof-org` (assets-only Worker, `serve_directly: true`)
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Required asset settings:** `html_handling: "force-trailing-slash"`, `not_found_handling: "404-page"`, `_headers`, `_redirects`, `observability.enabled = true`, `observability.traces.enabled = true`.
- **Post-deploy cache step:** Always purge Cloudflare Zone cache (`45e1a190395964c318f04af6a71919a5`) immediately after uploading a new Worker version so cached HTML pages never reference stale hashed `/_astro/*.css` files.
- **Primary custom domain:** `https://benchproof.org` (`www.benchproof.org` and legacy `benchproof.pages.dev` 301-redirect to `https://benchproof.org`).
