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
  - name: "What Are the Blockers?"
    name_zh: "有哪些阻碍？"
    subsections:
      - name: "Not enough intelligence"
        name_zh: "智能不够"
      - name: "Not enough information"
        name_zh: "信息不够"
  - name: "What Can AI Change?"
    name_zh: "AI 能改变什么？"
  - name: "So, How Far Are We?"
    name_zh: "所以，我们还有多远？"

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
  <p>In 1953, Watson and Crick proposed the double helix<d-cite key="watson1953"></d-cite>. Going from the data to the structure took them only a few months. Collecting that data had taken decades. People first needed a way to test what genes were made of<d-cite key="avery1944,hershey1952"></d-cite>, then years of purification, a new way to separate bases<d-cite key="vischer1948"></d-cite>, and sharper X-ray pictures of DNA fibres<d-cite key="franklin1953"></d-cite>. Several of those steps needed new technology.</p>
  <p>AI keeps getting stronger and cheaper, and many people now say it will soon solve biology and cure most diseases<d-cite key="amodei2024"></d-cite>. I am not sure what solving biology would even mean, since there will always be more to ask. I find a different question more useful: for biology to move much faster, which blockers have to go, and once AI removes one, what holds us back next? The double helix is a good reminder that a discovery waits on more than thinking.</p>
  <p>To explain why these blockers exist, I start with a simple framework of how information and intelligence feed each other. From it come four blockers, which I check against past discoveries. Then I look at what AI can change about each one, and come back to how far we are.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p>1953 年，Watson 和 Crick 提出了双螺旋结构<span class="bio-cite"><d-cite key="watson1953"></d-cite>。</span>从数据到最后的 discovery 只花了几个月，但背后积攒的数据花了几十年才集齐，其中也包括一些技术上的突破：先得有办法检验基因到底是什么物质<span class="bio-cite"><d-cite key="avery1944,hershey1952"></d-cite>，</span>再花好几年去纯化，还得有分离碱基的新方法<span class="bio-cite"><d-cite key="vischer1948"></d-cite>，</span>以及更清楚的 DNA 纤维 X 射线照片<span class="bio-cite"><d-cite key="franklin1953"></d-cite>。</span></p>
  <p>现在 AI 越来越强、越来越便宜，很多人说它很快就能解决生物学，治好大多数疾病<span class="bio-cite"><d-cite key="amodei2024"></d-cite>。</span>什么叫“解决生物学”其实很难说清，因为新问题永远问不完。我更想问的是：要让生物学走得快得多，得突破哪些关键的阻碍（blocker）？AI 帮我们突破了一个，接下来卡住我们的又是什么？双螺旋的例子说明，一项发现要等的不只是想明白。</p>
  <p>我先用一个信息和智能互相推动的框架，解释这些阻碍为什么会存在；由它分出四种阻碍，再拿过去的发现来对照。然后逐个看 AI 能改变多少，最后回到我们还有多远。</p>
</div>
</div>
<h2 data-part="01" id="information-and-intelligence"><span class="lang-en">Information and Intelligence</span><span class="lang-zh" lang="zh-Hans">信息与智能</span></h2>

