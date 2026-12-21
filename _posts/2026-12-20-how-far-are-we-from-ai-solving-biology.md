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
  <p>In 1953, Watson and Crick put together the structure of DNA. The model came together within months, but the evidence behind it had taken decades to gather: a way to test what genes were made of, years of purification, a new way to separate bases, and better X-ray pictures of DNA fibres. Seeing the answer came last.</p>
  <p>How far is AI from solving biology? Intelligence keeps getting stronger and cheaper, and many people now expect AI to cure most diseases. But as the double helix shows, discoveries wait on more than thinking. How far we are depends less on how smart models become than on what stands in the way. This post asks two questions: what are the blockers, and which of them can AI greatly speed up?</p>
  <p>I start with how information and intelligence drive each other, define four blockers from that loop and check them against past discoveries. Then I ask how much AI can change each one, and come back to how far we are.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p>1953 年，Watson 和 Crick 提出了 DNA 的双螺旋结构。模型本身几个月就拼出来了，可背后的证据花了几十年才攒齐：先得有办法检验基因由什么构成，再花好几年纯化，还要有分离碱基的新方法，和更好的 DNA 纤维 X 射线照片。想通答案，是最后一步。</p>
  <p>AI 离解决生物学还有多远？智能会越来越强、越来越便宜，很多人因此期待 AI 能治愈大多数疾病。但正如双螺旋所示，发现等的不只是想通。“还有多远”取决的不是模型有多聪明，而是路上挡着什么。这篇文章想回答两个问题：挡在路上的阻碍有哪些？其中哪些 AI 能大大加速，哪些加速不了？</p>
  <p>我先讲信息与智能怎样互相推动，由这个循环定义四种阻碍，并拿过去的发现来检验；然后逐一看 AI 能改变多少，最后回到“还有多远”。</p>
