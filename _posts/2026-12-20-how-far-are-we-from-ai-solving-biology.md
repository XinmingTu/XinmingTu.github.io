---
layout: distill
title: "How Far Are We from AI Solving Biology?"
description: "What sets the pace of discovery as intelligence gets cheaper?"
date: 2026-12-20
tags: [AI, biology, science]
categories: blog
permalink: /blog/preview/how-far-are-we-from-ai-solving-biology/
preview: true
sitemap: false
bilingual: true
authors:
  - name: Xinming Tu
    url: "https://xinmingtu.cn"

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
  d-article .bio-quote {
    font-size: 1.27rem; font-style: italic; line-height: 1.5; margin: 1.25rem 0 2rem;
  }
  d-article [lang="zh-Hans"] p { line-height: 1.8; }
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
---

<style>
{% include ai-solving-biology/controls.css %}
{% include ai-solving-biology/bookends.css %}
{% include ai-solving-biology/field.css %}
{% include ai-solving-biology/evidence.css %}
</style>

<div class="bio-lede">
<div class="lang-en" lang="en">
  <p>If intelligence became nearly free tomorrow, how much faster would biology move? Hold the models at today’s level and we could pursue many more ideas in parallel. Now let the models get smarter, too. How many questions could we settle with the data we already have? For the rest, what would we still have to wait for?</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p>如果明天起，智能变得几乎免费，生物学研究能快多少？即使模型的能力停在今天的水平，同样的预算也能让我们同时追踪更多线索。再往前想，如果模型本身也越来越聪明，有多少问题能靠手里的数据解决？剩下的问题，还得等什么？</p>
</div>

</div>

<h2 data-part="01" id="where-are-we-today"><span class="lang-en">Where Are We Today?</span><span class="lang-zh" lang="zh-Hans">从已有的数据里，AI 能发现什么？</span></h2>

<div class="lang-en" lang="en">
  <p><strong>From learning to discovery.</strong> In our <a href="/blog/2026/claude-opus-5-5-protein-sequences/">work on protein sequences</a>, we asked what a general model had learned from biological data. <a href="https://www.anthropic.com/conjectures">Claude Conjectures</a> takes the question a step further. Can a model find patterns in those records that people missed? The collection covers a small part of biology, and many of the conjectures still need testing. We don’t yet know how often this will work across the field.</p>
  <p><strong>Two dates for a discovery.</strong> One is when the last piece of evidence came in. The other is when someone figured out what it meant. I’d love to know how far apart those dates usually were over the past few decades. If a lot of the evidence has been sitting around for years, AI could bring a wave of discoveries forward just by going back through the archives. How fast could biology move after that?</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p><strong>从学习到发现。</strong> 在之前的<a href="/blog/2026/claude-opus-5-5-protein-sequences/">蛋白质序列研究</a>里，我们关心的是通用模型从生物数据中学到了什么。最近的 <a href="https://www.anthropic.com/conjectures">Claude Conjectures</a> 让我想到另一个问题。读完这些数据，模型能不能发现人们遗漏的规律？这批猜想涉及的范围还很有限，许多也有待实验验证。我们还不知道，这样的机会在整个生物学里有多普遍。</p>
  <p><strong>一项发现的两个日期。</strong> 一个是关键证据到手的那天，另一个是有人看懂它的那天。我很想知道，过去几十年里，这两个日期通常隔了多久。如果大量证据早已存在，光是重新分析旧数据，AI 就有可能让一批发现提前到来。等这批工作做完，生物学还能保持多快的进展？</p>
</div>

<figure class="bio-history" markdown="0">
  <button class="bio-plate" type="button" lang="en" aria-haspopup="dialog" title="Enlarge figure">
    {% include ai-solving-biology/discovery.html %}
  </button>
  <figcaption>
    <span class="lang-en" lang="en">From <a href="https://www.kcl.ac.uk/photo-51-and-the-discovery-of-dna">Photo 51</a> to the <a href="https://www.nature.com/articles/d41586-023-01313-5">double helix</a>, and from a <a href="https://www.nature.com/articles/306234a0">genetic marker</a> to the <a href="https://europepmc.org/article/MED/8458085">Huntington’s disease gene</a>, researchers still had to gather evidence after the initial clue. Neither interval tells us how much time AI could have saved.</span>
    <span class="lang-zh" lang="zh-Hans">从<a href="https://www.kcl.ac.uk/photo-51-and-the-discovery-of-dna">第 51 号照片</a>到<a href="https://www.nature.com/articles/d41586-023-01313-5">双螺旋结构</a>，从<a href="https://www.nature.com/articles/306234a0">遗传标记</a>到<a href="https://europepmc.org/article/MED/8458085">亨廷顿病致病基因</a>，研究者拿到线索后还得花时间收集证据。单看这两段时间，无法推算 AI 能省下多久。</span>
  </figcaption>
