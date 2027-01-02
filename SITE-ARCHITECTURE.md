# Benchproof (`benchproof.org`) Site Architecture, Decisions & Milestone State

This document is the living source of truth for everything deployed on `https://benchproof.org`. Any future agent or maintainer can read this file to understand what exists on every page, why each technical or UX decision was made, how deployment works, and what remains on the roadmap.

**Last Updated:** January 2, 2027

---

## 1. Platform & Hosting Infrastructure

- **Framework:** Astro 5 (`output: 'static'`, `trailingSlash: 'always'`, `@astrojs/sitemap`), source in `site/`, Git repository `github.com/Aspharmyx/benchproof` (branches `main` and `benchproof-org` kept in sync).
- **Live Hosting:** **Cloudflare Workers Static Assets** (`benchproof-org` assets-only Worker, `serve_directly: true`), connected to **Cloudflare Workers Builds** on `github.com/Aspharmyx/benchproof` (`main` branch, `npm run build`, `npx wrangler deploy`, config in `site/wrangler.jsonc`). Every push to `origin/main` automatically builds and deploys `benchproof.org`.
  - **Cloudflare Account ID:** `1aa4ef773e4d16b1632eeef909be51bf`
  - **Cloudflare Zone ID (`benchproof.org`):** `45e1a190395964c318f04af6a71919a5`
  - **Required Worker Asset Settings (codified in `site/wrangler.jsonc`):**
    - `compatibility_date: "2027-01-02"`
    - `workers_dev: false`, `preview_urls: false`
    - `routes`: Custom Domains `benchproof.org` and `www.benchproof.org`
    - `html_handling: "force-trailing-slash"`
    - `not_found_handling: "404-page"`
    - `_headers` from `site/public/_headers` (security headers + `Content-Disposition: attachment` on `/downloads/*`)
    - `_redirects` from `site/public/_redirects` (302 affiliate redirects `/paperpal`, `/scientificfigure`, `/scraiber`, `/scite`, `/elicit`, `/n8n`, `/go/*`, and 301 `/privacy.html -> /privacy/`)
    - `observability`: `enabled: true`, `logs.enabled: true`, `traces.enabled: true` (`head_sampling_rate: 1`, `persist: true`)
  - **Domain Redirects:** `www.benchproof.org` and legacy `benchproof.pages.dev` 301-redirect to `https://benchproof.org` via Cloudflare rules. Never emit `benchproof.pages.dev` or `benchprooflab.pages.dev` links anywhere in `site/`.
  - **CRITICAL DEPLOY RULE (Cache Purge):** Astro hashes generated stylesheets under `/_astro/*.css`. Whenever a new Worker version is uploaded, **always purge Cloudflare Zone cache (`POST /zones/45e1a190395964c318f04af6a71919a5/purge_cache` with `{ purge_everything: true }`)** immediately afterward so edge nodes do not serve a cached older HTML page pointing to a deleted `_astro/*.css` hash.

---

## 2. Design System & Non-Negotiable UX Conventions

- **Visual Theme ("Swiss Scientific Instrument"):** Crisp light mode default (`#FAFBFC` background, `#FFFFFF` surface, `#0E7490` cyan accent) with zero-flash dark mode toggle (`#0B0E17` background, `#20D4F8` accent) stored in `localStorage['benchproof-theme']`. Typography: `Newsreader` (editorial headings), `Inter` (UI/body), `JetBrains Mono` (DOIs, metrics, badges). Defined globally in `src/styles/global.css`.
- **Zero Gatekeeping & Zero Server Uploads:** All 7 browser tools run 100% locally in the user's browser. Unpublished figures and manuscript drafts never leave browser memory; reference and journal auditing query public Crossref, OpenAlex, and DOAJ REST APIs directly from the user's browser. Email capture is always optional and soft.
- **Link Arrow Convention (Internal vs. External New Tab):**
  - Same-site links (same tab): right arrow `→` (`&rarr;`).
  - External links opening in a new tab (`target="_blank" rel="noopener noreferrer"`): diagonal up-right arrow `↗` (`&nearr;`). Applied consistently across `checklist.astro`, `retraction-check.astro`, `figure-check.astro`, `pubmed-query.astro`, `audit-prompt.astro`, `index.astro`, `workflows.astro`, `stack.astro`, `sponsor.astro`, `about.astro`, `privacy.astro`, `cases/[slug].astro`, `NextAuditStrip.astro`, and `Footer.astro`.
