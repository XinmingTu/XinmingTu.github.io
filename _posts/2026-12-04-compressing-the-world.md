---
layout: distill
title: "Compressing the World"
description: "From language to the world, with proteins as a case study"
date: 2026-12-04
last_updated: 2026-12-14
og_image: https://xinmingtu.cn/assets/img/compressing-the-world/social_card.png
tags: ['AI', 'learning', 'LLM']
categories: blog
bibliography: 2026-12-04-compressing-the-world.bib

authors:
  - name: Xinming Tu
    url: "https://xinmingtu.cn"
    affiliations:
      name: Phylo
  - name: Xi Fu
    url: "https://fx-bio.ai"
    affiliations:
      name: Columbia University

_styles: |
  @font-face { font-family: "Inter"; font-style: normal; font-weight: 400 600; font-display: swap; src: url("/assets/fonts/inter/inter-latin.woff2") format("woff2"); }
  @font-face { font-family: "JetBrains Mono"; font-style: normal; font-weight: 400 600; font-display: swap; src: url("/assets/fonts/jetbrains-mono/jbmono-latin.woff2") format("woff2"); }
  /* Figures: Inter for labels, JetBrains Mono for sequences and coordinates, the body serif for descriptions. */
  .ctw-figure, .ctw-peek { font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif; font-variant-numeric: tabular-nums; font-feature-settings: "cv11" 1, "ss01" 0; }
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
    /* The spectrum bleeds past the text column; its caption stays in it. */
    d-article > figure.ctw-wide > .ctw-spec { width: min(980px, calc(100vw - 80px)); margin-left: calc((100% - min(980px, calc(100vw - 80px))) / 2); }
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
  .ctw-scene { background: var(--ctw-panel); border-radius: 6px; padding: 10px 8px; flex-direction: column; align-items: stretch; justify-content: center; font-family: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.66rem; line-height: 1.85; white-space: pre; overflow: hidden; }
  .ctw-line { cursor: default; border-radius: 3px; padding: 0 4px; color: var(--ctw-body); transition: background 0.12s; }
  .ctw-line b { color: var(--ctw-ink); font-weight: 600; }
  .ctw-line.ctw-child { padding-left: 16px; }
  .ctw-line:hover, .ctw-line.on { background: var(--ctw-accent-soft); }
  .ctw-line.on b { color: var(--ctw-accent-text); }
  .ctw-scan canvas { width: 100%; height: 190px; cursor: grab; touch-action: none; }
  .ctw-scan canvas:active { cursor: grabbing; }
  .ctw-seq { font-family: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.7rem; line-height: 1.55; word-break: break-all; letter-spacing: 0.04em; color: var(--ctw-body); text-wrap: balance; }
  .ctw-pdb { background: var(--ctw-panel); border-radius: 6px; padding: 10px 10px !important; display: block; font-family: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.58rem; line-height: 1.7; white-space: pre; overflow: hidden; color: var(--ctw-muted); padding-top: 8px; }
  .ctw-pdb b { color: var(--ctw-ink); font-weight: 600; }
  .ctw-density { position: relative; height: 190px; }
  .ctw-density-mol { position: absolute; inset: 0; cursor: grab; touch-action: none; }
  .ctw-world { font-family: "Source Serif 4", Charter, Georgia, serif; font-style: italic; font-size: 0.86rem; color: var(--ctw-muted); text-align: center; }
  @media (max-width: 999px) {
    .ctw-cards { grid-template-columns: 1fr 1fr; grid-template-rows: repeat(4, auto); grid-auto-flow: column; column-gap: 16px; align-items: start; }
    .ctw-card, .ctw-card.ctw-p { border-top: 1px solid var(--ctw-line); padding: 12px 0; }
    .ctw-axis { display: none; }
    .ctw-spec { position: relative; padding-left: 22px; }
    .ctw-spec::before { content: ""; position: absolute; left: 4px; top: 40px; bottom: 46px; width: 4px; border-radius: 2px; background: linear-gradient(180deg, var(--ctw-ink), var(--ctw-accent)); opacity: 0.85; }
    .ctw-spec::after { content: ""; position: absolute; left: -1px; bottom: 38px; border-top: 10px solid var(--ctw-accent); border-left: 7px solid transparent; border-right: 7px solid transparent; }
    .ctw-axis-mobile { display: flex; flex-direction: column; line-height: 1.25; margin: 0 0 6px -22px; }
    .ctw-axis-mobile b { font-size: 0.8rem; font-weight: 600; color: var(--ctw-ink); }
    .ctw-axis-mobile small { font-size: 0.7rem; color: var(--ctw-muted); }
    .ctw-axis-mobile-end { margin: 6px 0 0 -22px; }
    .ctw-scan canvas { height: 150px; }
    .ctw-density { height: 150px; }
    .ctw-scene { font-size: 0.5rem; }
    .ctw-pdb { font-size: 0.42rem; }
  }
  @media (max-width: 600px) {
    .ctw-pdb { font-size: 0.3rem; }
  }

  /* Figure 2: turn a protein, the prediction stays */
  .ctw-rot2 { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
  .ctw-rot2-panel { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
  .ctw-rot2-head { display: flex; justify-content: space-between; align-items: baseline; }
  .ctw-rot2-head b { color: var(--ctw-ink); font-size: 0.95rem; }
  .ctw-rot2-err { color: var(--ctw-accent-text); font-weight: 600; font-variant-numeric: tabular-nums; }
  .ctw-rot2-view { position: relative; height: 240px; overflow: hidden; }
  .ctw-rot2-mol { position: absolute; inset: 0; }
  .ctw-rot2-text { background: var(--ctw-panel); border-radius: 6px; padding: 8px 12px; font-family: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.72rem; line-height: 1.65; color: var(--ctw-body); white-space: pre; overflow-x: auto; }
  .ctw-rot2-label { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; font-size: 0.68rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.04em; color: var(--ctw-muted); margin-top: 2px; }
  .ctw-xyz { color: var(--ctw-ink); font-weight: 600; }
  .ctw-xyz-pred { color: var(--ctw-accent-text); font-weight: 600; }
  .ctw-rot2-label-pred { color: var(--ctw-accent-text); }
  .ctw-rot2-legend { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-top: 10px; font-size: 0.8rem; color: var(--ctw-muted); }
  .ctw-dot-pred, .ctw-dot-true { display: inline-block; width: 10px; height: 10px; border-radius: 50%; }
  .ctw-dot-pred { background: var(--ctw-accent); }
  .ctw-dot-true { border: 1.6px solid var(--ctw-ink); margin-left: 8px; opacity: 0.6; }
  /* Foundation figure: the drawing bleeds past the text column on wide screens; the caption stays in it. */
  @media (min-width: 1000px) { d-article figure.ctw-bleed > svg { width: 132%; max-width: none; margin-left: -16%; } }
  /* Narrow screens: keep the two files side by side, smaller; the point is the comparison. */
  @media (max-width: 999px) {
    .ctw-rot2 { gap: 10px; } .ctw-rot2-view { height: 200px; }
    .ctw-rot2-head { font-size: 0.82rem; } .ctw-rot2-head b { font-size: 0.82rem; }
    .ctw-rot2-text { font-size: 0.5rem; padding: 6px 8px; }
  }
  @media (max-width: 600px) {
    .ctw-rot2 { gap: 8px; } .ctw-rot2-view { height: 160px; }
    .ctw-rot2-head { flex-direction: column; gap: 0; font-size: 0.74rem; } .ctw-rot2-head b { font-size: 0.74rem; }
    .ctw-rot2-text { font-size: 0.34rem; padding: 5px 6px; } .ctw-rot2-label { font-size: 0.5rem; }
  }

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
  .ctw-gen .ctw-gen-seq { font-family: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 11.5px; letter-spacing: 0.5px; fill: var(--ctw-ink); }
  .ctw-gen .ctw-gen-halo { fill: none; stroke: var(--ctw-bg); stroke-width: 4.2; stroke-linecap: round; stroke-linejoin: round; }
  .ctw-gen .ctw-gen-chain { fill: none; stroke: var(--ctw-cartoon-end, #6b7385); stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
  .ctw-gen .ctw-gen-d0 { fill: #4c7fd9; fill-opacity: 0.1; stroke: #4c7fd9; stroke-width: 1; stroke-opacity: 0.6; }
  .ctw-gen .ctw-gen-d1 { fill: #4c7fd9; fill-opacity: 0.16; stroke: #4c7fd9; stroke-width: 0.8; stroke-opacity: 0.5; }
  .ctw-gen-marks g { opacity: 0; transition: opacity 0.4s; }
  .ctw-gen-marks g.on { opacity: 0.4; } .ctw-gen-marks g.now { opacity: 1; }
  .ctw-gen-marks line { stroke: var(--ctw-ink); stroke-width: 1.2; }
  .ctw-gen-marks text { font-size: 12px; fill: var(--ctw-ink); }
  .ctw-gen-marks g.now text { font-weight: 600; }
  .ctw-gen-domain { font-size: 0.68rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.06em; color: var(--ctw-muted); margin: 2px 0 -6px 40px; }
  .ctw-gen .ctw-gen-sent { font-family: "Source Serif 4", Charter, Georgia, serif; font-size: 12px; font-style: italic; fill: var(--ctw-ink); }
  .ctw-gen-gpt.on circle { stroke: #33333b; }
  html[data-theme='dark'] .ctw-gen-gpt.on circle { stroke: #d4d4dc; }
  .ctw-gen-marks-static line { stroke: var(--ctw-ink); stroke-width: 1.2; }
  .ctw-gen-marks-static text { font-size: 12px; font-weight: 600; fill: var(--ctw-ink); }
  .ctw-gen-pick { display: flex; justify-content: center; gap: 6px; margin-top: 2px; }
  .ctw-gen-pick button { border: 1px solid var(--ctw-line); background: var(--ctw-bg); color: var(--ctw-ink); border-radius: 999px; padding: 2px 12px; font-size: 0.76rem; cursor: pointer; }
  .ctw-gen-pick button.on { background: var(--ctw-accent-soft); border-color: var(--ctw-accent); color: var(--ctw-accent-text); }
  /* Narrow figure: the band fits the width; type is enlarged and only the current generation is labelled. */
  .ctw-gen { container-type: inline-size; }
  @container (max-width: 580px) {
    .ctw-gen .ctw-gen-lab { font-size: 20px; }
    .ctw-gen .ctw-gen-name { font-size: 28px; }
    .ctw-gen .ctw-gen-seq { font-size: 18px; letter-spacing: 0; }
    .ctw-gen .ctw-gen-seq tspan:nth-child(n+10) { display: none; }
    .ctw-gen-marks text { font-size: 20px; }
    .ctw-gen-marks g:not(.now) text { display: none; }
    .ctw-gen-pick button { padding: 2px 9px; }
  }


  /* Figure: a general model against protein language models */
  .ctw-lm { display: block; width: 100%; height: auto; font-family: inherit; }
  .ctw-lm-grid { stroke: var(--ctw-line); stroke-width: 1; }
  .ctw-lm .ctw-lm-tick, .ctw-lm .ctw-lm-axis { font-size: 11.5px; fill: var(--ctw-muted); }
  .ctw-lm .ctw-lm-name { font-size: 12.5px; fill: var(--ctw-body); }
  .ctw-lm .ctw-lm-name.c1, .ctw-lm .ctw-lm-name.c2 { fill: var(--ctw-ink); font-weight: 600; }
  .ctw-lm-stem { stroke-width: 2.5; stroke-linecap: round; }
  .ctw-lm-stem.p { stroke: var(--ctw-line); } .ctw-lm-stem.c1 { stroke: #9c3a1c; opacity: 0.35; } .ctw-lm-stem.c2 { stroke: #d97757; opacity: 0.35; }
  .ctw-lm-dot.p { fill: #a3aab8; } .ctw-lm-dot.c1 { fill: #9c3a1c; } .ctw-lm-dot.c2 { fill: #d97757; }
  .ctw-lm .ctw-lm-val { font-size: 12px; fill: var(--ctw-muted); font-variant-numeric: tabular-nums; }
  .ctw-lm .ctw-lm-val.c1 { fill: #9c3a1c; font-weight: 700; } .ctw-lm .ctw-lm-val.c2 { fill: #d97757; font-weight: 600; }
  html[data-theme='dark'] .ctw-lm .ctw-lm-val.c1 { fill: #ffb08a; } html[data-theme='dark'] .ctw-lm-dot.c1 { fill: #ffb08a; } html[data-theme='dark'] .ctw-lm-stem.c1 { stroke: #ffb08a; }
  .ctw-lm-key { display: flex; justify-content: center; gap: 18px; font-size: 0.8rem; color: var(--ctw-muted); margin-top: 2px; }
  .ctw-lm-key span { display: inline-flex; align-items: center; gap: 6px; }
  .ctw-lm-key i { width: 10px; height: 10px; border-radius: 50%; display: inline-block; }
  .ctw-lm-key i.c1 { background: #d97757; } .ctw-lm-key i.p { background: #a3aab8; }

  /* Figure: two kinds of tools */
  .ctw-tools { display: block; width: 100%; height: auto; font-family: inherit; }
  .ctw-tools .ctw-tl-seq { font-family: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 11px; letter-spacing: 0.5px; fill: var(--ctw-ink); }
  .ctw-tools .ctw-tl-lab { font-size: 11px; fill: var(--ctw-muted); }
  .ctw-tl-paper rect { fill: var(--ctw-bg); stroke: var(--ctw-line); }
  .ctw-tl-paper line { stroke: var(--ctw-muted); stroke-width: 1.6; stroke-linecap: round; opacity: 0.6; }
  .ctw-tl-thin { fill: none; stroke: #a3aab8; stroke-width: 1.6; }
  .ctw-tl-in path { fill: none; stroke: url(#ctw-tl-gen); stroke-width: 2; opacity: 0.9; }
  .ctw-tl-thick { fill: none; stroke: #9c3a1c; stroke-width: 3; }
  .ctw-tl-pl { fill: var(--ctw-panel); stroke: var(--ctw-line); }
  .ctw-tl-gm { fill: #9c3a1c; }
  .ctw-tools .ctw-tl-node { font-size: 12.5px; fill: var(--ctw-ink); }
  .ctw-tools .ctw-tl-node-gm { fill: #ffffff; font-weight: 600; }
  .ctw-tools .ctw-tl-out { font-size: 12.5px; fill: var(--ctw-ink); }
  .ctw-tools .ctw-tl-score { font-size: 13px; font-weight: 600; fill: #a3aab8; font-variant-numeric: tabular-nums; }
  .ctw-tools .ctw-tl-score-gm { fill: #9c3a1c; font-size: 15px; }
  html[data-theme='dark'] .ctw-tools .ctw-tl-score-gm { fill: #ffb08a; }

  /* A link to the appendix shows its figure in place */
  d-article a.ctw-xref { color: var(--ctw-accent-text); text-decoration: none; border-bottom: 1px dotted currentColor; }
  .ctw-peek { position: fixed; z-index: 1000; width: min(640px, 92vw); max-height: 72vh; overflow: auto; padding: 14px 16px;
    background: var(--global-bg-color, #fff); border: 1px solid var(--ctw-line); border-radius: 10px; box-shadow: 0 12px 32px rgba(0,0,0,0.18);
    opacity: 0; pointer-events: none; transition: opacity 0.12s;
    --ctw-ink: #1d2433; --ctw-body: #3c4454; --ctw-muted: #6b7385; --ctw-line: #d9dde4; --ctw-panel: #f6f7f9; --ctw-bg: #ffffff; }
  html[data-theme='dark'] .ctw-peek { --ctw-ink: #eef0f4; --ctw-body: #cdd2db; --ctw-muted: #9aa2b2; --ctw-line: #3a404c; --ctw-panel: #20242c; --ctw-bg: #1c1c1d; }
  .ctw-peek.on { opacity: 1; pointer-events: auto; }
  .ctw-peek figure { margin: 0; }
  .ctw-peek figcaption { color: var(--ctw-muted); font-size: 0.8rem; margin-top: 6px; }

  /* Figure: specialist models, one general model */
  .ctw-sp { display: block; width: 100%; height: auto; font-family: inherit; }
  /* Figure: three ways to answer */
  .ctw-lay { display: block; width: 100%; max-width: 640px; height: auto; margin: 0 auto; }
  .ctw-lay .lay-edge { stroke: var(--ctw-line); stroke-width: 1; }
  .ctw-lay .lay-mid { fill: var(--ctw-panel); fill-opacity: 0.92; }
  .ctw-lay .lay-top { fill: var(--ctw-bg); fill-opacity: 0.94; }
  .ctw-lay .lay-thread { stroke: var(--ctw-ink); stroke-width: 1.2; stroke-dasharray: 1 4; stroke-linecap: round; }
  .ctw-lay .lay-inkfill { fill: var(--ctw-ink); }
  .ctw-lay .lay-accfill { fill: var(--ctw-accent); }
  .ctw-lay .lay-arrow { fill: none; stroke: var(--ctw-accent); stroke-width: 1.2; stroke-dasharray: 3 3; }
  .ctw-lay .lay-rule { stroke: var(--ctw-line); stroke-width: 1; }
  .ctw-lay .lay-mono { font-family: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 11px; }
  .ctw-lay .lay-ink { fill: var(--ctw-ink); } .ctw-lay .lay-acc { fill: var(--ctw-accent-text); } .ctw-lay .lay-on { fill: #ffffff; }
  .ctw-lay .lay-name { font-family: "Source Serif 4", Charter, Georgia, serif; font-style: italic; font-size: 20px; fill: var(--ctw-ink); }
  .ctw-lay .lay-desc { font-size: 11.5px; fill: var(--ctw-muted); }
  .ctw-lay .lay-step { font-family: "Source Serif 4", Charter, Georgia, serif; font-style: italic; font-size: 13px; fill: var(--ctw-muted); }
  .ctw-sp-v { display: none; }
  @media (max-width: 600px) {
    .ctw-sp-h { display: none; } .ctw-sp-v { display: block; max-width: 420px; margin: 0 auto; }
    .ctw-sp-v .sp-name { font-size: 15px; } .ctw-sp-v .sp-shared { font-size: 15px; } .ctw-sp-v .sp-gmname { font-size: 14px; }
    .ctw-sp-v .sp-desc { font-size: 16px; } .ctw-sp-v .sp-seq { font-size: 12.5px; }
  }
  .ctw-sp .sp-name { font-size: 10.5px; fill: var(--ctw-muted); letter-spacing: 0.01em; }
  .ctw-sp .sp-own { stroke: var(--ctw-muted); stroke-width: 1; }
  .ctw-sp .sp-hair { stroke: var(--ctw-line); stroke-width: 1; }
  .ctw-sp .sp-shared { font-size: 10.5px; font-style: italic; fill: var(--ctw-accent-text); }
  .ctw-sp .sp-desc { font-family: "Source Serif 4", Charter, Georgia, serif; font-style: italic; font-size: 11px; fill: var(--ctw-ink); }
  .ctw-sp .sp-seq { font-family: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 9.5px; letter-spacing: 0.5px; fill: var(--ctw-ink); }
  .ctw-sp .sp-gm { stroke: var(--ctw-accent); stroke-width: 1.4; }
  .ctw-sp .sp-gmname { font-size: 10.5px; fill: var(--ctw-accent-text); letter-spacing: 0.01em; }

  /* On phones, figures with text inside keep a readable size and scroll sideways. */
  @media (max-width: 999px) {
    d-article figure.ctw-scroll figcaption::before { content: "Scroll sideways to see the whole figure. "; font-style: italic; }
    d-article figure.ctw-scroll { overflow-x: auto; -webkit-overflow-scrolling: touch; }
    d-article figure.ctw-scroll > svg, d-article figure.ctw-scroll .ctw-gen svg { min-width: 560px; }
    d-article figure.ctw-scroll .ctw-gen { min-width: 560px; }
    d-article figure.ctw-scroll figcaption { position: sticky; left: 0; max-width: calc(100vw - 32px); }
  }
  .ctw-nogl { display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; }
  .ctw-nogl img { max-width: 70%; max-height: 85%; }
  .ctw-nogl-note { font-size: 0.8rem; color: var(--ctw-muted); text-align: center; padding: 1rem; }

  /* Figure: beyond language, a pile of cards */
  .ctw-col { display: block; width: 100%; height: auto; font-family: inherit; }
  .ctw-col .c-card { fill: #ffffff; stroke: #dde1e8; }
  .ctw-col .c-ink { fill: var(--ctw-ink); } .ctw-col .c-muted { fill: var(--ctw-muted); }
  .ctw-col .c-inkline { stroke: var(--ctw-ink); } .ctw-col .c-mutedline { stroke: var(--ctw-muted); }
  .ctw-col .c-mol { color: var(--ctw-ink); }
  html[data-theme='dark'] .ctw-col .c-card { fill: #262a31; stroke: #3a404c; }
  html[data-theme='dark'] .ctw-col path[style*="fill:#FF0000"] { fill: #ff7a70 !important; }
  html[data-theme='dark'] .ctw-col path[style*="stroke:#FF0000"] { stroke: #ff7a70 !important; }

  /* Read first: two earlier posts, each with a folded TL;DR */
  d-article .ctw-readfirst { border-top: 1px solid var(--ctw-line); border-bottom: 1px solid var(--ctw-line); padding: 0.6rem 0; margin: -0.8rem 0 2rem; font-size: 0.92rem; }
  d-article .ctw-readfirst p { margin: 0 0 0.25rem; font-size: 0.85rem; color: var(--ctw-muted); }
  d-article .ctw-readfirst details { margin: 0.2rem 0; padding: 0; background: none; border-radius: 0; }
  d-article .ctw-readfirst summary { cursor: pointer; color: var(--ctw-body); list-style: none; font-family: "Source Serif 4", Charter, Georgia, serif; }
  d-article .ctw-readfirst summary::-webkit-details-marker { display: none; }
  d-article .ctw-readfirst summary::before { content: "▸"; display: inline-block; width: 1em; color: var(--ctw-muted); }
  d-article .ctw-readfirst details[open] summary::before { content: "▾"; }
  d-article .ctw-readfirst ul { margin: 0.35rem 0 0.35rem 1em; padding-left: 1.1rem; }
  d-article .ctw-readfirst li { font-size: 0.9rem; line-height: 1.5; margin: 0.15rem 0; color: var(--ctw-body); }
  d-article .ctw-readfirst details a { margin-left: 1em; font-size: 0.88rem; }

  /* Expandable notes */
  d-article details.ctw-note { margin: -0.4rem 0 1.4rem; padding: 0.1rem 0 0.1rem 0.9rem; border-left: 2px solid var(--ctw-line); background: none; border-radius: 0; }
  d-article details.ctw-note summary { cursor: pointer; color: var(--ctw-muted); font-size: 0.88rem; list-style: none; }
  d-article details.ctw-note summary::-webkit-details-marker { display: none; }
  d-article details.ctw-note summary::before { content: "+ "; color: var(--ctw-accent-text); font-weight: 600; }
  d-article details.ctw-note[open] summary::before { content: "− "; }
  d-article details.ctw-note p { font-size: 0.92rem; line-height: 1.6; margin: 0.5rem 0 0.2rem; }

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
We call them language models because they started on language. But a model can learn from far more than language: code that draws a room, the sequence of a protein, the coordinates of every atom in it. Pretraining has been moving into that kind of data, and the further it goes, the more a model has to work out on its own rather than read from what people wrote.
</div>

<div class="ctw-readfirst" markdown="0">
  <p>Read first:</p>
  <details>
    <summary>Claude was trained on protein sequences at scale</summary>
    <ul>
      <li>Given the start of a little-studied bacterial protein, Claude Fable 5.2 and Opus 5.5 predict the next amino acid; on a shuffled copy they cannot. No other model we tested comes close.</li>
      <li>Like a protein language model, they do better on larger protein families, including families with no papers at all.</li>
      <li>Fable 5.2 beats every open protein language model we ran; Opus 5.5 is level with ProtGPT3-10B.</li>
    </ul>
    <a href="{{ '/blog/2026/claude-opus-5-5-protein-sequences/' | relative_url }}">Read the post →</a>
  </details>
  <details>
    <summary>LLMs can learn PDB files and 3D geometry</summary>
    <ul>
      <li>Two models learned PDB. Of the models we tested, only Claude Fable 5.2 and Opus 5.5 continue a protein's PDB file by one residue clearly better than copying the most similar pieces of known structures, even for proteins released after their training. Given the same coordinates as a plain table, they lose that edge.</li>
      <li>What they learned is geometry, not text. Rotate and shift the coordinates of the partial structure, and the predicted residue rotates and shifts with them, though the model is never told the rotation or shift. Most other models' answers, the open-weight ones most of all, depend on how the protein is turned.</li>
      <li>What they learned is local. They cannot yet fold a protein, or fit two chains together without clues, unless they have seen it or a relative. We believe models will learn this, and argue why below.</li>
      <li>Thinking is not intrinsic understanding. Today the two even interfere: when Fable thinks, its next residue gets much worse, while a model that did not know the answer is helped. We believe future models will combine the two, and argue why below.</li>
      <li>Other models work out 3D geometry too, but often don't write PDB. Putting one chain of a complex back in place, GPT models do far better giving only the rotation and shift than rewriting the chain.</li>
    </ul>
    <a href="https://phylo.bio/research/llm-protein-structure">Read the post →</a>
  </details>
</div>

## A spectrum of descriptions

Take a kitchen. You can describe it with a word, a sentence, a scene file for Blender or three.js, or a 3D scan. A protein can be described in the same four ways: by its name, its sequence, a PDB file, or the density map an experiment measures.

{% include compressing-the-world/spectrum.html %}

From left to right in the figure, each description keeps more. The word says only what the room is for, and the scene file holds enough to draw it. The scan records every surface, along with what the scene file leaves out: the angle it was taken from, a cup on the counter, noise in every point. The PDB file is already a compression: several hundred atoms fitted into a cloud of measured density.

Going from right to left, each step is a compression. Someone decided what mattered and threw the rest away. A word is the end of that process. It packs a whole room into one token, and that works only because every reader has seen a kitchen.

Pretraining compresses whatever data it is given. Science is full of such compressions: Kepler's three laws stand in for every position of the planets that Tycho Brahe recorded. On the left, pretraining learns compressions people have already made. Further right, more of that work falls to the model, which has to find the room in a pile of coordinates.

## Pretraining moves right

Language came first. From what people wrote, models learned a great deal about the world, but only what people chose to write.

Code came next. It describes things precisely enough for a machine to run, and much of it describes space: SVG, three.js, Blender. From it, models learned to place, rotate and move objects. Take a two-chain protein complex written as a 3D scene, move one chain away and give a few contacts as clues: GPT-6.2 Astra puts it back 89% of the time, about as often as a geometry solver (90%). GPT-6 Astra has also begun to act in the physical world: in an early benchmark it drove a pair of robot arms through desk tasks, finishing 7 of 100 where a dedicated robot model finished none<d-cite key="decoder2026gpt6"></d-cite>.

Scientific data is following. A protein structure is stored as text in a PDB file<d-cite key="berman2000pdb"></d-cite>: one line per atom, three coordinates in a frame chosen by whoever solved it. Claude Fable 5.2 and Opus 5.5 learned these files, most likely in pretraining. Given the first part of a protein backbone, they write the coordinates of the next residue directly, without thinking. On the angle that sets where that residue goes, their median error is 3.8° for Fable and 5.7° for Opus 5.5, and 4.4° and 5.9° on proteins released after their training. No other model we tested beats a baseline that copies similar known fragments (9.3°, and 12.1° on the new proteins).

{% include compressing-the-world/generations.html %}


What Fable learned is the geometry behind the numbers. Rotate the structure at random and every coordinate in the file becomes a number no model has seen. Fable's error stays at 3.8°. Its predictions approximately respect SE(3), the rotations and shifts of 3D space: rotate or shift the protein, and the predicted residue moves with it. Many structure models build this symmetry into their architecture<d-cite key="jumper2021alphafold"></d-cite>. Fable found it in the data. Other models apply it only as far as they learned PDB files: rotating the protein changes Fable's answers by 0.3°, Opus 5's by 1.7°, and open-weight models' by 12° or more.

{% include compressing-the-world/rotation.html %}

(The full experiments are in <a href="https://phylo.bio/research/llm-protein-structure">LLMs can learn PDB files and 3D geometry</a>.)

This compression has limits. It generalizes to new proteins only for local geometry. Given the start of a chain and its sequence, Fable writes the rest well only when a related protein's structure was already public; without one it reaches 0.37 lDDT (a 0-to-1 score of agreement with the true structure), against 0.87 for the structure predictor ESMFold<d-cite key="lin2023esmfold"></d-cite>. And it answers best without thinking: on the 57 of 123 cases from new proteins where Fable chose to think, its error on the next residue rose from 3.9° to 23.0°.

## Why compress more?

The latest Claude models can continue a PDB file. Does that matter, when AlphaFold<d-cite key="jumper2021alphafold"></d-cite> predicts structures better?

A calculator multiplies without error, and models will keep using one. Still, we want a model to understand multiplication: that order does not matter, that it distributes over addition, that it scales areas and rates. Those properties reach well beyond multiplication; algebra and physics are built on them. A calculator returns the product; knowing these properties is what lets a model use multiplication in problems nobody has posed yet.

Such rules come from compression, but not from every kind. gzip shortens a PDB file by finding repeated strings, and none of that helps with the next protein. A model compresses data into its weights by learning to predict it, and when there is too much data to memorize case by case, the only way to predict well is to find the rules that generate it. And when one model compresses many kinds of data together, a rule they share needs to be learned only once. A kitchen and a protein live in the same 3D space, and rotating either one is the same rigid-body mathematics.

{% include compressing-the-world/one-grammar.html %}

Not all tools are the same. A calculator runs exact rules. A protein language model or a structure predictor is different, because it is itself a compression of one kind of data. A general model that compresses the same data, together with everything else, becomes that tool, and a better one, because it brings in what it learned elsewhere. This has already happened for sequences: Fable predicts the next amino acid of little-studied proteins better than any open protein language model we tested<d-cite key="tu2026bioseq"></d-cite>. For structure, AlphaFold is still well ahead, but it has no data a general model lacks. It compresses the same public structures and sequences. The rules of the whole fold are already in that data. Fable has not found them yet; finding them depends on how the data is represented and how the model is trained. We believe a general model will find them, and then write out coordinates directly, better than AlphaFold does. Until then, a model that understands structure is what knows when to call AlphaFold, and whether its answer makes sense.

{% include compressing-the-world/foundation.html %}

Thinking cannot replace compression either. A model's intrinsic understanding is the principles it learned by compressing data, used at once, like intuition; thinking is computation done in words, step by step. Thinking can derive new facts from those principles, but it cannot supply one the model never compressed. In Fable today, thinking overrides what the model learned. We believe the two will be trained to work together, intrinsic understanding supplying the principles and thinking working out the rest, and that a model that has compressed more gives its thinking more to build on. A better model does not choose among these. It answers from what it has learned, thinks where something has to be worked out, and calls a tool where one is exact or stronger.

{% include compressing-the-world/layers.html %}

## What is left to compress

Compressing harder can only find what is in the data.

So the first step is to use the data we already have, which reaches far beyond language: protein sequences and structures, raw sequencing, single cells, molecules, crystals, spectra, 3D scenes, star catalogs. All of it describes the world and can be training data, yet most of it has never been part of pretraining. Fable's grasp of PDB comes from just a small slice of this data. And how data is represented matters as much as what it holds: the same coordinates, written as a PDB file, a plain table or a 3D scene, can give the same model very different results: as a plain table instead of a PDB file, Fable loses its edge over the fragment baseline.

{% include compressing-the-world/beyond-language.html %}

<details class="ctw-note" markdown="1">
<summary>Note: the raw data is messier</summary>

Data on the right of the spectrum is noisier than prose. Sequencing reads carry errors, structures carry the biases of how they were solved, and much of it repeats. Nobody cleaned it for reading. That is also why it is worth compressing: separating signal from noise is the work people did at the left end, and here the model has to do it itself.

</details>

But existing records are finite. They grow only as fast as people measure (the PDB adds about seventeen thousand structures a year<d-cite key="rcsb2026growth"></d-cite>), and they hold what others chose to study, for their own questions.

Beyond the records, new data has to come from the world itself. An agent acts and the world answers<d-cite key="sutton2018reinforcement"></d-cite>: a compiler returns an error, a proof checker accepts or rejects a proof, an experiment returns a measurement. These are answers to the model's own questions, asked where it is least sure, and because they come from acting, they reveal cause: change one amino acid, measure the protein, and the difference tells you what that amino acid does. When these answers are compressed with everything else, what one of them teaches about chemistry or geometry carries to other domains.

<details class="ctw-note" markdown="1">
<summary>Note: why not generate more data?</summary>

Generated data comes in three kinds. A model's own output holds nothing it did not already know. Another model's output, such as AlphaFold's predicted structures, can pass on what that model learned, but no more. A simulator produces whatever its equations allow. All three help a model work out what is already implied; none can tell it what has never been tested in the world.

</details>

In code and mathematics, this loop of acting and learning from the answer already runs, because the world answers in seconds, and models have improved fastest there. In biology it is just starting. Each question needs an experiment and each answer takes weeks; a lab in the loop lets a model propose the experiment and learn from the result. With each answer this costly, choosing which question to ask matters most, and that choice depends on how much the model already understands.

<details class="ctw-note" markdown="1">
<summary>Note: why the lab is slow</summary>

An experiment needs a sample, an instrument and someone to run it, and it often fails or needs repeating. Its answer is noisy and covers one condition. Automated labs run many experiments in parallel and shorten the wait, but each answer still costs far more than a line of code.

</details>

Language models began by compressing what people wrote. Moving right, they compress sequences, structures and scenes. Past the right end of the spectrum lies what nobody has recorded yet, and to learn it, we have to ask the world. We call them language models because they started on language. What they are learning to compress is the world.

## Acknowledgments

We thank Serena Zhang for feedback on this essay.