</figure>

<h2 data-part="02" id="what-does-it-take-to-solve-biology"><span class="lang-en">What Does It Take to Solve Biology?</span><span class="lang-zh" lang="zh-Hans">解决生物学问题需要什么？</span></h2>

<div class="lang-en" lang="en">
  <p>At the end of <a href="/blog/2026/compressing-the-world/">Compressing the World</a>, we wrote about how models learn from the records people leave behind. One of the pleasures of science is that what we learn from those records today changes what we choose to record tomorrow.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p>在 <a href="/blog/2026/compressing-the-world/">Compressing the World</a> 的结尾，我们谈到模型怎样从人类留下的记录中学习。科学有意思的地方在于，我们今天从记录里学到了什么，会影响明天选择去记录什么。</p>
</div>

<p class="bio-quote" lang="en">Science is the process of acquiring information about the world, compressing it into knowledge, and using that knowledge to acquire more information.</p>

<figure class="bf bf-relations" id="figure-relations" aria-label="How information and intelligence interact" markdown="0">
  {% include ai-solving-biology/relations.html %}
</figure>

<div class="lang-en" lang="en">
  <p><strong>How information builds intelligence.</strong> An experiment answers a question someone had at the time. Taken together, many experiments can also teach a model a rule it can use elsewhere. If we also know which experiments settled a question and which left it open, a model might learn something else, too. Faced with a new question, it might make a better choice about what to measure first.</p>
  <p><strong>How intelligence helps us understand information.</strong> Two people can read the same records and see different things. One may connect scattered observations and find that a handful of principles account for many of them. What makes this kind of compression useful is that it lets us predict what will happen in situations we’ve never seen.</p>
  <p><strong>How intelligence helps us get more information.</strong> The better we understand a problem, the better our chances of spotting the missing evidence, figuring out how to get it and even inventing the right tool. Think of a general model, its understanding of biology and the lab it can direct as one system. The model helps choose the next experiments. Their results, in turn, could make the next model smarter.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p><strong>信息如何促进智能的发展。</strong> 一项实验回答了当时的一个问题。许多实验的结果放在一起，还可能教会模型一条能用在别处的规律。如果记录里还保留了哪些实验解决了问题、哪些没能给出答案，模型或许还能学到另一件事。下次遇到一个新问题，它会更清楚先测什么。</p>
  <p><strong>智能如何帮助我们理解信息。</strong> 面对同样的记录，有人能从散落的线索中看出联系，进一步把许多现象归纳成少数几条规律。这种压缩之所以有用，是因为它让我们能对没见过的情形做出预测。</p>
  <p><strong>智能如何帮助我们获得信息。</strong> 理解得越深，我们越有机会判断还缺哪条证据、怎样得到它，甚至该发明什么工具。把通用模型、它对生物世界的理解和它能调动的实验室放在一起看，这个过程可以反复进行。模型参与选择下一批实验，实验结果又可能让下一代模型更聪明。</p>
</div>

<figure class="bf bf-infer" data-stage="0" id="figure-infer" aria-label="Same observations, more predictions" markdown="0">
  <div class="bf-title" lang="en">Same observations, more predictions</div>
  {% include ai-solving-biology/field.html %}
  <div class="bf-actions" lang="en" role="group" aria-label="Select a view">
    <button type="button" data-step="0">Observations</button>
    <button type="button" data-step="1">Some transfer</button>
    <button type="button" data-step="2">Broader transfer</button>
    <button class="bf-play" type="button">Play</button>
  </div>
  <figcaption class="bf-desc">
    <span class="lang-en" lang="en">The same observations appear in every view. If a rule holds across more systems, it lets us make more predictions. The areas are schematic.</span>
    <span class="lang-zh" lang="zh-Hans">三幅画面里，直接观测始终相同。一条规律适用的范围越广，我们能据此推断的情形就越多。面积仅作示意。</span>
  </figcaption>
</figure>

<h2 data-part="03" id="what-are-the-remaining-blockers"><span class="lang-en">What Are the Remaining Blockers?</span><span class="lang-zh" lang="zh-Hans">我们还缺什么？</span></h2>

