---
layout: distill
title: "How Far Are We from AI Solving Biology?"
description: "Which blockers stand in the way, and which can AI greatly speed up?"
date: 2026-12-20
tags: [AI, biology, science]
categories: blog
permalink: /blog/preview/how-far-are-we-from-ai-solving-biology/
preview: true
sitemap: false
bilingual: true
bibliography: 2026-12-20-ai-solving-biology.bib
toc:
  - name: "Information and Intelligence"
    name_zh: "信息与智能"
  - name: "Where Do We Get Stuck?"
    name_zh: "卡在哪里？"
    subsections:
      - name: "Stuck on intelligence"
        name_zh: "卡在智能"
      - name: "Stuck on information"
        name_zh: "卡在信息"
  - name: "What Can AI Change?"
    name_zh: "AI 能改变什么？"
  - name: "So, How Far Are We?"
    name_zh: "所以，我们还有多远？"

authors:
  - name: Xinming Tu
    url: "https://xinmingtu.cn"
  - name: Yikai Luo
    url: "https://amp.profiles.ucsf.edu/yikai.luo"

_styles: |
  /* Match the typography and figure spacing in Compressing the World. */
  d-article {
    --bio-ink: #1d2433;
    --bio-body: #3c4454;
    --bio-muted: #6b7385;
    --bio-accent: #d97757;
  }
  html[data-theme="dark"] d-article {
    --bio-ink: #eef0f4;
    --bio-body: #cdd2db;
    --bio-muted: #9aa2b2;
    --bio-accent: #e08a6c;
  }
  /* Use the same reading column as the protein sequence post on tablets and desktop. */
  @media (min-width: 768px) {
    html body d-title h1 { font-size: 34px; font-weight: 600; line-height: 1.18; letter-spacing: -0.025em; text-wrap: balance; }
    html body d-title p { font-size: 18px; line-height: 1.55; }
  }
  @media (min-width: 768px) and (max-width: 1179px) {
    html body d-title,
    html body d-byline,
    html body d-article {
      grid-template-columns: [screen-start] minmax(16px, 1fr) [page-start middle-start text-start] repeat(8, minmax(0, 63.5px)) [text-end middle-end page-end] minmax(16px, 1fr) [screen-end];
      column-gap: 16px;
    }
    d-article d-contents {
      grid-column: text; grid-row: auto; justify-self: stretch; display: block;
      width: auto; padding: 1rem; margin: 0 0 1.5rem;
      border: 1px solid var(--global-divider-color);
    }
  }
  @media (min-width: 1180px) {
    html body d-title,
    html body d-byline,
    html body d-article {
      grid-template-columns: [screen-start] 1fr [page-start kicker-start] 60px [middle-start] 60px [text-start kicker-end] repeat(8, minmax(0, 53px)) [text-end gutter-start] 60px [middle-end] 60px [page-end gutter-end] 1fr [screen-end];
      column-gap: 32px;
    }
    d-article > figure.bio-history {
      grid-column: middle;
    }
  }
  d-byline .authors-affiliations h3:nth-child(2),
  d-byline .authors-affiliations p.affiliation { display: none; }
  d-byline .authors-affiliations.grid { grid-template-columns: 1fr; }
  .distill .lang-switch-container {
    max-width: 680px; margin: 0 auto 1rem; padding: 0 1rem;
  }
  @media (min-width: 768px) and (max-width: 1179px) {
    .distill .lang-switch-container { max-width: 652px; }
  }
  html body d-article h2 {
    color: var(--bio-ink); font-size: 26px; font-weight: 600; letter-spacing: -0.01em;
    line-height: 1.25; margin-top: 2.2rem; margin-bottom: 0.6em; scroll-margin-top: 72px;
  }
  d-article p { color: var(--bio-body); }
  d-article .bio-lede {
    border-left: 3px solid var(--bio-accent); font-size: 1.06rem; line-height: 1.7;
    margin: 0.3rem 0 2rem; padding: 0.1rem 0 0.1rem 1rem;
  }
  d-article .bio-lede p { margin: 0; }
  d-article .bio-lede p + p { margin-top: 0.8em; }
  d-article .bio-quote {
    font-size: 1.2rem; font-style: italic; line-height: 1.55; margin: 1.6rem 0 1.8rem;
    padding: 1.3rem 1.6rem; border-radius: 10px; text-wrap: pretty;
    background: var(--bio-accent-soft); color: var(--bio-ink);
  }
  d-article [lang="zh-Hans"] p { line-height: 1.8; }
  .bio-cite { white-space: nowrap; } /* keeps Chinese punctuation on the citation's line */
  /* A word that opens a side note below its paragraph. */
  d-article .bio-term { display: inline; margin: 0; padding: 0; border: 0; border-bottom: 1.5px dotted var(--bio-accent-text); border-radius: 0; background: none; font: inherit; color: var(--bio-accent-text); cursor: pointer; }
  d-article .bio-term::after { content: "+"; margin-left: 0.15em; font-size: 0.8em; font-weight: 600; }
  d-article .bio-term[aria-expanded="true"]::after { content: "−"; }
  d-article .bio-term:focus-visible { outline: 2px solid var(--bio-accent); outline-offset: 2px; }
  d-article .bio-term-note { display: block; margin-top: 0.7em; padding: 0.7rem 0.9rem; border-radius: 8px; background: var(--bio-panel); font-size: 0.9em; line-height: 1.6; }
  d-article .bio-term-note[hidden] { display: none; }
  d-article .bio-quote[lang="zh-Hans"] { font-style: normal; }
  @font-face {
    font-family: "Inter"; font-weight: 400 600; font-display: swap;
    src: url("/assets/fonts/inter/inter-latin.woff2") format("woff2");
  }
  d-article {
    --bio-bg: var(--global-bg-color);
    --bio-line: #d9dde4; --bio-panel: #f6f7f9;
    --bio-accent-text: #b4532f; --bio-accent-soft: #fbeee8;
  }
  html[data-theme="dark"] d-article {
    --bio-line: #3a404c; --bio-panel: #20242c;
    --bio-accent-text: #eda48a; --bio-accent-soft: #4a3229;
  }
  d-article figure.bio-history {
    margin: 1.6rem 0 2rem; min-width: 0;
    font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    font-variant-numeric: tabular-nums;
  }
  .bio-plate {
    display: block; width: 100%; padding: 0; border: 0; background: transparent;
    text-align: left; font: inherit; color: var(--bio-body); cursor: zoom-in;
    font-size: 0.85rem; line-height: 1.43; container-type: inline-size;
  }
  .bio-plate svg { display: block; width: 100%; height: auto; }
  .bio-heading { display: block; font-size: 1.02rem; font-weight: 600; color: var(--bio-ink); }
  .bio-plate b { display: block; margin-bottom: 0.2em; color: var(--bio-ink); font-weight: 600; }
  .bio-interval {
    font-family: "Source Serif 4", Charter, Georgia, serif; color: var(--bio-accent-text);
    font-size: clamp(1.18rem, 3.35cqw, 1.68rem); line-height: 1.22; font-weight: 600;
  }
  .bio-note { display: block; font-size: 0.76rem; line-height: 1.45; color: var(--bio-muted); margin-top: 0.35em; }
  .bio-pair {
    display: grid; grid-template-columns: 1fr 30% 1fr; align-items: start;
    gap: 0.7rem; padding: 1rem 0; text-align: center;
  }
  .bio-pair + .bio-pair { border-top: 1px solid var(--bio-line); }
  .bio-event svg { width: 5.25em; margin: 0 auto .55em; }
  .bio-event span { display: block; max-width: 17em; text-wrap: balance; margin: auto; }
  .bio-pair .bio-interval { padding-top: .65em; }
  .bio-interval svg { margin: .32em auto 0; width: 92%; }
  .bio-milestone {
    display: grid; grid-template-columns: 13% 1fr 23%; column-gap: 4%;
    align-items: center; position: relative; padding: 0.9rem 0;
  }
  .bio-milestone > svg { max-width: 5.2em; justify-self: center; }
  .bio-milestone::before {
    content: ""; position: absolute; left: 17%; inset-block: 0; width: 1.5px; background: var(--bio-line);
  }
  .bio-note + .bio-milestone::before { top: 50%; }
  .bio-milestone:last-child::before { bottom: 50%; }
  .bio-milestone::after {
    content: ""; position: absolute; left: calc(17% - 4px); top: calc(50% - 5px);
    width: 10px; height: 10px; border-radius: 50%; border: 2px solid var(--bio-accent);
    background: var(--bio-bg); box-sizing: border-box;
  }
  .bio-detail { padding-left: 1.3rem; text-wrap: pretty; }
  .bio-milestone .bio-interval { text-align: right; }
  .bio-note + .bio-milestone .bio-interval { color: var(--bio-muted); font: inherit; }
  .bio-history dialog {
    width: min(94vw, 1000px); max-height: 92vh; border: 0; border-radius: 8px;
    padding: clamp(1rem, 3vw, 2.5rem); background: var(--bio-bg); margin: auto;
  }
  .bio-history dialog::backdrop { background: rgba(12,15,21,.58); }
  .bio-history dialog .bio-plate { font-size: 1.04rem; cursor: zoom-out; }
  .bio-history dialog .bio-heading { padding-right: 2rem; }
  .bio-close { position: absolute; top: .5rem; right: .5rem; border: 0; background: none;
    font: 1.4rem/1 sans-serif; width: 40px; height: 40px; color: var(--bio-ink); cursor: pointer; }
  @container (max-width: 535px) {
    .bio-pair { grid-template-columns: repeat(2, 1fr); gap: .6rem 1rem; }
    .bio-pair .bio-interval { grid-column: 1 / -1; grid-row: 1; padding: 0; }
    .bio-interval svg { width: 47%; margin-top: .08em; }
    .bio-milestone { grid-template-columns: 15% 1fr; gap: .25rem 4%; }
    .bio-milestone::before { left: 19%; }
    .bio-milestone::after { left: calc(19% - 4px); }
    .bio-milestone > svg { grid-row: 1 / 3; }
    .bio-milestone .bio-interval { grid-column: 2; text-align: left; padding-left: 1rem; }
    .bio-detail { padding-left: 1rem; }
    .bio-note + .bio-milestone .bio-interval { display: none; }
  }
  d-article figure.bio-history figcaption {
    margin-top: 0.65rem; color: var(--bio-muted) !important; font-size: 0.83rem; line-height: 1.45;
  }
  d-article figure.bio-history figcaption a { color: inherit !important; border-bottom: 1px solid var(--bio-line); }
  d-article figure.bio-history figcaption a:hover { color: var(--bio-accent-text) !important; }
  .bio-history .bio-event span, .bio-history .bio-detail { color: var(--bio-body); }
  .bio-history figcaption > span { color: var(--bio-muted); }
  /* Fold-out tables, closed by default. On phones each row becomes a block with its own labels. */
  d-article details.bio-times {
    margin: 1rem 0; padding: 0; border: 1px solid var(--bio-line); border-radius: 10px; min-width: 0; background: none;
    font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  }
  d-article details.bio-times summary { margin: 0; padding: 0.75rem 1rem; cursor: pointer; color: var(--bio-ink); font-size: 0.95rem; font-weight: 600; line-height: 1.4; }
  d-article details.bio-times summary:hover { color: var(--bio-accent-text); }
  d-article details.bio-times table { display: table; width: 100%; margin: 0; border-collapse: collapse; }
  d-article details.bio-times :is(th, td) {
    padding: 0.6rem 0.7rem; border: 0; border-top: 1px solid var(--bio-line); background: none;
    color: var(--bio-body); font-size: 0.82rem; line-height: 1.5; text-align: left; vertical-align: top;
  }
  d-article details.bio-times th { color: var(--bio-muted); font-weight: 500; }
  d-article details.bio-times td:first-child { color: var(--bio-ink); font-weight: 600; }
  d-article details.bio-proc td:first-child { width: 31%; }
  d-article details.bio-proc td:nth-child(2) { width: 31%; }
  d-article details.bio-proc td:nth-child(3) { width: 38%; }
  d-article details.bio-drug td:first-child { width: 20%; }
  d-article details.bio-drug td:nth-child(2) { width: 16%; }
  d-article details.bio-drug td:nth-child(3) { width: 33%; }
  d-article details.bio-drug td:nth-child(4) { width: 31%; }
  d-article details.bio-times :is(th, td):first-child { padding-left: 1rem; }
  d-article details.bio-times tbody tr:first-child td { padding-top: 0.6rem; }
  d-article details.bio-times p { font-family: inherit; margin: 0; padding: 0.7rem 1rem; border-top: 1px solid var(--bio-line); color: var(--bio-muted); font-size: 0.78rem; line-height: 1.5; }
  d-article details.bio-times + p { margin-top: 1.4rem; }
  @media (max-width: 600px) {
    d-article details.bio-times thead { display: none; }
    d-article details.bio-times :is(table, tbody, tr) { display: block; width: 100%; }
    d-article details.bio-times tr { padding: 0.7rem 1rem; border-top: 1px solid var(--bio-line); }
    d-article details.bio-times tr td:nth-child(n) { display: flex; gap: 0.75rem; width: auto; padding: 0.12rem 0; border: 0; }
    d-article details.bio-times tbody tr:first-child td { padding-top: 0.12rem; }
    d-article details.bio-times td[data-label]::before { content: attr(data-label); flex: 0 0 6.2rem; color: var(--bio-muted); font-size: 0.74rem; }
  }
  /* The figures are pages in assets/ai-solving-biology/, shown in iframes so their CSS and JS stay apart from the theme.
     Each follows the site theme and sets its iframe's height (embed.js); aspect-ratio reserves the space until then. */
  html body d-article h3 { margin: 1.7rem 0 0.7rem; color: var(--bio-ink); font-size: 19px; font-weight: 600; line-height: 1.35; letter-spacing: -0.01em; }
  d-article figure.bio-fig { margin: 1.6rem 0 2rem; min-width: 0; }
  d-article figure.bio-fig iframe { display: block; width: 100%; height: auto; border: 0; background: transparent; }
  @media (min-width: 1180px) { d-article > figure.bio-fig { grid-column: middle; } }
  d-article figure.bio-fig figcaption {
    margin-top: 0.65rem; color: var(--bio-muted) !important; font-size: 0.83rem; line-height: 1.45;
  }
