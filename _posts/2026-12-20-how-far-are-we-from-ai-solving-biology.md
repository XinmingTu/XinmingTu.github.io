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
  d-article .bio-lede p + p { margin-top: 0.8em; }
  d-article .bio-quote {
    font-size: 1.27rem; font-style: italic; line-height: 1.5; margin: 1.25rem 0 2rem;
  }
  d-article [lang="zh-Hans"] p { line-height: 1.8; }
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
  /* Figures 1-5 are pages in assets/ai-solving-biology/, shown in iframes so their CSS and JS stay apart from the theme.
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
  <p>In 1953, Watson and Crick proposed the double helix. Going from the data to the structure took them only a few months. Collecting that data had taken decades. People first needed a way to test what genes were made of, then years of purification, a new way to separate bases, and sharper X-ray pictures of DNA fibres. Several of those steps needed new technology.</p>
  <p>AI keeps getting stronger and cheaper, and many people now say it will soon solve biology and cure most diseases. Before answering that, I want to ask how far we really are. The double helix is a reminder that a discovery waits on more than thinking. So the real questions are which blockers stand in the way, which of them AI can greatly speed up, and which it can’t.</p>
  <p>To explain why these blockers exist, I start with a simple framework of how information and intelligence feed each other. From it come four blockers, which I check against past discoveries. Then I look at what AI can change about each one, and come back to how far we are.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p>1953 年，Watson 和 Crick 提出了双螺旋结构。从数据到最后的 discovery 只花了几个月，但背后积攒的数据花了几十年才集齐，其中也包括一些技术上的突破：先得有办法检验基因到底是什么物质，再花好几年去纯化，还得有分离碱基的新方法，以及更清楚的 DNA 纤维 X 射线照片。</p>
  <p>现在 AI 越来越强、越来越便宜，很多人说它很快就能解决生物学，治好大多数疾病。回答这个问题之前，我想先问：我们到底还有多远？双螺旋的例子说明，一个 discovery 要等的不只是想明白。所以真正要搞清楚的是，中间挡着哪些阻碍（blocker），哪些 AI 能大大加速，哪些它加速不了。</p>
  <p>我先用一个信息和智能互相推动的框架，解释这些阻碍为什么会存在；由它分出四种阻碍，再拿过去的发现来对照。然后逐个看 AI 能改变多少，最后回到我们还有多远。</p>
</div>
</div>
<!-- TODO: define what "solving biology" means (leaning: reliably predicting what an intervention does in a system we haven't measured). Decide before the last section. -->

<h2 data-part="01" id="information-and-intelligence"><span class="lang-en">Information and Intelligence</span><span class="lang-zh" lang="zh-Hans">信息与智能</span></h2>

<div class="lang-en" lang="en">
  <p>To see where research gets stuck, it helps to be clear about what science actually does. I’ll use two words for it: information and intelligence.</p>
  <p>Information is any record about the world: measurements, experimental results, sequences, images, papers. It sits outside us, on paper or in a database, and does nothing by itself.</p>
  <p>Intelligence is what we get by compressing information: the knowledge and principles we use to predict and act, together with the reasoning that uses them. I don’t separate knowledge from intelligence, because without knowledge there is nothing to reason with. The ability to compress is part of intelligence too, since better intelligence pulls more out of the same records. We wrote about this compression in <a href="/blog/2026/compressing-the-world/">Compressing the World</a>.</p>
  <p>The same content can sit on either side. The double helix printed in a paper is information. Once a person or a model has learned it and can use it to reason about new cases, it is part of intelligence.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p>要看清研究卡在哪里，得先把科学到底在做什么说清楚。这篇文章用两个词来讲这件事：信息和智能。</p>
  <p>信息就是关于世界的记录，比如测量数据、实验结果、序列、图像和论文。这些记录在我们外面，躺在硬盘或纸面上，自己不会做什么。</p>
  <p>智能是压缩信息之后得到的东西，包括能用来预测和指导行动的知识与规律，也包括运用它们去推理的能力。我这里不把知识和智能拆开，因为没有知识，也就没法推理。压缩本身也是智能的一部分：智能越强，从同样的数据里提炼出来的东西就越多。关于压缩，我们之前写过一篇 <a href="/blog/2026/compressing-the-world/">Compressing the World</a>。</p>
  <p>同一份内容，可以是信息，也可以是智能。印在论文里的双螺旋结构是信息；一旦人或者模型学进去了，能拿它来推断新的情况，它就成了智能的一部分。</p>
</div>

<p class="bio-quote lang-en" lang="en">Science is the process of acquiring information about the world, compressing it into knowledge, and using that knowledge to acquire more information.</p>
<p class="bio-quote lang-zh" lang="zh-Hans">科学，就是从世界获取信息，把它压缩成知识，再用这些知识去获取更多信息的过程。</p>

<div class="lang-en" lang="en">
  <p>The knowledge in that quote is part of what I call intelligence.</p>
  <p><strong>Intelligence comes from information.</strong> A single experiment answers the question someone had at the time. Pool enough of them, and a person or a model can pick up a rule that works elsewhere.</p>
  <p><strong>Intelligence helps us make sense of information.</strong> Two people can read the same records and come away with different things. One of them may find a few principles that explain most of the observations, which lets us predict cases we haven’t seen.</p>
  <p><strong>Intelligence helps us gather information.</strong> The better we understand a problem, the easier it is to see what evidence is missing and how to get it. Sometimes it also tells us what tool to invent. What comes back makes the next round of intelligence stronger.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p>上面这句话里的知识，就是这里说的智能的一部分。</p>
  <p><strong>智能来自信息。</strong> 单个实验通常只回答当时提出的那个具体问题。把足够多的实验结果放到一起，人或者模型就能从中摸出一条在别处也能用的规律。</p>
  <p><strong>智能帮助我们读懂信息。</strong> 同样一份记录，不同的人读完看到的可能完全不一样。有人能从中提炼出几条规律，把大部分现象解释通，从而预测还没见过的情况。</p>
  <p><strong>智能帮助我们获得信息。</strong> 对问题理解得越深，就越容易看出还缺什么证据、该怎么去拿，有时还能看出需要发明什么新工具。拿回来的新数据，又会让下一轮的智能更强。</p>
</div>

<figure class="bio-fig" markdown="0">
  <iframe src="/assets/ai-solving-biology/fig3/" title="Information and intelligence: a loop that grows" loading="lazy" style="aspect-ratio: 960 / 500"></iframe>
  <figcaption><span class="lang-en" lang="en">Intelligence learns from information and gathers more of it from the world. Each turn reaches a little further.</span><span class="lang-zh" lang="zh-Hans">智能从信息中学习，又从世界里获取更多信息。每转一圈，都伸得更远一点。</span></figcaption>
</figure>

<div class="lang-en" lang="en">
  <p>In natural science, new information has to come from the world, by measuring it or changing it. So what keeps this loop from turning faster?</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p>在自然科学里，新的信息只能从世界里来，要去测量它，或者改变它再看结果。那是什么让这个循环转不快？</p>
</div>

<h2 data-part="02" id="what-are-the-blockers"><span class="lang-en">What Are the Blockers?</span><span class="lang-zh" lang="zh-Hans">有哪些阻碍？</span></h2>

<div class="lang-en" lang="en">
  <p>Seen this way, a question stays open for one of two reasons: there isn’t enough intelligence, or there isn’t enough information. The first gives one blocker, insight. The second gives three: effort, technology and time.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p>用这两个词来看，一个问题一直解不开，要么是智能不够，要么是信息不够。智能不够，对应一种阻碍：洞见。信息不够，对应三种：工作量、技术和时间。</p>
</div>

<figure class="bio-fig" markdown="0">
  <iframe src="/assets/ai-solving-biology/fig4/" title="The four blockers" loading="lazy" style="aspect-ratio: 960 / 400"></iframe>
  <figcaption><span class="lang-en" lang="en">Two reasons a question stays open, and the four blockers behind them.</span><span class="lang-zh" lang="zh-Hans">一个问题解不开的两种原因，以及背后的四种阻碍。</span></figcaption>
</figure>

<h3 id="not-enough-intelligence"><span class="lang-en">Not enough intelligence</span><span class="lang-zh" lang="zh-Hans">智能不够</span></h3>

<div class="lang-en" lang="en">
  <p>Here we already have the information we need, but nobody has worked out what follows from it. What it takes is <strong>insight</strong>.</p>
  <p>Mathematics has the clearest examples. The Riemann hypothesis, one of the seven Millennium Prize problems, was stated in 1859, and settling it never required a measurement. Computers had checked the first ten trillion zeros, and that still wasn’t a proof. In November 2026, a proof developed with an AI model <a href="https://en.wikipedia.org/wiki/Alp%C3%B6ge%27s_proof_of_the_Riemann_hypothesis">passed formal verification</a>. Nothing new had been measured. <a href="https://www.scientificamerican.com/article/openai-solves-million-dollar-math-problem-the-birch-and-swinnerton-dyer-conjecture/">Scientific American</a> now counts three Millennium Prize problems solved by AI since September.</p>
  <p>Biology has questions like this too. The odd repeats that became CRISPR were first seen in 1987. Once enough virus genomes had piled up in the databases, the last step was for someone to think of comparing the two.</p>
  <p>In biology, though, this blocker is hard to notice. When a prediction fails, we usually can’t tell whether the key evidence was never recorded or whether we overlooked something already in the records.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p>这种情况里，需要的信息其实已经有了，只是还没人从中推出答案。要解开它，靠的是<strong>洞见</strong>。</p>
  <p>数学里的例子最清楚。黎曼猜想是七个千禧年大奖难题之一，1859 年就提出来了，解决它从来不需要做什么测量。计算机验证过前十万亿个零点，那也不算证明。2026 年 11 月，一个借助 AI 模型完成的证明<a href="https://en.wikipedia.org/wiki/Alp%C3%B6ge%27s_proof_of_the_Riemann_hypothesis">通过了形式化验证</a>，这中间并没有新的测量。按<a href="https://www.scientificamerican.com/article/openai-solves-million-dollar-math-problem-the-birch-and-swinnerton-dyer-conjecture/">《科学美国人》</a>的统计，9 月以来，AI 已经解决了三个千禧年大奖难题。</p>
  <p>生物学里也有这样的问题。后来成为 CRISPR 的那些奇怪重复序列，1987 年就有人看到了。等数据库里攒够了病毒基因组，最后一步就是有人想到把两边放在一起比对。</p>
  <p>不过在生物学里，这种阻碍很难察觉。一次预测失败了，我们通常分不清是关键证据根本没被记录过，还是它本来就在已有记录里，我们没看出来。</p>
</div>

<h3 id="not-enough-information"><span class="lang-en">Not enough information</span><span class="lang-zh" lang="zh-Hans">信息不够</span></h3>

<div class="lang-en" lang="en">
  <p>Here the records don’t hold the answer, however well we read them. The information has to come from the world, and there are three reasons we don’t have enough of it yet. Measuring here includes changing something and seeing what happens.</p>
  <p><strong>Effort.</strong> We already know how to get the information with today’s tools, but we haven’t done the work yet. The measurement has been made in only a few systems. Before Avery and his colleagues could show in 1944 that the transforming principle was DNA, they spent years purifying it. Mapping the Huntington’s disease gene took years of collecting blood from a large family in Venezuela. In biology, the same measurement can come out differently across species, tissues, ages and environments, and many questions need several kinds of assay at once. Data pile up in the few systems that are easy to study. Everywhere else we may be short of samples, funding, lab capacity, or the time to adapt a method.</p>
  <p><strong>Technology.</strong> No tool can get the information yet. Either no technology can observe it, or we can see it without being able to change one factor on its own to find out what it does. For decades nobody could test what genes were made of. Chargaff’s base ratios had to wait for paper chromatography, and the Huntington’s gene couldn’t be mapped until DNA markers arrived in 1980. We need tools both to measure and to intervene. In people, some of these limits are ethical.</p>
  <p><strong>Time.</strong> Sometimes the information doesn’t exist because what we need to observe hasn’t happened yet. A simple question separates this from technology. If we had perfect instruments today, could we get it now? If not, we just have to wait. Organisms develop, age and get sick at their own pace. Trials showed that the HPV vaccine prevented infection, but we had to wait for vaccinated girls to grow up to see cervical cancers fall.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p>这种情况里，已有的记录读得再透，也得不出答案，信息得从世界里拿。我们手里的还不够，原因有三种。这里说的“测量”，也包括改变某个条件再看结果。</p>
  <p><strong>工作量。</strong> 现有工具就能拿到这些信息，我们也知道怎么测，但还没花功夫去做，只在很少几个系统里测过。Avery 和同事 1944 年证明转化因子是 DNA 之前，光纯化就花了好几年；定位亨廷顿病的致病基因，也在委内瑞拉一个大家系里采了好几年的血。在生物里，同一种测量换个物种、组织、年龄或环境，结果都可能不一样，很多问题还得同时用好几种 assay。数据往往堆在少数容易研究的系统里，换到别的系统，样本、经费、实验规模，或者把方法适配过去的时间，都可能不够。</p>
  <p><strong>技术。</strong> 靠现有的工具，需要的信息还拿不到。要么没有技术能观测到它，要么看得见，却没法单独改变其中一个因素，弄清它到底起什么作用。几十年里，没人有办法检验基因由什么构成。Chargaff 的碱基比例要等纸层析技术，亨廷顿病的基因也要等 1980 年有了 DNA 标记才能开始定位。所以测量的工具和干预的工具都得有。在人身上，有些限制来自伦理。</p>
  <p><strong>时间。</strong> 信息还不存在，是因为事情还没发生。有个简单的问题能把它和技术分开：假如今天就有完美的仪器，能不能马上拿到这条信息？如果不能，就只能等。生物按自己的节奏发育、衰老、生病。试验证明了 HPV 疫苗能预防感染，但要看到宫颈癌减少，还得等接种的女孩长大。</p>
</div>

<div class="lang-en" lang="en">
  <p>A single question can run into several of these blockers one after another. Other problems, such as data we can’t trust, data that are never shared, or more combinations than we could ever test, make each one harder to get past.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p>一个问题可能会接连碰上其中好几种阻碍。还有一些别的麻烦，比如数据不可信、数据从不公开，或者组合多到测不完，都会让每一种阻碍更难解决。</p>
</div>

<div class="lang-en" lang="en">
  <p>Which of these held back past discoveries most? In the four cases below, most of the waiting went into getting the information: someone had to invent a way to measure it, or do the work of measuring enough of it. Putting the evidence together was usually the last step. Waiting for time came up less often, but when it did, nothing could hurry it. That is why stronger intelligence alone doesn’t decide how much faster biology can go.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p>过去的发现，主要卡在哪一种上？下面这四个例子里，大部分时间都花在拿信息上：要么得先发明测量的方法，要么得下功夫把数据测够。把证据拼起来，往往只是最后一步。等时间的情况少一些，但一旦遇上，谁也催不了。所以光靠更强的智能，决定不了生物学能快多少。</p>
</div>

<figure class="bio-fig" markdown="0">
  <iframe src="/assets/ai-solving-biology/fig1/" title="What did past discoveries wait for?" loading="lazy" style="aspect-ratio: 960 / 640"></iframe>
  <figcaption><span class="lang-en" lang="en">Four discoveries and what each piece of evidence waited for. Switch between them, or press Play. The X-ray pattern is computed from a model of B-DNA, the helix is drawn from PDB 1BNA, and the cancer curves are schematic.</span><span class="lang-zh" lang="zh-Hans">四项发现，以及每一条证据在等什么。可以切换查看，或点击 Play。X 射线衍射图样由 B 型 DNA 的模型计算得出，双螺旋根据 PDB 1BNA 绘制，宫颈癌曲线为示意。</span></figcaption>
</figure>

<h2 data-part="03" id="what-can-ai-change"><span class="lang-en">What Can AI Change?</span><span class="lang-zh" lang="zh-Hans">AI 能改变什么？</span></h2>

<div class="lang-en" lang="en">
  <p>AI is making intelligence much stronger and cheaper: models are getting better at compressing records and reasoning over them, and they may one day improve themselves (recursive self-improvement, or RSI). Stronger intelligence helps with all four blockers, including the three where we don’t have enough information. It can make sense of existing records, tell us which information is worth getting and how, choose experiments, and design new tools. How much faster that makes things depends on the blocker.</p>
  <p>AI doesn’t act on every blocker the same way. It helps to keep two things apart: how many questions we can work on at once, and how long any single one takes. Cheaper intelligence lets us work on many more questions in parallel, but how long each one takes still depends on the blockers it runs into. So for each blocker, I ask what AI can do and how much faster it can get us the information.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p>AI 正在让智能变得更强、更便宜：模型压缩记录和推理的能力越来越好，将来还可能自己改进自己（recursive self-improvement，RSI）。更强的智能对四种阻碍都有帮助，信息不够的那三种也一样。它可以帮我们读懂已有的记录，判断哪些信息值得拿、怎么拿，帮着挑实验，还能设计新工具。至于能让进展快多少，要看遇到的是哪种阻碍。</p>
  <p>AI 对每种阻碍的作用不一样。这里先把两件事分开：能同时研究多少个问题，和单个问题要花多久。智能便宜了，能同时铺开的问题会多得多；但单个问题要多久，还是看它撞上了哪些阻碍。所以对每种阻碍，我都问两件事：AI 能做什么，又能让拿信息快多少。</p>
</div>

<figure class="bio-fig" markdown="0">
  <iframe src="/assets/ai-solving-biology/fig5/" title="How AI changes each blocker" loading="lazy" style="aspect-ratio: 960 / 325"></iframe>
  <figcaption><span class="lang-en" lang="en">What AI can do about each blocker, and how much it speeds up getting the information. Press Play to see each change.</span><span class="lang-zh" lang="zh-Hans">AI 对每一种阻碍能做什么，以及能让获取信息快多少。点击 Play 查看每一处变化。</span></figcaption>
</figure>

<div class="lang-en" lang="en">
  <p><strong>Insight: a large speed-up.</strong> No researcher can read everything in a field, but a model can read the papers, sequences, images and measurements together and connect clues nobody would think to put side by side. There are early signs. <a href="https://www.anthropic.com/conjectures">Claude Conjectures</a> collects patterns that models found in existing records and people had missed, though many still need testing. With each turn of the loop, models also get better at this, so this is probably where change comes fastest. The open question is how much is still hidden in the data we already have.</p>
  <p><strong>Effort: a large speed-up.</strong> Much of the waiting in past discoveries was here. AI won’t make any single experiment faster, since cells still grow and mice still age at their own pace. It helps with which experiments we run and how many we run side by side. A model can pick a measurement that rules out several explanations at once, and a rule learned in one system can save experiments in another. Robotic labs can run and adapt assays at a scale no human team could. But AI can’t help when the samples don’t exist or the data are never shared.</p>
  <p><strong>Technology: a modest speed-up, but the largest payoff.</strong> Some problems in biology come down to needing a new way to see or change something, such as a probe, a sensor or an instrument. AI can help design these, and protein design already produces binders and sensors that didn’t exist before. But every design still has to be built and tested in the physical world, and the hard part is often proving that the new tool measures what we think it does. So progress here comes in slow rounds. Still, one new tool can open up a whole field, so this may be where the largest gains are.</p>
  <p><strong>Time: no speed-up, sometimes a way around.</strong> Nothing can make an organism develop or age faster. We can run many waits in parallel, and sometimes we can get around one. We might find an early signal that predicts the outcome, which turns the wait into a technology problem, or predict the outcome with a model, which turns it into an insight problem. But some outcomes have no reliable early signal, and every prediction still has to be checked against what actually happens. In those cases we just have to wait.</p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p><strong>洞见：大幅加速。</strong> 没有哪个研究者能读完一个领域的全部记录，但模型可以把论文、序列、图像和测量数据放在一起读，把没人会放在一起看的线索连起来。已经能看到一些苗头：<a href="https://www.anthropic.com/conjectures">Claude Conjectures</a> 收集了模型从已有记录里找到、之前被人漏掉的规律，虽然其中很多还有待验证。这个循环每转一圈，模型在这件事上也会更强，所以这里的变化可能来得最快。说不准的是，我们手里已有的数据里到底还藏着多少东西。</p>
  <p><strong>工作量：大幅加速。</strong> 过去的发现，很多时间耗在这里。AI 没法让单个实验变快，细胞长多快、小鼠老多快，都不会因为 AI 改变。它帮的是挑哪些实验做，以及能同时做多少。模型可以挑出一次就能排除好几种解释的测量，在一个系统里学到的规律，也能在另一个系统里省掉不少实验。自动化实验室能以任何人工团队都做不到的规模去跑 assay、调 assay。但如果样本根本不存在，或者数据从不公开，AI 也帮不上。</p>
  <p><strong>技术：加速有限，但回报最大。</strong> 有些生物学问题，最后要靠一种新的观测或干预手段才能解决，比如一种探针、传感器或者仪器。AI 能帮着设计，蛋白质设计已经做出了过去没有的结合蛋白和传感器。但每个设计都还得在物理世界里造出来、测一遍，而最难的往往是证明新工具测到的确实是我们想测的东西。所以这里的进展是一轮一轮、比较慢的。不过一种新工具就可能打开一整个领域，最大的收获也许就在这里。</p>
  <p><strong>时间：不能加速，有时能绕开。</strong> 没有办法让生物发育或衰老得更快。我们可以让很多等待同时进行，有时也能绕过去：找到一个能提前预示结果的信号，等待就变成了技术问题；或者用模型预测结果，它就变成了洞见问题。但有些结果没有可靠的早期信号，而且任何预测最后都得拿真实发生的结果来检验。遇到这种情况，就只能等。</p>
</div>

<h2 data-part="04" id="so-how-far-are-we"><span class="lang-en">So, How Far Are We?</span><span class="lang-zh" lang="zh-Hans">所以，我们还有多远？</span></h2>

<div class="lang-en" lang="en">
  <p>So which parts of biology can AI solve, and which can’t it? If the information is already in our records, or we can get it with the tools we have, AI can speed things up a lot, and that is where much of the waiting in past discoveries was. If we need new tools, AI helps more slowly, though I’m optimistic that models and robotic labs will learn to design and validate them. If we are waiting for something to happen in the world, AI can sometimes find a way around the wait, but it can’t shorten it.</p>
  <p>For any one question, how far we have left depends on its slowest blocker. If the answer is hidden in existing data, we may already be close. If it needs a new instrument or decades of follow-up, we are not, however smart the model.</p>
  <p>The speed-up may also feed on itself. If we choose the next experiments for what they will teach the model, each round can make the next round’s choices better. And if one long, expensive step can be cut from thousands of studies, a whole field benefits. So I expect AI to speed up biology a lot well before it can solve most open problems on its own. <strong>How far we are depends on how much of biology turns out to need new tools, and how much is waiting for time.</strong></p>
</div>

<div class="lang-zh" lang="zh-Hans">
  <p>那么，生物学里哪些部分 AI 能解决，哪些解决不了？如果信息已经在记录里，或者用现有工具就能拿到，AI 能大大加速，而过去很多等待正是在这里。如果需要新工具，AI 帮得慢一些，不过我挺乐观，觉得模型和机器人实验室会学会设计和验证它们。如果是在等世界里的事情发生，AI 有时能绕过去，但没法缩短它。</p>
  <p>具体到一个问题，还有多远要看它最慢的那个阻碍。答案如果藏在已有数据里，也许已经很近了；如果需要一台新仪器，或者几十年的随访，那模型再聪明也还很远。</p>
  <p>这种加速还可能自己放大。如果下一批实验是按“能让模型学到最多”来挑的，每一轮都能让下一轮挑得更好。而且，只要能在成千上万项研究里省掉一项费时费力的步骤，整个领域都会受益。所以我觉得，AI 大幅加速生物学，会比它能独立解决大多数问题早得多。<strong>我们还有多远，要看生物学里有多少问题需要新工具，又有多少是在等时间。</strong></p>
</div>
