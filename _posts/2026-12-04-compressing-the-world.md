---
layout: distill
title: "Compressing the World"
description: "Descriptions of the world run from a single word to raw measurement. Pretraining is moving along that line, from compressing what people wrote to compressing the world itself."
date: 2026-12-04
last_updated: 2026-12-04
tags: ['AI', 'learning', 'LLM']
categories: blog
permalink: /blog/preview/compressing-the-world/
preview: true
sitemap: false
bibliography: 2026-12-04-compressing-the-world.bib

authors:
  - name: Xinming Tu
    url: "https://xinmingtu.cn"
    affiliations:
      name: Phylo, University of Washington
  - name: Xi Fu
    url: "https://fx-bio.ai"
    affiliations:
      name: Columbia University

_styles: |
  d-article, .ctw-figure {
    --ctw-ink: #1d2433; --ctw-body: #3c4454; --ctw-muted: #6b7385; --ctw-line: #d9dde4;
    --ctw-panel: #f6f7f9; --ctw-bg: #ffffff; --ctw-point: #5d6576;
    --ctw-accent: #d97757; --ctw-accent-text: #b4532f; --ctw-accent-soft: #fbeee8;
    --ctw-good: #2f8a5f; --ctw-bad: #c2453d;
    --ctw-cartoon: #b9c0cc; --ctw-cartoon-end: #6b7385;
  }
  html[data-theme='dark'] d-article, html[data-theme='dark'] .ctw-figure {
    --ctw-ink: #eef0f4; --ctw-body: #cdd2db; --ctw-muted: #9aa2b2; --ctw-line: #3a404c;
    --ctw-panel: #20242c; --ctw-bg: #1c1c1d; --ctw-point: #b8bfcc;
    --ctw-accent: #e08a6c; --ctw-accent-text: #eda48a; --ctw-accent-soft: #4a3229;
    --ctw-good: #6cc398; --ctw-bad: #e58a82;
    --ctw-cartoon: #7d8596; --ctw-cartoon-end: #c5cbd6;
  }
  d-article p, d-article li { color: var(--ctw-body); }
  html body d-article h2 { color: var(--ctw-ink); font-size: 26px; font-weight: 600; letter-spacing: -0.01em; line-height: 1.25; margin-top: 2.2rem; margin-bottom: 0.6em; }
  d-article .ctw-lede {
    border-left: 3px solid var(--ctw-accent); font-size: 1.06rem; line-height: 1.7;
    margin: 0.3rem 0 2rem; padding: 0.1rem 0 0.1rem 1rem;
  }
  d-article .ctw-lede p { margin: 0; }
  d-article figure.ctw-figure { margin: 1.6rem 0 2rem; }
  @media (min-width: 1000px) {
    d-article > figure.ctw-wide { grid-column: page; justify-self: center; width: 100%; max-width: 980px; }
  }
  d-article figure.ctw-figure figcaption { color: var(--ctw-muted); font-size: 0.83rem; line-height: 1.45; margin-top: 0.65rem; }
  .ctw-figure .ctw-muted { color: var(--ctw-muted); }
  .ctw-figure button { font: inherit; }

  /* Figure 1: one kitchen, five descriptions */
  .ctw-axis { display: flex; align-items: center; gap: 14px; margin-bottom: 4px; }
  .ctw-axis-end { display: flex; flex-direction: column; line-height: 1.25; white-space: nowrap; }
  .ctw-axis-end b { font-size: 0.86rem; font-weight: 600; color: var(--ctw-ink); }
  .ctw-axis-end small { font-size: 0.74rem; color: var(--ctw-muted); }
  .ctw-axis-right { text-align: right; }
  .ctw-axis-line { flex: 1; height: 6px; border-radius: 3px; font-size: 0; position: relative;
    background: linear-gradient(90deg, var(--ctw-ink), var(--ctw-accent)); opacity: 0.85; }
  .ctw-axis-line::after { content: ""; position: absolute; right: -9px; top: -5px; border-left: 11px solid var(--ctw-accent); border-top: 8px solid transparent; border-bottom: 8px solid transparent; }
  .ctw-cards { display: grid; grid-template-columns: 0.45fr 0.95fr 1.8fr 1.5fr; column-gap: 26px; row-gap: 0; align-items: stretch; }
  .ctw-card { padding: 18px 0; justify-content: center; }
  .ctw-card.ctw-p { border-top: 1px solid var(--ctw-line); }
  .ctw-axis-mobile { display: none; }
  .ctw-card { display: flex; flex-direction: column; min-width: 0; }
  .ctw-card-label { font-size: 0.68rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; color: var(--ctw-muted); margin-bottom: 6px; }
  .ctw-card-body { display: flex; align-items: center; color: var(--ctw-ink); }
  .ctw-card-size { font-size: 0.74rem; color: var(--ctw-accent-text); margin-top: 6px; font-variant-numeric: tabular-nums; }
  .ctw-word { font-family: "Source Serif 4", Charter, Georgia, serif; font-size: 1.35rem; font-style: italic; }
  .ctw-sentence { font-family: "Source Serif 4", Charter, Georgia, serif; font-size: 0.86rem; line-height: 1.5; text-align: left; }
  .ctw-scene { background: var(--ctw-panel); border-radius: 6px; padding: 10px 8px; flex-direction: column; align-items: stretch; justify-content: center; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.66rem; line-height: 1.85; white-space: pre; overflow: hidden; }
  .ctw-line { cursor: default; border-radius: 3px; padding: 0 4px; color: var(--ctw-body); transition: background 0.12s; }
  .ctw-line b { color: var(--ctw-ink); font-weight: 600; }
  .ctw-line.ctw-child { padding-left: 16px; }
  .ctw-line:hover, .ctw-line.on { background: var(--ctw-accent-soft); }
  .ctw-line.on b { color: var(--ctw-accent-text); }
  .ctw-scan canvas { width: 100%; height: 190px; cursor: grab; touch-action: none; }
  .ctw-scan canvas:active { cursor: grabbing; }
  .ctw-seq { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.7rem; line-height: 1.55; word-break: break-all; letter-spacing: 0.04em; color: var(--ctw-body); }
  .ctw-pdb { background: var(--ctw-panel); border-radius: 6px; padding: 10px 10px !important; display: block; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.58rem; line-height: 1.7; white-space: pre; overflow: hidden; color: var(--ctw-muted); padding-top: 8px; }
  .ctw-pdb b { color: var(--ctw-ink); font-weight: 600; }
  .ctw-density { position: relative; height: 190px; }
  .ctw-density-mol { position: absolute; inset: 0; cursor: grab; touch-action: none; }
  .ctw-world { font-family: "Source Serif 4", Charter, Georgia, serif; font-style: italic; font-size: 0.86rem; color: var(--ctw-muted); text-align: center; }
  @media (max-width: 760px) {
    .ctw-cards { grid-template-columns: 1fr 1fr; grid-template-rows: repeat(4, auto); grid-auto-flow: column; column-gap: 16px; align-items: start; }
    .ctw-card, .ctw-card.ctw-p { border-top: 1px solid var(--ctw-line); padding: 12px 0; }
    .ctw-axis { display: none; }
    .ctw-axis-mobile { display: block; font-size: 0.74rem; color: var(--ctw-muted); margin-bottom: 4px; }
    .ctw-scan canvas { height: 150px; }
    .ctw-density { height: 150px; }
    .ctw-scene { font-size: 0.5rem; }
    .ctw-pdb { font-size: 0.42rem; }
  }

  /* Figure 2: turn a protein, the prediction stays */
  .ctw-rot2 { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
  .ctw-rot2-panel { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
  .ctw-rot2-head { display: flex; justify-content: space-between; align-items: baseline; }
  .ctw-rot2-head b { color: var(--ctw-ink); font-size: 0.95rem; }
  .ctw-rot2-err { color: var(--ctw-accent-text); font-weight: 600; font-variant-numeric: tabular-nums; }
  .ctw-rot2-view { position: relative; height: 240px; overflow: hidden; }
  .ctw-rot2-mol { position: absolute; inset: 0; cursor: grab; touch-action: none; }
  .ctw-rot2-text { background: var(--ctw-panel); border-radius: 6px; padding: 8px 12px; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.72rem; line-height: 1.65; color: var(--ctw-body); white-space: pre; overflow-x: auto; }
  .ctw-rot2-label { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; font-size: 0.68rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.04em; color: var(--ctw-muted); margin-top: 2px; }
  .ctw-xyz { color: var(--ctw-ink); font-weight: 600; }
  .ctw-xyz-pred { color: var(--ctw-accent-text); font-weight: 600; }
  .ctw-rot2-label-pred { color: var(--ctw-accent-text); }
  .ctw-rot2-legend { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-top: 10px; font-size: 0.8rem; color: var(--ctw-muted); }
  .ctw-dot-pred, .ctw-dot-true { display: inline-block; width: 10px; height: 10px; border-radius: 50%; }
  .ctw-dot-pred { background: var(--ctw-accent); }
  .ctw-dot-true { border: 1.6px solid var(--ctw-ink); margin-left: 8px; opacity: 0.6; }
  @media (max-width: 700px) { .ctw-rot2 { grid-template-columns: 1fr; } .ctw-rot2-view { height: 260px; } }

  /* Figure: generations moving right */
  .ctw-gen svg { display: block; width: 100%; height: auto; font-family: inherit; }
  .ctw-gen-track { fill: var(--ctw-panel); }
  .ctw-gen-st circle { fill: var(--ctw-bg); stroke: var(--ctw-line); stroke-width: 1.5; transition: fill 0.3s, stroke 0.3s; }
  .ctw-gen-st.on circle { fill: #ffffff; stroke: #9c3a1c; }
  .ctw-gen-st > text, .ctw-gen-st > g, .ctw-gen-st > image { transition: opacity 0.4s; opacity: 0.3; }
  .ctw-gen-st.on > text, .ctw-gen-st.on > g, .ctw-gen-st.on > image { opacity: 1; }
  .ctw-gen-st > text.ctw-gen-lab { opacity: 1; }
  .ctw-gen-far circle { stroke-dasharray: 2 2; }
  .ctw-gen .ctw-gen-lab { font-size: 11.5px; fill: var(--ctw-muted); letter-spacing: 0.02em; }
  .ctw-gen .ctw-gen-name { font-family: "Source Serif 4", Charter, Georgia, serif; font-style: italic; font-size: 18px; fill: var(--ctw-ink); }
  .ctw-gen .ctw-gen-seq { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 11.5px; letter-spacing: 0.5px; fill: var(--ctw-ink); }
  .ctw-gen .ctw-gen-halo { fill: none; stroke: var(--ctw-bg); stroke-width: 4.2; stroke-linecap: round; stroke-linejoin: round; }
  .ctw-gen .ctw-gen-chain { fill: none; stroke: var(--ctw-cartoon-end, #6b7385); stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
  .ctw-gen .ctw-gen-d0 { fill: #4c7fd9; fill-opacity: 0.1; stroke: #4c7fd9; stroke-width: 1; stroke-opacity: 0.6; }
  .ctw-gen .ctw-gen-d1 { fill: #4c7fd9; fill-opacity: 0.16; stroke: #4c7fd9; stroke-width: 0.8; stroke-opacity: 0.5; }
  .ctw-gen-marks g { opacity: 0; transition: opacity 0.4s; }
  .ctw-gen-marks g.on { opacity: 0.4; } .ctw-gen-marks g.now { opacity: 1; }
  .ctw-gen-marks line { stroke: var(--ctw-ink); stroke-width: 1.2; }
  .ctw-gen-marks text { font-size: 12px; fill: var(--ctw-ink); }
  .ctw-gen-marks g.now text { font-weight: 600; }
  .ctw-gen-pick { display: flex; justify-content: center; gap: 6px; margin-top: 2px; }
  .ctw-gen-pick button { border: 1px solid var(--ctw-line); background: var(--ctw-bg); color: var(--ctw-ink); border-radius: 999px; padding: 2px 12px; font-size: 0.76rem; cursor: pointer; }
  .ctw-gen-pick button.on { background: var(--ctw-accent-soft); border-color: var(--ctw-accent); color: var(--ctw-accent-text); }

  /* Figure 3: one rotation turns both */
  .ctw-same { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
  .ctw-same-panel { position: relative; height: 240px; cursor: grab; touch-action: none; }
  .ctw-same-panel:active { cursor: grabbing; }
  .ctw-same-panel canvas, .ctw-same-mol { position: absolute; inset: 0 0 22px 0; width: 100%; height: calc(100% - 22px); }
  .ctw-same-mol { pointer-events: none; }
  .ctw-same-panel span { position: absolute; left: 0; right: 0; bottom: 0; text-align: center; font-size: 0.8rem; color: var(--ctw-muted); }
  @media (max-width: 600px) { .ctw-same-panel { height: 200px; } }

---

<div class="ctw-lede" markdown="1">
Language models are said to learn language. But language is only one way to describe the world. Descriptions run from a single word to a raw measurement, and each step along that line keeps more of the world and compresses it less. Pretraining compresses whatever text it sees, and it has been moving along this line, now as far as protein structure. This matters because compression is how a model comes to understand. And past what has been recorded, more has to come from acting on the world.
</div>

## A spectrum of descriptions

Take a kitchen. You can describe it with a word, a sentence, a scene file of the kind Blender or three.js reads, or a 3D scan. A protein runs the same way: a name, a sequence, a PDB file, and the density map an experiment measures.

{% include compressing-the-world/spectrum.html %}

Read left to right, each description keeps more. The word keeps only what the room is for. The scene file keeps enough to draw it. The scan keeps every surface, along with what a description would drop: the angle it was scanned from, a cup on the counter, noise in every point. The same holds for the protein: the PDB file is itself a compression of the density map, a few hundred atoms fitted into a cloud of measured values.

Read right to left, each step is compression. Someone decided what mattered and threw the rest away. A word is the end of that process: a whole room in one token, which works because every reader has seen kitchens.

Pretraining compresses whatever text it is given. On the left, it learns compressions people have already made. Further right, more of the work is left to the model: to find the room in a pile of coordinates.

## Pretraining moves right

Language came first. From what people wrote, models learned a great deal about the world, but only what people chose to write, in the words they chose.

Code came next. Code describes things precisely enough for a machine to run, and some of it describes space. From SVG, three.js and Blender scripts, models learned to place, turn and move objects in 3D.

Data is following. A protein structure reaches text as a PDB file: one line per atom, three coordinates in a frame chosen by whoever solved it. It looks like a table, not a language. Yet Claude Fable 5.2 and Claude Opus 5.5 learned it from their training data. Shown a protein backbone cut after one residue, they place the next residue to within 4–6°, with no reasoning, on proteins released after their training cutoff. No other frontier model beats copying the most similar known fragment. The ability is new: Opus 4.7 to 5 sit at 11–15°.

{% include compressing-the-world/generations.html %}

What they learned is geometry, not text. Turn the structure at random and every number in the file changes, into numbers no model has seen. Fable's error stays at 3.8°. To do that, the model has to discard the frame, which is arbitrary, and keep the shape, which is not. Put in the language of geometry, its predictions respect SE(3), the rotations and translations of space: move the structure, and the next residue moves with it. Many structure models build this symmetry into their architecture. Fable was never told about it; it found it in the data. That is compression on the right of the spectrum, done by the model, with no person doing it first.

{% include compressing-the-world/rotation.html %}

These experiments, with Xi Fu, will be written up in full separately.

Some text was never written by people. A protein sequence was written by evolution. The latest Claude models learned that too: they predict the next amino acid of little-studied proteins about as well as protein language models do ([earlier post]({{ '/blog/2026/claude-opus-5-5-protein-sequences/' | relative_url }})).

The compression has limits. It covers local geometry. Asked for a whole chain, Fable does well only on proteins with a known relative, where copying the relative does as well; without one it reaches 0.37 lDDT, against 0.87 for ESMFold. Complexes are recalled only when famous. Where the data is dense, the model learned structure. Past that, it remembers.

Put together, the picture is uneven. Scene files and PDB files sit at the same point on the spectrum: both place objects in space with coordinates. Every frontier model reads scene files; only the latest Claude models read PDB. How far a model has moved right depends on the domain.

## Why compress more?

So the latest Claude models can read a PDB file. Does that matter, when AlphaFold already predicts structures better than any language model?

Think of a calculator. It multiplies without error, and models will keep using one. Still we want a model to understand multiplication: to know when a problem calls for it, roughly what the answer should be, and how it fits with everything else it knows. Calling a tool outsources the execution. Understanding keeps the principle.

Principles come from compression. Tycho Brahe had the best instruments of his time and decades of planetary positions; his tables said where Mars had been on the nights he looked. Kepler compressed them into three laws, and the laws said where any planet would be on any night. A short description cannot list every case, so it has to find the rule, and the rule reaches cases no record held.

Principles also combine. Newton saw that a falling apple and the orbiting Moon follow one law: described apart they took two, together one, and shorter. A kitchen and a protein share their geometry in the same way.

{% include compressing-the-world/one-grammar.html %}

AlphaFold is to structure what a calculator is to arithmetic: it executes one step, precisely, and models will keep calling it. What a model should hold itself is the principle: why a chain folds as it does, what a mutation would change, how structure ties to function and evolution. As compression moves right, the line between what a model outsources and what it does itself moves with it. Earlier Claude models could not place the next residue of a protein at all; Fable does it alone, with no tool and no reasoning.

## Where more comes from

Everything so far was compressed from records: text, code and data that people wrote down over centuries. Records are a stock. They grew only as fast as people could measure, the PDB by about fifteen thousand structures a year, and they hold what others chose to measure. That is off-policy data: the world's answers to other people's questions. Compress a stock and sooner or later you reach its edge. Pretraining was interaction all along, with an environment that could not answer back.

Interaction turns the stock into a flow. An agent can act on the world and get the answer directly: run code, run a simulation, or, with a lab in the loop, run an experiment. The data keeps coming for as long as the agent keeps acting, and it is on-policy. It lands where the model chose to act, which is where it is least sure and most often wrong. Records rarely contain a model's own mistakes. Interaction shows them to it.

So how much of the world a model can compress is no longer set by how much history has recorded. It is set by how much the model can interact. Each round runs the same way: act on what you understand, let the world answer, compress the answer, and act again with better understanding. Data becomes experience.

In biology the flow is slow: simulations answer in hours, labs in weeks or months. And which language to train in is open. Train a model on a language built for structure, and does it learn structure, or only the language?

At the far end of the spectrum there are no records left. There the world has to answer.