---

<div class="bio-lede">
<div class="lang-en" lang="en">
  <p>AI keeps getting stronger and cheaper. Many people say it will soon solve biology and cure most diseases<d-cite key="amodei2024"></d-cite>. But “solving biology” is hard to define, because new questions keep appearing. History gives us something more concrete: past discoveries show what the key blockers were.</p>
  <p>Take the DNA double helix. In early 1953, Watson and Crick built the final model in a matter of weeks<d-cite key="watson1953"></d-cite>, but those weeks rested on four decades of technology and data. X-ray diffraction by crystals was discovered in 1912<d-cite key="friedrich1913"></d-cite>, yet a clear X-ray image of DNA came only in 1952<d-cite key="franklin1953"></d-cite>. The other key clue was the ratio of the bases, reported in 1950: roughly equal amounts of A and T, and of G and C<d-cite key="chargaff1950"></d-cite>.</p>
  <p>If today’s AI had existed then, how much shorter would those four decades have been? That depends on which blockers AI can remove, and on what limits progress once they are gone. Those are the questions this post addresses.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p>AI 越来越强，也越来越便宜。很多人说，它很快就能“解决生物学”，治愈大多数疾病<span class="bio-cite"><d-cite key="amodei2024"></d-cite>。</span>但“解决生物学”本身就很难界定，因为新的问题会不断出现。更具体的切入点是历史：回看过去的重大发现，就能看清当时的关键阻碍在哪里。</p>
  <p>以 DNA 双螺旋为例。1953 年初，Watson 和 Crick 只用几周就搭出了最终的模型<span class="bio-cite"><d-cite key="watson1953"></d-cite>，</span>背后却是四十年的技术和数据积累。晶体的 X 射线衍射 1912 年就发现了<span class="bio-cite"><d-cite key="friedrich1913"></d-cite>，</span>但直到 1952 年，才有了清晰的 DNA 衍射图<span class="bio-cite"><d-cite key="franklin1953"></d-cite>。</span>另一条关键线索是碱基的比例：1950 年，Chargaff 报告 A 与 T、G 与 C 的含量大致相等<span class="bio-cite"><d-cite key="chargaff1950"></d-cite>。</span></p>
  <p>如果当时就有今天的 AI，这四十年能缩短多少？这取决于 AI 能消除哪些阻碍，以及这些阻碍消除后，接下来的限制又是什么。这也是本文要讨论的问题。</p>
