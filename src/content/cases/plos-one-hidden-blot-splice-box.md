---
title: "Hidden Western Blot Splice Box Revealed by Contrast Levels (PLOS ONE, 67 Citations)"
shortTitle: "This 'Clean' Western Blot Hid a Splice Box"
subtitle: "Adjusting linear contrast levels (205 to 230) on Figure 2B exposed a pasted rectangle around CA IX lane 2 sitting on top of the CA II membrane."
journal: "PLOS ONE"
year: 2018
retractionDate: "June 18, 2025"
citations: "67 citations"
doi: "10.1371/journal.pone.0207417"
retractionDoi: "10.1371/journal.pone.0326621"
category: "Figure Forensics"
defectType: "SPLICE BOX"
keyMetric: "Levels 205-230"
videoNumber: "Video 17"
toolSlug: "/figure-check/"
toolLabel: "Slide the Live Contrast Beam on This Blot"
summary: "At default brightness Figure 2B looked clean, yet stretching levels 205 to 230 exposed a sharp rectangular splice box around CA IX lane 2 over the matching CA II membrane."
featured: true
publishDate: "2026-12-28"
inlineWidget: "blot-splice-scanner"
---

## What Happened

In Mboge et al. (*PLOS ONE*, 2018), Figure 2B presented Western blot panels for `CA IX`, `CA II`, `CA XII`, and `GAPDH` across `MCF 10A` and `T47D` breast cancer cells. At default publication brightness, the background around the `CA IX` lane 2 band appeared uniform white/gray.

When linear levels are stretched across the faint membrane background range (`205 to 230` mapped to `0 to 255`), a razor-sharp rectangular boundary appears directly around the `CA IX` lane 2 band, while the surrounding right-half blank membrane matches the `CA II` panel directly underneath it.

## Official Editorial Finding

After accumulating 67 Google Scholar citations (46 tracked on PLOS Dimensions), *PLOS ONE* formally retracted the article on **June 18, 2025** (`DOI: 10.1371/journal.pone.0326621`), noting verbatim:

> "When levels are adjusted to visualize background, there appear to be regions around the bands in lanes 2-3 in the CA IX panel in Fig 2A that do not appear to match the overall background of the panel. The CA IX and CA II panels in Fig 2B appear similar to each other but the CA IX panel appears to have a region around the band in lane 2 that does not appear to match the overall background of the panel."

## How to Catch This Before You Cite or Submit

1. **Test this exact CC BY 4.0 figure interactively:** Open the free browser-side [Benchproof Figure & Gel Pre-Submission Inspector](/figure-check/), which comes pre-loaded with Figure 2B so you can drag the cyan contrast beam (`LEVELS: 205-230`) locally in your browser.
2. **Audit your own manuscript figures before submission:** Always retain uncropped raw blot captures and run a quick local contrast sweep before uploading to a journal that runs automated image screening.
3. **Catch retracted citations while searching literature:** Install the free [PubPeer browser extension](https://pubpeer.com/extensions) for inline PubMed and Google Scholar warnings, and scan your final bibliography in our [Bulk Reference Retraction Checker](/retraction-check/).