<div class="lang-en" lang="en">
  <p>To see where research gets stuck, it helps to be clear about what natural science actually does. I’ll use two words for it: information and intelligence.</p>
  <p>Information is any record about the world: measurements, experimental results, sequences, images, papers. It sits outside us, on paper or in a database, and does nothing by itself.</p>
  <p>Intelligence is what we get by compressing information: the knowledge and principles we use to predict and act, together with the reasoning that uses them. I don’t separate knowledge from intelligence, because without knowledge there is nothing to reason with. The ability to compress is part of intelligence too, since better intelligence pulls more out of the same records. We wrote about this compression in <a href="/blog/2026/compressing-the-world/">Compressing the World</a>.</p>
  <p>The same content can sit on either side. The double helix printed in a paper is information. Once a person or a model has learned it and can use it to reason about new cases, it is part of intelligence.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p>要看清研究卡在哪里，得先把自然科学到底在做什么说清楚。这篇文章用两个词来讲这件事：信息和智能。</p>
  <p>信息就是关于世界的记录，比如测量数据、实验结果、序列、图像和论文。这些记录在我们外面，躺在硬盘或纸面上，自己不会做什么。</p>
  <p>智能是压缩信息之后得到的东西，包括能用来预测和指导行动的知识与规律，也包括运用它们去推理的能力。我这里不把知识和智能拆开，因为没有知识，也就没法推理。压缩本身也是智能的一部分：智能越强，从同样的数据里提炼出来的东西就越多。关于压缩，我们之前写过一篇 <a href="/blog/2026/compressing-the-world/">Compressing the World</a>。</p>
  <p>同一份内容，可以是信息，也可以是智能。印在论文里的双螺旋结构是信息；一旦人或者模型学进去了，能拿它来推断新的情况，它就成了智能的一部分。</p>
</div>

<p class="bio-quote lang-en" lang="en">Natural science is the process of acquiring information about the world, compressing it into knowledge, and using that knowledge to acquire more information.</p>
<p class="bio-quote lang-zh" lang="zh-Hans">自然科学，就是从世界获取信息，把它压缩成知识，再用这些知识去获取更多信息的过程。</p>

<div class="lang-en" lang="en">
  <p>The knowledge in that sentence is part of what I call intelligence.</p>
  <p><strong>Intelligence comes from information.</strong> A single experiment answers the question someone had at the time. Pool enough of them, and a person or a model can pick up a rule that works elsewhere.</p>
  <p><strong>Intelligence helps us make sense of information.</strong> Two people can read the same records and come away with different things. One of them may find a few principles that explain most of the observations, which lets us predict cases we haven’t seen.</p>
  <p><strong>Intelligence helps us gather information.</strong> The better we understand a problem, the easier it is to see what to try next and how. Sometimes it also tells us what tool to invent. What comes back makes the next round of intelligence stronger.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p>上面这句话里的知识，就是这里说的智能的一部分。</p>
  <p><strong>智能来自信息。</strong> 单个实验通常只回答当时提出的那个具体问题。把足够多的实验结果放到一起，人或者模型就能从中摸出一条在别处也能用的规律。</p>
  <p><strong>智能帮助我们读懂信息。</strong> 同样一份记录，不同的人读完看到的可能完全不一样。有人能从中提炼出几条规律，把大部分现象解释通，从而预测还没见过的情况。</p>
  <p><strong>智能帮助我们获得信息。</strong> 对问题理解得越深，就越容易看出下一步该做什么、怎么做，有时还能看出需要发明什么新工具。拿回来的新数据，又会让下一轮的智能更强。</p>
</div>

<figure class="bio-fig" markdown="0">
  <iframe src="/assets/ai-solving-biology/fig3/" title="The world, information and intelligence" loading="lazy" style="aspect-ratio: 960 / 410"></iframe>
  <figcaption><span class="lang-en" lang="en">DNA as an example. Measurements of it are information, and the double helix is the principle we compressed them into. Knowing that principle helps us choose what to do next and make sense of what comes back. The pictures are schematic.</span><span class="lang-zh" lang="zh-Hans">以 DNA 为例。对它的测量是信息，双螺旋是从这些信息里压缩出来的规律。有了这条规律，我们更清楚下一步该做什么，也更容易读懂新拿到的结果。图为示意。</span></figcaption>
</figure>

<div class="lang-en" lang="en">
  <p>In natural science, new information has to come from the world, by measuring it or changing it. So what keeps this loop from turning faster?</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p>在自然科学里，新的信息只能从世界里来，要去测量它，或者改变它再看结果。那是什么让这个循环转不快？</p>
</div>

<h2 data-part="02" id="what-are-the-blockers"><span class="lang-en">What Are the Blockers?</span><span class="lang-zh" lang="zh-Hans">有哪些阻碍？</span></h2>