</div>
</div>
<h2 data-part="01" id="information-and-intelligence"><span class="lang-en">Information and Intelligence</span><span class="lang-zh" lang="zh-Hans">信息与智能</span></h2>

<div class="lang-en" lang="en">
  <p>Let’s start with what natural science actually does. We’ll use two words: information and intelligence.</p>
  <p>By <button type="button" class="bio-term" aria-expanded="false" aria-controls="bio-info-en">information</button> we mean the data we have about the world: measurements, experimental results, sequences, images and papers.<span class="bio-term-note" id="bio-info-en" hidden>Information theory measures information by how much uncertainty it removes<d-cite key="shannon1948"></d-cite>. Here we use the term more broadly, to refer to the data themselves.</span></p>
  <p>Intelligence is what we get by compressing information: the knowledge and principles we use to predict and act, together with the reasoning that uses them. We don’t separate knowledge from intelligence, because without knowledge there is nothing to reason with. The ability to compress is part of intelligence too, since better intelligence pulls more out of the same records. We wrote about this compression in <a href="/blog/2026/compressing-the-world/">Compressing the World</a>.</p>
  <p>The same content can sit on either side. The double helix printed in a paper is information. Once a person or a model has learned it and can use it to reason about new cases, it is part of intelligence.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p>先从自然科学在做什么说起。我们用两个词概括：信息和智能。</p>
  <p><button type="button" class="bio-term" aria-expanded="false" aria-controls="bio-info-zh">信息</button>，指我们已经获得的关于世界的数据，包括测量数据、实验结果、序列、图像和论文。<span class="bio-term-note" id="bio-info-zh" hidden>在信息论里，信息的多少由它消除了多少不确定性来衡量<span class="bio-cite"><d-cite key="shannon1948"></d-cite>。</span>本文的用法更宽泛，指的是数据本身。</span></p>
  <p>智能是压缩信息之后得到的东西，包括能用来预测和指导行动的知识与规律，也包括运用它们去推理的能力。这里我们不把知识和智能拆开，因为没有知识，就无从推理。压缩的能力也是智能的一部分：智能越强，从同样的数据里提炼出来的东西就越多。关于压缩，我们之前写过一篇 <a href="/blog/2026/compressing-the-world/">Compressing the World</a>。</p>
  <p>同一份内容，可以是信息，也可以是智能。印在论文里的双螺旋结构是信息；一旦人或者模型掌握了它，能用它来推断新的情况，它就成了智能的一部分。</p>
</div>

<p class="bio-quote lang-en" lang="en">Natural science itself is a loop: it uses information to improve intelligence, and then uses that intelligence to gather more information from the world. With each turn, we understand the world more deeply.</p>
<p class="bio-quote lang-zh" lang="zh-Hans">自然科学本身就是一个循环：用信息提升智能，再用智能从世界获取更多信息。每转一圈，我们对世界的理解就更深一层。</p>

<figure class="bio-fig" markdown="0">
  <iframe src="/assets/ai-solving-biology/fig3/" title="The world, information and intelligence" loading="lazy" style="aspect-ratio: 960 / 376"></iframe>
  <figcaption><span class="lang-en" lang="en">How information and intelligence reinforce each other. Orange arrows indicate the steps aided by intelligence. Illustrations are schematic.</span><span class="lang-zh" lang="zh-Hans">信息和智能怎样互相推动。橙色箭头表示智能能帮上忙的地方。图为示意。</span></figcaption>
</figure>

<div class="lang-en" lang="en">
  <p><strong>Intelligence comes from information.</strong> A single experiment answers the question someone had at the time. Pool enough of them, and a person or a model can pick up a rule that works elsewhere.</p>
  <p><strong>Intelligence helps us compress information.</strong> Two people can read the same records and come away with different things. One of them may find a few principles that explain most of the observations, which lets us predict cases we haven’t seen.</p>
  <p><strong>Intelligence helps us measure and intervene.</strong> The better we understand a problem, the easier it is to see what to measure next, or where to intervene. Sometimes it also tells us what tool to invent. What comes back makes the next round of intelligence stronger.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p><strong>智能来自信息。</strong> 单个实验通常只回答当时提出的那个具体问题。把足够多的实验结果放到一起，人或者模型就能从中找出一条在别处也能用的规律。</p>
  <p><strong>智能帮助我们压缩信息。</strong> 同样一份记录，不同的人读完看到的可能完全不一样。有人能从中提炼出几条规律，解释大部分现象，从而预测还没见过的情况。</p>
  <p><strong>智能帮助我们测量和干预。</strong> 对问题理解得越深，就越容易看出下一步该测量什么、在哪里干预，有时还能看出需要发明什么新工具。这样得到的新数据，又会让下一轮的智能更强。</p>
</div>

<div class="lang-en" lang="en">
  <p>In natural science, new information has to come from the world, by measuring it or intervening in it. When a question stays open for a long time, this loop is stuck somewhere.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p>在自然科学里，新的信息只能从世界里来，要么测量，要么干预之后再看结果。一个问题迟迟解不开，说明这个循环在某处卡住了。</p>
</div>

<h2 data-part="02" id="where-do-we-get-stuck"><span class="lang-en">Where Do We Get Stuck?</span><span class="lang-zh" lang="zh-Hans">卡在哪里？</span></h2>

<div class="lang-en" lang="en">
  <p>A question can be stuck on intelligence or on information. When it is stuck on intelligence, the blocker is insight. When it is stuck on information, there are three possible blockers: technology, scale and waiting.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p>一个问题可能卡在智能，也可能卡在信息。卡在智能，缺的是 insight。卡在信息，有三种可能：技术、规模和周期。</p>
</div>

<figure class="bio-fig" markdown="0">
  <iframe src="/assets/ai-solving-biology/fig4/" title="The four blockers" loading="lazy" style="aspect-ratio: 960 / 366"></iframe>
  <figcaption><span class="lang-en" lang="en">The same butterfly, held back by each of the four blockers.</span><span class="lang-zh" lang="zh-Hans">同一只蝴蝶，分别遇到四种阻碍时的样子。</span></figcaption>
</figure>

<h3 id="stuck-on-intelligence"><span class="lang-en">Stuck on intelligence</span><span class="lang-zh" lang="zh-Hans">卡在智能</span></h3>