- **Print PDF Hygiene (`@media print` in `src/styles/global.css`):** Hides `.bp-nav`, `.bp-footer`, `.bp-kit-card`, `.bp-ctx-kit`, `.bp-next-strip`, `.no-print`, and Google's dynamically injected `.grecaptcha-badge` / `.grecaptcha-logo` / `iframe[src*="recaptcha"]` (including `box-shadow: none !important`) so printing the 1-page Lab SOP from `/checklist/` never renders a ghost reCAPTCHA shadow in the bottom-right corner.
- **Strict Writing Rule:** Zero em dashes (Unicode U+2014 or HTML `mdash` entity) anywhere in site copy, comments, metadata, docs, or emails.

---

## 3. Complete Page-by-Page Inventory (25 Built Routes)

| Route | Source File | Purpose & Key Capabilities | OpenGraph Card (`og:image`) | Kit Capture | Key Umami Events |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `/` | `src/pages/index.astro` | Hub homepage: live 1-DOI instant audit workbench (Crossref + OpenAlex), 7 free tools bento grid + roadmap vote, top 6 featured forensic cases | `/og-benchproof.png` | Bottom `KitSubscribeCard` | `newsletter-subscribe`, tool links |
| `/retraction-check/` | `src/pages/retraction-check.astro` | Bulk DOI / bibliography scanner (up to 50 DOIs) via OpenAlex bulk + Crossref/Retraction Watch; flagged first; CSV export + 1-click **Copy Lab Summary** | `/og/og-retraction-check.png` | Post-audit `ContextualKitBanner` (`#post-retraction-kit`) + bottom `KitSubscribeCard` | `run-retraction-audit`, `load-retraction-demo`, `retraction-audit-complete`, `copy-lab-summary-retraction`, `export-retraction-csv`, `newsletter-subscribe-post-retraction` |
| `/figure-check/` | `src/pages/figure-check.astro` | Tab 1: HTML5 Canvas Contrast & Splice Scanner (`LEVELS 205-230`, Inverted, Thermal, Sobel, drag/paste/upload, CC BY 4.0 Fig 2B demo). Tab 2: Panel Flip/Rotate Comparator with live Pearson `r` | `/og/og-figure-check.png` | Post-interaction `ContextualKitBanner` (`#post-figure-kit`) + bottom `KitSubscribeCard` | `figure-engaged`, `figure-upload-scan`, `figure-load-splice-demo`, `figure-auto-sweep`, `figure-flip-h`, `figure-rotate-90`, `newsletter-subscribe-post-figure` |
| `/stat-check/` | `src/pages/stat-check.astro` | 100% local Browser Statcheck recalculating exact p-values from APA `t`, `F`, `r`, `chi2`, `z`, and `Q` tests with rounding-interval tolerance, 1-tailed rescue detection, CSV export, and **Copy Lab Summary** | `/og/og-stat-check.png` | Post-audit `ContextualKitBanner` (`#post-statcheck-kit`) + bottom `KitSubscribeCard` | `run-statcheck-audit`, `statcheck-audit-complete`, `copy-lab-summary-statcheck`, `export-statcheck-csv`, `newsletter-subscribe-post-statcheck` |
| `/journal-check/` | `src/pages/journal-check.astro` | Live OpenAlex + DOAJ target journal auditor showing indexing, APC estimate, annual works SVG trajectory (volume cliff/surge alerts), hijacked clone domain comparison, and **Copy Lab Journal Audit** | `/og/og-journal-check.png` | Post-audit `ContextualKitBanner` (`#post-journal-kit`) + bottom `KitSubscribeCard` | `run-journal-audit`, `journal-audit-complete`, `copy-lab-summary-journal`, `newsletter-subscribe-post-journal` |
| `/checklist/` | `src/pages/checklist.astro` | 9-point Pre-Submission Integrity SOP (localStorage progress), links directly to `/stat-check/` (Step 05) and `/journal-check/` (Step 08), printable 1-page Lab PDF, **Copy Lab Sign-Off Summary** | `/og/og-checklist.png` | Unlocks `ContextualKitBanner` (`#post-checklist-kit`) at `>= 5/9` checks (hides duplicate default card while visible) | `checklist-reached-5`, `copy-lab-summary-checklist`, `checklist-print-pdf`, `newsletter-subscribe-post-checklist`, `checklist-open-*` |
| `/pubmed-query/` | `src/pages/pubmed-query.astro` | Interactive PubMed `[MeSH Terms]` + `[tiab]` Boolean Query Builder with presets, date/design filters, `NOT` exclusions, PRISMA log copy, and direct PubMed launch | `/pubmed-query/og-pubmed-query.png` | Bottom `KitSubscribeCard` | `pubmed-builder-open-pubmed`, `pubmed-builder-copy`, `pubmed-builder-prisma` |
| `/audit-prompt/` | `src/pages/audit-prompt.astro` | Anti-Hallucination PDF Audit Prompt Builder locking Claude, NotebookLM, and ChatGPT to inline page citations and `NOT REPORTED` guardrails | `/audit-prompt/og-audit-prompt.png` | Bottom `KitSubscribeCard` | `audit-open-notebooklm`, `audit-open-claude`, `audit-open-chatgpt` |
| `/cases/` | `src/pages/cases/index.astro` | Searchable & category-filterable Forensic Case Archive (`CollectionPage` JSON-LD) listing all 9 audited retraction & integrity dossiers (`Figure Forensics`, `Citation Integrity`, `Statistical Audit`, `AI & Peer Review`) | `/og/og-cases.png` | Bottom `KitSubscribeCard` | `cases-open-*`, `cases-read-*`, `cases-tool-*`, `newsletter-subscribe-cases` |
| `/cases/plos-one-hidden-blot-splice-box/` | `src/content/cases/plos-one-hidden-blot-splice-box.md` + `src/pages/cases/[slug].astro` | Video 17 forensic dossier (`10.1371/journal.pone.0207417`) + **embedded live `InlineBlotScanner`** over CC BY 4.0 Fig 2B (`LEVELS 205-230` + Inverted) | `/og/og-cases.png` | Bottom `KitSubscribeCard` | `case-inline-blot-scan`, `case-detail-tool-plos-one-hidden-blot-splice-box` |
| `/cases/<other-8-slugs>/` | `src/content/cases/*.md` + `src/pages/cases/[slug].astro` | 8 forensic dossiers (`nature-2545-citations-retracted`, `plos-one-flipped-western-blot`, `plos-one-rotated-petri-dish`, `cancer-medicine-cloned-figure`, `nature-comms-mouse-human-blot`, `molecular-cancer-748-citations-blot`, `scientific-reports-cloned-facs-plots`, `hidden-ai-prompt-white-text-retraction`) | `/og/og-cases.png` | Bottom `KitSubscribeCard` | `case-detail-tool-*`, `newsletter-case-*` |
| `/workflows/` | `src/pages/workflows.astro` | Free n8n Daily PubMed Literature Radar ZIP bundle (`/downloads/benchproof-literature-radar.zip`), NotebookLM Contradiction Finder prompt, ResearchRabbit 20-sec protocol | `/og-benchproof.png` | Bottom `KitSubscribeCard` | `download-n8n-radar`, `copy-notebooklm-prompt`, `open-researchrabbit`, `workflows-open-n8n` |
| `/stack/` | `src/pages/stack.astro` | Filterable catalogue of audited research tools (with caveats & transparent affiliate labels) | `/og-benchproof.png` | Bottom `KitSubscribeCard` | Tool outbound events |
| `/kit/` | `src/pages/kit.astro` | Early-access landing page for upcoming paid Benchproof Research Integrity & AI Lab Kit (`$24` global / `$12` student PPP, `Product` JSON-LD) | `/og/og-kit.png` | Waitlist `KitSubscribeCard` (`#early-access`) | `newsletter-subscribe-kit` |
| `/sponsor/` | `src/pages/sponsor.astro` | Live SciTech B2B sponsorship & verified audience media kit (Meta Graph API demographics, pricing ladder, direct LinkedIn/IG inquiry links) | `/og-benchproof.png` | None | `sponsor-contact-linkedin`, `sponsor-contact-instagram` |
| `/about/` | `src/pages/about.astro` | Verification methodology, editorial independence, and Benchproof social channels | `/og-benchproof.png` | Bottom `KitSubscribeCard` | None |
| `/privacy/` | `src/pages/privacy.astro` | Zero-upload privacy policy (Umami cookieless analytics, local browser processing, Kit double opt-in disclosure) | `/og-benchproof.png` | None | None |
| `/404.html` | `src/pages/404.astro` | Custom 404 page served by Workers `not_found_handling: "404-page"` | `/og-benchproof.png` | None | None |