</div>
</div>
<!-- TODO: define what "solving biology" means (leaning: reliably predicting what an intervention does in a system we haven't measured). Decide before the last section. -->

<h2 data-part="01" id="information-and-intelligence"><span class="lang-en">Information and Intelligence</span><span class="lang-zh" lang="zh-Hans">信息与智能</span></h2>

<div class="lang-en" lang="en">
  <p>To see where research gets stuck, start with how it moves forward. At the end of <a href="/blog/2026/compressing-the-world/">Compressing the World</a>, we wrote about how models learn from the records people leave behind. What we learn from those records today also changes what we choose to record tomorrow.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p>要看研究卡在哪里，先看它是怎么往前走的。在 <a href="/blog/2026/compressing-the-world/">Compressing the World</a> 的结尾，我们谈到模型怎样从人类留下的记录中学习。而我们今天从记录里学到了什么，又会影响明天选择去记录什么。</p>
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

<h2 data-part="02" id="where-information-gets-stuck"><span class="lang-en">Where Information Gets Stuck</span><span class="lang-zh" lang="zh-Hans">信息卡在哪里</span></h2>

<div class="lang-en" lang="en">
  <p>For any open question, the information we need can be in one of four states. Each one is a different blocker.</p>
  <p><strong>Insight.</strong> We have the information but haven’t made sense of it. The evidence is already in the records, scattered across papers and fields, and nobody has drawn the conclusion. The odd repeats that became CRISPR were seen in 1987; once enough virus genomes had piled up in the databases, the last step was for someone to compare the two. This blocker is hard to see. A failed prediction rarely tells us whether the decisive evidence was never recorded or whether we missed something in the records.</p>
  <p><strong>Effort.</strong> We could get the information but haven’t. We know how to make the measurement, but we have made it in very few systems. Before Avery and his colleagues could show, in 1944, that the transforming principle was DNA, they spent years purifying it; mapping the Huntington’s disease gene took years of collecting blood from a large family in Venezuela. The same measurement can give different answers across species, tissues, ages and environments, and many questions need several kinds of assay at once. Data tend to pile up in the few systems that are easy to study. Elsewhere, we may lack samples, funding, lab capacity or the time to adapt a method.</p>
  <p><strong>Technology.</strong> We can’t get the information yet. No technology can observe it, or we can see it but have no way to change one factor in isolation to find out what role it plays. For decades nobody could test what genes were made of; Chargaff’s base ratios had to wait for paper chromatography, and the Huntington’s gene could not be mapped until DNA markers arrived in 1980. Measurement determines what we can see; intervention determines what we can deliberately change. In people, some of these limits are ethical rather than technical.</p>
  <p><strong>Time.</strong> The information doesn’t exist yet. One test separates this from the last state: with perfect instruments today, could we get it now? If not, it hasn’t happened yet. Organisms develop, age and fall ill at their own pace. Trials showed that the HPV vaccine prevented infection, but only once vaccinated girls had grown up could we see cervical cancers fall.</p>
  <p>Other troubles, such as data we can’t trust, data that are never shared, or more combinations than we could ever test, make it harder to move information from one state to the next. Only the first blocker sits between information and intelligence. The other three sit on the road into the world.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p>对任何一个开放问题，我们需要的信息可能处在四种状态之一。每一种，都是一种不同的阻碍。</p>
  <p><strong>洞见。</strong> 信息已经有了，但还没读懂。证据就在已有的记录里，散落在不同的论文和领域中，只是还没人得出结论。后来成为 CRISPR 的那些奇怪重复序列，1987 年就被看到了；等数据库里攒够了病毒基因组，最后一步就是有人想到把两者放在一起比对。这种阻碍很难察觉。一次预测失败，很难告诉我们是关键证据从未被记录，还是我们没能读懂已有的证据。</p>
  <p><strong>工作量。</strong> 信息能拿到，只是还没去拿。我们知道怎么测，但只在很少一部分生物系统里测过。Avery 和同事在 1944 年证明转化因子是 DNA 之前，花了好几年纯化它；定位亨廷顿病的致病基因，要在委内瑞拉一个大家系里采好多年的血。同一种测量，换一个物种、组织、发育阶段或环境，结果都可能不同；许多问题还需要同时用好几种 assay。数据往往集中在少数容易研究的系统里。对其余许多系统，我们缺的是样本、经费、实验规模，或是把方法适配过去的时间。</p>
  <p><strong>技术。</strong> 信息还拿不到。有些现象，没有技术能观测到；还有些现象我们看得很清楚，却没办法单独改变其中一个因素，弄清它究竟起了什么作用。几十年里，没人有办法检验基因由什么构成；Chargaff 的碱基比例要等纸层析技术，亨廷顿病的基因也要等 1980 年出现 DNA 标记才能开始定位。测量决定我们能看到什么，干预决定我们能主动改变什么。在人身上，有些限制来自伦理，而不是技术。</p>
  <p><strong>时间。</strong> 信息还不存在。有一个问题能把它和上一种状态分开：如果今天就有完美的仪器，能不能马上拿到这条信息？如果不能，那它还没发生。生物会按自己的节奏发育、衰老、生病。试验证明了 HPV 疫苗能预防感染，但要等接种的女孩长大，才能看到宫颈癌是否减少。</p>
  <p>其他的麻烦，比如数据不可信、数据从不公开、组合多到永远测不完，会让信息更难从一种状态走到下一种状态。四种阻碍里，只有第一种在信息和智能之间，另外三种都在通往世界的路上。</p>
</div>

<figure class="bio-fig" markdown="0">
  <iframe src="/assets/ai-solving-biology/fig4/" title="Four states of information" loading="lazy" style="aspect-ratio: 960 / 346"></iframe>
  <figcaption><span class="lang-en" lang="en">The information a question needs can be in four states, each farther from intelligence.</span><span class="lang-zh" lang="zh-Hans">一个问题需要的信息，可能处在四种状态，一种比一种离智能更远。</span></figcaption>
</figure>

<div class="lang-en" lang="en">
  <p>Which of these held back past discoveries most? In the four cases below, most of the wait went into getting the information: inventing a way to measure it, or doing the work to measure enough of it. Putting the evidence together was often only the last step. Waiting for time came up less often, but when it did, nothing could hurry it. So stronger intelligence alone doesn’t decide how much faster biology can go.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p>过去的发现，主要卡在哪一种？在下面这四个例子里，大部分时间花在拿到信息上：要么得先发明一种测量它的方法，要么得花大量工夫把它测够。有人把证据拼起来，往往只是最后一步。等时间的情况不多，可一旦遇上，谁也催不了。所以，光有更强的智能，决定不了生物学能快多少。</p>
</div>

<figure class="bio-fig" markdown="0">
  <iframe src="/assets/ai-solving-biology/fig1/" title="What did past discoveries wait for?" loading="lazy" style="aspect-ratio: 960 / 640"></iframe>
  <figcaption><span class="lang-en" lang="en">Four discoveries and what each piece of evidence waited for. Switch between them, or press Play. The X-ray pattern is computed from a model of B-DNA, the helix is drawn from PDB 1BNA, and the cancer curves are schematic.</span><span class="lang-zh" lang="zh-Hans">四项发现，以及每一条证据在等什么。可以切换查看，或点击 Play。X 射线衍射图样由 B 型 DNA 的模型计算得出，双螺旋根据 PDB 1BNA 绘制，宫颈癌曲线为示意。</span></figcaption>
</figure>

<h2 data-part="03" id="what-can-ai-change"><span class="lang-en">What Can AI Change?</span><span class="lang-zh" lang="zh-Hans">AI 能改变什么？</span></h2>

<div class="lang-en" lang="en">
  <p>AI doesn’t act on every blocker in the same way. It helps to keep two things apart: how many questions we can work on at once, and how long any one of them takes. Cheaper intelligence widens the first; the blockers set the second. Below, for each blocker, I ask what AI can do and how much it can speed up getting the information.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p>AI 对每一种阻碍的作用并不一样。先分清两件事会有帮助：我们能同时研究多少个问题，以及任何一个问题要花多久。更便宜的智能能扩大前者；后者由阻碍决定。下面逐一来看：对每一种阻碍，AI 能做什么，又能让获取信息快多少。</p>
</div>

<figure class="bio-fig" markdown="0">
  <iframe src="/assets/ai-solving-biology/fig5/" title="How AI changes each blocker" loading="lazy" style="aspect-ratio: 960 / 325"></iframe>
  <figcaption><span class="lang-en" lang="en">What AI can do about each blocker, and how much it speeds up getting the information. Press Play to see each change.</span><span class="lang-zh" lang="zh-Hans">AI 对每一种阻碍能做什么，以及能让获取信息快多少。点击 Play 查看每一处变化。</span></figcaption>
</figure>

<div class="lang-en" lang="en">
  <p><strong>Insight: a large speed-up.</strong> A model can read every record in a field, from papers and sequences to images and measurements, and connect clues that no single person would put side by side. There are early signs: <a href="https://www.anthropic.com/conjectures">Claude Conjectures</a> collects patterns that models found in existing records and people had missed, though many still need testing. With each turn of the loop, models also get better at this. This is where change could come fastest. What we don’t know is how much is still hidden in the data we already have.</p>
  <p><strong>Effort: a large speed-up.</strong> Much of the waiting in past discoveries was here. AI won’t make any one experiment faster: cells still grow and mice still age at their own pace. The gain is in which experiments we run and how many we run side by side. A model can choose a measurement that rules out several explanations at once, and a rule learned in one system can spare experiments in another. Robotic labs can run and adapt assays at a scale no group of people could. What AI can’t fix are samples that don’t exist and data that are never shared.</p>
  <p><strong>Technology: a modest speed-up, but the largest payoff.</strong> A problem in biology may come down to a new way to see or change something: a probe, a sensor, an instrument. AI can help design them, and protein design already produces binders and sensors that didn’t exist before. Yet every design still has to be built and tested in the physical world, and the hard part is often proving that the new tool measures what we think it does. So progress here comes in slow rounds. But one new tool can open up a whole field, so this is where the largest gains may lie.</p>
  <p><strong>Time: no speed-up, sometimes a way around.</strong> Nothing can make an organism develop or age faster. We can run many waits in parallel, and sometimes we can work around one: find an early signal that predicts the outcome, which turns the wait into a technology problem, or predict the outcome with a model, which turns it into a problem of insight. But some outcomes have no reliable early signal, and every prediction still has to be checked against what really happens. For those, we can only wait.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p><strong>洞见：大幅加速。</strong> 模型能读完一个领域的全部记录，从论文、序列到图像和测量数据，把没有人会放在一起看的线索连起来。已经有了一些迹象：<a href="https://www.anthropic.com/conjectures">Claude Conjectures</a> 收集了模型从已有记录里发现、而人们遗漏了的规律，虽然其中许多还有待验证。这个循环每转一圈，模型在这件事上也会更强。这里的变化可能来得最快。我们不知道的是，手里已有的数据里，到底还藏着多少东西。</p>
  <p><strong>工作量：大幅加速。</strong> 过去的发现，很多时间就花在这里。AI 不会让单个实验变快：细胞照样要慢慢长，小鼠照样要慢慢老。省下的，在于做哪些实验，以及能同时做多少。模型可以选出一次就能排除好几种解释的测量；在一个系统里学到的规律，能在另一个系统里替我们省掉实验。自动化实验室能以任何团队都做不到的规模，去运行和适配各种 assay。AI 解决不了的，是根本不存在的样本，和从不公开的数据。</p>
  <p><strong>技术：加速有限，但回报最大。</strong> 一个生物学问题，最后可能要靠一种新的观测或干预手段才能解决：一种探针、一种传感器、一台仪器。AI 能帮忙设计它们，蛋白质设计已经能做出过去没有的结合蛋白和传感器。可每一个设计都还得在物理世界里造出来、测试过，而最难的往往是证明新工具测到的，确实是我们想测的东西。所以这里的进展是一轮一轮、比较慢的。但一种新工具能打开一整个领域，所以最大的收获可能就在这里。</p>
  <p><strong>时间：不能加速，有时能绕开。</strong> 没有什么能让生物发育或衰老得更快。我们可以让许多等待同时进行，有时也能绕过去：找到一个能提前预示结果的信号，把等待变成技术问题；或者用模型预测结果，把它变成洞见问题。可有些结果没有可靠的早期信号，而任何预测最终都要拿真实发生的结果来检验。对这些问题，我们只能等。</p>
</div>

<h2 data-part="04" id="so-how-far-are-we"><span class="lang-en">So, How Far Are We?</span><span class="lang-zh" lang="zh-Hans">所以，我们还有多远？</span></h2>

<div class="lang-en" lang="en">
  <p>So which parts of biology can AI solve, and which can it not? Where the information is already in our records, or can be gathered with the tools we have, AI can speed things up greatly, and much of the waiting in past discoveries was there. Where we need new tools, AI helps more slowly, though I am optimistic that models and robotic labs will learn to design and validate them. Where we are waiting for the world itself, AI can sometimes find a way around the wait, but it can’t shorten it.</p>
  <p>For any one question, the remaining distance is set by its slowest blocker. A question whose answer is hidden in existing data may already be close. One that needs a new instrument, or decades of follow-up, is not, however smart the model.</p>
  <p>The speed-up may also feed on itself. If the next experiments are chosen for what they will teach the model, each round can make the next round’s choices better. And take one long, expensive step out of thousands of studies, and a whole field benefits. So I expect AI to speed up biology considerably well before it can solve most open problems on its own. <strong>How far we are depends on how much of biology turns out to need new tools, and how much is waiting for time.</strong></p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p>那么，AI 能解决生物学里的哪些部分，又解决不了哪些？如果信息已经在我们的记录里，或者用现有的工具就能拿到，AI 能大大加速，而过去很多等待正是在这里。如果需要新的工具，AI 帮得慢一些，不过我乐观地认为，模型和机器人实验室会学会设计并验证它们。如果是在等世界本身，AI 有时能绕过这段等待，却没法缩短它。</p>
  <p>对一个具体的问题，剩下的距离由它最慢的那种阻碍决定。答案藏在已有数据里的问题，也许已经很近；需要一台新仪器，或者几十年随访的问题，就算模型再聪明，也还很远。</p>
  <p>这种加速还可能自我放大。如果下一批实验是按“能让模型学到最多”来挑的，每一轮都能让下一轮挑得更好。而且，只要一项费时费力的工作能在成千上万项研究里省掉，整个领域都会受益。所以我觉得，AI 大幅加速生物学，会比它能独立解决大多数问题早得多。<strong>我们还有多远，取决于生物学里有多少问题需要新的工具，又有多少是在等时间。</strong></p>
</div>