<div class="lang-en" lang="en">
  <p>Here the information is already in our records, spread across papers and fields, but nobody has put it together. What it takes is <strong>insight</strong>. The odd repeats that became CRISPR were first seen in 1987<d-cite key="ishino1987"></d-cite>. Once enough virus genomes had piled up in the databases, the last step was for someone to think of comparing the two<d-cite key="mojica2005,pourcel2005,bolotin2005"></d-cite>.</p>
  <p>This blocker is hard to recognize from the inside. We usually learn that the existing data were enough only after someone finds the missing link, and finding it takes the insight we lack. So it is easy to assume we need more data when the answer is already in the records.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p>这种情况里，信息其实已经在记录里了，散落在不同的论文和领域中，只是一直没人读懂。要解开它，靠的是 <strong>insight</strong>。后来成为 CRISPR 的那些奇怪重复序列，1987 年就有人看到了<span class="bio-cite"><d-cite key="ishino1987"></d-cite>。</span>等数据库里攒够了病毒基因组，最后一步就是有人想到把两边放在一起比对<span class="bio-cite"><d-cite key="mojica2005,pourcel2005,bolotin2005"></d-cite>。</span></p>
  <p>卡在这里时，我们往往看不出来。通常要等有人找到漏掉的那条联系，我们才知道已有的数据其实够了，而找到它靠的正是当时缺少的 insight。所以我们很容易以为是数据不够，其实答案早就在记录里。</p>
</div>

<h3 id="stuck-on-information"><span class="lang-en">Stuck on information</span><span class="lang-zh" lang="zh-Hans">卡在信息</span></h3>

<div class="lang-en" lang="en">
  <p>Here the records don’t hold the answer, however well we read them. The information has to come from the world, by measuring it or by intervening and seeing what happens. We can get stuck here in three ways.</p>
  <p><strong>Technology.</strong> No existing method can get the information, so we have to develop one. Sometimes we can’t observe what we need to. The Huntington’s gene couldn’t be mapped until DNA markers arrived in 1980<d-cite key="botstein1980"></d-cite>. Sometimes we can observe a system, but can’t intervene in a single factor to see what it does. Neuroscientists could record neurons firing long before they could switch on one chosen type. Optogenetics made that possible, using light-sensitive proteins from microbes, a family first found in 1971. In 2005, one from algae was used to make neurons fire in response to light<d-cite key="boyden2005"></d-cite>. Broad adoption came only in 2009, after much work on getting the gene into the right cells and light into the brain<d-cite key="deisseroth2015"></d-cite>. In people, some limits are ethical.</p>
  <p><strong>Scale.</strong> Today’s technology can get the information, but we haven’t collected enough of it. Mapping the Huntington’s disease gene took years of collecting blood from a large family in Venezuela<d-cite key="gusella1983"></d-cite>. In biology, the same measurement can come out differently across species, tissues, ages and environments, and many questions need several kinds of assay at once. So far, most of the data come from the few systems that are easiest to study.</p>
  <p><strong>Waiting.</strong> Some processes simply take time. A cell line takes days or weeks to grow. A mouse takes weeks to grow up and about two years to grow old. In the clinic, it can take months or years to see how patients respond to a treatment. A simple question separates this from technology. If we had perfect instruments today, could we get the information now? If not, we just have to wait. Trials showed that the HPV vaccine prevented infection<d-cite key="koutsky2002"></d-cite>, but we had to wait for vaccinated girls to grow up to see cervical cancers fall<d-cite key="lei2020"></d-cite>.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p>这种情况里，已有的记录读得再透，也得不出答案，新的信息只能从世界里来，靠测量，或者靠干预之后再看结果。这里可能卡在三个地方。</p>
  <p><strong>技术。</strong> 现有的方法拿不到需要的信息，得开发新的技术。有时是观测不到：亨廷顿病的基因，要等 1980 年有了 DNA 标记才能开始定位<span class="bio-cite"><d-cite key="botstein1980"></d-cite>。</span>有时是观测得到，却没法单独干预其中一个因素，弄清它起什么作用。神经科学家早就能记录神经元放电，却很久都没办法只激活选定的那一类。光遗传学解决了这个问题，它借用的是微生物里的感光蛋白，这类蛋白 1971 年首次发现。2005 年，有人用藻类里的一种，让神经元在光照下放电<span class="bio-cite"><d-cite key="boyden2005"></d-cite>。</span>此后又做了大量工作，解决怎样把基因送进目标细胞、怎样把光送进大脑，到 2009 年这项技术才被广泛采用<span class="bio-cite"><d-cite key="deisseroth2015"></d-cite>。</span>在人身上，有些限制来自伦理。</p>
  <p><strong>规模。</strong> 现有技术就能拿到这些信息，只是测得还不够多。定位亨廷顿病的致病基因，就在委内瑞拉一个大家系里采了好几年的血<span class="bio-cite"><d-cite key="gusella1983"></d-cite>。</span>在生物里，同一种测量换个物种、组织、年龄或环境，结果都可能不一样，很多问题还得同时用好几种 assay。现在的数据，大多来自少数几个容易研究的系统。</p>
  <p><strong>周期。</strong> 有些过程本身就需要时间。细胞系要养几天到几周，小鼠长大要几周，衰老要两年左右，临床上看病人对治疗的反应，可能要等几个月甚至几年。有个简单的问题能把它和技术分开：假如今天就有完美的仪器，能不能马上拿到这条信息？如果不能，就只能等。试验证明了 HPV 疫苗能预防感染<span class="bio-cite"><d-cite key="koutsky2002"></d-cite>，</span>但要看到宫颈癌减少，还得等接种的女孩长大<span class="bio-cite"><d-cite key="lei2020"></d-cite>。</span></p>
</div>

<div class="lang-en" lang="en">
  <p>A single question can run into several of these blockers in turn. Which of them held back past discoveries most? In the four cases below, most of the time went into getting the information: someone had to invent a way to measure, or collect enough data. Putting the evidence together was usually the last step. Waiting came up less often, but when it did, nothing could hurry it. That is why stronger intelligence alone doesn’t decide how much faster biology can go.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p>一个问题可能会接连卡在好几个地方。过去的发现，主要卡在哪一种上？下面这四个例子里，大部分时间都花在获取信息上：要么得先发明测量的方法，要么得把数据测够。把证据拼起来，往往只是最后一步。卡在周期上的情况少一些，但一旦遇上，谁也催不了。所以光靠更强的智能，决定不了生物学能快多少。</p>
</div>

<figure class="bio-fig" markdown="0">
  <iframe src="/assets/ai-solving-biology/fig1/" title="What four discoveries had to get past" loading="lazy" style="aspect-ratio: 832 / 598"></iframe>
  <figcaption><span class="lang-en" lang="en">Four discoveries and the blockers each one had to get past. Each card names the blocker and shows what got past it. The X-ray pattern is computed from a model of B-DNA, the helix is drawn from PDB 1BNA, and the cancer curves are schematic.</span><span class="lang-zh" lang="zh-Hans">四项发现，以及每一项先后遇到的阻碍。每张卡片上面写当时卡在哪，下面画的是后来靠什么过去。X 射线衍射图样由 B 型 DNA 的模型计算得出，双螺旋根据 PDB 1BNA 绘制，宫颈癌曲线为示意。</span></figcaption>
</figure>

<h2 data-part="03" id="what-can-ai-change"><span class="lang-en">What Can AI Change?</span><span class="lang-zh" lang="zh-Hans">AI 能改变什么？</span></h2>

