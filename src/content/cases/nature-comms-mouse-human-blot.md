---
title: "Mouse Cells and Human Cells Shared the Exact Same Western Blot (Nature Communications)"
shortTitle: "Mouse Cells & Human Cells: Same Vinculin Western Blot"
subtitle: "Figure 1g (mouse CT26 cells), Figure 2e (human SW620 cells), and Figure 5a displayed the identical Vinculin (124 kDa) loading-control membrane (Pearson r = 0.989) across 218+ citations."
journal: "Nature Communications"
year: 2020
retractionDate: "October 20, 2025"
citations: "218+ citations"
doi: "10.1038/s41467-020-15795-8"
retractionDoi: "10.1038/s41467-025-65107-1"
category: "Figure Forensics"
defectType: "CROSS-SPECIES REUSE"
keyMetric: "r = 0.989 match"
videoNumber: "Video 18"
toolSlug: "/figure-check/"
toolLabel: "Test Overlay & Pearson r Locally"
summary: "Sliding Figure 2e (human SW620 colon cancer cells) directly over Figure 1g (mouse CT26 cells) locks every Vinculin band edge and vertical membrane streak at Pearson r = 0.989."
featured: true
publishDate: "2026-12-29"
---

## What Happened

In this high-impact *Nature Communications* study (`DOI: 10.1038/s41467-020-15795-8`, CC BY 4.0), Figure 1g presented protein expression in **mouse colorectal cancer cells (`CT26`)**, while Figure 2e presented separate experiments in **human colorectal cancer cells (`SW620`)**.

When the `Vinculin (124 kDa)` loading-control strip from Figure 2e is aligned over the `Vinculin` strip in Figure 1g, both band morphology and subtle vertical background streaks match pixel-for-pixel (**Pearson correlation `r = 0.989`**). The same membrane strip also appeared a third time in Figure 5a (`SW620` shRNA knockdown).

## Official Editorial Finding

Before editorial action, the paper accumulated **218 citations on Europe PMC** (`224` on Crossref, `250` on OpenAlex). On **October 20, 2025**, *Nature Communications* formally retracted the study (`DOI: 10.1038/s41467-025-65107-1`), documenting inaccurate image labeling and duplicated blot panels across multiple figures.

## How to Catch Accidental Loading-Control Swaps Before Submission

1. **Run a local multi-panel overlay audit:** Open Tab 2 (`Panel Flip & Overlap Comparator`) in the [Benchproof Figure & Gel Pre-Submission Inspector](/figure-check/) to compare loading controls (`GAPDH`, `Vinculin`, `beta-actin`) across separate figures with split-wipe and Amplified Difference readouts (100% browser-side, zero uploads).
2. **Audit your manuscript bibliography for retractions:** Paste your reference list into the [Bulk Reference Retraction Checker](/retraction-check/) so high-citation 2025 and 2026 retractions never slip into your draft.
