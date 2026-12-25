---
title: "When the circulars disagree: nine cases from reading the GCN record"
date: "2026-12-26"
category: "Platform"
excerpt: "Turning tens of thousands of GCN Circulars into one record per event is the same problem product catalogues and earthquake catalogues face: many reports, written differently, corrected over time. Nine real cases we found, what caused each one, what we changed, and what is still open."
slug: "when-the-circulars-disagree"
read_time: "6 min read"
authors: "Starithm Team"
---

A gamma-ray burst can collect dozens of GCN Circulars over a few days. Different teams write them in their own words, and later ones often correct, refine or contradict earlier ones. Starithm reads about 40,000 of them and builds one record per event: a position, a redshift, a duration, the counterparts, a timeline.

Reading each circular correctly is only half the job. The other half is putting the readings together. Online shops face the same problem when thousands of sellers describe one product differently, and so do earthquake catalogues when several networks report the same quake. We keep a log of every case where our record went wrong, and the causes fall into a few patterns. Here are nine of them, with what we changed and what is still open.

## 1. One name, two bursts

On 16 March 2026 two bursts were 4 h 40 min and about 110° apart. Circulars from the first day called the later burst **GRB 260316A**. A week later the name belonged to the earlier transient (EP260316a), and the later burst had become GRB 260316B. The early circulars were never renamed, so we linked the two events as one.

**Lesson:** a GRB name is not a stable identifier. We now refuse to link reports more than 2 hours apart, however well the names match. Names are still stored without the time they referred to, which is open.

## 2. One event, stored twice

EP261006a had 20 circulars, but 16 sat on the event created from the Einstein Probe notice and 4 on a second record created from the name alone. The name resolved to the smaller record, which showed 4 circulars and no redshift.

**Fix:** we merged the two (the event now has 22 circulars and z = 0.1853) and added a rule that finds the same pattern. It merged four more Einstein Probe events.

## 3. The author edited the circular, and we kept the old text

GCN 45731 reported Swift/UVOT upper limits for GRB 260924A. Two hours later the team replaced it with "Please disregard this circular": an aspect problem had caused a false non-detection. We had stored version 1, and its eight limits stayed on the event page.

**Scope:** of 1,038 edited circulars we held, 274 differed from the current text. Edits are not only typos; some replace a whole photometry table.

**Fix:** each version is now stored and re-read, and the event uses the current one.

## 4. A forecast stored as a measurement

Swift-XRT circulars often say "if the light curve continues to decay… the count rate at T+24 hours will be…". In 24 of 74 such circulars, the forecast was stored as a detection at 24 hours. The instruction "do not output predicted values" was already in the prompt; the model doesn't always follow it.

**Fix:** a check in code drops a value whose own clause is a forecast. It removed 163 rows from 119 circulars. A first version also removed eight real measurements, where "extrapolated" meant extending a spectrum to another band. So the check now needs a future time as well as the word.

## 5. Whose redshift is it?

A circular can mention several redshifts: the burst's, an absorber in front of it, a galaxy nearby, a supernova that turned out to be unrelated. For one 2019 burst, GCN 23680 gives z = 3.3765 as "the redshift of the GRB" and z = 2.6232 for an intervening system. We showed the second.

For GRB 260607A, a circular says the candidate counterpart is a type Ia supernova at z = 0.111 and "is thus not related" to the burst. We showed 0.111 as the burst's redshift. Of 47 events whose redshift came from a circular with a rejection sentence like that, a hand reading found 22 wrong. No keyword rule could separate them, because "unrelated to the GRB" appears just as often in circulars whose redshift is right.

**Fix:** each circular now records which object it talks about (the burst, a counterpart, a host, a field source), and whether that object is confirmed, proposed or ruled out. A redshift belonging to a ruled-out object no longer feeds the event. That changed 80 events' redshifts.

## 6. A retraction that doesn't reach back

For GRB 260705A, one circular proposed a counterpart and its host's photo-z of 0.178. A later circular ruled the counterpart out. The retraction removed the later circular's value, but the earlier one survived, so the event moved from one wrong redshift to another.

**Status: open.** Recognising that two circulars describe the same object, so that a retraction reaches every copy, is the next step.

## 7. A hedge that got lost

IceCube-261020A was a Bronze alert with "a moderate probability of being of astrophysical origin". The AI summary said "likely". For GRB 261223A, the team wrote "suggesting a redshift of z ~ 5… although host galaxy extinction cannot be ruled out", and an older extraction stored a bare z = 5.

**Fix:** summaries that strengthen a stated probability are rejected, and a redshift whose own sentence hedges it is marked tentative. One word can change a claim, and that word is what reaches page titles and search answers.

## 8. The right number, the wrong meaning

- "The total duration of the event is >~15.5 ks" (GRB 250702B) was stored as an *upper* limit with an unknown unit, which hid the longest burst in our data from any duration ranking.
- "delta_r = 0.9" (how much a counterpart faded) was stored as a magnitude of 0.9, making the object about six thousand times brighter than Venus.

**Fix:** the limit's direction is re-read from the quote, units are converted, and magnitude values outside a physical range are dropped. Stopping the extraction from producing such rows in the first place is still open.

## 9. Two true reports, one burst

For GRB 070508, a circular on 8 May 2007 said the afterglow's colour "might suggest a redshift of z > 3.5". The next day, a VLT spectrum gave z = 0.82. Both are true records of what was said, but only one describes the burst.

**Fix (this week):** we keep both, and label the first: *z > 3.5 · photometric · GCN 6389 · contradicted by z = 0.82 (spectroscopic, GCN 6398, a day later)*. The label appears on the event page, in the fact sheet, and to AI assistants through our MCP server. We chose to label rather than hide. Sometimes the later value is the one that is wrong, and a researcher should see both.

## What the cases have in common

Only a few of these are reading errors. Most come from putting readings together: names that change meaning over time, records that split, edits and retractions that arrive later, and values that belong to a different object. That's why every value on Starithm carries the sentence it came from and a link to its circular. When we get it wrong, you can see why in one click.

We measure how often the record is right against independent catalogues (see [How accurate is Starithm? Part 2](/blog/posts/how-accurate-is-starithm-extraction-part-2)). The engineering behind the quote checks is in [A Quote for Every Number](https://kushasahu.com/writing/a-quote-for-every-number).

If you spot a case like these on an event page, tell us. Several of the cases above were found that way, and each one made the record better.