<div class="lang-en" lang="en">
  <p>When biologists say they need more data, they can mean two quite different things. Sometimes we know how to make a measurement but have made it in very few systems. Sometimes we could repeat every experiment we know how to do and still miss the difference we care about.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p>说一个生物学问题缺数据，至少有两种意思。一种是我们知道怎么测，但只在很少一部分生物系统里测过。另一种是即使把现有的实验再做很多遍，也看不到我们想知道的差别。</p>
</div>

<figure class="bf bf-reach" data-stage="0" id="figure-reach" aria-label="Where is the missing information?" markdown="0">
  <div class="bf-title" lang="en">Where is the missing information?</div>
  {% include ai-solving-biology/field.html %}
  <div class="bf-actions" lang="en" role="group" aria-label="Select a view">
    <button type="button" data-step="0">Overview</button>
    <button type="button" data-step="1">Coverage</button>
    <button type="button" data-step="2">Accessibility</button>
    <button class="bf-play" type="button">Play</button>
  </div>
  <figcaption class="bf-desc">
    <span class="lang-en" lang="en">Inside the line, we can make the measurement but have done so only in a few systems. Outside it, repeating the same work cannot give us the missing information.</span>
    <span class="lang-zh" lang="zh-Hans">边界内是能测的范围，我们只在其中少数系统里测过。边界外的信息，用同样的方法重复测量也拿不到。</span>
  </figcaption>
</figure>

<div class="lang-en" lang="en">
  <p><strong>Limited coverage.</strong> The same measurement can give different answers across species, tissues, ages and environments. Data tend to pile up in the few systems that are easy to study. Elsewhere, we may lack samples, funding, lab capacity or years of follow-up. Even in a robotic lab, how much work does it take to adapt a familiar method to a new system?</p>
  <p><strong>Limits on what we can measure and change.</strong> Some events lie beyond the reach of our instruments. Others are easy to observe, yet we have no way to change one factor in isolation to find out what role it plays. Measurement determines what we can see. Intervention determines what we can deliberately change.</p>
  <p><strong>Limits of intelligence.</strong> A failed prediction rarely tells us whether the decisive evidence was never recorded or whether we missed something in the records. How far today’s models are from making full use of the information we have is a question I’d leave open.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p><strong>覆盖范围有限。</strong> 同一种测量，换一个物种、组织、发育阶段或环境，结果都可能不同。数据往往集中在少数容易研究的系统里。对其余许多系统，我们缺的是样本、经费、实验规模，或是足够长的观察时间。即便在自动化实验室里，换一个生物系统，原先跑得很顺的方法又得花多少工夫重新适配？</p>
  <p><strong>测量和干预能力有限。</strong> 有些现象超出了现有仪器的观测范围。还有些现象我们看得很清楚，却没办法单独改变其中一个因素，弄清它究竟起了什么作用。测量决定我们能看到什么，干预决定我们能主动改变什么。</p>
  <p><strong>智能本身的限制。</strong> 一次预测失败，很难告诉我们是关键证据从未被记录，还是我们没能读懂已有的证据。现有模型离充分利用手里的信息还有多远，这一点我想先留作开放问题。</p>
</div>

<h2 data-part="04" id="how-much-can-intelligence-accelerate-science"><span class="lang-en">How Much Can Intelligence Accelerate Science?</span><span class="lang-zh" lang="zh-Hans">智能能让科学发现加速多少？</span></h2>

<div class="lang-en" lang="en">
  <p><strong>Cheaper and smarter.</strong> Cheaper models let us explore more ideas on the same budget. Smarter models might tell us sooner which ideas are worth pursuing. To estimate the speedup, I’d separate how many projects a lab can run at once from how many rounds of results it must wait for to finish any one of them.</p>
  <p><strong>How compressible is biology?</strong> The further a rule travels, the fewer cases we need to measure individually. One practical way to ask how compressible biology is would be to count how many experiments we can skip in a new system because of what we learned in another.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p><strong>智能的价格和能力。</strong> 模型便宜了，同样的预算可以同时探索更多想法。模型更聪明了，我们或许能更早判断哪些想法值得追。要估计研究能快多少，得分清一个实验室能并行做多少件事，以及解决一个问题究竟要等几轮结果。</p>
  <p><strong>生物学有多容易压缩？</strong> 一条规律适用的范围越广，我们需要逐一测量的情形就越少。在一个生物系统里学到的东西，换到另一个系统里，还能替我们省掉多少实验？这是我理解 <em>How compressible is biology?</em> 这个问题的一个角度。</p>
</div>