<div class="lang-en" lang="en">
  <p>First, what do we mean by AI? In this post it covers two kinds of intelligence. <strong>Digital intelligence</strong> works with what has already been recorded: it compresses records into principles, then reasons and predicts. <strong>Physical intelligence</strong> interacts with the physical world: it senses, handles real things and adjusts along the way. Robotics and embodied AI belong here.</p>
  <p>We separate them because the two sides of science need different things. Making sense of the information we already have can be done on a computer. Getting new information means building tools and running experiments in the real world.</p>
  <p>Digital intelligence is what most people mean by AI today, and it is already very capable. As we discussed in earlier posts, Claude models have learned patterns in protein sequences<d-cite key="tu2026bioseq"></d-cite> and local 3D protein geometry<d-cite key="tu2026pdb"></d-cite>, and models may one day improve themselves<d-cite key="tu2026agents"></d-cite>. On one RNA design task, Claude Opus 5.6 did better on average than the best of 57 people, who were told to spend at most two to three hours<d-cite key="anthropic2026opus56"></d-cite>. Anthropic says it already has a stronger model it hasn’t released<d-cite key="anthropic2026risk"></d-cite>.</p>
  <p>Physical intelligence is at an earlier stage, but it is improving fast. At controlling two robot arms in simulation, Claude Opus 5.5, released in September 2026, scored 39%. Opus 5.6, released three months later, scored 82%<d-cite key="anthropic2026opus56"></d-cite>. On a real robot, OpenAI’s GPT-Ada at first missed 12 of the 59 notes in a piano passage. After less than 20 minutes of practice with a researcher’s feedback, it played them all<d-cite key="openai2026voyager"></d-cite>. Real experiments are much harder. We can’t say when robots will run them on their own, but at this pace we expect they will.</p>
  <p>So for each blocker we ask two questions. How much time does digital intelligence save? And how much more does physical intelligence save on top of that? The figure below sketches the answers for one example: finding a drug that slows ageing.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p>先说清楚，本文说的 AI 指什么。它包括两种智能。<strong>Digital intelligence</strong> 处理的是已经记录下来的信息：把它压缩成规律，再拿来推理和预测。<strong>Physical intelligence</strong> 是和物理世界交互所需要的智能：感知、操作真实的东西，再随时调整。机器人和具身智能都属于这一种。</p>
  <p>之所以分成两种，是因为它们对应科学里两件不同的事。读懂已有的信息，在计算机上就能做；拿到新的信息，得在真实世界里造工具、做实验。</p>
  <p>现在大家说的 AI，多半指 digital intelligence，它已经非常强了。我们之前的文章讨论过，Claude 模型已经学到了蛋白质序列的规律<span class="bio-cite"><d-cite key="tu2026bioseq"></d-cite></span>和蛋白质的局部三维几何<span class="bio-cite"><d-cite key="tu2026pdb"></d-cite>，</span>以后模型还可能自己改进自己<span class="bio-cite"><d-cite key="tu2026agents"></d-cite>。</span>在一项 RNA 设计任务上，Claude Opus 5.6 的平均成绩超过了 57 个人里最好的那个，这些人按要求最多只能花两三个小时<span class="bio-cite"><d-cite key="anthropic2026opus56"></d-cite>。</span>Anthropic 还说，内部已经有一个更强的模型没发布<span class="bio-cite"><d-cite key="anthropic2026risk"></d-cite>。</span></p>
  <p>Physical intelligence 起步更晚，但进步很快。在仿真里操控两只机械臂，2026 年 9 月发布的 Claude Opus 5.5 得分是 39%，三个月后发布的 Opus 5.6 就到了 82%<span class="bio-cite"><d-cite key="anthropic2026opus56"></d-cite>。</span>在真实机器人上，OpenAI 的 GPT-Ada 弹一段 59 个音的钢琴曲，一开始漏掉 12 个，根据研究人员的反馈练了不到 20 分钟，就全弹对了<span class="bio-cite"><d-cite key="openai2026voyager"></d-cite>。</span>真实的实验要难得多，我们说不准机器人什么时候能独立完成，但照这个速度，我们认为这一天会来。</p>
  <p>所以，对每一种阻碍，我们都问两个问题：有了 digital intelligence，能快多少？再加上 physical intelligence，还能再快多少？下图用找延缓衰老的药做例子，大概画出了答案。</p>
</div>

<figure class="bio-fig" markdown="0">
  <iframe src="/assets/ai-solving-biology/fig6/" title="Where does AI save time?" loading="lazy" style="aspect-ratio: 960 / 562"></iframe>
  <figcaption><span class="lang-en" lang="en">One question from start to finish: today, with digital intelligence, and with physical intelligence added. The dashed box marks uncertainty: how long a new technology takes is hard to predict. Block lengths are schematic, not measured.</span><span class="lang-zh" lang="zh-Hans">一个问题从头走到尾：现在、有了 digital intelligence、再加上 physical intelligence。虚线框表示不确定：新技术要多久才能做成，很难预测。每一段的长短只是示意，不是实测数据。</span></figcaption>
</figure>

<div class="lang-en" lang="en">
  <p><strong>Insight: a large speed-up from digital alone.</strong> Being stuck here means the information is already there, so no new experiment is needed. Mathematics is the clearest case, since progress there needs no measurements. In the past few months, AI has helped produce computer-checked proofs for two Millennium Prize problems, the Riemann hypothesis and the Birch and Swinnerton-Dyer conjecture, though mathematicians are still working to understand them<d-cite key="howlett2026bsd,rubinstein2026grh,lean2026riemann,clay2026update"></d-cite>. In biology, <a href="https://www.anthropic.com/conjectures">Claude Conjectures</a> is a similar attempt: AI agents search public genomics data for patterns people have missed<d-cite key="anthropic2026conjectures"></d-cite>. We don’t know how much is still hidden in the data we already have.</p>
  <p><strong>Technology: some speed-up from digital, likely a large one with physical added.</strong> Being stuck here means we have to develop a new way to measure or intervene. As optogenetics shows, that takes both a good idea and a lot of building and testing. Digital intelligence helps with the first part: it can find candidates such as light-sensitive proteins sooner and rule out weak designs. Physical intelligence is needed for the second. If robots can build and test many designs in parallel, we expect this part to become much faster. When a useful new principle will appear is still hard to predict.</p>
  <p><strong>Scale: some speed-up from digital, a large one with physical added.</strong> Being stuck here means we know how to measure, but have to do it many more times. Digital intelligence can replace some experiments with predictions, as AlphaFold 3 can for many protein interactions<d-cite key="abramson2024"></d-cite>. This needs enough data to learn from, and for how cells respond to a drug or a lost gene, we have far less. Physical intelligence can run the rest in parallel. An automated lab can make the same measurement in different cells and tissues, with different drugs and doses, all at the same time.</p>
  <p><strong>Waiting: some speed-up from digital, almost none from physical.</strong> Being stuck here means the process itself takes time. For a daily pill against a chronic condition that isn’t life-threatening, <a href="https://www.fda.gov/media/71180/download">regulators look for</a> safety data from 100 or more patients treated for a full year, because some side effects only appear with time. More hospitals can treat more patients at once, but they can’t make one patient’s year pass faster. Digital intelligence can speed up what surrounds the wait, such as finding patients and preparing a trial. It may also raise the chance that the wait pays off. Only about 14% of drug programs that enter clinical trials end in approval<d-cite key="wong2019"></d-cite>. Double that, and each approval takes about half as many attempts on average, even if every trial lasts just as long. We won’t know whether today’s AI can do that until clinical results come in, and those take time too.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p><strong>Insight：只靠 digital 就能大幅加速。</strong> 卡在 insight 上，说明信息已经够了，不需要新的实验。数学是最清楚的例子，因为数学的进展不靠测量。最近几个月，在 AI 的帮助下，黎曼猜想和 BSD 猜想这两个千禧年难题都有了通过计算机验证的证明，不过数学家还在努力理解它们<span class="bio-cite"><d-cite key="howlett2026bsd,rubinstein2026grh,lean2026riemann,clay2026update"></d-cite>。</span>在生物学里，<a href="https://www.anthropic.com/conjectures">Claude Conjectures</a> 也在做类似的尝试：让 AI agent 在公开的基因组数据里寻找被人漏掉的规律<span class="bio-cite"><d-cite key="anthropic2026conjectures"></d-cite>。</span>我们还不清楚，已有的数据里还藏着多少东西。</p>
  <p><strong>技术：digital 带来一些加速，加上 physical 很可能大幅加速。</strong> 卡在技术上，就得开发新的测量或干预方法。从光遗传学可以看到，这既要有好的想法，也要反复搭建和测试。Digital intelligence 能帮上前一半：更早找到像感光蛋白这样的候选，排除不好的设计。后一半要靠 physical intelligence。如果机器人能并行地做出很多设计、逐一测试，我们认为这一步会快很多。不过，有用的新原理什么时候出现，仍然很难预测。</p>
  <p><strong>规模：digital 带来一些加速，加上 physical 大幅加速。</strong> 卡在规模上，是知道怎么测，但还得多测很多次。Digital intelligence 可以用预测代替一部分实验，比如 AlphaFold 3 能预测很多蛋白质怎样和别的分子结合<span class="bio-cite"><d-cite key="abramson2024"></d-cite>。</span>前提是有足够的数据可学，而细胞在用药或失去一个基因之后会怎么变，这类数据还少得多。剩下的实验可以靠 physical intelligence 并行完成：同一种测量，换不同的细胞、组织、药物和剂量，自动化实验室可以同时做。</p>
  <p><strong>周期：digital 带来一些加速，physical 几乎帮不上。</strong> 卡在周期上，是因为过程本身就需要时间。如果一种药治的是不危及生命的慢性病，要长年每天吃，<a href="https://www.fda.gov/media/71180/download">监管机构希望看到</a> 100 名以上病人用药满一年的安全数据，因为有些副作用要时间长了才会出现。更多医院可以同时治疗更多病人，但没法让一个病人的一年过得更快。Digital intelligence 能加快等待前后的工作，比如招募病人、准备试验。它还可能提高成功率，让等待更值得。进入临床试验的药物项目，最后只有约 14% 能获批<span class="bio-cite"><d-cite key="wong2019"></d-cite>。</span>这个比例如果能提高一倍，就算每个试验还是那么长，每获批一个项目，平均需要的尝试次数也会少一半左右。今天的 AI 能不能做到，要等临床结果出来才知道，而这同样需要时间。</p>