<div class="lang-en" lang="en">
  <p>Seen this way, a question stays open for one of two reasons: there isn’t enough intelligence, or there isn’t enough information. The first gives one blocker, insight. The second gives three: technology, scale and waiting.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p>用这两个词来看，一个问题一直解不开，要么是智能不够，要么是信息不够。智能不够，对应一种阻碍：洞见。信息不够，对应三种：技术、规模和周期。</p>
</div>

<figure class="bio-fig" markdown="0">
  <iframe src="/assets/ai-solving-biology/fig4/" title="The four blockers" loading="lazy" style="aspect-ratio: 960 / 366"></iframe>
  <figcaption><span class="lang-en" lang="en">The same butterfly, held back by each of the four blockers.</span><span class="lang-zh" lang="zh-Hans">同一只蝴蝶，分别遇到四种阻碍时的样子。</span></figcaption>
</figure>

<h3 id="not-enough-intelligence"><span class="lang-en">Not enough intelligence</span><span class="lang-zh" lang="zh-Hans">智能不够</span></h3>

<div class="lang-en" lang="en">
  <p>Here the information is already in our records, spread across papers and fields, but nobody has put it together. What it takes is <strong>insight</strong>. The odd repeats that became CRISPR were first seen in 1987<d-cite key="ishino1987"></d-cite>. Once enough virus genomes had piled up in the databases, the last step was for someone to think of comparing the two<d-cite key="mojica2005,pourcel2005,bolotin2005"></d-cite>.</p>
  <p>This blocker is hard to notice. When a prediction fails, we usually can’t tell whether the key evidence was never recorded or whether we overlooked something already in the records.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p>这种情况里，信息其实已经在记录里了，散落在不同的论文和领域中，只是一直没人读懂。要解开它，靠的是<strong>洞见</strong>。后来成为 CRISPR 的那些奇怪重复序列，1987 年就有人看到了<span class="bio-cite"><d-cite key="ishino1987"></d-cite>。</span>等数据库里攒够了病毒基因组，最后一步就是有人想到把两边放在一起比对<span class="bio-cite"><d-cite key="mojica2005,pourcel2005,bolotin2005"></d-cite>。</span></p>
  <p>这种阻碍很难察觉。一次预测失败了，我们通常分不清是关键证据根本没被记录过，还是它本来就在已有记录里，我们没看出来。</p>
</div>

<h3 id="not-enough-information"><span class="lang-en">Not enough information</span><span class="lang-zh" lang="zh-Hans">信息不够</span></h3>

