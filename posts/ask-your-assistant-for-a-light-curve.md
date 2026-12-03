---
title: "Ask your AI assistant for a supernova's light curve"
date: "2026-12-03"
category: "Platform"
excerpt: "Starithm now stores optical light curves for supernovae and other optical transients, from ATLAS forced photometry, ZTF, Rubin and TNS, and its MCP server hands the points to your AI assistant. We asked Claude and ChatGPT about SN 2026ahvu, a nearby Type Ia in NGC 1433. Both found the record and drew the curve, and Claude pointed out what our record was still missing, which we are now fixing."
slug: "ask-your-assistant-for-a-light-curve"
read_time: "3 min read"
authors: "Starithm Team"
---

SN 2026ahvu is a Type Ia supernova in the barred spiral galaxy NGC 1433, at a redshift of just 0.0036. ATLAS discovered it on 2 November at magnitude 17.1. Three weeks later it peaked near magnitude 12.3, bright enough for a small telescope, and it is now fading.

Until this week, Starithm knew its name and the one ATel about it, and nothing else. Now its record carries its position, discovery details and light curve, and any AI assistant connected to the [Starithm MCP server](/blog/posts/starithm-mcp-server) can ask for the points with the new `get_light_curve` tool.

## A light curve in a terminal

We asked Claude Code, connected to Starithm, for the light curve of SN 2026ahvu. It fetched ATLAS forced photometry in the c and o bands and the discovery photometry reported to TNS, then drew it as text, right in the terminal:

![Claude Code drawing SN 2026ahvu's light curve as text from Starithm's get_light_curve tool: a month of upper limits near magnitude 20, the discovery on 2 November, a rise of five magnitudes, a flat peak near 12.3 and the start of the decline](/blog-assets/ask-your-assistant-for-a-light-curve/1-claude-text-light-curve.png)

Everything a researcher looks for first is there: a month of non-detections down to about magnitude 20 before discovery, the jump on 2 November, a rise of five magnitudes in about ten days, a flat top near 12.3 around 22 November, and the start of the decline.

## The same data in ChatGPT

The MCP server works with any assistant that speaks MCP. ChatGPT found the record and plotted the ATLAS o-band points itself:

![ChatGPT summarising SN 2026ahvu from Starithm and plotting the ATLAS o-band light curve](/blog-assets/ask-your-assistant-for-a-light-curve/2-chatgpt-chart.png)

Its chart has two quirks of its own: the magnitude axis is not flipped, so the peak appears as a dip, and the days are spaced evenly whatever their values. The numbers underneath are the same.

## Where the points come from

`get_light_curve` returns every light curve Starithm stores for an event, each with the credit its source asks for:

| Source | What it adds |
|---|---|
| ATLAS forced photometry | Brightness at the supernova's position on every night ATLAS observed it, north and south |
| TNS | The photometry the discoverers and classifiers reported, plus the host galaxy and classification spectra |
| ZTF, via ALeRCE | ZTF detections and non-detections for northern objects |
| Rubin/LSST, via Fink | Rubin difference-image photometry for southern objects |

Long curves come back binned to one point per night and capped in size, so an assistant can plot or fit them directly. Detections and upper limits come back separately.

## What it told us we were missing

We also asked Claude to summarise everything Starithm holds on the supernova:

![Claude Code summarising Starithm's record of SN 2026ahvu and listing what the record is missing](/blog-assets/ask-your-assistant-for-a-light-curve/3-claude-record-summary.png)

It separated what the record says from its own arithmetic. It estimated the peak absolute magnitude, found it fainter than a typical Type Ia, and called that "worth checking, not a conclusion". It also listed what Starithm did not have, and it was right about each of these:

1. **The ATel's radio limit was cut off.** ATel 18151 reports a MeerKAT upper limit of "<0.22 mJy". Our ATel reader took the "<" for the start of an HTML tag and dropped the number, so nothing was extracted from it. New ATels now keep it.
2. **The TNS classification does not reach assistants yet.** Starithm stores it (SN Ia), but the lookup behind the MCP server leaves it out. A fix is on its way.
3. **The ATLAS error bars on binned nights are too small.** In an earlier session an assistant pointed out that a night's average carried errors of a thousandth of a magnitude, smaller than the real uncertainty. We are changing each night's error to the largest of the error of the mean, the scatter between that night's exposures, and a floor of 0.02 mag.

## Still in progress

Light curves are new, and we are still enriching these records and fixing what readers and assistants find. Next on the list: the TNS classification and the spectra in every supernova record, AI summaries for supernovae that came in through an ATel, and more light-curve sources. If an assistant, or you, spots something wrong in a Starithm record, tell us: that is how the three problems above were found.

This is the kind of reading we want: an assistant that looks at the data closely enough to question it, and a record that is open enough to be corrected.

## Try it

Connect your assistant to `https://mcp.starithm.ai/mcp` ([setup](/blog/posts/starithm-mcp-server)) and ask, for example:

> Get the light curve of SN 2026ahvu from Starithm and tell me when it peaked in each band.

Light curves cover supernovae and other optical transients with a TNS name, and Swift-XRT X-ray light curves of gamma-ray bursts. Everything is free with a Starithm account.

*ATLAS forced photometry: Tonry et al. 2018, Smith et al. 2020, Shingles et al. 2021. ZTF via ALeRCE: Förster et al. 2021. Rubin via Fink: Möller et al. 2021. Transient Name Server (IAU).*
