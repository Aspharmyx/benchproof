---
title: "Cloned Flow Cytometry (FACS) Plots Reporting 8.37% vs 7.96% (Scientific Reports)"
shortTitle: "Cloned FACS Plots: Same Cells, 8.37% vs 7.96% Apoptotic Rate"
subtitle: "Two treatment groups in Figure 3D shared the exact same cell scatter cloud (r = 0.976 core, r = 0.945 full panel) while printed Q2-4 apoptosis percentages differed by 0.41%."
journal: "Scientific Reports"
year: 2021
retractionDate: "September 9, 2026"
citations: "Retracted Sep 2026"
doi: "10.1038/s41598-021-98916-7"
retractionDoi: "10.1038/s41598-026-69704-y"
category: "Figure Forensics"
defectType: "CLONED FACS PLOT"
keyMetric: "r = 0.976 cloud match"
videoNumber: "Video 22"
toolSlug: "/figure-check/"
toolLabel: "Compare Two FACS Plots Locally"
summary: "Overlaying ox-LDL+Myr and ox-LDL+Myr+pcDNA in Figure 3D locks the dense cell core and stray outliers at r = 0.976 while upper quadrants stay identical (0.11% and 0.09%) and sparse Q2-4 tail dots shift by 0.41%."
featured: true
publishDate: "2027-01-02"
---

## What Happened

In Figure 3D of Bai et al. (*Scientific Reports*, 2021, `DOI: 10.1038/s41598-021-98916-7`, CC BY 4.0), two flow cytometry (FACS) panels represented separate experimental groups:

- **Panel A (`ox-LDL + Myr`):** `Q2-4: 8.37%`, `Q2-3: 91.43%`, `Q2-1: 0.11%`, `Q2-2: 0.09%`
- **Panel B (`ox-LDL + Myr + pcDNA`):** `Q2-4: 7.96%`, `Q2-3: 91.83%`, `Q2-1: 0.11%`, `Q2-2: 0.09%`

At a glance, two different apoptosis numbers (`8.37%` vs. `7.96%`) look like independent samples. However, overlaying Panel B onto Panel A reveals that the dense lower-left scatter cloud and stray individual outlier events lock pixel-for-pixel (**Pearson `r = 0.976` across the scatter interior; `r = 0.945` full-panel luminance in Benchproof Figure Inspector**). Sub-pixel measurement confirms the printed quadrant cross stayed stationary (within `0.02 px`) while a small set of sparse dots in the `Q2-4` tail (`~0.41%` of events) disappeared between exports, keeping `Q2-1` (`0.11%`) and `Q2-2` (`0.09%`) unchanged.

## Official Editorial Finding

On **September 9, 2026**, *Scientific Reports* formally retracted the article (`DOI: 10.1038/s41598-026-69704-y`), reporting highly similar flow cytometry plots across Figures 3D, 5D, and 6G alongside an eight-lane Western blot presented for a seven-group experiment in Figure 7. The retraction notice records verbatim that the authors blamed duplicated FCS files and stated:

> "The Authors do not agree with this retraction."

## How to Verify Flow Cytometry Panels Before Submission

1. **Test panel pairs locally with Amplified Difference:** Upload exported FACS PNGs into Tab 2 of the [Benchproof Figure & Gel Pre-Submission Inspector](/figure-check/). Accidental FCS file reuse lights up immediately with near-zero difference across dense cores and outlier events.
2. **Preserve raw FCS + gating workspace exports:** Keep raw `.fcs` files and FlowJo/FCS Express workspace timestamps organized per treatment group so co-authors never overwrite or mislabel exported plots during figure assembly.
