---
title: "From GCN Circulars to a paper figure: GRB 261007A with two MCP servers"
date: "2026-12-10"
category: "Platform"
excerpt: "One request to an AI assistant connected to Starithm's MCP server and the open-source Starithm Toolkit: get GRB 261007A's optical photometry from the Circulars, correct it for Galactic extinction, fit a physical afterglow model and make a figure. Five minutes later: a fit, a figure, every number cited, and a list of what the data can't constrain."
slug: "grb-261007a-from-circulars-to-a-figure"
read_time: "6 min read"
authors: "Starithm Team"
---

GRB 261007A was reported in 28 GCN Circulars by more than a dozen teams. Turning those into one light curve normally means an afternoon of reading: who observed when, in which band, from which trigger they counted, and which numbers are limits.

We gave that job to an AI assistant with exactly two tools connected and nothing else:

- the **[Starithm MCP server](/blog/posts/starithm-mcp-server)**, which serves the event record: every Circular, every extracted value with the sentence it came from;
- the **[Starithm Toolkit](https://github.com/Starithm/starithm-toolkit)**, our new open-source analysis package, running on the same machine: extinction, decay fits, physical afterglow models and plots.

It had no web access and could not run its own code. This was the whole request:

> I'm writing about GRB 261007A. Get the optical photometry reported in GCN Circulars, correct it for Galactic extinction, fit the afterglow with a physical model, and make a figure I could put in a paper. For every number you report, tell me which Circular it came from, and be clear about what the data can't constrain.

## Five minutes later

The assistant asked Starithm for a briefing on the burst and for every reported magnitude with its quote, then read 18 of the Circulars itself to check the values it would use. It looked up the Milky Way dust along the line of sight, E(B−V) = 0.0206, and handed 23 points from 13 Circulars to the toolkit. The toolkit corrected them for extinction, fitted an empirical broken power law, and fitted a physical forward-shock model with [afterglowpy](https://github.com/geoffryan/afterglowpy) (Ryan et al. 2020), with emcee posteriors.

![GRB 261007A optical afterglow in g, R, r, i, z and J from 13 GCN Circulars, corrected for Galactic extinction, with an afterglowpy top-hat jet fit: a decay that steepens after about nine hours](/blog-assets/grb-261007a-from-circulars-to-a-figure/1-afterglow-fit.png)

What it reported, each value with its source:

| Result | Value | From |
|---|---|---|
| Decay before / after the break | α₁ = 0.84, α₂ = 1.47, break at ~9 h | the fit; SVOM/VT reported ~1.4 over 7.6–15.7 h (GCN 45851) |
| Electron index | p = 2.07 ± 0.02 | afterglowpy posterior |
| Jet half-opening angle | θc ≈ 0.067 rad (3.9°), *if* the break is a jet break | afterglowpy posterior |
| Collimation-corrected γ-ray energy | ≈ (1.5–4.1) × 10⁵¹ erg | θc with Konus-Wind's E_γ,iso (GCN 45923) |
| Fit quality | χ²/dof = 27.6 / 18 = 1.53 | |

## What the data can't constrain

This was the part we most wanted to see, and the assistant was specific:

- **Energy, density and microphysics are degenerate.** With optical data alone and no cooling break, two quite different densities (~2 and ~18 cm⁻³) give practically the same light curve. The kinetic energy depends on the fixed ε_e = 0.1.
- **Host-galaxy dust is not modelled.** At z = 2.101 the g band samples the rest-frame UV, so any host extinction is absorbed into p: read p = 2.07 ± 0.02 as an upper bound with a statistical-only error.
- **The 9-hour break may not be a jet break.** The data end at 23.7 h, with a gap between 1.9 and 7.4 h; the end of energy injection or a structured jet would fit too.
- **Calibrations differ.** The Circulars calibrate against Pan-STARRS, Legacy Survey, ATLAS-RefCat2, Gaia and USNO-B1, and the fit uses no per-telescope offsets.

Its suggested next step: add the Swift-XRT and Einstein Probe X-ray data, which would break the degeneracies.

## Where the record did the work

Two things in this burst trip up anyone assembling a light curve by hand, and Starithm now handles both before the assistant sees the data.

**One clock.** The Circulars count "time since trigger" from three different triggers: Fermi GBM and SVOM/GRM at 05:39:49 UT, SVOM/ECLAIRs 133 s later, and Einstein Probe more than an hour later. Starithm reads each trigger time from the Circular that announced it and places every observation on the record's own T0. The VLT point that its Circular put "1.21 hr after the SVOM trigger" arrived at 4,490 s, already moved, with the trigger it was counted from named beside it.

**Limits that aren't limits.** MASTER reported upper limits of 20.6–21.4 mag in the first half hour, while ZTF, KAIT and others measured the afterglow at 15–17 mag. Those were the depths of frames centred well away from the burst. Starithm now marks a limit that a detection at a comparable time contradicts, and flagged 29 of MASTER's limits that way; the assistant set them aside and told the reader not to cite them as constraints.

## What it still fixed by hand

For seven telescopes Starithm still stores when the observation started rather than its middle: some report a stack of exposures, and TRT states a median time that we don't yet use. The assistant noticed, re-derived each mid-time from the Circular's text and recorded every decision in the table it saved. It also caught that one Circular's MJD column contradicts its own time-since-trigger column. Extracting stated mid-times is the next fix on our side.

## Checked against a published study

GRB 261007A is too recent to have a paper, so we gave the same request, word for word, about a burst that does: GRB 220101A at z = 4.618, modelled by Roychowdhury, Kangas, Fruchter et al. ([arXiv:2602.04660](https://arxiv.org/abs/2602.04660)) with the same afterglowpy code and much more data: Swift-XRT, Chandra, HST, VLA and ALMA. The assistant had only what was in the Circulars.

![GRB 220101A optical afterglow in I, i, z and J from GCN Circulars, corrected for Galactic extinction, with an afterglowpy fit: a single power-law decay from 0.6 to 6.7 days](/blog-assets/grb-261007a-from-circulars-to-a-figure/2-grb220101a-fit.png)

| | Assistant, from the Circulars | Published study |
|---|---|---|
| Bands used | i, z, J only: Lyman-α at ~6830 Å suppresses everything bluer | redward of Lyman-α only, for the same reason |
| Optical decay before any break | α = 1.205 ± 0.023 | α = 1.21 ± 0.04 |
| Jet break | none between 0.6 and 6.7 d, "any jet break must come later" | at ~8.6 d, with HST and Chandra |
| Electron index p | 2.27, flagged as biased by host absorption | 2.02–2.16 across their afterglowpy fits |
| Jet angle, energy, density | not constrained; named the Swift-XRT, ALMA and VLA Circulars that would break the degeneracy | constrained with X-ray and radio |

The decay index agrees to within its error, it made the same Lyman-α cut the authors made, and where the Circulars stop short of the jet break it said so instead of inventing one. It also set aside the I-band points calibrated against USNO-B, one of which sat 1.2 mag brighter than a Liverpool Telescope point taken hours earlier.

## Try it

Connect your assistant to `https://mcp.starithm.ai/mcp` ([setup](/blog/posts/starithm-mcp-server)), then install the toolkit:

```bash
pip install 'starithm-toolkit[all]'
```

and add it to your MCP client, for example Claude Desktop's `claude_desktop_config.json`:

```json
{ "mcpServers": { "starithm-toolkit": { "command": "starithm-toolkit-mcp" } } }
```

The toolkit is BSD-3 licensed, runs entirely on your machine (your own files never leave it), and is archived on Zenodo: [10.5281/zenodo.25035040](https://doi.org/10.5281/zenodo.25035040). Starithm's values are extracted from Circulars by a language model and checked against their quoted sentence; treat them as leads to verify, and cite the original Circulars. Everything here is free with a Starithm account.

*afterglowpy: Ryan et al. 2020, ApJ 896, 166. emcee: Foreman-Mackey et al. 2013. Dust: Schlafly & Finkbeiner 2011 via IRSA DUST.*