---

## 4. Shared Components & Static Assets

- **`src/layouts/BaseLayout.astro`**: Global HTML shell, canonical URL, OpenGraph & Twitter cards (`summary_large_image`), Google Fonts, zero-flash theme script, `?notrack=1` / `?notrack=0` Umami self-exclusion helper, Umami script (`data-domains="benchproof.org"`), and JSON-LD injector.
- **`src/components/Navbar.astro` & `Footer.astro`**: Responsive top nav with mobile menu + dark/light toggle; 4-column footer with editorial affiliate disclosure and external social links (`↗`).
- **`src/components/KitSubscribeCard.astro`**: Full-width newsletter signup card wired to Kit Form `10338399` (`data-uid="b3654ef6fe"`), loading `https://f.convertkit.com/ckjs/ck.5.js` with `defer`.
- **`src/components/ContextualKitBanner.astro`**: Compact, dismissible, initially hidden post-action signup strip sharing Kit Form `10338399` (no duplicate `ck.5.js` tag because `KitSubscribeCard` already loads it once per page).
- **`src/components/InlineBlotScanner.astro`**: Lightweight standalone HTML5 Canvas contrast beam scanner (`LEVELS: 205-230` & Inverted) over `/figure-check/demo/demo-blot-splice.png`, rendered conditionally only on cases whose frontmatter sets `inlineWidget: "blot-splice-scanner"`.
- **`src/components/NextAuditStrip.astro`**: Cross-tool navigation strip rendering `→` for internal tools and `↗` for external links (`external: true`).
- **`public/og/*.png`**: 7 custom `1200x630` dark Swiss-manual OpenGraph social preview cards (`og-retraction-check.png`, `og-figure-check.png`, `og-stat-check.png`, `og-journal-check.png`, `og-checklist.png`, `og-cases.png`, `og-kit.png`), preserving `/og-benchproof.png`, `/audit-prompt/og-audit-prompt.png`, and `/pubmed-query/og-pubmed-query.png`. Note: OpenGraph PNGs are invisible on the web page itself; they appear as link preview thumbnails when URLs are shared on WhatsApp, Slack, LinkedIn, X/Twitter, Telegram, or Discord.
- **`public/robots.txt`, `public/llms.txt`, `dist/sitemap-index.xml`**: Search engine & LLM crawler discovery assets.