<div class="lang-en" lang="en">
  <p>Here the records don’t hold the answer, however well we read them. The information has to come from the world, and there are three reasons we don’t have enough of it yet. Measuring here includes changing something and seeing what happens.</p>
  <p><strong>Technology.</strong> We don’t have the technology to get the information yet. Either nothing can observe it, or we can see it without being able to change one factor on its own to find out what it does. For decades nobody could test what genes were made of. Chargaff’s base ratios had to wait for paper chromatography<d-cite key="vischer1948,chargaff1950"></d-cite>, and the Huntington’s gene couldn’t be mapped until DNA markers arrived in 1980<d-cite key="botstein1980"></d-cite>. We need technology both to measure and to intervene. In people, some of these limits are ethical.</p>
  <p><strong>Scale.</strong> We already know how to get the information with today’s technology, but we haven’t got enough of it yet. The measurement has been made in only a few systems. Mapping the Huntington’s disease gene took years of collecting blood from a large family in Venezuela<d-cite key="gusella1983"></d-cite>. In biology, the same measurement can come out differently across species, tissues, ages and environments, and many questions need several kinds of assay at once. Data pile up in the few systems that are easy to study. Everywhere else we may be short of samples, funding, lab capacity, or the time to adapt a method.</p>
  <p><strong>Waiting.</strong> Some processes simply take time. A cell line takes days or weeks to grow. A mouse takes weeks to grow up and about two years to grow old. In the clinic, it can take months or years to see how patients respond to a treatment. A simple question separates this from technology. If we had perfect instruments today, could we get the information now? If not, we just have to wait. Trials showed that the HPV vaccine prevented infection<d-cite key="koutsky2002"></d-cite>, but we had to wait for vaccinated girls to grow up to see cervical cancers fall<d-cite key="lei2020"></d-cite>.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p>这种情况里，已有的记录读得再透，也得不出答案，信息得从世界里拿。我们手里的还不够，原因有三种。这里说的“测量”，也包括改变某个条件再看结果。</p>
  <p><strong>技术。</strong> 靠现有的技术，需要的信息还拿不到。要么没有办法观测到它，要么看得见，却没法单独改变其中一个因素，弄清它到底起什么作用。几十年里，没人有办法检验基因由什么构成。Chargaff 的碱基比例要等纸层析技术<span class="bio-cite"><d-cite key="vischer1948,chargaff1950"></d-cite>，</span>亨廷顿病的基因也要等 1980 年有了 DNA 标记才能开始定位<span class="bio-cite"><d-cite key="botstein1980"></d-cite>。</span>所以测量的技术和干预的技术都得有。在人身上，有些限制来自伦理。</p>
  <p><strong>规模。</strong> 现有技术就能拿到这些信息，我们也知道怎么测，但测得还不够多，只在很少几个系统里测过。定位亨廷顿病的致病基因，就在委内瑞拉一个大家系里采了好几年的血<span class="bio-cite"><d-cite key="gusella1983"></d-cite>。</span>在生物里，同一种测量换个物种、组织、年龄或环境，结果都可能不一样，很多问题还得同时用好几种 assay。数据往往堆在少数容易研究的系统里，换到别的系统，样本、经费、实验规模，或者把方法适配过去的时间，都可能不够。</p>
  <p><strong>周期。</strong> 有些过程本身就需要时间。细胞系要养几天到几周，小鼠长大要几周，衰老要两年左右，临床上看病人对治疗的反应，可能要等几个月甚至几年。有个简单的问题能把它和技术分开：假如今天就有完美的仪器，能不能马上拿到这条信息？如果不能，就只能等。试验证明了 HPV 疫苗能预防感染<span class="bio-cite"><d-cite key="koutsky2002"></d-cite>，</span>但要看到宫颈癌减少，还得等接种的女孩长大<span class="bio-cite"><d-cite key="lei2020"></d-cite>。</span></p>
</div>

<div class="lang-en" lang="en">
  <p>A single question can run into several of these blockers one after another. Other problems, such as data we can’t trust, data that are never shared, or more combinations than we could ever test, make each one harder to get past.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p>一个问题可能会接连碰上其中好几种阻碍。还有一些别的麻烦，比如数据不可信、数据从不公开，或者组合多到测不完，都会让每一种阻碍更难解决。</p>
</div>

<div class="lang-en" lang="en">
  <p>Which of these held back past discoveries most? In the four cases below, most of the time went into getting the information: someone had to invent a way to measure it, or measure enough of it. Putting the evidence together was usually the last step. Waiting came up less often, but when it did, nothing could hurry it. That is why stronger intelligence alone doesn’t decide how much faster biology can go.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p>过去的发现，主要卡在哪一种上？下面这四个例子里，大部分时间都花在拿信息上：要么得先发明测量的方法，要么得把数据测够。把证据拼起来，往往只是最后一步。卡在周期上的情况少一些，但一旦遇上，谁也催不了。所以光靠更强的智能，决定不了生物学能快多少。</p>
</div>

<figure class="bio-fig" markdown="0">
  <iframe src="/assets/ai-solving-biology/fig1/" title="What four discoveries had to get past" loading="lazy" style="aspect-ratio: 832 / 598"></iframe>
  <figcaption><span class="lang-en" lang="en">Four discoveries and the blockers each one had to get past. Each card names the blocker and shows what got past it. The X-ray pattern is computed from a model of B-DNA, the helix is drawn from PDB 1BNA, and the cancer curves are schematic.</span><span class="lang-zh" lang="zh-Hans">四项发现，以及每一项先后遇到的阻碍。每张卡片上面写当时卡在哪，下面画的是后来靠什么过去。X 射线衍射图样由 B 型 DNA 的模型计算得出，双螺旋根据 PDB 1BNA 绘制，宫颈癌曲线为示意。</span></figcaption>