<figure class="bf bf-change" data-stage="0" id="figure-change" aria-label="Three ways to accelerate discovery" markdown="0">
  <div class="bf-title" lang="en">Three ways to accelerate discovery</div>
  {% include ai-solving-biology/field.html %}
  <div class="bf-actions" lang="en" role="group" aria-label="Toggle changes independently">
    <button type="button" data-step="0">Understanding</button>
    <button type="button" data-step="1">Measurements</button>
    <button type="button" data-step="2">New tools</button>
    <button class="bf-play" type="button">Play</button>
  </div>
  <figcaption class="bf-desc">
    <span class="lang-en" lang="en">Toggle each change separately. A model can infer more from the same records. A lab can collect more observations. New tools expand what the lab could measure, even before it collects any new data.</span>
    <span class="lang-zh" lang="zh-Hans">三个变化可以分别开关。模型能从同样的记录中推断出更多，实验室能增加直接观测，新工具则扩大了可测范围。刚有了新工具，数据还得去收集。</span>
  </figcaption>
</figure>

<div class="lang-en" lang="en">
  <p><strong>Getting more from the tools we have.</strong> If a method stays much the same across systems, a robot may need only a little flexibility to apply it widely. If each change takes weeks of engineering, the bottleneck shifts to setup. A model can also save time by choosing a measurement that rules out several explanations at once.</p>
  <p><strong>Inventing new tools.</strong> A problem in biology may come down to an advance in optics, chemistry or engineering. That’s one reason I’m interested in general models. Could a model and a robotic lab develop the instrument together? The model could propose a design, the lab could build and test a prototype, and each result could guide the next design. The hard part may be proving that the new instrument measures what we think it does. I’d want to know how long it takes to get from a proposed change to a result we can trust, and how often a person has to step in along the way.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p><strong>用好已有的技术。</strong> 如果一套方法换个系统也只要稍作调整，机器人有一定的灵活性，就可以把它用到很多地方。要是每换一次都得让工程师调上几周，时间就花在了准备上。模型也可以通过选好下一次测量，让一次观测同时排除好几种解释。</p>
  <p><strong>发明新的技术。</strong> 一个生物学问题，最后可能要靠光学、化学或工程上的进展才能解决。这是我看好通用模型的一个原因。模型能不能和机器人实验室一起开发新仪器？模型提出设计，实验室做出原型并测试，结果再用来改下一版。最难的也许是验证仪器测到的究竟是不是我们想测的现象。我想知道，从提出一次改动到拿到可信的结果要多久，中间又有多少次得靠人来处理。</p>
</div>

<figure class="bf bf-evidence" data-stage="0" id="figure-evidence" aria-label="How much evidence do we still need?" markdown="0">
  <div class="bf-title" lang="en">How much evidence do we still need?</div>
  {% include ai-solving-biology/evidence.html %}
  <div class="bf-actions" lang="en" role="group" aria-label="Select a view">
    <button type="button" data-step="0">Baseline</button>
    <button type="button" data-step="1">Better predictions</button>
    <button type="button" data-step="2">New tools</button>
    <button class="bf-play" type="button">Play</button>
  </div>
  <figcaption class="bf-desc">
    <span class="lang-en" lang="en">For a given question, a reliable prediction might spare us a measurement. A new instrument might make another possible. The hatched area marks evidence we still need but cannot get.</span>
    <span class="lang-zh" lang="zh-Hans">对同一个问题，可靠的预测也许能省下一项测量，新仪器则可能让另一项测量成为现实。斜线部分是我们仍然需要、却还拿不到的证据。</span>
  </figcaption>
</figure>

<div class="lang-en" lang="en">
  <p><strong>How much can science accelerate AI?</strong> If the next round of experiments will also train a model, it’s worth asking which ones will teach it the most about other problems. The speedup could last if the model learns enough from those results to make better choices about the next round, too.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p><strong>科学又能让 AI 进步多快？</strong> 如果下一批实验的结果也会拿来训练模型，我们就有理由考虑，哪些实验能让模型在其他问题上也学到最多。假如模型从中学到的规律还能帮它更好地选择再下一批实验，这种加速就有可能持续下去。</p>
</div>