</div>

<figure class="bio-fig" markdown="0">
  <iframe src="/assets/ai-solving-biology/fig8/" title="How long does biology take?" loading="lazy" style="aspect-ratio: 1200 / 452"></iframe>
  <figcaption><span class="lang-en" lang="en">Typical times for twelve processes, from minutes to years. Sources are in the table below.</span><span class="lang-zh" lang="zh-Hans">十二个生物过程通常要多久，从几分钟到几十年。来源见下表。</span></figcaption>
</figure>

<div class="lang-en" lang="en">
  <details class="bio-times bio-proc">
    <summary>How long does biology take, and why?</summary>
    <table>
      <thead><tr><th>Process</th><th>Time</th><th>Why</th></tr></thead>
      <tbody>
        <tr><td>A ribosome translates one protein</td><td data-label="Time"><span><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3225288/">About 1 minute</a></span></td><td data-label="Why"><span>It adds 5.6 amino acids per second in mouse cells, so 400 take just over a minute</span></td></tr>
        <tr><td>A human gene is transcribed</td><td data-label="Time"><span><a href="https://kirschner.med.harvard.edu/files/bionumbers/Uri%20AlonTable1282016.pdf">Minutes to about half an hour</a></span></td><td data-label="Why"><span>Longer genes take longer, and the RNA still needs processing</span></td></tr>
        <tr><td>A human cell copies its genome</td><td data-label="Time"><span><a href="https://www.ncbi.nlm.nih.gov/books/NBK9876/">About 8 hours</a></span></td><td data-label="Why"><span>Billions of bases, copied from many starting points at once</span></td></tr>
        <tr><td>A human mRNA lasts before it breaks down</td><td data-label="Time"><span><a href="https://kirschner.med.harvard.edu/files/bionumbers/Uri%20AlonTable1282016.pdf">About 10 hours</a></span></td><td data-label="Why"><span>Different mRNAs have different lifetimes</span></td></tr>
        <tr><td>CRISPR-Cas9 edits DNA in dividing cells</td><td data-label="Time"><span>Edits appear within <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5730411/">hours</a>, plateau in <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12623481/">a few days</a></span></td><td data-label="Why"><span>Cutting, then the cell’s own repair</span></td></tr>
        <tr><td>Half of the old protein is broken down</td><td data-label="Time"><span><a href="https://doi.org/10.1038/nature10098">About 2 days*</a></span></td><td data-label="Why"><span>Each protein breaks down at its own pace</span></td></tr>
        <tr><td>A fast-growing human cell divides</td><td data-label="Time"><span><a href="https://bionumbers.hms.harvard.edu/bionumber.aspx?id=114336">About 1 day</a></span></td><td data-label="Why"><span>Growing, and copying all its DNA</span></td></tr>
        <tr><td>Stem cells become beating heart cells in a dish</td><td data-label="Time"><span><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3612968/">8–12 days</a></span></td><td data-label="Why"><span>They go through several stages, each needing its own signals</span></td></tr>
        <tr><td>T cells peak after a yellow fever vaccine</td><td data-label="Time"><span><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3838168/">About 2 weeks</a></span></td><td data-label="Why"><span>A few matching cells have to multiply many times</span></td></tr>
        <tr><td>One edited cell grows into a cell line</td><td data-label="Time"><span><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6741428/">3–6 weeks</a></span></td><td data-label="Why"><span>About 20 doublings to reach a million cells</span></td></tr>
        <tr><td>CAR-T made outside the body (Yescarta)</td><td data-label="Time"><span><a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9b70606e-b99c-4272-a0f1-b5523cce0c59">About 26 days from cell collection to infusion, then 7–14 to peak</a></span></td><td data-label="Why"><span>Cells are made and shipped, then multiply in the body</span></td></tr>
        <tr><td>CAR-T made inside the body (JY231)</td><td data-label="Time"><span><a href="https://doi.org/10.1186/s13045-026-01883-7">14–20 days from vector infusion to peak†</a></span></td><td data-label="Why"><span>No cells to make outside, but they still multiply</span></td></tr>
        <tr><td>A new generation of mice</td><td data-label="Time"><span><a href="https://resources.jax.org/husbandry/strategies-for-creating-complex-breeding-schemes">10–12 weeks</a></span></td><td data-label="Why"><span>Mating, pregnancy, then growing to maturity</span></td></tr>
        <tr><td>Human pregnancy</td><td data-label="Time"><span><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3777570/">About 9 months</a></span></td><td data-label="Why"><span>A whole body has to grow from a single cell</span></td></tr>
        <tr><td>ER-positive breast cancer comes back late</td><td data-label="Time"><span><a href="https://doi.org/10.1056/NEJMoa1701830">5–20 years after diagnosis, in some patients</a></span></td><td data-label="Why"><span>Risk remains even after 5 disease-free years</span></td></tr>
        <tr><td>One human generation</td><td data-label="Time"><span>About 29 years<d-cite key="matsumura2008"></d-cite></span></td><td data-label="Why"><span>Parents’ average age when a child is born</span></td></tr>
      </tbody>
    </table>
    <p>Typical values and examples, not hard limits, and they don’t add up to one timeline. New tools can remove a wait: a 2026 study used a small molecule to destroy <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC13039271/">over 75% of one tagged protein in 15 minutes</a>. *Median in dividing mouse cells; some proteins last far longer. †Three patients, measured by CAR gene levels; too few to compare speed with Yescarta.</p>
  </details>
  <details class="bio-times bio-drug">
    <summary>Developing one drug: what can be shortened, and what can’t?</summary>
    <table>
      <thead><tr><th>Stage</th><th>2010 estimate</th><th>Why it can be shorter</th><th>Needed even in the ideal case</th></tr></thead>
      <tbody>
        <tr><td>Find a molecule</td><td data-label="2010 estimate"><span>4.5 years</span></td><td data-label="Why it can be shorter"><span>AI screens on a computer; robots test many at once</span></td><td data-label="Needed even in the ideal case"><span>No set minimum</span></td></tr>
        <tr><td>Preclinical studies</td><td data-label="2010 estimate"><span>1 year</span></td><td data-label="Why it can be shorter"><span>Preparation and analysis can be automated</span></td><td data-label="Needed even in the ideal case"><span><a href="https://database.ich.org/sites/default/files/M3_R2__Guideline.pdf">For long-term use, usually 6 months of dosing in rodents and 9 in non-rodents</a></span></td></tr>
        <tr><td>Phase 1: early side effects, and what dose to use</td><td data-label="2010 estimate"><span>1.5 years</span></td><td data-label="Why it can be shorter"><span>Faster recruiting and setup</span></td><td data-label="Needed even in the ideal case"><span>Weeks to months: about 3 weeks per volunteer in <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9747611/">one trial</a>, and higher doses often wait for results from lower ones</span></td></tr>
        <tr><td>Phase 2: does blood pressure fall?</td><td data-label="2010 estimate"><span>2.5 years</span></td><td data-label="Why it can be shorter"><span>Faster recruiting; AI helps choose the dose</span></td><td data-label="Needed even in the ideal case"><span>For the short-term effect, 12 weeks of treatment in <a href="https://clinicaltrials.gov/study/NCT04519658">one trial</a></span></td></tr>
        <tr><td>Phase 3: does it keep working, and is it safe for longer?</td><td data-label="2010 estimate"><span>2.5 years</span></td><td data-label="Why it can be shorter"><span>More hospitals recruit at once</span></td><td data-label="Needed even in the ideal case"><span>Lasting effect: <a href="https://database.ich.org/sites/default/files/E12_Guideline.pdf">6 months or more</a>. Longer-term safety: <a href="https://www.fda.gov/media/71180/download">1 year of treatment*</a></span></td></tr>
        <tr><td>Review and launch</td><td data-label="2010 estimate"><span>1.5 years</span></td><td data-label="Why it can be shorter"><span>AI helps prepare and check documents</span></td><td data-label="Needed even in the ideal case"><span>No fixed biological wait</span></td></tr>
      </tbody>
    </table>
    <p>Example: a daily blood pressure pill. The 2010 estimates come from an industry model and add up to 13.5 years<d-cite key="paul2010"></d-cite>. The last column assumes recruiting, setup and analysis take no time, and counts only treatment and observation. Its numbers come from regulators’ guidelines and two trials of one drug, baxdrostat. They are examples, and no stage has a universal minimum. A short trial can show an early effect, but not whether it lasts or whether long-term use is safe. Rare or delayed side effects may only show up in larger or longer studies, or after approval. Long animal studies can continue during human trials, so the times don’t simply add up. Some questions take longer: some drugs need a <a href="https://www.fda.gov/media/152777/download">two-year cancer study in rats</a>, and a diabetes drug trial that found fewer cardiovascular deaths followed patients for about 3 years<d-cite key="zinman2015"></d-cite>. Some drugs move faster: during COVID-19, Paxlovid, a five-day course, went from the <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9052793/">first synthesis</a> of its main ingredient to <a href="https://www.fda.gov/news-events/press-announcements/coronavirus-covid-19-update-fda-authorizes-first-oral-antiviral-treatment-covid-19">emergency authorization</a> in 17 months. *For at least 100 patients, counted across all studies, not only phase 3.</p>
  </details>
