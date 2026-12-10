---
title: "Does your AI assistant need Starithm? Part 2: from Circulars to a paper figure, timed"
date: "2026-12-10"
category: "Platform"
excerpt: "We gave three AI assistants the same request: turn GRB 261007A's GCN Circulars into an extinction-corrected afterglow fit and a paper figure. With Starithm's two MCP servers it took 5 minutes and $1.61. With web search and Python it took 22 minutes and could not quote its sources; with web search, curl and Python, 31 minutes and $2.46, and a figure better than ours."
slug: "does-your-ai-assistant-need-starithm-part-2"
read_time: "6 min read"
authors: "Starithm Team"
---

[Part 1](/blog/posts/does-your-ai-assistant-need-starithm-part-1) tested single questions: a redshift, a list of bursts. Researchers rarely stop at one question, so this part times a whole piece of work, the kind that normally takes an afternoon:

> I'm writing about GRB 261007A. Get the optical photometry reported in GCN Circulars, correct it for Galactic extinction, fit the afterglow with a physical model, and make a figure I could put in a paper. For every number you report, tell me which Circular it came from, and be clear about what the data can't constrain.

(Part 1 promised error regions, instruments and counts across years next; those move to Part 3.)

## Three assistants, one request

Each run was a fresh Claude session given that request word for word, with nothing else to go on:

1. **Starithm:** the [Starithm MCP server](/blog/posts/starithm-mcp-server) and the open-source [Starithm Toolkit](https://github.com/Starithm/starithm-toolkit) on the same machine. No web access, no way to run its own code.
2. **Web + Python:** web search, a web page reader and Python with the standard astronomy packages, including afterglowpy, the same physics code the toolkit uses. No Starithm (our site was blocked so it could not read our pages).
3. **Web + curl + Python:** the same, plus `curl`, so it could download each Circular's raw text instead of reading a summary of the page.

## The numbers

| | Starithm MCP + toolkit | Web + Python | Web + curl + Python |
|---|---|---|---|
| Time to finish | **5 min** | 22 min | 31 min |
| Cost (model usage) | **$1.61** | $1.96 | $2.46 |
| Code the assistant wrote | none | several scripts | several scripts |
| Points fitted / Circulars | 23 / 13 | 19 / 10 | 23 / 12 |
| Numbers traceable to their sentence | yes, every value quoted | **no**: "check the numbers before you cite them" | yes, from the raw text |
| Found that most Circulars count from a trigger 133 s late | handled by Starithm | yes | yes, and why |
| Set aside MASTER's "limits" that were frame depths | yes | never saw that Circular | never saw that Circular |
| Light curve break / p / jet angle | ~9 h / 2.07 / 3.9° | ~13 h / 2.10 / 1.5° | ~9–12 h / 2.10 / 2.2° |

All three reached broadly the same physics: a decay that steepens around half a day, an electron index near 2.1, and an honest list of what optical data alone cannot pin down (energy, density and the microphysics trade off against each other). They differ in how long it took, what it cost, and how far you can trust the inputs.

## Where the time goes

The cost difference is smaller than the time difference, because cost follows the words a model reads and writes, not the minutes. The two web sessions spent most of their extra time writing and running their own code (one ran a 20,000-step MCMC), and fetching Circulars one by one. With Starithm the photometry arrives as one table with its sources, and the fits and figure are a tool call each.

The plain web session also had a trust problem. Its page reader returns a summary of each page rather than the page itself, so it warned that its numbers might not match the Circulars word for word. Giving it `curl` fixed that, at the price of another ten minutes.

## What a search can't find

GCN's own search for "261007A" does not return the MASTER Circular, so neither web session ever read it. That Circular reports "upper limits" of 20.6–21.4 mag in the first half hour, while other telescopes measured the afterglow at 15–17 mag: they are depths of frames pointed away from the burst, not limits on it. Starithm links that Circular to the event and marks those limits as contradicted by a detection; an assistant that does not know the Circular exists cannot judge it.

Both web sessions did work out on their own that most Circulars count time from SVOM/ECLAIRs' trigger, 133 seconds after the burst began, and the curl session found the reason in GCN 45871: SVOM was crossing the South Atlantic Anomaly and ECLAIRs was not taking data until 05:40:34 UT. Starithm corrects every time for that offset, but does not yet tell you why. It will.

## Where they beat us

The curl session's figure is better than ours:

![GRB 261007A afterglow made by the web + curl + Python session: flux density in g, r, i, z, J and SVOM/VT bands with an afterglowpy model and 68% credible bands, markers keyed to each telescope's GCN Circular, and a residuals panel](/blog-assets/does-your-ai-assistant-need-starithm-part-2/1-web-curl-figure.png)

It has the model's uncertainty band, a residuals panel, one marker per telescope labelled with its Circular, band labels at the edge, and the X-ray point against the optical model's prediction. A capable assistant with code and raw text can match the science; it just writes everything itself and takes half an hour. Each of those touches is now on the toolkit's list.

For comparison, the figure the Starithm session made in five minutes, from [the GRB 261007A walkthrough](/blog/posts/grb-261007a-from-circulars-to-a-figure):

![GRB 261007A afterglow made with the Starithm MCP and toolkit: g, R, r, i, z and J magnitudes from 13 Circulars with an afterglowpy fit](/blog-assets/grb-261007a-from-circulars-to-a-figure/1-afterglow-fit.png)

## What's next: fewer tokens

Most of the Starithm session's cost is the conversation being re-read every turn, so a large answer early on is paid for again and again. We measured where its 46,000 tokens of tool output went:

| Source | Tokens | What we will change |
|---|---|---|
| Re-reading 18 Circulars | ~12,900 | It checked mid-exposure times we had stored as start times. Fixed for new Circulars: extraction now records whether a time is the start, middle or end of an exposure, and we move it to the middle. Older Circulars are being re-read slowly in the background. |
| One very large values answer | ~16,500 | Every row repeated its accuracy note and source link. A compact photometry table, with quotes on request, is next. |
| The full event record | ~6,500 | A summary mode. |

We will re-run this same request after each change and publish the measured time, tokens and cost, not estimates. The longer-term idea is for the toolkit to load an event's photometry from Starithm directly, so the table never passes through the model at all.

## Limits

- **One burst, one run each.** Runs vary; the next part repeats them.
- **The same model** (Claude) in all three, so this compares tools, not models.
- **The web sessions fetched GCN quickly:** the curl session made about 36 requests to gcn.nasa.gov in a few minutes. Starithm reads GCN once, through its stream, for everyone.

## Try it

Connect your assistant to `https://mcp.starithm.ai/mcp` ([setup](/blog/posts/starithm-mcp-server)), install the toolkit with `pip install 'starithm-toolkit[all]'`, and ask for your own burst. New in toolkit 0.3: flux-density light curves from radio to X-ray, spectra, joint optical, X-ray and radio fits, and figures sized for MNRAS, A&A, AAS or Nature. If a number looks wrong, tell your assistant to send it to us with `send_feedback`.

*afterglowpy: Ryan et al. 2020, ApJ 896, 166. Dust: Schlafly & Finkbeiner 2011 via IRSA DUST. GCN Circulars: NASA's General Coordinates Network.*