</figure>

<h2 data-part="03" id="what-can-ai-change"><span class="lang-en">What Can AI Change?</span><span class="lang-zh" lang="zh-Hans">AI 能改变什么？</span></h2>

<div class="lang-en" lang="en">
  <p>Two kinds of intelligence matter here. <strong>Digital intelligence</strong> works with information that has already been recorded. It compresses those records into principles and uses them to reason and predict, so it can only go as far as the records allow. <strong>Physical intelligence</strong> is the intelligence needed to interact with the physical world: sensing what is happening, handling real things, and adjusting along the way. In biology, we need it to build tools and run experiments, and that is how we get new information.</p>
  <p>Physical intelligence takes more than a robot arm. Most automated labs today run fixed protocols; the hard part is noticing when an experiment goes wrong, adapting, and doing things nobody has done before. The two kinds are closely tied. Better digital intelligence helps us build better physical intelligence: the models that learned from our records are now learning to control robots. And it takes both to get new information well, from choosing what to ask to running the experiment that answers it.</p>
  <p>Digital intelligence is much further along. As we discussed in earlier posts, recent Claude models have learned patterns in protein sequences<d-cite key="tu2026bioseq"></d-cite> and the local 3D geometry of protein structures<d-cite key="tu2026pdb"></d-cite>, and models may one day improve themselves<d-cite key="tu2026agents"></d-cite>. On one RNA design task, Claude Opus 5.6 did better on average than the best of 57 people, who were told to spend at most two to three hours<d-cite key="anthropic2026opus56"></d-cite>. Progress is uneven, though: at judging which mutations matter, Opus 5.6 improved only a little over the model before it, from 50% to 55%<d-cite key="anthropic2026opus56"></d-cite>. Anthropic also says it already has a stronger model it hasn’t released<d-cite key="anthropic2026risk"></d-cite>.</p>
  <p>Physical intelligence is just getting started, but it is moving fast too. In a single model generation, Claude’s score went from 39% to 82% at controlling two robot arms in simulation, and from 34% to 56% at cloning DNA on a simulated lab bench<d-cite key="anthropic2026opus56"></d-cite>. On a real robot, OpenAI’s GPT-Ada practised a piano piece with feedback from a researcher, and in one passage went from missing 12 of 59 notes to playing all 59 in under 20 minutes<d-cite key="openai2026voyager"></d-cite>. This is still just practice. A simulation only contains the biology we put into it, and a piano is a long way from a wet lab, so I can’t say when robots will run experiments on their own. At this pace, though, I expect we will get there, and it is worth asking what the two together would change.</p>
  <p>Together they can help with all four blockers, but how much depends on the blocker. We will be able to work on many more questions at once, but how long a single question takes still depends on where it gets stuck. So for each blocker, I look at what digital intelligence can do now and what physical intelligence would add.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p>这里有两种智能。<strong>Digital intelligence</strong> 用的是已经记录下来的信息，把它压缩成规律，再拿来推理和预测，所以它能走多远，取决于记录里有什么。<strong>Physical intelligence</strong> 是和物理世界交互所需要的智能：感知正在发生什么，操作真实的东西，再根据情况随时调整。在生物学里，造工具、做实验都要靠它，新的信息也是这样拿到的。</p>
  <p>要有 physical intelligence，单有一只机械臂远远不够。今天的自动化实验室大多只能跑固定流程，难的是看出实验不对劲、及时调整，还能做以前没人做过的实验。这两种智能是连在一起的。Digital intelligence 越强，越能帮我们造出更好的 physical intelligence：从记录里学出来的模型，现在也开始学着操控机器人了。而要更好地拿到新的信息，两种都少不了，从想清楚该问什么，到把实验做出来。</p>
  <p>Digital intelligence 走得远得多。我们之前的文章讨论过，最近的 Claude 模型已经学到了蛋白质序列的规律<span class="bio-cite"><d-cite key="tu2026bioseq"></d-cite></span>和蛋白质结构的局部三维几何<span class="bio-cite"><d-cite key="tu2026pdb"></d-cite>，</span>以后模型还可能自己改进自己<span class="bio-cite"><d-cite key="tu2026agents"></d-cite>。</span>在一项 RNA 设计任务上，Claude Opus 5.6 的平均成绩超过了 57 个人里最好的那个，这些人按要求最多只能花两三个小时<span class="bio-cite"><d-cite key="anthropic2026opus56"></d-cite>。</span>不过进步并不均匀，比如判断哪些突变影响更大，Opus 5.6 只比上一代提高了一点，从 50% 到 55%<span class="bio-cite"><d-cite key="anthropic2026opus56"></d-cite>。</span>Anthropic 还说，内部已经有一个更强的模型没发布<span class="bio-cite"><d-cite key="anthropic2026risk"></d-cite>。</span></p>
  <p>Physical intelligence 才刚起步，但进步也很快。只隔了一代模型，Claude 在仿真里操控两只机械臂的得分就从 39% 涨到 82%，在仿真实验台上克隆 DNA 的得分从 34% 涨到 56%<span class="bio-cite"><d-cite key="anthropic2026opus56"></d-cite>。</span>在真实机器人上，OpenAI 的 GPT-Ada 照着研究人员的反馈练一首钢琴曲，其中一段有 59 个音，原本会漏掉 12 个，练了不到 20 分钟就全弹对了<span class="bio-cite"><d-cite key="openai2026voyager"></d-cite>。</span>这些都还只是练习。仿真里只有我们已经写进去的生物学，弹钢琴离湿实验也还很远，所以我说不准机器人什么时候能独立做实验。但照这个速度，我觉得这一天会来，所以值得先想想，两种智能合在一起会改变什么。</p>
  <p>两种智能合起来，对四种阻碍都有帮助，但能帮多少，要看是哪一种。能同时研究的问题会多得多，但单个问题要花多久，还是看它卡在哪里。所以下面每种阻碍我都看两点：digital intelligence 现在能帮多少，physical intelligence 又能多帮多少。</p>
