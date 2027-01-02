---
title: "Two Identical Western Blots Stretched 6% Inside a 748-Citation Molecular Cancer Paper"
shortTitle: "748-Citation Molecular Cancer Paper: PFK & P62 Blots Cloned"
subtitle: "In Figure 6A (MKN-45 cells), the Western blots labeled PFK (glycolysis enzyme) and P62 (autophagy receptor) were the exact same membrane stretched ~6% horizontally (Pearson r = 0.956)."
journal: "Molecular Cancer"
year: 2019
retractionDate: "October 1, 2026"
citations: "748 citations"
doi: "10.1186/s12943-018-0935-5"
retractionDoi: "10.1186/s12943-026-02804-5"
category: "Figure Forensics"
defectType: "STRETCHED BLOT REUSE"
keyMetric: "r = 0.956 match"
videoNumber: "Video 21"
toolSlug: "/figure-check/"
toolLabel: "Inspect Blots in Figure Check"
summary: "Placed three rows apart in the same five-blot column, P62 and PFK lock together at Pearson r = 0.956 once P62 is rescaled by ~6% horizontally. Retracted after 748 OpenAlex citations."
featured: true
publishDate: "2027-01-01"
---

## What Happened

Figure 6A of this widely cited *Molecular Cancer* paper (`DOI: 10.1186/s12943-018-0935-5`, CC BY 4.0) stacked five Western blot strips vertically in the same `MKN-45` column: `HIF-1a`, `PFK` (a glycolysis enzyme), `p-ULK1`, `LC3 2/1`, and `P62` (an autophagy receptor).

Because `PFK` (row 2) and `P62` (row 5) sat three rows apart with a slight horizontal stretch of roughly `6%`, a routine visual skim missed the duplication during peer review and for years afterward. Rescaling `P62` horizontally by `6%` and sliding it over `PFK` aligns both band contours and faint membrane background speckles at **Pearson `r = 0.956`**.

## Official Editorial Finding

The study gathered **748 citations on OpenAlex** (`682` on Europe PMC, `642` on Crossref) before *Molecular Cancer* formally retracted it on **October 1, 2026** (`DOI: 10.1186/s12943-026-02804-5`), citing the Figure 6A `PFK`/`P62` blot similarity alongside multiple overlapping microscopy panels.

## How to Audit Stacked Multi-Panel Figures

1. **Check stacked panels locally before submission:** Use the [Benchproof Figure & Gel Pre-Submission Inspector](/figure-check/) to compare any two gel strips with horizontal/vertical flip, split-wipe, and Amplified Difference views directly inside HTML5 Canvas.
2. **Screen all cited oncology and signaling papers:** High citation count does not guarantee an intact record. Run your full reference list in seconds with our [Bulk Reference Retraction Checker](/retraction-check/).