---

## 5. Analytics, Email Funnel & Search Console State

- **Umami Cloud** (`websiteId: 37686191-b77c-4d38-b3b5-a428474d34ad`, `data-domains="benchproof.org"`):
  - **Self-Exclusion:** Visiting `https://benchproof.org/?notrack=1` sets `localStorage['umami.disabled'] = '1'` so owner/QA sessions never pollute traffic.
  - **Why Unified Milestone Events Were Added (`retraction-audit-complete`, `figure-engaged`, `checklist-reached-5`):** Umami's Funnel UI allows only a single exact event name per step (no `OR` condition). Firing one unified completion/engagement event per tool allows clean, accurate, non-gating 3-step funnels (e.g., `/retraction-check/` -> `retraction-audit-complete` -> `newsletter-subscribe-post-retraction` and separately `/retraction-check/` -> `retraction-audit-complete` -> `copy-lab-summary-retraction`).
- **Kit Email Automation (Form `10338399`, `data-uid="b3654ef6fe"`):**
  - Double opt-in + Invisible reCAPTCHA active on all inline cards and contextual banners.
  - Upgraded Free Incentive confirmation email redirects straight to `https://benchproof.org/checklist/?utm_source=kit&utm_medium=email&utm_campaign=incentive` and lists all 4 core browser integrity tools (`/retraction-check/`, `/figure-check/`, `/stat-check/`, `/journal-check/`).
  - Paste-ready 4-email welcome sequence (Day 0, Day 3, Day 7, Day 12) stored in `strategy/kit-welcome-sequence.md` (free self-hosted n8n drip spec saved in `strategy/youtube-longform-strategy.md`).
