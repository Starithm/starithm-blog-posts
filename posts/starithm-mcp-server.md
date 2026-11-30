---
title: "Ask your AI assistant about any transient: the Starithm MCP server"
date: "2026-11-30"
category: "Platform"
excerpt: "Starithm now has an MCP server at mcp.starithm.ai. Connect Claude or any MCP client, sign in with a free Starithm account, and your assistant can look up gamma-ray bursts, gravitational-wave, neutrino and X-ray events, read GCN Circulars and ATels, and pull extracted values, each one with the sentence it came from."
slug: "starithm-mcp-server"
read_time: "4 min read"
authors: "Starithm Team"
---

AI assistants are good at reasoning and bad at knowing what happened in the sky last night. Ask one for the redshift of a burst and it will often answer from memory, or not at all. The **Starithm MCP server** gives your assistant the record instead: every event Starithm tracks, the GCN Circulars and ATels about it, and the values extracted from them.

**Address:** `https://mcp.starithm.ai/mcp`

MCP, the Model Context Protocol, is the open standard AI assistants use to call outside tools. Add the address once and your assistant can use Starithm whenever a question needs it.

## Connect in a minute

You need a free Starithm account; the server asks you to sign in the first time.

- **Claude Code:** run `claude mcp add --transport http starithm https://mcp.starithm.ai/mcp`, then type `/mcp`, choose **starithm** and **Authenticate**. A browser opens on the Starithm sign-in.
- **Claude (desktop or claude.ai):** Settings → Connectors → Add custom connector, paste the address, then sign in.
- **Other assistants:** any MCP client that supports Streamable HTTP and sign-in (OAuth).

## What your assistant can do with it

| Tool | What it gives back |
|---|---|
| `find_events` | Events by name (GRB 221009A, S190425z, EP…, a trigger number) or by kind, instrument, date range and sky position |
| `get_event` | One event: best position and where it came from, linked events, notices, circulars, the chosen redshift with its source |
| `get_event_values` | Values extracted from the event's circulars and ATels (magnitudes and limits, fluxes, durations, fluences, redshifts), plus Fermi GBM catalogue values |
| `get_circular` | The text of a GCN Circular or ATel |
| `search_circulars` | Search circulars by meaning, e.g. "red near-infrared excess after a short burst" |
| `get_counterparts` | Optical candidates (Lasair, TNS, BOOM), catalogued sources in the error region, Swift-XRT light curves, and the GraceDB entry for gravitational-wave events |

A short guide comes with the server, telling the assistant how to read the data: names and aliases, error radii, preliminary circulars, limits versus detections, and what is and is not measured.

## Every value shows where it came from

We asked Claude, connected only to Starithm, what redshift was reported for GRB 221009A. It answered:

- **z = 0.151** from VLT/X-shooter absorption lines in [GCN 32648](https://gcn.nasa.gov/circulars/32648), confirmed from the host galaxy's emission lines in [GCN 32765](https://gcn.nasa.gov/circulars/32765);
- **z = 0.1505** from GTC's Ca II H & K lines in [GCN 32686](https://gcn.nasa.gov/circulars/32686);
- and it noted that [GCN 32651](https://gcn.nasa.gov/circulars/32651) only *uses* z = 0.151 in an X-ray fit rather than measuring it.

That last point is possible because each extracted value arrives with the **exact sentence it was read from**, a link to its circular, and an accuracy note. For redshift, T90 and fluence the note gives our measured agreement with independent catalogues (see [How accurate is Starithm? Part 2](/blog/posts/how-accurate-is-starithm-extraction-part-2)); for everything else it says plainly that accuracy is not yet measured. Your assistant, and you, can check any number against its source.

## What it is not

- **Read-only.** It looks things up; it does not change anything or send alerts.
- **Not a bulk download.** It answers questions about events, not exports of the whole archive. Bulk download waits until we have measured what the extraction misses.
- **No AI writing on our side.** Event summaries are shown only where already stored and are labelled as AI-written; the server does not generate new text.

It is free, with daily limits per account that are generous for research use.

## Tell us what you ask it

The server is new, and the questions researchers ask it will decide what we build next: more tools, more catalogues, better coverage. Write to [hello@starithm.ai](mailto:hello@starithm.ai) with what worked, what didn't, and what you wished it could answer.
