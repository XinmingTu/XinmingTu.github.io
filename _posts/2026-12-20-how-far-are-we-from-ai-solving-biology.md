---
layout: distill
title: "How Far Are We from AI Solving Biology?"
description: "What stands in the way, and which parts can intelligence remove?"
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
  /* Figures 1-5 are pages in assets/ai-solving-biology/, shown in iframes so their CSS and JS stay apart from the theme.
     Each follows the site theme and sets its iframe's height (embed.js); aspect-ratio reserves the space until then. */
  d-article figure.bio-fig { margin: 1.6rem 0 2rem; min-width: 0; }
  d-article figure.bio-fig iframe { display: block; width: 100%; height: auto; border: 0; background: transparent; }
  @media (min-width: 1180px) { d-article > figure.bio-fig { grid-column: middle; } }
  d-article figure.bio-fig figcaption {
    margin-top: 0.65rem; color: var(--bio-muted) !important; font-size: 0.83rem; line-height: 1.45;
  }
---

<div class="bio-lede">
<div class="lang-en" lang="en">
  <p>If intelligence became nearly free tomorrow, how much faster would biology move? Cheaper models would let us pursue many more ideas at once. Smarter models might settle some questions with the data we already have. Yet discoveries have rarely waited on thinking alone. So to ask how far AI is from solving biology, I want to ask two things: what stands in the way, and how much of it AI can change.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p>如果明天起，智能变得几乎免费，生物学研究能快多少？模型便宜了，我们可以同时追更多的想法；模型聪明了，有些问题也许靠手里的数据就能解决。可是回头看，科学发现很少只是在等人想通。所以要问 AI 离解决生物学还有多远，我想先问两件事：路上挡着的是什么，AI 又能改变其中多少。</p>