- **Google Search Console & Bing Webmaster Tools:**
  - `benchproof.org` verified on GSC with `sitemap-index.xml`.
  - Bing Webmaster Tools (`https://www.bing.com/webmasters/`): verified and `sitemap-index.xml` submitted (Jan 2, 2027).

---

## 6. Key Engineering Decisions Log ("Ne Neden Yapıldı?")

1. **Why Astro 5 static on Cloudflare Workers Static Assets (instead of legacy single-HTML Pages):** Clean shared layouts, automatic `sitemap-index.xml`, Markdown Content Collections for SEO forensic case pages (`/cases/<slug>/`), zero runtime latency, and unified `_headers`/`_redirects` + Workers Observability Logs & Traces.
2. **Why Contextual Post-Action Kit Banners (instead of popups or gated downloads):** Skeptical scientists immediately bounce from modal popups or paywalls/login walls. Revealing a calm, dismissible Kit strip strictly *after* the user gets value (audit finished, figure inspected, or `>= 5/9` checklist items checked) maximizes email conversion with zero friction. On `/checklist/`, hiding `#checklist-default-kit` when `#post-checklist-kit` unlocks prevents two identical email forms from stacking back-to-back.
3. **Why One-Click Copy Lab Summary Buttons:** Scientists rarely click "Share on Twitter" icons, but they constantly paste plain-text audit status updates into lab Slack/Teams channels, WhatsApp groups, and PI emails. Including `Verified via https://benchproof.org/...` turns routine lab QC into organic word-of-mouth distribution.
4. **Why Inline Blot Scanner Only on `plos-one-hidden-blot-splice-box`:** Readers arriving from Reels/Google on Video 17's case study get immediate hands-on forensic proof without leaving the article, while the optional `inlineWidget` schema field keeps the other 4 cases visually clean and lets future visual-forensics cases opt into custom widgets cleanly.
5. **Why `@media print` Overrides `.grecaptcha-badge` with `!important`:** Kit's Invisible reCAPTCHA injects inline `position: fixed; box-shadow: gray 0px 0px 5px;` styles directly onto `.grecaptcha-badge`. Without explicit `!important` suppression in `@media print`, browser PDF print hides the logo iframe but leaves a visible gray shadow box in the bottom-right corner of the printed 1-page Lab SOP.

---

## 7. Milestone Status ("Nerede Kaldık?")

