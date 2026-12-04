---
layout: distill
title: "Compressing the World"
description: "Descriptions of the world run from a single word to raw measurement. Pretraining is moving along that line, from compressing what people wrote to compressing the world itself."
date: 2026-08-20
last_updated: 2026-12-04
tags: ['AI', 'learning', 'LLM']
categories: blog
permalink: /blog/preview/from-data-to-experience/
preview: true
sitemap: false
bibliography: 2026-08-20-from-data-to-experience.bib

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
  .ctw-axis { display: flex; align-items: center; gap: 10px; color: var(--ctw-muted); font-size: 0.78rem; margin-bottom: 10px; }
  .ctw-axis-line { flex: 1; height: 1px; background: var(--ctw-line); position: relative; }
  .ctw-axis-line::after { content: ""; position: absolute; right: -1px; top: -4px; border: 4.5px solid transparent; border-left: 7px solid var(--ctw-line); border-right: 0; }
  .ctw-cards { display: grid; grid-template-columns: 0.45fr 0.95fr 1.8fr 1.5fr; gap: 26px; align-items: center; padding: 18px 0; }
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
  .ctw-cards-protein { border-top: 1px solid var(--ctw-line); }
  .ctw-seq { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.7rem; line-height: 1.55; word-break: break-all; letter-spacing: 0.04em; color: var(--ctw-body); }
  .ctw-pdb { background: var(--ctw-panel); border-radius: 6px; padding: 10px 10px !important; display: block; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.58rem; line-height: 1.7; white-space: pre; overflow: hidden; color: var(--ctw-muted); padding-top: 8px; }
  .ctw-pdb b { color: var(--ctw-ink); font-weight: 600; }
  .ctw-density { position: relative; height: 190px; }
  .ctw-density-mol { position: absolute; inset: 0; cursor: grab; touch-action: none; }
  .ctw-world { font-family: "Source Serif 4", Charter, Georgia, serif; font-style: italic; font-size: 0.86rem; color: var(--ctw-muted); text-align: center; }
  @media (max-width: 760px) {
    .ctw-cards { grid-template-columns: 1fr 1fr; }
    .ctw-card:nth-child(3), .ctw-card:nth-child(4) { grid-column: span 2; }
    .ctw-cards { gap: 16px; }
    .ctw-axis { display: none; }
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

  /* Figure 3: one geometry */
  .ctw-og-keys { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 12px; }
  .ctw-og-keys button { display: inline-flex; align-items: center; gap: 6px; border: 1px solid var(--ctw-line); background: var(--ctw-bg); color: var(--ctw-ink); border-radius: 999px; padding: 3px 12px; font-size: 0.8rem; cursor: pointer; }
  .ctw-og-keys button.on { border-color: var(--ctw-ink); }
  .ctw-og-sw { display: inline-block; width: 10px; height: 10px; border-radius: 3px; }
  .ctw-og-pos { background: #4c7fd9; } .ctw-og-dir { background: #8a63d2; } .ctw-og-in { background: #26a69a; }
  .ctw-og-cols { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
  .ctw-og-head { font-size: 0.68rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; color: var(--ctw-muted); margin-bottom: 6px; }
  .ctw-og-code { background: var(--ctw-panel); border-radius: 6px; padding: 10px 12px; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.68rem; line-height: 1.9; white-space: pre; overflow-x: auto; color: var(--ctw-ink); }
  .ctw-og-dim { color: var(--ctw-muted); }
  .ctw-og .c-pos, .ctw-og .c-dir, .ctw-og .c-in { border-radius: 3px; transition: background 0.15s, color 0.15s; }
  .ctw-og .c-pos { color: #4c7fd9; } .ctw-og .c-dir { color: #8a63d2; } .ctw-og .c-in { color: #26a69a; }
  .ctw-og[data-on="pos"] .c-pos { background: rgba(76, 127, 217, 0.16); }
  .ctw-og[data-on="dir"] .c-dir { background: rgba(138, 99, 210, 0.16); }
  .ctw-og[data-on="in"] .c-in { background: rgba(38, 166, 154, 0.16); }
  .ctw-og[data-on="pos"] .c-dir, .ctw-og[data-on="pos"] .c-in, .ctw-og[data-on="dir"] .c-pos, .ctw-og[data-on="dir"] .c-in, .ctw-og[data-on="in"] .c-pos, .ctw-og[data-on="in"] .c-dir { color: var(--ctw-muted); }
  @media (max-width: 700px) { .ctw-og-cols { grid-template-columns: 1fr; } }

  /* Figure 4: an environment that answers */
  .ctw-envs { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .ctw-env { border: 1px solid var(--ctw-line); border-radius: 8px; padding: 12px; display: flex; flex-direction: column; gap: 8px; }
  .ctw-env-label { font-size: 0.72rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.04em; color: var(--ctw-muted); }
  .ctw-env-screen { background: var(--ctw-panel); border-radius: 6px; padding: 10px 12px; min-height: 64px; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.8rem; line-height: 1.6; color: var(--ctw-ink); }
  .ctw-env-prompt { font-size: 0.8rem; color: var(--ctw-muted); }
  .ctw-env-actions { display: flex; flex-wrap: wrap; gap: 6px; }
  .ctw-env-actions button { border: 1px solid var(--ctw-line); background: var(--ctw-bg); color: var(--ctw-ink); border-radius: 999px; padding: 3px 11px; font-size: 0.8rem; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; cursor: pointer; }
  .ctw-env-actions button:hover { border-color: var(--ctw-accent); }
  .ctw-env-actions button.on { background: var(--ctw-accent-soft); border-color: var(--ctw-accent); color: var(--ctw-accent-text); }
  .ctw-env-note { font-size: 0.8rem; color: var(--ctw-muted); line-height: 1.4; }
  .ctw-good { color: var(--ctw-good); } .ctw-bad { color: var(--ctw-bad); }
  .ctw-env-out.flash { animation: ctw-flash 0.5s; }
  @keyframes ctw-flash { from { background: var(--ctw-accent-soft); } to { background: transparent; } }
  @media (max-width: 600px) { .ctw-envs, .ctw-stats { grid-template-columns: 1fr; } }
---

<div class="ctw-lede" markdown="1">
Language models are said to learn language. But language is only one way to describe the world. Descriptions run from a single word to a raw measurement, and each step along that line keeps more of the world and compresses it less. Pretraining compresses whatever text it sees, and it has been moving along this line. How far it has got decides what a model knows.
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

What they learned is geometry, not text. Turn the structure at random and every number in the file changes, into numbers no model has seen. Fable's error stays at 3.8°. To do that, the model has to discard the frame, which is arbitrary, and keep the shape, which is not. That is compression on the right of the spectrum, done by the model, with no person doing it first.

{% include compressing-the-world/rotation.html %}

These experiments, with Xi Fu, will be written up in full separately.

Some text was never written by people. A protein sequence was written by evolution. The latest Claude models learned that too: they predict the next amino acid of little-studied proteins about as well as protein language models do ([earlier post]({{ '/blog/2026/claude-opus-5-5-protein-sequences/' | relative_url }})).

The compression has limits. It covers local geometry. Asked for a whole chain, Fable does well only on proteins with a known relative, where copying the relative does as well; without one it reaches 0.37 lDDT, against 0.87 for ESMFold. Complexes are recalled only when famous. Where the data is dense, the model learned structure. Past that, it remembers.

## Why compress more?

AlphaFold already predicts structures better than any language model: 85 on [Dream-Folding-Bench](https://zhengkid.github.io/dream-folding-bench/), against 57 for Fable working with code and search. So why should a language model compress structure itself? Two reasons.

The first is that tools hand back descriptions. AlphaFold takes a sequence from the left of the spectrum and returns coordinates from the right. What comes back still has to be understood, and a model understands the descriptions it has compressed. Given a protein complex as a PDB file, GPT-6.2 Sol puts the second chain in place 30% of the time. Given the same complex written as a scene, a form it learned from code, it succeeds 82% of the time. The information is the same; only the description changed.

The second is that there is one world. A kitchen and a protein are different things, but placing a fridge in a room and placing one chain against another use the same geometry: positions, orientations, frames inside frames. A compressor that sees both does better to learn that geometry once. Compressing more kinds of data does not add separate skills; it pushes a model toward what they share. Our experiments show both sides. Fable learned PDB as geometry, the same in any orientation. And models that never learned PDB dock proteins once the structure is written as a scene, with 3D skill learned from code.

{% include compressing-the-world/one-grammar.html %}

A tool keeps what it learned to itself. AlphaFold's geometry cannot help a model think about a kitchen, or connect a structure to what papers say about it. A model that compresses structure, evolution and the literature together could find links that no single tool would. That is the strongest reason to compress more, and so far it is an argument, not a result.

## Where more comes from

To compress more, a model needs more to compress. Records run out. The PDB holds a few hundred thousand structures, and only those someone took the trouble to solve. The experiments above show that edge: where the data is dense, as for local geometry, the model learned the rules; where it is thin, as for whole folds and complexes, it remembers.

Records are also passive. They say what happened, not what would happen if you did something else. Guess the next word of a document and, whatever you guess, the same word comes next. Pretraining was interaction all along, with an environment that cannot answer back. Run a command in a terminal, or an experiment in a lab, and what comes back depends on what you did.

{% include compressing-the-world/answer-back.html %}

A compiler, a proof checker, a simulator and a lab all answer. What they return is the consequence of an action, and no existing record holds it. An agent acting in them leaves a new kind of text: the world's replies. Training on those replies compresses consequences, not only records.

Mathematics has gone this way. Models now prove theorems by reasoning alone, with a checker such as Lean needed only to confirm the result. Part of that fluency came from training against checkers that say whether a proof is right. At inference, a tool is a dictionary. In training, it can be a teacher: what a model once had to look up becomes a language it speaks.

Protein structure has not gone this way yet. The teachers exist: physical simulation, and experiments that measure. Training on their answers could take a model from local geometry toward whole folds. One question is open: which language to train in. Train a model on a language built for structure, such as the scene format, and does it learn structure, or only the language?

## Coda

Language models began by compressing what people had already compressed. They have moved right, through code, to data like PDB, and in places they now find the structure themselves. At the far end there are no records left. There the world has to answer.