</div>

<figure class="bio-fig" markdown="0">
  <iframe src="/assets/ai-solving-biology/fig5/" title="The same amount of time, today and with AI" loading="lazy" style="aspect-ratio: 960 / 716"></iframe>
  <figcaption><span class="lang-en" lang="en">What we can get done in the same amount of time, today and with both kinds of intelligence. The pictures are schematic.</span><span class="lang-zh" lang="zh-Hans">同样长的时间，现在能做到什么，两种智能都有了又能做到什么。图为示意。</span></figcaption>
</figure>

<div class="lang-en" lang="en">
  <p><strong>Insight: a large speed-up.</strong> No researcher can read everything in a field, but a model can read the papers, sequences, images and measurements together and connect clues nobody would think to put side by side. There are early signs. <a href="https://www.anthropic.com/conjectures">Claude Conjectures</a> lists several hundred patterns that models found in existing records and people had missed. So far, four of them have preliminary support from lab experiments<d-cite key="anthropic2026conjectures"></d-cite>. This needs only digital intelligence, and models keep getting better at it, so it is probably where change comes fastest. The open question is how much is still hidden in the data we already have.</p>
  <p><strong>Technology: likely a large speed-up, once physical intelligence matures.</strong> Some problems in biology come down to needing a new way to see or change something, such as a probe, a sensor or an instrument. AI can already help design these, and protein design has produced binders and sensors that didn’t exist before<d-cite key="pacesa2025,quijano2021"></d-cite>. Better designs mean fewer tries, but each one still has to be built and tested by hand, and that is the slow part. If robots can do that too, design, building and testing become one continuous cycle, with many designs tried at once. Of the four, this one depends most on physical intelligence. Proving that a new tool measures what we think it does will also stay hard, because it often takes a second, independent method. The payoff can be very large, though: one new tool can open up a whole field.</p>
  <p><strong>Scale: a large speed-up, in two steps.</strong> Much of the time in past discoveries went here. First, digital intelligence means we don’t have to run every experiment. For many proteins, AlphaFold 3 can predict how they bind other molecules<d-cite key="abramson2024"></d-cite>, and models are starting to predict what happens when a gene is switched off. Where the predictions are good, we only need to test a part of them. In one small study, an internal Anthropic model designed enzyme inhibitors with a scientist who had no training in medicinal chemistry. Of the 20 compounds made and tested, half worked, while published screens led by experts typically get about 13%<d-cite key="anthropic2026opus56"></d-cite>. The study had no expert group to compare with, so this is only a rough guide. Second, as physical intelligence matures, robotic labs can run the remaining experiments side by side, at a scale no human team could. The predictions need enough relevant data to learn from, though. Protein structure has decades of it, while data on perturbing cells are much thinner, and a model can be wrong about a cell type it has never seen. AI also can’t help when the samples don’t exist or the data are never shared.</p>
  <p><strong>Waiting: some speed-up, with a floor.</strong> Nothing can make an organism develop or age faster, so each round of waiting stays as long as it was. What AI can cut is the number of rounds. If a model can predict which drug is most likely to work, we can skip many of the rounds that would have failed, though I haven’t seen clear evidence of this yet. An early signal that predicts the outcome can shorten some of those rounds too. But a prediction still has to be checked against what actually happens, so at least one full round in the real world remains, and robots can’t make it any shorter.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p><strong>洞见：大幅加速。</strong> 没有哪个研究者能读完一个领域的全部记录，但模型可以把论文、序列、图像和测量数据放在一起读，把没人会放在一起看的线索连起来。已经能看到一些苗头：<a href="https://www.anthropic.com/conjectures">Claude Conjectures</a> 列出了几百条模型从已有记录里找到、之前被人漏掉的规律，目前有四条得到了实验的初步支持<span class="bio-cite"><d-cite key="anthropic2026conjectures"></d-cite>。</span>这件事只靠 digital intelligence 就行，模型又一直在变强，所以这里的变化可能来得最快。说不准的是，我们手里已有的数据里到底还藏着多少东西。</p>
  <p><strong>技术：等 physical intelligence 成熟，很可能大幅加速。</strong> 有些生物学问题，最后要靠一种新的观测或干预手段才能解决，比如一种探针、传感器或者仪器。AI 已经能帮着设计，蛋白质设计就做出了过去没有的结合蛋白和传感器<span class="bio-cite"><d-cite key="pacesa2025,quijano2021"></d-cite>。</span>设计得更好，就能少试几次，但每个设计还是得靠人造出来、测一遍，慢就慢在这里。如果机器人也能做这些，设计、制造、测试就能连成一个不停的循环，还能同时试很多设计。四种阻碍里，这一种最依赖 physical intelligence。证明新工具测到的确实是我们想测的东西，也还是会很难，往往要用另一种独立的方法来核对。不过回报可以非常大：一种新工具就可能打开一整个领域。</p>
  <p><strong>规模：分两步，大幅加速。</strong> 过去的发现，很多时间耗在这里。第一步，有了 digital intelligence，就不用每个实验都做。AlphaFold 3 能预测很多蛋白质怎样和别的分子结合<span class="bio-cite"><d-cite key="abramson2024"></d-cite>，</span>也有模型开始预测关掉一个基因之后会发生什么。预测得准的地方，只要挑一部分去验证就够了。在一项小研究里，Anthropic 的一个内部模型和一位没学过药物化学的科学家一起设计酶抑制剂，合成并测试了 20 个，有一半有效；已发表的由专家主导的筛选，命中率一般在 13% 左右<span class="bio-cite"><d-cite key="anthropic2026opus56"></d-cite>。</span>这项研究没有专家组作对照，所以只能粗略参考。第二步，等 physical intelligence 也成熟了，剩下的实验就可以交给自动化实验室同时做，规模是任何人工团队都达不到的。不过，模型要有足够多的相关数据，才能学会预测。蛋白质结构积累了几十年的数据，细胞扰动的数据就少得多，碰到没见过的细胞类型，模型可能会错。另外，如果样本根本不存在，或者数据从不公开，AI 也帮不上。</p>
  <p><strong>周期：有所加速，但有下限。</strong> 没有办法让生物发育或衰老得更快，所以每一轮要等多久，还是多久。AI 能减少的是轮数。如果模型能预测哪种药最可能有效，很多注定会失败的轮次就不用等了，只是目前我还没看到明确的证据。要是能找到提前预示结果的信号，其中有些轮次还能缩短。但预测终究要拿真实发生的结果来检验，所以至少还得在真实世界里完整地等上一轮，机器人也没法让这一轮变短。</p>