### Completed
- [x] **Phase 1:** Full Astro 5 rebuild on `benchproof.org` (Swiss Scientific light/dark system, 5 free browser tools, 5 SEO forensic case dossiers, `/workflows/`, `/stack/`, `/kit/`, `/sponsor/`, `/about/`, `/privacy/`, JSON-LD, `sitemap-index.xml`, `llms.txt`).
- [x] **Phase 2 P0 (Conversion, Lab-Sharing & DevOps Upgrade):**
  - [x] Contextual post-action Kit banners on `/retraction-check/`, `/figure-check/`, and `/checklist/` (with distinct Umami events).
  - [x] One-click `Copy Lab Summary` (`/retraction-check/`) and `Copy Lab Sign-Off Summary` (`/checklist/`).
  - [x] Embedded live Fig 2B contrast scanner (`LEVELS 205-230`) on `/cases/plos-one-hidden-blot-splice-box/` (with mobile top badge clearance).
  - [x] 5 custom `1200x630` dark Swiss-manual OpenGraph PNGs under `public/og/` wired across all target pages.
  - [x] Paste-ready 4-email Kit welcome sequence written in `strategy/kit-welcome-sequence.md`.
  - [x] Site-wide external new-tab link arrow consistency (`↗` on all `target="_blank"` links vs `→` on internal links).
  - [x] Print PDF reCAPTCHA shadow fix in `src/styles/global.css`.
  - [x] Unified Umami funnel milestone events (`retraction-audit-complete`, `figure-engaged`, `checklist-reached-5`) + clean split Funnels in Umami Cloud.
  - [x] Git `origin/main` and `origin/benchproof-org` synced; Cloudflare Worker `benchproof-org` deployed with cache purge and live desktop + mobile QA verified.

- [x] **Affiliate Redirects & Stack Expansion (Jan 2, 2027):** Wired approved partner links for **Scientific Figure** (`/scientificfigure`, `/go/scientificfigure`) and **Scraiber** (`/scraiber`, `/go/scraiber`) alongside **Paperpal** (`/paperpal`, code `PAP20`) in `site/public/_redirects` and `src/pages/stack.astro`.
- [x] **Bing Webmaster Tools:** `sitemap-index.xml` submitted for `benchproof.org`.
- [x] **Phase 2 P1 (New Free Browser Tools & Expanded Case Archive, Jan 2, 2027):**
  - [x] `/stat-check/`: 100% local Browser Statcheck (`t`, `F`, `r`, `chi2`, `z`, `Q`) with Lanczos/Lentz exact distribution math, rounding-interval protection, 1-tailed rescue detection, CSV export, Copy Lab Summary, and `og-stat-check.png`.
  - [x] `/journal-check/`: Live OpenAlex + DOAJ target journal auditor with annual publication volume SVG chart (cliff/surge detector), hijacked clone domain comparison, Copy Lab Audit, and `og-journal-check.png`.
  - [x] 4 new SEO Forensic Case Dossiers (`nature-comms-mouse-human-blot`, `molecular-cancer-748-citations-blot`, `scientific-reports-cloned-facs-plots`, `hidden-ai-prompt-white-text-retraction`) + `AI & Peer Review` archive category.
  - [x] Wired `/stat-check/` and `/journal-check/` across homepage Bento grid, `/checklist/` (Steps 05 & 08), mobile nav, footer, and `llms.txt`.

### Next Up (Saved Backlog)
- [ ] **Phase 2 P2 (Monetization & Lab Kit Launch, Next Dedicated Session):**
  - Build and package the paid `/kit/` product bundle (5 n8n Pro JSON pipelines, 20 field-calibrated anti-hallucination prompts, editable DOCX/Notion/LaTeX SOPs) + Lemon Squeezy checkout (`$24` global / `$12` student PPP).
  - Update remaining affiliate redirect URLs in `site/public/_redirects` for `/scite`, `/elicit`, and `/n8n` once partner applications are approved.
- [ ] **Free Self-Hosted n8n 4-Email Welcome Drip (Backlog, `strategy/youtube-longform-strategy.md`):**
  - Poll Kit Form `10338399` subscribers from self-hosted n8n and deliver Emails 2, 3, and 4 on Days 3, 7, and 12 at `$0/mo` (avoiding Kit's `$39/mo` Creator Plan paywall on Sequences/Automations/Rules).
- [ ] **YouTube Long-Form Pilot (`strategy/youtube-longform-strategy.md`):**
  - 2x/month `8 to 14 min` high-craft desktop-search + Browse deep dives paired via Studio Related Video links from cross-posted Shorts.
