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
      name: University of Washington, Phylo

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
  .ctw-cards { display: grid; grid-template-columns: 0.62fr 1fr 1.9fr 1.7fr 0.72fr; gap: 10px; }
  .ctw-card { display: flex; flex-direction: column; border: 1px solid var(--ctw-line); border-radius: 8px; background: var(--ctw-bg); padding: 10px 11px 8px; min-width: 0; }
  .ctw-card-label { font-size: 0.72rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.04em; color: var(--ctw-muted); margin-bottom: 8px; }
  .ctw-card-body { flex: 1; display: flex; align-items: center; justify-content: center; min-height: 170px; color: var(--ctw-ink); }
  .ctw-card-size { font-size: 0.76rem; color: var(--ctw-accent-text); margin-top: 8px; font-variant-numeric: tabular-nums; }
  .ctw-word { font-family: "Source Serif 4", Charter, Georgia, serif; font-size: 1.35rem; font-style: italic; }
  .ctw-sentence { font-family: "Source Serif 4", Charter, Georgia, serif; font-size: 0.86rem; line-height: 1.5; text-align: left; }
  .ctw-scene { flex-direction: column; align-items: stretch; justify-content: center; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.66rem; line-height: 1.85; white-space: pre; overflow: hidden; }
  .ctw-line { cursor: default; border-radius: 3px; padding: 0 4px; color: var(--ctw-body); transition: background 0.12s; }
  .ctw-line b { color: var(--ctw-ink); font-weight: 600; }
  .ctw-line.ctw-child { padding-left: 16px; }
  .ctw-line:hover, .ctw-line.on { background: var(--ctw-accent-soft); }
  .ctw-line.on b { color: var(--ctw-accent-text); }
  .ctw-scan canvas { width: 100%; height: 190px; cursor: grab; touch-action: none; }
  .ctw-scan canvas:active { cursor: grabbing; }
  .ctw-card-world { border-style: dashed; background: transparent; }
  .ctw-world { font-family: "Source Serif 4", Charter, Georgia, serif; font-style: italic; font-size: 0.86rem; color: var(--ctw-muted); text-align: center; }
  @media (max-width: 760px) {
    .ctw-cards { grid-template-columns: 1fr 1fr; }
    .ctw-card:nth-child(3), .ctw-card:nth-child(4) { grid-column: span 2; }
    .ctw-card-body { min-height: 90px; }
    .ctw-axis { display: none; }
  }

  /* Figure 2: turn a protein, the prediction stays */
  .ctw-rot { display: grid; grid-template-columns: 1fr 1.25fr; gap: 14px; align-items: stretch; }
  .ctw-rot-view { position: relative; border: 1px solid var(--ctw-line); border-radius: 8px; min-height: 340px; }
  .ctw-rot-mol { position: absolute; inset: 0; border-radius: 8px; overflow: hidden; cursor: grab; touch-action: none; }
  .ctw-rot-legend { pointer-events: none; z-index: 1; position: absolute; left: 8px; bottom: 8px; background: var(--ctw-bg); border-radius: 999px; padding: 2px 10px; font-size: 0.75rem; color: var(--ctw-muted); display: flex; align-items: center; gap: 6px; }
  .ctw-dot-pred, .ctw-dot-true { display: inline-block; width: 9px; height: 9px; border-radius: 50%; }
  .ctw-dot-pred { background: var(--ctw-accent); }
  .ctw-dot-true { border: 1.6px solid var(--ctw-ink); margin-left: 8px; }
  .ctw-rot-side { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
  .ctw-rot-toggle { display: flex; gap: 6px; margin-bottom: 4px; }
  .ctw-rot-toggle button { border: 1px solid var(--ctw-line); background: var(--ctw-bg); color: var(--ctw-ink); border-radius: 999px; padding: 4px 14px; font-size: 0.82rem; cursor: pointer; }
  .ctw-rot-toggle button:hover { border-color: var(--ctw-accent); }
  .ctw-rot-toggle button.on { background: var(--ctw-accent-soft); border-color: var(--ctw-accent); color: var(--ctw-accent-text); }
  .ctw-rot-label { font-size: 0.72rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.04em; color: var(--ctw-muted); margin-top: 4px; }
  d-article pre.ctw-rot-text { margin: 0; background: var(--ctw-panel); border-radius: 6px; padding: 8px 10px; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.68rem; line-height: 1.6; color: var(--ctw-body); overflow-x: auto; white-space: pre; }
  .ctw-rot-reply { box-shadow: inset 3px 0 0 var(--ctw-accent); }
  .ctw-xyz { color: var(--ctw-ink); font-weight: 600; border-radius: 2px; }
  .ctw-xyz.flash { animation: ctw-flash 0.9s; }
  .ctw-rot-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-top: 6px; }
  .ctw-rot-stats div { background: var(--ctw-panel); border-radius: 6px; padding: 6px 10px; display: flex; flex-direction: column; }
  .ctw-rot-stats b { font-size: 1.1rem; color: var(--ctw-ink); font-variant-numeric: tabular-nums; }
  .ctw-rot-stats div:first-child b { color: var(--ctw-accent-text); }
  .ctw-rot-stats span { font-size: 0.74rem; color: var(--ctw-muted); }
  @media (max-width: 760px) { .ctw-rot { grid-template-columns: 1fr; } .ctw-rot-view { min-height: 260px; } }

  /* Figure 3: through tools, or inside the model */
  .ctw-inside { display: block; width: 100%; height: auto; font-family: inherit; }
  .ctw-inside text { font-size: 13px; fill: var(--ctw-ink); }
  .ctw-inside .ctw-t-head { font-size: 12px; font-weight: 600; letter-spacing: 0.05em; fill: var(--ctw-muted); }
  .ctw-inside .ctw-t-note { font-size: 12px; fill: var(--ctw-muted); }
  .ctw-inside .ctw-t-small { font-size: 11px; fill: var(--ctw-muted); }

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

