---
title: "Emulating Disk Ejecta from Black Hole - Neutron Star Mergers"
date: "2026-12-16"
category: "Gravitational Waves"
excerpt: "When a black hole tears apart a neutron star, the debris can settle into an accretion disk around the remnant black hole."
arxiv_id: "2612.15674"
arxiv_url: "https://arxiv.org/abs/2612.15674v1"
authors: "Joseph Bardwell, Rodrigo Fernández"
read_time: "3 min read"
slug: "emulating-disk-ejecta-from-black-hole---neutron-star-mergers-2612.15674"
---

When a black hole tears apart a neutron star, the debris can settle into an accretion disk around the remnant black hole. That disk is *a major source of ejecta for the kilonova*, the radioactively powered glow that follows some compact-object mergers. Predicting how much material the disk ejects, how fast, and with what composition has traditionally required long, expensive numerical simulations. In a new paper, Joseph Bardwell and Rodrigo Fernández take a first step toward replacing those simulations with a fast machine-learning emulator for disk ejecta from black hole–neutron star (BH-NS) mergers. They designed it with rapid parameter inference from future multimessenger observations in mind.

## What they found

The team ran two sets of new axisymmetric, long-duration viscous hydrodynamic simulations of disks around BH remnants. The first set contains **30 simulations** spanning **3 input parameters**. The second adds **70 simulations** spanning **7 input parameters**. Both sets cover the plausible range for neutron star tidal disruption. The authors describe the combined training data as *the densest sampling of BH-NS merger disk parameter space to date*.

They trained a neural network emulator on the combined dataset. It predicts three key scalar outputs: the ejected disk fraction, the average ejecta velocity and the average composition. Its mean out-of-fold interpolation errors are **3–8%**. The authors note that this figure *excludes potentially larger systematic uncertainties*, so it measures how well the emulator reproduces the simulations, not how well the simulations reproduce nature.

The computational savings are dramatic. A single emulator evaluation takes **less than 70 core-μs**, compared with an average of **~1.5 core-years** for a full simulation. As a first application, the authors used the emulator to separate the relative importance of the input parameters and *identify the primary drivers of disk outflow properties*.

![Figure 1 from Bardwell & Fernández (arXiv:2612.15674). See the paper for a full description of the panel contents.](https://arxiv.org/html/2612.15674v1/f01.png)

## Why it matters

Inferring merger properties from a kilonova means comparing observations against models many thousands of times, which is impractical when each model costs core-years. An emulator that runs in microseconds *could make it feasible to fold disk-outflow physics directly into parameter inference* when gravitational-wave and electromagnetic signals are observed together. Because disk winds are thought to contribute substantially to kilonova ejecta, faster and more systematic modeling of this component matters for interpreting future multimessenger events. The parameter-importance analysis also has standalone value, since it shows which merger properties most strongly shape the outflow within this simulation framework.

## What's next

The authors present this work as a starting point. The current simulations are axisymmetric and viscous hydrodynamic, and the authors explicitly point toward *future extensions into higher fidelity modeling* of merger accretion disks. Another natural target is the more complex NS-NS merger parameter space, where the remnant may not be a black hole and additional physics enters. Quantifying the systematic uncertainties excluded from the quoted error budget will also be important before the emulator is applied to real observations.

Starithm tracks real-time alerts for gravitational-wave events, kilonova candidates and other transients, so you can follow the next multimessenger merger as it unfolds.