</div>
</div>
<!-- TODO: define what "solving biology" means (leaning: reliably predicting what an intervention does in a system we haven't measured). Decide before §5. -->

<h2 data-part="01" id="what-did-discoveries-wait-for"><span class="lang-en">What Did Discoveries Wait For?</span><span class="lang-zh" lang="zh-Hans">重大发现都在等什么？</span></h2>

<div class="lang-en" lang="en">
  <p><strong>From learning to discovery.</strong> In our <a href="/blog/2026/claude-opus-5-5-protein-sequences/">work on protein sequences</a>, we asked what a general model had learned from biological data. <a href="https://www.anthropic.com/conjectures">Claude Conjectures</a> takes the question a step further: can a model find patterns in those records that people missed? The collection covers a small part of biology, and many of the conjectures still need testing. Still, it suggests that models are starting to make sense of evidence we already have.</p>
  <p><strong>More than making sense.</strong> Looking back, the big discoveries in biology waited on more than someone reading the evidence. Take the double helix. For decades nobody could test what genes were made of. Once the transformation experiment existed, it still took years of purification before Avery and his colleagues showed, in 1944, that the transforming principle was DNA. Chargaff’s base ratios then had to wait for paper chromatography, and the X-ray pictures for better ways to prepare and photograph DNA fibres. Only when the evidence was largely in hand did Watson and Crick put it together, about ten months after Photo 51.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p><strong>从学习到发现。</strong> 在之前的<a href="/blog/2026/claude-opus-5-5-protein-sequences/">蛋白质序列研究</a>里，我们关心的是通用模型从生物数据中学到了什么。<a href="https://www.anthropic.com/conjectures">Claude Conjectures</a> 往前走了一步：读完这些记录，模型能不能发现人们遗漏的规律？这批猜想涉及的范围还很有限，许多也有待验证。但它说明，模型开始能读懂我们手里已有的证据了。</p>
  <p><strong>不只是读懂。</strong> 回头看，生物学里的重大发现，等的往往不只是有人读懂证据。以双螺旋为例。几十年里，没人有办法检验基因是由什么构成的。有了细菌转化实验之后，还要花好几年纯化，Avery 和同事才在 1944 年证明转化因子是 DNA。之后，Chargaff 的碱基比例要等纸层析技术，X 射线照片要等制备和拍摄 DNA 纤维的更好方法。直到证据基本齐了，Watson 和 Crick 才把它们拼起来，离第 51 号照片拍下大约十个月。</p>
</div>

<figure class="bio-fig" markdown="0">
  <iframe src="/assets/ai-solving-biology/fig1/" title="What did the double helix wait for?" loading="lazy" style="aspect-ratio: 960 / 640"></iframe>
  <figcaption><span class="lang-en" lang="en">Most pieces of evidence for the double helix had to wait for a new instrument. The X-ray pattern is computed from a model of B-DNA; the helix is drawn from PDB 1BNA.</span><span class="lang-zh" lang="zh-Hans">双螺旋的大部分证据，都要等一件新仪器出现。X 射线衍射图样由 B 型 DNA 的模型计算得出；双螺旋根据 PDB 1BNA 绘制。</span></figcaption>
</figure>

<div class="lang-en" lang="en">
  <p><strong>Different waits each time.</strong> Other discoveries waited on different things. The Huntington’s disease gene could not be mapped until DNA markers arrived in 1980; then came years of collecting samples from a large family in Venezuela, and a further decade to clone the gene. The odd repeats that became CRISPR were seen in 1987, but understanding them needed enough virus genomes in the databases, and someone to compare the two. The HPV vaccine needed a new way to make virus-like particles, then clinical trials, and then time: only once vaccinated girls had grown up could we see cervical cancers fall.</p>
  <p>Across these cases, most of the wait went into getting the information: inventing a way to measure it, or doing the work to measure enough of it. Insight, someone putting the evidence together, was often only the last step. Waiting for time came up less often, but when it did, nothing could hurry it.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p><strong>每次等的都不一样。</strong> 其他发现等的东西又各不相同。亨廷顿病的致病基因，要等 1980 年出现 DNA 标记才能开始定位；接着是在委内瑞拉一个大家系里采集样本的多年工作，然后又花了十年才把基因克隆出来。后来成为 CRISPR 的那些奇怪重复序列，1987 年就被看到了，但要读懂它们，得等数据库里有足够多的病毒基因组，也得有人想到把两者放在一起比对。HPV 疫苗先要有一种制造病毒样颗粒的新方法，再做临床试验，然后只能等：接种的女孩长大之后，才能看到宫颈癌是否减少。</p>
  <p>在这些例子里，大部分时间花在拿到信息上：要么得先发明一种测量它的方法，要么得花大量工夫把它测够。有人把证据拼起来，往往只是最后一步。等时间的情况不多，可一旦遇上，谁也催不了。</p>
</div>

<figure class="bio-fig" markdown="0">
  <iframe src="/assets/ai-solving-biology/fig2/" title="What four discoveries waited for" loading="lazy" style="aspect-ratio: 960 / 424"></iframe>
  <figcaption><span class="lang-en" lang="en">Four discoveries and what each step waited for. Hover over a step for details.</span><span class="lang-zh" lang="zh-Hans">四项发现，以及每一步在等什么。将鼠标悬停在某一步上可查看细节。</span></figcaption>
</figure>

<h2 data-part="02" id="information-and-intelligence"><span class="lang-en">Information and Intelligence</span><span class="lang-zh" lang="zh-Hans">信息与智能</span></h2>

<div class="lang-en" lang="en">
  <p>At the end of <a href="/blog/2026/compressing-the-world/">Compressing the World</a>, we wrote about how models learn from the records people leave behind. One of the pleasures of science is that what we learn from those records today changes what we choose to record tomorrow.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p>在 <a href="/blog/2026/compressing-the-world/">Compressing the World</a> 的结尾，我们谈到模型怎样从人类留下的记录中学习。科学有意思的地方在于，我们今天从记录里学到了什么，会影响明天选择去记录什么。</p>
</div>

<p class="bio-quote" lang="en">Science is the process of acquiring information about the world, compressing it into knowledge, and using that knowledge to acquire more information.</p>

<div class="lang-en" lang="en">
  <p><strong>Intelligence comes from information.</strong> An experiment answers a question someone had at the time. Taken together, many experiments can also teach a model a rule it can use elsewhere.</p>
  <p><strong>Intelligence helps us make sense of information.</strong> Two people can read the same records and see different things. One may connect scattered observations and find that a handful of principles account for many of them. What makes this kind of compression useful is that it lets us predict what will happen in situations we’ve never seen.</p>
  <p><strong>Intelligence helps us gather information.</strong> The better we understand a problem, the better our chances of spotting the missing evidence, figuring out how to get it and even inventing the right tool. But new information has to come from the world, by measuring it and by changing it. Its results, in turn, can make the next model smarter.</p>
  <p>If new information must come from the world, where can it get stuck?</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p><strong>智能来自信息。</strong> 一项实验回答了当时的一个问题。许多实验的结果放在一起，还可能教会模型一条能用在别处的规律。</p>
  <p><strong>智能帮助我们读懂信息。</strong> 面对同样的记录，有人能从散落的线索中看出联系，进一步把许多现象归纳成少数几条规律。这种压缩之所以有用，是因为它让我们能对没见过的情形做出预测。</p>
  <p><strong>智能帮助我们获得信息。</strong> 理解得越深，我们越有机会判断还缺哪条证据、怎样得到它，甚至该发明什么工具。但新的信息只能从世界里来：去测量它，去改变它。得到的结果，又可能让下一代模型更聪明。</p>
  <p>既然新的信息必须从世界里来，它可能卡在哪里？</p>
</div>

<figure class="bio-fig" markdown="0">
  <iframe src="/assets/ai-solving-biology/fig3/" title="Information and intelligence: a loop that grows" loading="lazy" style="aspect-ratio: 960 / 500"></iframe>
  <figcaption><span class="lang-en" lang="en">Intelligence learns from information and gathers more of it from the world. Each turn reaches a little further.</span><span class="lang-zh" lang="zh-Hans">智能从信息中学习，又从世界里获取更多信息。每转一圈，都伸得更远一点。</span></figcaption>
</figure>

<h2 data-part="03" id="where-information-gets-stuck"><span class="lang-en">Where Information Gets Stuck</span><span class="lang-zh" lang="zh-Hans">信息卡在哪里</span></h2>

<div class="lang-en" lang="en">
  <p>For any open question, the information we need can be in one of four states. Each one is a different blocker.</p>
  <p><strong>We have it, but haven’t made sense of it.</strong> The evidence is already in the records, scattered across papers and fields, and nobody has drawn the conclusion. This blocker is hard to see. A failed prediction rarely tells us whether the decisive evidence was never recorded or whether we missed something in the records.</p>
  <p><strong>We could get it, but haven’t.</strong> We know how to make the measurement, but we have made it in very few systems. The same measurement can give different answers across species, tissues, ages and environments, and many questions need several kinds of assay at once. Data tend to pile up in the few systems that are easy to study. Elsewhere, we may lack samples, funding, lab capacity or the time to adapt a method. Even in a robotic lab, how much work does it take to make a familiar method run in a new system?</p>
  <p><strong>We can’t get it yet.</strong> No technology can observe it, or we can see it but have no way to change one factor in isolation to find out what role it plays. Measurement determines what we can see; intervention determines what we can deliberately change. In people, some of these limits are ethical rather than technical.</p>
  <p><strong>It hasn’t happened yet.</strong> One test separates this from the last state: with perfect instruments today, could we get the information now? If not, it doesn’t exist yet. Organisms develop, age and fall ill at their own pace, and some answers come only when that has happened.</p>
  <p>Other troubles, such as data we can’t trust, data that are never shared, or more combinations than we could ever test, make it harder to move information from one state to the next. Only the first blocker sits between information and intelligence. The other three sit on the road into the world.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p>对任何一个开放问题，我们需要的信息可能处在四种状态之一。每一种，都是一种不同的阻碍。</p>
  <p><strong>信息已经有了，但还没读懂。</strong> 证据就在已有的记录里，散落在不同的论文和领域中，只是还没人得出结论。这种阻碍很难察觉。一次预测失败，很难告诉我们是关键证据从未被记录，还是我们没能读懂已有的证据。</p>
  <p><strong>信息能拿到，只是还没去拿。</strong> 我们知道怎么测，但只在很少一部分生物系统里测过。同一种测量，换一个物种、组织、发育阶段或环境，结果都可能不同；许多问题还需要同时用好几种 assay。数据往往集中在少数容易研究的系统里。对其余许多系统，我们缺的是样本、经费、实验规模，或是把方法适配过去的时间。即便在自动化实验室里，换一个生物系统，原先跑得很顺的方法又得花多少工夫重新适配？</p>
  <p><strong>信息还拿不到。</strong> 有些现象，没有技术能观测到；还有些现象我们看得很清楚，却没办法单独改变其中一个因素，弄清它究竟起了什么作用。测量决定我们能看到什么，干预决定我们能主动改变什么。在人身上，有些限制来自伦理，而不是技术。</p>
  <p><strong>信息还没发生。</strong> 有一个问题能把它和上一种状态分开：如果今天就有完美的仪器，能不能马上拿到这条信息？如果不能，那它还不存在。生物会按自己的节奏发育、衰老、生病，有些答案只有等这些事情发生了才会出现。</p>
  <p>其他的麻烦，比如数据不可信、数据从不公开、组合多到永远测不完，会让信息更难从一种状态走到下一种状态。四种阻碍里，只有第一种在信息和智能之间，另外三种都在通往世界的路上。</p>
</div>

<figure class="bio-fig" markdown="0">
  <iframe src="/assets/ai-solving-biology/fig4/" title="Four states of information" loading="lazy" style="aspect-ratio: 960 / 520"></iframe>
  <figcaption><span class="lang-en" lang="en">The information a question needs can be in four states. Only the first sits between information and intelligence.</span><span class="lang-zh" lang="zh-Hans">一个问题需要的信息，可能处在四种状态。只有第一种在信息和智能之间。</span></figcaption>
</figure>

<h2 data-part="04" id="what-can-ai-change"><span class="lang-en">What Can AI Change?</span><span class="lang-zh" lang="zh-Hans">AI 能改变什么？</span></h2>

<div class="lang-en" lang="en">
  <p><strong>Cheaper and smarter.</strong> Cheaper models let us explore more ideas on the same budget. Smarter models might tell us sooner which ideas are worth pursuing. To estimate the speedup, I’d separate how many projects a lab can run at once from how many rounds of results it must wait for to finish any one of them. Cheaper intelligence mostly helps with the first; the four blockers decide the second.</p>
  <p><strong>Making sense of what we have.</strong> A model can read a whole field’s records, and the loop keeps making it better. This is where change could come fastest. What we don’t know is how much is still hidden in the data we already have.</p>
  <p><strong>Getting what we could get.</strong> Much of the waiting in history was here, and AI could speed it up greatly. Not by making any one experiment faster: cells still grow and mice still age at their own pace. The gain is in what we choose to measure and how many experiments we can run side by side. A model can choose a measurement that rules out several explanations at once. A rule learned in one system can spare experiments in another; one practical way to ask how compressible biology is would be to count how many experiments we can skip because of what we learned elsewhere. Robotic labs can run and adapt assays at a scale no group of people could. What AI can’t fix are samples that don’t exist and data that are never shared.</p>
  <p><strong>Getting what we can’t get yet.</strong> A problem in biology may come down to an advance in optics, chemistry or engineering, and this is where I think the largest gains, and the largest uncertainty, lie. Could a model and a robotic lab develop the instrument together? The model could propose a design, the lab could build and test a prototype, and each result could guide the next design. The hard part may be proving that the new instrument measures what we think it does.</p>
  <p><strong>Waiting for what hasn’t happened.</strong> Nothing can make an organism age faster. We can run many waits in parallel, or work around them: find an early signal that predicts the outcome, which turns a wait into a technology problem, or predict the outcome with a model, which turns it into a problem of making sense. Either way, we still have to wait for real outcomes to know whether the signal or the prediction can be trusted.</p>
  <p><strong>How much can science accelerate AI?</strong> If the next round of experiments will also train a model, it’s worth asking which ones will teach it the most about other problems. The speedup could last if the model learns enough from those results to make better choices about the next round, too.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p><strong>更便宜，更聪明。</strong> 模型便宜了，同样的预算可以同时探索更多想法。模型更聪明了，我们或许能更早判断哪些想法值得追。要估计研究能快多少，得分清一个实验室能并行做多少件事，以及解决一个问题究竟要等几轮结果。便宜的智能主要帮的是前者；后者由这四种阻碍决定。</p>
  <p><strong>读懂已有的信息。</strong> 模型能把一个领域的记录全部读一遍，而这个循环还会让它越来越强。这里的变化可能来得最快。我们不知道的是，手里已有的数据里，到底还藏着多少东西。</p>
  <p><strong>拿到能拿到的信息。</strong> 历史上很大一部分等待都在这里，AI 有可能把它大大加速。加速的不是单个实验：细胞照样要慢慢长，小鼠照样要慢慢老。省下的，在于选测什么，以及能同时做多少。模型可以通过选好下一次测量，让一次观测同时排除好几种解释。在一个系统里学到的规律，能在另一个系统里替我们省掉实验；在一个生物系统里学到的东西，换到另一个系统里还能省掉多少实验，是我理解“生物学有多容易压缩”的一个角度。自动化实验室能以任何团队都做不到的规模，去运行和适配各种 assay。AI 解决不了的，是根本不存在的样本，和从不公开的数据。</p>
  <p><strong>拿到还拿不到的信息。</strong> 一个生物学问题，最后可能要靠光学、化学或工程上的进展才能解决。我认为最大的收获和最大的不确定性，都在这里。模型能不能和机器人实验室一起开发新仪器？模型提出设计，实验室做出原型并测试，结果再用来改下一版。最难的也许是验证仪器测到的究竟是不是我们想测的现象。</p>
  <p><strong>等待还没发生的事。</strong> 没有什么能让生物衰老得更快。我们可以让许多等待同时进行，也可以绕过去：找到一个能提前预示结果的信号，把等待变成技术问题；或者用模型预测结果，把它变成读懂信息的问题。但无论哪种，信号和预测靠不靠得住，最终还得等真实的结果来检验。</p>
  <p><strong>科学又能让 AI 进步多快？</strong> 如果下一批实验的结果也会拿来训练模型，我们就有理由考虑，哪些实验能让模型在其他问题上也学到最多。假如模型从中学到的规律还能帮它更好地选择再下一批实验，这种加速就有可能持续下去。</p>
</div>

<figure class="bio-fig" markdown="0">
  <iframe src="/assets/ai-solving-biology/fig5/" title="What AI changes in each state" loading="lazy" style="aspect-ratio: 960 / 520"></iframe>
  <figcaption><span class="lang-en" lang="en">What AI could change. Switch between today and with AI.</span><span class="lang-zh" lang="zh-Hans">AI 可能带来的改变。可切换查看今天与有 AI 之后。</span></figcaption>
</figure>

<h2 data-part="05" id="so-how-far-are-we"><span class="lang-en">So, How Far Are We?</span><span class="lang-zh" lang="zh-Hans">所以，我们还有多远？</span></h2>

<div class="lang-en" lang="en">
  <p>I expect AI to speed up biology considerably well before it can solve most open problems on its own. Take a long, expensive step out of thousands of studies and a whole field benefits. Yet for any one open question, the remaining distance is set by its slowest blocker.</p>
  <p>Where the information is already in hand, or could be gathered with tools we have, that distance may shrink quickly. Where we need a new technology, the outcome depends on whether models and robotic labs can learn to invent and validate instruments, and I am optimistic that they can. Where we are waiting for the world itself, we can only work around the wait. <strong>How far we are depends on how much of biology turns out to need new technology, and how much is waiting for time.</strong></p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p>我觉得，AI 大幅加速生物学，很可能比它能独立解决大多数生物学问题早得多。只要一项原本很费时的工作能在许多研究里反复省掉，整个领域就能受益。可对一个具体的开放问题，剩下的距离由它最慢的那种阻碍决定。</p>
  <p>如果信息已经在手，或者用现有的工具就能拿到，这段距离可能会很快缩短。如果需要新技术，结果取决于模型和机器人实验室能不能学会发明并验证新仪器，我对此是乐观的。如果是在等世界本身，我们只能绕过去。<strong>我们还有多远，取决于生物学里有多少问题需要新技术，又有多少是在等时间。</strong></p>
</div>