<figure class="bio-history" markdown="0">
  <button class="bio-plate" type="button" lang="en" aria-haspopup="dialog" title="Enlarge figure">
    {% include ai-solving-biology/genome.html %}
  </button>
  <figcaption>
    <span class="lang-en" lang="en">Each interval starts in December 1977, when Sanger and colleagues published <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC431765/">their sequencing method</a>. The <a href="https://www.genome.gov/human-genome-project/timeline">Human Genome Project</a> began in 1990 and <a href="https://www.genome.gov/11006929/2003-release-international-consortium-completes-hgp">ended in 2003</a>. The <a href="https://www.genome.gov/news/news-release/researchers-generate-the-first-complete-gapless-sequence-of-a-human-genome">gapless CHM13 sequence</a> followed in 2022.</span>
    <span class="lang-zh" lang="zh-Hans">图中的时间都从 1977 年 12 月算起，那个月 Sanger 和同事发表了<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC431765/">他们的测序方法</a>。<a href="https://www.genome.gov/human-genome-project/timeline">人类基因组计划</a>于 1990 年启动，<a href="https://www.genome.gov/11006929/2003-release-international-consortium-completes-hgp">2003 年结束</a>。直到 2022 年，研究者才发表了<a href="https://www.genome.gov/news/news-release/researchers-generate-the-first-complete-gapless-sequence-of-a-human-genome">无缺口的 CHM13 基因组序列</a>。</span>
  </figcaption>
</figure>

<h2 data-part="05" id="so-how-far-are-we"><span class="lang-en">So, How Far Are We?</span><span class="lang-zh" lang="zh-Hans">所以，我们还有多远？</span></h2>

<div class="lang-en" lang="en">
  <p>I expect AI to speed up biology considerably well before it can solve most open problems on its own. Take a long, expensive step out of thousands of studies and a whole field benefits. Yet for any one open question, the answer may still hinge on a single piece of evidence we have no way to get.</p>
  <p>I’d look separately at problems waiting for a better model, problems waiting for a new tool and problems where, even with both in hand, we have to wait for something to happen in the world. How long each takes will shape any estimate of how far we are.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p>我觉得，AI 大幅加速生物学，很可能比它能独立解决大多数生物学问题早得多。只要一项原本很费时的工作能在许多研究里反复省掉，整个领域就能受益。可对一个具体的开放问题，最后一条关键证据拿不到，答案依然悬着。</p>
  <p>我会分别看哪些问题还在等更好的模型，哪些在等新工具，哪些即使两者都有了，仍然得等真实世界里的变化发生。它们各自要等多久，决定了我们对时间尺度的判断。</p>
</div>

<figure class="bf bf-dates" data-stage="0" id="figure-dates" aria-label="Can AI bring both dates forward?" markdown="0">
  <div class="bf-title" lang="en">Can AI bring both dates forward?</div>
  {% include ai-solving-biology/dates.html %}
  <div class="bf-actions" lang="en" role="group" aria-label="Select a view">
    <button type="button" data-step="0">Baseline</button>
    <button type="button" data-step="1">Earlier insight</button>
    <button type="button" data-step="2">Earlier evidence</button>
    <button class="bf-play" type="button">Play</button>
  </div>
  <figcaption class="bf-desc">
    <span class="lang-en" lang="en">Faster interpretation shortens the interval. A better way to gather evidence could move both dates earlier. The timing here is illustrative.</span>
    <span class="lang-zh" lang="zh-Hans">更快地理解证据，可以缩短两者之间的间隔。如果还能更早拿到证据，两个日期都有可能提前。图中时间仅作示意。</span>
  </figcaption>
</figure>

<div class="lang-en" lang="en">
  <p>Back to those two dates. Better models can help us understand evidence sooner. If they can also help us choose experiments and build new instruments, we could get the evidence sooner, too. <strong>What I most want to know is how far AI can bring that first date forward.</strong></p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p>回到一项发现的两个日期。更强的模型能帮我们更早看懂已有的证据。要是它还能帮我们选对实验、造出新的仪器，连证据到手的日子也能提前。<strong>我最想知道的是，AI 能把第一个日期往前推多远。</strong></p>
</div>

<script>
{% include ai-solving-biology/motion.js %}
</script>

<script>
  document.querySelectorAll(".bio-history > .bio-plate").forEach(function (plate) {
    plate.addEventListener("click", function () {
      const dialog = document.createElement("dialog");
      const close = document.createElement("button");
      const enlarged = plate.cloneNode(true);
      dialog.setAttribute("aria-label", plate.querySelector(".bio-heading").textContent);
      close.type = "button";
      close.className = "bio-close";
      close.setAttribute("aria-label", "Close figure");
      close.textContent = "×";
      enlarged.removeAttribute("aria-haspopup");
      enlarged.title = "Close figure";
      dialog.append(enlarged, close);
      plate.parentNode.appendChild(dialog);
      dialog.addEventListener("click", function () { dialog.close(); });
      dialog.addEventListener("close", function () { dialog.remove(); plate.focus({preventScroll: true}); });
      dialog.showModal();
    });
  });
</script>
