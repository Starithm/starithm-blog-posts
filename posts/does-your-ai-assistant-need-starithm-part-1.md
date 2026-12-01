---
title: "Does your AI assistant need Starithm? Part 1: testing it against GCN's archive and web search"
date: "2026-12-01"
category: "Platform"
excerpt: "AI assistants can read GCN Circulars themselves, so we tested whether Starithm's MCP server adds anything. On facts about one burst, it ties an assistant reading GCN's archive. On questions across bursts, after two fixes the test exposed, it found 64 of 64 catalogue-checked bursts in 1.9 minutes, against 36 of 64 from the Circulars alone and 63 of 64 in 9.4 minutes from web search."
slug: "does-your-ai-assistant-need-starithm-part-1"
read_time: "6 min read"
authors: "Starithm Team"
---

AI assistants can now read GCN Circulars themselves. Give one the archive, or a web search tool, and it will find the redshift of a burst without our help. So we asked a blunt question about the [Starithm MCP server](/blog/posts/starithm-mcp-server): **does an assistant actually do better with it?**

This is Part 1. It covers gamma-ray bursts from 2024 to 2026, where our record is complete. More parts will follow with other questions, other event types and older bursts.

## How we tested

Each question was put to a fresh Claude session (Sonnet), with no memory of our project. Each session had exactly one way to find the answer:

- **Raw Circulars:** the GCN Circulars themselves, as text files from [GCN's own archive](https://gcn.nasa.gov/circulars), with tools to search and read them.
- **Starithm:** only the Starithm MCP server.
- **Web search:** web search and page fetching, with starithm.ai blocked. We added this side for the last round.

Answer keys come from outside Starithm wherever possible:
- the [Fermi GBM burst catalogue](https://heasarc.gsfc.nasa.gov/W3Browse/fermi/fermigbrst.html);
- the [Swift GRB table](https://swift.gsfc.nasa.gov/archive/grb_table/);
- the instrument teams' own Circulars, such as Konus-Wind's E_iso.

We scored whether each answer was right, whether it cited the right source, and how much it cost in model usage and time.

We kept to bursts from 2024 on for a reason. Our backfill of older Circulars is not complete, and testing on bursts where we hold less than GCN does would not be a fair comparison.

## Facts about one burst: a tie

For 8 bursts from 2024 to 2026 we asked three questions each:
- the redshift, and which Circular first reported it;
- the Fermi GBM T90;
- the E_iso Konus-Wind reported.

The raw side was given all of GCN's Circulars from the week of each burst, between 45 and 163, and had to find the right ones itself.

| | Correct | Right source | Cost |
|---|---|---|---|
| Raw Circulars | 24/24 | 15/15 | $1.28 |
| Starithm | 24/24 | 15/15 | $0.98 |

**Neither side gave a wrong value or source.** A current model reading GCN's Circulars is as accurate as Starithm on facts stated plainly in them. Starithm was about a quarter cheaper. That is useful, but it is not a reason on its own to add a tool.

## Questions across bursts: where it gets interesting

Questions like "which 2025 bursts have a redshift above 3?" need many bursts at once. For those, the raw side got all 4,660 Circulars from 2025.

**Redshift questions** came first: z ≥ 3, z ≤ 0.5, redshifts measured with the VLT, redshifts measured with the GTC. Both sides found every burst in the Swift table's key, 25 of 25. Redshifts are written in Circular subject lines ("VLT/X-shooter redshift z = 4.73"), so searching the text finds them cheaply.

Our first version cost three times as much: $3.88 against $1.26. Our query tool could not filter by telescope, so the assistant opened about 130 events one by one. We added that filter. After the change, Starithm finished in 2.8 minutes against raw's 3.6, at $1.71 against $1.26. Plain redshift thresholds stay a little cheaper by searching the text.

**Then we asked about values that live in Circular bodies and catalogues, not subject lines:**
- short GRBs, with a GBM T90 under 2 s;
- long GRBs, with a Swift BAT T90 over 100 s;
- very bright GRBs, with a GBM fluence above 10⁻⁴ erg/cm²;
- bursts with a Konus-Wind E_iso of 10⁵⁴ erg or more.

This round had the web search side too.

| 2025, 64 bursts in the keys | Found | Cost | Time |
|---|---|---|---|
| Raw Circulars | 36/64 | $1.29 | 3.2 min |
| Web search | 63/64 | $1.67 | 9.4 min |
| Starithm, first version | 58/64 | $2.34 | 3.9 min |
| **Starithm, after the fix** | **64/64** | **$1.04** | **1.9 min** |

Three things stand out.

**Circulars alone cannot stand in for a catalogue.** The raw side missed 27 of the 42 short bursts. Their durations are spread across GBM Circulars in many wordings, and some only appear in the catalogue.

**Web search is a real alternative.** The assistant found the Fermi GBM catalogue on HEASARC and queried it itself, which is exactly what a researcher would do. It got 63 of 64, but took 9.4 minutes, about five times as long as Starithm.

**Our first version lost on some questions, and the data was not the reason.** Every value it missed was already in our record; the tool could not ask for it:
- It kept one T90 per burst and preferred GBM's, so it missed 3 bursts whose Swift BAT T90 was over 100 s but whose GBM T90 was shorter. Instruments measure durations in different energy bands, and the question asked for BAT's.
- It had no fluence filter. The assistant checked 26 bursts one at a time and found 1 of the 4.
- It could not ask which team reported an E_iso, so that question cost five times as much as searching the text.

The fix lets the assistant ask for any stored value, named by who reported it: "Fermi GBM fluence above 10⁻⁴", "Swift BAT T90 over 100 s", "Konus-Wind E_iso". A new tool, `list_values`, lists one quantity across bursts, sorted, with the source and quote for each. After that change, each of the four questions took a single tool call. Starithm found all 64 bursts, at $1.04 and in 1.9 minutes, the least of all three sides on both.

One question still favours raw text: Konus-Wind names itself in its subject lines, so searching the text answered the E_iso question for $0.13, against Starithm's $0.53.

## What testing found along the way

Asking real questions found real problems, all fixed the same day:
- **The `find_events` and `query_events` tools failed** whenever a question filtered by event type.
- **An email alert for "bursts with an optical counterpart" could never fire.** It checked a flag nothing set.
- **Redshifts were read from sentences that were not about redshift.** The worst was GRB 250430A, shown at z = 9.6 from a Galactic absorption figure; its redshift is 0.767. Six other bursts had similar values, now removed.
- **A wrong peak energy:** listing every peak energy on record turned up a 6.7 GeV value for GRB 260618B. We're checking it.

That's the case for testing in public: each question that went wrong pointed to something worth fixing.

## Limits

This is a small test, and we'd rather say so than overstate it:
- **Small samples:** 8 single bursts, 8 questions across bursts, and one run of each question in the final round. Model behaviour varies from run to run.
- **One model:** Claude Sonnet. Other assistants may search differently.
- **Partly our own source:** Starithm's T90 and fluence values come from the same Fermi GBM catalogue as the answer key, so on those questions we measure whether the right value is easy to reach, not whether we read it correctly. Our [accuracy posts](/blog/posts/how-accurate-is-starithm-extraction-part-2) cover that.
- **Known bursts:** for famous bursts, a model may partly answer from memory.
- **Recent bursts only:** 2024 to 2026, where our coverage matches GCN's.

## What's next

Part 2 will test the questions where we expect the gap to be largest:
- error regions;
- which instruments detected a burst;
- counts across years;
- events other than gamma-ray bursts.

It will repeat each run so the numbers carry less luck. Later parts will cover older bursts as our backfill completes.

You can run the same comparison yourself: connect `https://mcp.starithm.ai/mcp` to your assistant ([setup takes a minute](/blog/posts/starithm-mcp-server)) and ask it what you'd ask a colleague. If it gets something wrong, tell us at hello@starithm.ai. Every error you send us is one we can fix.