Take a kitchen. You can describe it with a word, a sentence, a scene file of the kind Blender or three.js reads, or a 3D scan. Or you can stand in it.

{% include compressing-the-world/spectrum.html %}

Read left to right, each description keeps more. The word keeps only what the room is for. The scene file keeps enough to draw it. The scan keeps every surface, along with what a description would drop: the angle it was scanned from, a cup on the counter, noise in every point.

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

A model can know an answer, work it out, or look it up. Fable places the next residue with no reasoning: it knows. Most models never learned PDB, but write a protein complex the way three.js writes a scene, as a hierarchy of frames, and they can reason their way to docking it. GPT-6.2 Sol goes from 30% to 82% correct, reading about a fifth of the tokens. With tools, agents fold proteins using their own code and search. On [Dream-Folding-Bench](https://zhengkid.github.io/dream-folding-bench/), Fable scores 57 and Gemini 55 (GDT on CASP16); AlphaFold 3 scores 85.

The further from knowing, the more models get there. Two models know PDB. Most can dock a complex written as a scene. With tools, agents from every lab come out close. So why compress more, if a model can call a tool?

Because hard questions are not answered in one lookup. Take a mutation in a protein. Whether it matters depends on evolution (is this position conserved?), chemistry (what does the new side chain do?) and structure (what does it touch?). Working it out means going back and forth: the structure shows a contact, the chemistry says the mutation would break it, evolution says the position varies anyway, so back to the structure for what else holds it.

Through tools, each of those moves is a round trip. The model has to know which tool to call and what to ask, and each answer comes back as text holding only what was asked. When the knowledge is in the model, the moves happen in one space. Evolution, chemistry and structure sit side by side, and the reasoning can combine and revisit them as often as it needs.

{% include compressing-the-world/inside.html %}

Knowing also makes the other two better. Reasoning works on what the model knows: the scene format makes docking easier to reason about, but gives the model nothing new to reason with. A tool is only as good as the questions put to it, and only a model that knows what a plausible answer looks like can tell when a tool is wrong. Tools are open to every model. How well a model uses them depends on what it knows. Our experiments do not test this directly; it is an argument, not a result.

This is not what "intrinsic" usually means. OpenAI calls GPT-6's protein design [intrinsic](https://openai.com/index/gpt-6-models-demonstrate-intrinsic-protein-design-capabilities/) because it needs no specialised biology model, only reasoning and general coding tools. By that measure it docks small molecules well, 93% on PoseBusters. Asked to predict a structure from its sequence, it reaches a TM-score of 0.26, against 0.93 for ESMFold2. The first is a model using tools. The second is what it knows.

## Beyond records

A scan or a PDB file sits near the right end, but it is still a record. Someone measured once and wrote it down. Most of the world has never been measured, and compressing records cannot reach it.

Records also differ from consequences. A record is fixed before the model arrives. Guess the next word of a document and the document does not change; whatever you predict, the same word comes next. Pretraining was interaction all along, with an environment that cannot answer back. Run a command in a terminal, or an experiment in a lab, and what comes back depends on what you did.

{% include compressing-the-world/answer-back.html %}

Agents give models environments that answer. Their traces hold the world's replies to actions, and some of those replies were never recorded anywhere. Training on them compresses consequences, not only records. That is how what a model knows could move past what anyone wrote down.

Which description to train on is open. Train a model on a language built for structure: does it learn structure, or only the language?

## Coda

Language models began by compressing what people had already compressed. They have moved right, through code, to data like PDB, and in places they now find the structure themselves. At the far end there are no records left. There the world has to answer.