</div>

<h2 data-part="04" id="so-how-far-are-we"><span class="lang-en">So, How Far Are We?</span><span class="lang-zh" lang="zh-Hans">所以，我们还有多远？</span></h2>

<div class="lang-en" lang="en">
  <p>For any one question, how far we have left depends on its slowest blocker. If the answer is hidden in existing data, we may already be close. If it needs a new instrument, that depends on how soon AI can build and test one. If it needs decades of follow-up, we are still far away, however smart the model.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p>具体到一个问题，还有多远要看它最慢的那个阻碍。答案如果藏在已有数据里，也许已经很近了；如果需要一台新仪器，就要看 AI 多快能把它造出来、测好；如果需要几十年的随访，那模型再聪明也还很远。</p>
</div>

<figure class="bio-fig" markdown="0">
  <iframe src="/assets/ai-solving-biology/fig6/" title="One question, at three stages" loading="lazy" style="aspect-ratio: 960 / 562"></iframe>
  <figcaption><span class="lang-en" lang="en">One question from start to finish: today, with digital intelligence, and with physical intelligence added. The length of each block is schematic, not measured.</span><span class="lang-zh" lang="zh-Hans">一个问题从头走到尾：现在、有了 digital intelligence、再加上 physical intelligence。每一段的长短只是示意，不是实测数据。</span></figcaption>