</div>

<div class="lang-zh" lang="zh-Hans">
  <details class="bio-times bio-proc">
    <summary>生物过程要多久，为什么？</summary>
    <table>
      <thead><tr><th>过程</th><th>时间</th><th>为什么</th></tr></thead>
      <tbody>
        <tr><td>核糖体翻译出一个蛋白</td><td data-label="时间"><span><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3225288/">约 1 分钟</a></span></td><td data-label="为什么"><span>在小鼠细胞里，每秒接上 5.6 个氨基酸，400 个要一分多钟</span></td></tr>
        <tr><td>人的一个基因完成转录</td><td data-label="时间"><span><a href="https://kirschner.med.harvard.edu/files/bionumbers/Uri%20AlonTable1282016.pdf">几分钟到半小时左右</a></span></td><td data-label="为什么"><span>基因越长耗时越久，RNA 还要加工</span></td></tr>
        <tr><td>人体细胞复制整个基因组</td><td data-label="时间"><span><a href="https://www.ncbi.nlm.nih.gov/books/NBK9876/">约 8 小时</a></span></td><td data-label="为什么"><span>几十亿个碱基，从很多起点同时复制</span></td></tr>
        <tr><td>人的 mRNA 从产生到降解</td><td data-label="时间"><span><a href="https://kirschner.med.harvard.edu/files/bionumbers/Uri%20AlonTable1282016.pdf">约 10 小时</a></span></td><td data-label="为什么"><span>不同 mRNA 的寿命不一样</span></td></tr>
        <tr><td>CRISPR-Cas9 在分裂的细胞里编辑 DNA</td><td data-label="时间"><span><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5730411/">几小时</a>内出现编辑，<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12623481/">几天</a>内趋于稳定</span></td><td data-label="为什么"><span>先切开，再等细胞自己修复</span></td></tr>
        <tr><td>旧蛋白降解掉一半</td><td data-label="时间"><span><a href="https://doi.org/10.1038/nature10098">约 2 天*</a></span></td><td data-label="为什么"><span>每种蛋白有自己的降解速度</span></td></tr>
        <tr><td>快速增殖的人体细胞分裂一次</td><td data-label="时间"><span><a href="https://bionumbers.hms.harvard.edu/bionumber.aspx?id=114336">约 1 天</a></span></td><td data-label="为什么"><span>细胞要长大，还要复制全部 DNA</span></td></tr>
        <tr><td>干细胞在培养皿里变成会跳动的心肌细胞</td><td data-label="时间"><span><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3612968/">8–12 天</a></span></td><td data-label="为什么"><span>要经过几个阶段，每个阶段需要不同的信号</span></td></tr>
        <tr><td>接种黄热病疫苗后 T 细胞达到高峰</td><td data-label="时间"><span><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3838168/">约 2 周</a></span></td><td data-label="为什么"><span>能识别病毒的细胞起初很少，要扩增很多轮</span></td></tr>
        <tr><td>一个编辑过的细胞长成细胞系</td><td data-label="时间"><span><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6741428/">3–6 周</a></span></td><td data-label="为什么"><span>约翻倍 20 次，才到一百万个细胞</span></td></tr>
        <tr><td>体外制备的 CAR-T（Yescarta）</td><td data-label="时间"><span><a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9b70606e-b99c-4272-a0f1-b5523cce0c59">从采集细胞到回输约 26 天，再过 7–14 天达到峰值</a></span></td><td data-label="为什么"><span>先制备、运输，再在体内扩增</span></td></tr>
        <tr><td>体内生成的 CAR-T（in vivo，JY231）</td><td data-label="时间"><span><a href="https://doi.org/10.1186/s13045-026-01883-7">输注病毒载体后 14–20 天达到峰值†</a></span></td><td data-label="为什么"><span>不用在体外制备细胞，但细胞还是要扩增</span></td></tr>
        <tr><td>繁殖一代小鼠</td><td data-label="时间"><span><a href="https://resources.jax.org/husbandry/strategies-for-creating-complex-breeding-schemes">10–12 周</a></span></td><td data-label="为什么"><span>交配、怀孕，再长到性成熟</span></td></tr>
        <tr><td>人类怀孕</td><td data-label="时间"><span><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3777570/">约 9 个月</a></span></td><td data-label="为什么"><span>要从一个细胞长成完整的身体</span></td></tr>
        <tr><td>ER 阳性乳腺癌多年后复发</td><td data-label="时间"><span><a href="https://doi.org/10.1056/NEJMoa1701830">确诊后 5–20 年（部分病人）</a></span></td><td data-label="为什么"><span>就算 5 年没有复发，风险也还在</span></td></tr>
        <tr><td>人类的一代</td><td data-label="时间"><span>约 29 年<span class="bio-cite"><d-cite key="matsumura2008"></d-cite></span></span></td><td data-label="为什么"><span>孩子出生时父母的平均年龄</span></td></tr>
      </tbody>
    </table>
    <p>这些是典型值和例子，不是硬性界限，也不能加成一条时间线。新工具可以省掉某一步等待：2026 年的一项研究用小分子降解一种带标签的蛋白，<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC13039271/">15 分钟内就降解了超过 75%</a>。*分裂中的小鼠细胞里的中位数，有些蛋白要久得多。†只有 3 名病人，测的是 CAR 基因的水平，还不能拿来和 Yescarta 比快慢。</p>
  </details>
  <details class="bio-times bio-drug">
    <summary>开发一种药，哪些能缩短，哪些不能？</summary>
    <table>
      <thead><tr><th>阶段</th><th>2010 年估计</th><th>为什么能缩短</th><th>理想情况下也需要</th></tr></thead>
      <tbody>
        <tr><td>找到分子</td><td data-label="2010 年估计"><span>4.5 年</span></td><td data-label="为什么能缩短"><span>AI 在计算机里筛选，机器人同时测很多个</span></td><td data-label="理想情况下也需要"><span>没有规定的下限</span></td></tr>
        <tr><td>临床前研究</td><td data-label="2010 年估计"><span>1 年</span></td><td data-label="为什么能缩短"><span>准备和分析可以自动化</span></td><td data-label="理想情况下也需要"><span><a href="https://database.ich.org/sites/default/files/M3_R2__Guideline.pdf">要长期用药，通常啮齿类给药 6 个月，非啮齿类 9 个月</a></span></td></tr>
        <tr><td>一期：有没有早期副作用，用多大剂量</td><td data-label="2010 年估计"><span>1.5 年</span></td><td data-label="为什么能缩短"><span>招募和准备更快</span></td><td data-label="理想情况下也需要"><span>几周到几个月：<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9747611/">一项试验</a>里每名志愿者约 3 周，而且往往要等低剂量的结果出来，才能加量</span></td></tr>
        <tr><td>二期：血压降不降</td><td data-label="2010 年估计"><span>2.5 年</span></td><td data-label="为什么能缩短"><span>招募更快，AI 帮忙选剂量</span></td><td data-label="理想情况下也需要"><span>看短期效果，<a href="https://clinicaltrials.gov/study/NCT04519658">一项试验</a>用药 12 周</span></td></tr>
        <tr><td>三期：能不能一直有效，长期用是否安全</td><td data-label="2010 年估计"><span>2.5 年</span></td><td data-label="为什么能缩短"><span>更多医院同时招募</span></td><td data-label="理想情况下也需要"><span>持续有效：<a href="https://database.ich.org/sites/default/files/E12_Guideline.pdf">6 个月以上</a>；长期安全：<a href="https://www.fda.gov/media/71180/download">用药满 1 年*</a></span></td></tr>
        <tr><td>审评和上市</td><td data-label="2010 年估计"><span>1.5 年</span></td><td data-label="为什么能缩短"><span>AI 帮忙准备和检查材料</span></td><td data-label="理想情况下也需要"><span>没有固定的生物学等待期</span></td></tr>
      </tbody>
    </table>
    <p>以一种每天吃的降压药为例。2010 年的估计来自一个行业模型，加起来是 13.5 年<span class="bio-cite"><d-cite key="paul2010"></d-cite>。</span>最后一列假设招募、准备和分析都不花时间，只算用药和观察的时间。这些数字来自监管指南和同一种药（baxdrostat）的两项试验，只是实例，各阶段都没有统一的最短时间。短期试验能看出初步效果，但看不出效果能否持续，也看不出长期用药是否安全。罕见或者很久才出现的副作用，可能要到更大、更长的研究里，甚至上市以后才能发现。长期动物实验可以和人体试验同时进行，所以这些时间不能简单相加。有些问题要等更久：某些药需要做<a href="https://www.fda.gov/media/152777/download">两年的大鼠致癌试验</a>；一项糖尿病药的试验发现心血管死亡减少，随访了约 3 年<span class="bio-cite"><d-cite key="zinman2015"></d-cite>。</span>有些药可以更快：新冠疫情期间，只吃五天的 Paxlovid，从主要成分<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9052793/">首次合成</a>到<a href="https://www.fda.gov/news-events/press-announcements/coronavirus-covid-19-update-fda-authorizes-first-oral-antiviral-treatment-covid-19">紧急授权</a>用了 17 个月。*至少 100 名病人，所有研究合计，不只三期。</p>
  </details>
