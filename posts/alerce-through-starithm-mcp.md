---
title: "Ask your AI assistant what ALeRCE saw at a position"
date: "2026-12-08"
category: "Platform"
excerpt: "Starithm's MCP server now asks the ALeRCE broker for ZTF objects at any sky position and time, next to the gamma-ray, X-ray, neutrino and gravitational-wave events whose error regions cover that spot. Here is how to use it from Claude, ChatGPT or any MCP client, with GRB 261007A as the example."
slug: "alerce-through-starithm-mcp"
read_time: "3 min read"
authors: "Starithm Team"
---

[ALeRCE](https://alerce.online) classifies every ZTF alert and keeps each object's light curve and classifications. Starithm keeps the high-energy side: GCN notices and circulars, gravitational-wave sky maps, neutrino alerts. Put the two together and one question gets an answer that neither gives alone: *what was at this position at this time?*

Any AI assistant connected to the [Starithm MCP server](/blog/posts/starithm-mcp-server) can now ask it with one tool, `search_position`.

## One question, both sides

Give the tool a position and a time. It returns:

- **Events that cover the position:** GRBs, X-ray transients, neutrino alerts and FRBs whose error region reaches it in the window, nearest first, with how far inside their error circle it lies. Gravitational-wave events are checked against their sky maps.
- **Optical transients there:** candidates Starithm already stores, and the ZTF objects ALeRCE first saw in the window, asked live and credited to ALeRCE.

For example, ask your assistant:

> Use Starithm to check what was at RA 11.6142, Dec −17.6924 around 2026-10-07 06:00 UTC.

Starithm's answer, shortened:

```json
"covering_events": [
  { "name": "GRB 261007A", "instrument": "SVOM", "t0": "2026-10-07T05:39:49Z",
    "error_radius_deg": 0.00075, "inside_error": 0.61 },
  { "name": "01709321003", "instrument": "Einstein Probe WXT", "t0": "2026-10-07T06:47:00Z",
    "error_radius_deg": 0.052, "inside_error": 0.27 }
],
"alerce": {
  "objects": [
    { "oid": "ZTF26abzxgsr", "separation_arcsec": 0.2, "first_mjd": 61320.2514,
      "n_detections": 3, "url": "https://alerce.online/object/ZTF26abzxgsr" }
  ],
  "credit": "ALeRCE (Förster et al. 2021, AJ 161, 242), https://alerce.online"
}
```

ZTF26abzxgsr was first detected at 06:02 UTC, 22 minutes after the SVOM trigger and 1.6″ from the burst's best position: the optical afterglow of GRB 261007A. The answer also shows an Einstein Probe X-ray detection 51″ away, inside its 3′ error circle, which Starithm had not linked to the burst.

## Three tools that use ALeRCE

| Tool | What ALeRCE adds |
|---|---|
| `search_position` | ZTF objects first seen in your time window at any position, even one Starithm has no event for |
| `get_counterparts` | For a Starithm event: optical candidates from ALeRCE, Lasair, TNS and BOOM, each with its separation, time after the trigger and ALeRCE's class |
| `get_light_curve` | For a supernova or other optical transient: its ZTF detections and non-detections, through ALeRCE |

## Reading ALeRCE's classes

Each object carries the top class of each ALeRCE classifier, with its probability. The light-curve classifier needs several detections; before that, only the stamp classifier has run, and it judges one image cutout. It has no class for a GRB afterglow, so a real afterglow can come back as "bogus", as ZTF26abzxgsr did (0.83). Read the class together with the timing and the circulars. Starithm's `search_position` answer says this too, so an assistant reads it the same way.

## Limits, and being a good neighbour

- **Sky and time:** ZTF covers the sky north of about −31° declination, from March 2018.
- **Radius:** 10″ around a bare position, or your own uncertainty up to 1°.
- **Polite by design:** ALeRCE's answers are cached (an hour while the window reaches the present, 30 days for the past), requests to ALeRCE are spaced out, and each account has a search limit. Stored results always come back in full.
- **Coincidence, not association:** a ZTF object inside an error circle is a candidate. The event's circulars say what observers concluded.

## Coming from ALeRCE?

If you are looking at an object in ALeRCE's explorer and want to know whether a GRB, neutrino or gravitational-wave event covered it, open:

`https://starithm.ai/novatrace/position?ra=<RA>&dec=<Dec>&t=<first detection, ISO time>`

The page lists the events whose error regions reach that position in the two weeks before the detection, with no sign-in.

## Try it

Connect your assistant to `https://mcp.starithm.ai/mcp` ([setup](/blog/posts/starithm-mcp-server)) and ask, for example:

> Which ZTF objects did ALeRCE see inside the error circle of GRB 261007A, and when were they first detected?

> I have a transient at RA 150.10, Dec 2.21, first seen 2026-11-29. Did any gamma-ray, neutrino or gravitational-wave event cover it in the two weeks before?

Everything is free with a Starithm account. If an answer looks wrong, tell your assistant to send it to Starithm: the `send_feedback` tool passes it straight to us.

*ZTF data via the ALeRCE broker: Förster et al. 2021, AJ 161, 242. Transient Name Server (IAU).*