</figure>

<div class="lang-en" lang="en">
  <p>Digital intelligence is already easing the insight blocker, and it cuts some of the work in the others. As reading and reasoning over records get faster and cheaper, I expect the bottleneck in biology to shift toward getting new, reliable information from the living world. How fast that side moves depends on how soon physical intelligence matures.</p>
  <p>The two also feed each other. The more experiments robots run, the more the models have to learn from. If we choose the next experiments for what they will teach the model, each round can make the next round’s choices better<d-cite key="tu2026ctw"></d-cite>. So I expect AI to speed up biology a lot well before it can solve most open problems on its own. <strong>Digital intelligence helps us understand what we have already recorded, and helps us build physical intelligence. Together they can get new information from the world much faster. Once both are strong, what is left is mostly the time life itself takes: to develop, to age, to get sick, and to recover.</strong></p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p>Digital intelligence 已经在帮我们突破洞见这一关，也让其他几关要做的事变少。读懂记录、拿它推理会越来越快、越来越便宜，所以我觉得，生物学的瓶颈会慢慢移到另一头：从真实的生命世界里拿到新的、可靠的信息。这一头能推进多快，要看 physical intelligence 多久能成熟。</p>
  <p>两种智能还会互相推动。机器人做的实验越多，模型能学的就越多。如果下一批实验是按“能让模型学到最多”来挑的，每一轮都能让下一轮挑得更好<span class="bio-cite"><d-cite key="tu2026ctw"></d-cite>。</span>所以我觉得，AI 大幅加速生物学，会比它能独立解决大多数问题早得多。<strong>Digital intelligence 帮我们读懂已有的记录，也帮我们造出更好的 physical intelligence。两者结合起来，就能更快地从世界得到新的信息。等它们都足够强，剩下的主要就是生命自己需要的时间：发育、衰老、生病和恢复。</strong></p>
</div>