</div>

<h2 data-part="04" id="so-how-far-are-we"><span class="lang-en">So, How Far Are We?</span><span class="lang-zh" lang="zh-Hans">所以，我们还有多远？</span></h2>

<div class="lang-en" lang="en">
  <p>For any one question, how far we have to go depends on its slowest blocker. If the answer is hidden in existing data, we may already be close. If it needs a new instrument, that depends on how soon AI can build one, and on how hard it is to check what it measures. If it needs decades of follow-up, we are still far away, however smart the model.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p>具体到一个问题，还有多远要看拖得最久的那个阻碍。答案如果藏在已有数据里，也许已经很近了；如果需要一台新仪器，就要看 AI 多快能把它造出来，还要看验证它有多难；如果需要几十年的随访，那模型再聪明也还很远。</p>
</div>

<div class="lang-en" lang="en">
  <p>Digital intelligence is starting to ease the insight blocker, and it already cuts some of the work in technology and scale. As reading and reasoning over records get faster and cheaper, we expect the bottleneck in biology to shift toward getting new, reliable information from the living world. How fast that side moves depends on how soon physical intelligence matures.</p>
  <p>The two also feed each other. The more experiments robots run, the more the models have to learn from. If we choose the next experiments for what they will teach the model, each round can make the next round’s choices better<d-cite key="tu2026ctw"></d-cite>. So we expect AI to speed up biology a lot well before it can solve most open problems on its own. <strong>Digital intelligence helps us understand what we have already recorded, and helps us build physical intelligence. Together they can get new information from the world much faster. Once both are strong, what is left is mostly the time life itself takes: to develop, to age, to get sick, and to recover.</strong></p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p>Digital intelligence 开始帮我们突破 insight 这一关，也已经让技术和规模这两关要做的事少了一些。读懂记录、拿它推理会越来越快、越来越便宜，所以我们认为，生物学的瓶颈会慢慢移到另一头：从真实的生命世界里拿到新的、可靠的信息。这一头能推进多快，要看 physical intelligence 多久能成熟。</p>
  <p>两种智能还会互相推动。机器人做的实验越多，模型能学的就越多。如果下一批实验是按“能让模型学到最多”来挑的，每一轮都能让下一轮挑得更好<span class="bio-cite"><d-cite key="tu2026ctw"></d-cite>。</span>所以我们认为，AI 大幅加速生物学，会比它能独立解决大多数未解的问题早得多。<strong>Digital intelligence 帮我们读懂已有的记录，也帮我们造出更好的 physical intelligence。两者结合起来，就能更快地从世界得到新的信息。等它们都足够强，剩下的主要就是生命自己需要的时间：发育、衰老、生病和恢复。</strong></p>
</div>

<script>
  document.querySelectorAll(".bio-term").forEach(function (b) {
    b.addEventListener("click", function () {
      var note = document.getElementById(b.getAttribute("aria-controls"));
      note.hidden = !note.hidden;
      b.setAttribute("aria-expanded", String(!note.hidden));
    });
  });
</script>
