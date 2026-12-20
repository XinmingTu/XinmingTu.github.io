---
layout: distill
title: "How Far Are We from AI Solving Biology?"
description: "If intelligence became nearly free tomorrow, what would biologists still have to wait for?"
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
  .distill {
    --bio-green: #146c5c;
    --bio-rust: #b14823;
    --bio-muted: #586574;
  }
  html[data-theme="dark"] .distill {
    --bio-green: #7cd7bf;
    --bio-rust: #ffab84;
    --bio-muted: #b8c3ce;
  }
  .distill d-byline { display: none; }
  .distill d-title h1, .distill d-title p { text-wrap: balance; }
  .distill .lang-switch-container {
    max-width: 692px; margin: 0 auto 1.25rem; padding: 0 1rem;
    align-items: center; justify-content: space-between;
  }
  .distill .lang-switch-container::before {
    content: "Xinming Tu  ·  Working outline"; font-size: .9rem; color: var(--bio-muted);
  }
  .distill .lang-option { padding-block: 8px; }
  @font-face {
    font-family: Inter; font-weight: 400 600; font-display: swap;
    src: url("/assets/fonts/inter/inter-latin.woff2") format("woff2");
  }
  @media (min-width: 768px) {
    html body d-title, html body d-article {
      grid-template-columns: 1fr [middle-start text-start] minmax(0, 660px) [text-end middle-end] 1fr;
      column-gap: 28px;
    }
    html body d-title h1 { font-size: 38px; line-height: 1.18; letter-spacing: -.025em; }
    html body d-title p { font-size: 18px; line-height: 1.55; }
  }
  .distill .lang-switch { flex: none; }
  .distill d-article a { color: var(--bio-rust) !important; }
  .distill d-article h2 { scroll-margin-top: 72px; }
  .distill d-article p { text-wrap: pretty; }
  .distill d-article h2 {
    font-size: clamp(1.3rem, 3.4vw, 1.65rem); font-weight: 600; line-height: 1.3;
    margin: 2rem 0 .8rem; padding: 0; border: 0; text-wrap: balance;
  }
  .distill d-article h2::before {
    content: attr(data-part);
    color: var(--bio-green); margin-right: .65em; font-size: .76em; font-weight: 500;
  }
  .distill d-article [lang="zh-Hans"] p { line-height: 1.8; }
  .distill d-article .bio-question { margin-bottom: 0; }
  .distill d-article .bio-quote {
    border-left: 3px solid var(--bio-green); padding-left: 1em;
    margin: .4rem 0 1.4rem; font-size: 1.14em; line-height: 1.55; font-style: italic;
  }
  .bio-quote em { color: var(--bio-green); font-weight: 600; }
  .distill d-article .bio-fig {
    font-family: Inter, -apple-system, system-ui, sans-serif; margin: .75rem 0 1.25rem;
    color: var(--bio-muted); font-size: .94rem; line-height: 1.45;
  }
  .distill .bio-fig figcaption { color: inherit; margin: .9rem 0 0; line-height: 1.55; font-size: .88rem; }
  .bio-fig svg { display: block; width: 100%; height: auto; overflow: visible; }
  .bio-fig b { font-weight: 600; }
  .bio-ink { color: var(--global-text-color); }
  .bio-green { color: var(--bio-green); }
  .bio-cycle { position: relative; width: min(100%, 570px); margin: 1rem auto 1.6rem; text-align: center; }
  .bio-cycle > div {
    position: absolute; transform: translate(-50%, -50%); white-space: nowrap;
    font-size: clamp(.79rem, 2.6vw, 1rem);
  }
  .bio-cycle .bio-term {
    font: italic 600 clamp(.95rem, 3.6vw, 1.36rem)/1.2 "Source Serif 4", Georgia, serif;
  }
  .bio-cycle .bio-observe { top: 69%; left: 16%; }
  .bio-cycle .bio-rule { top: 69%; left: 84%; }
  .bio-cycle .bio-learn { top: -1%; left: 50%; }
  .bio-cycle .bio-ask { top: 100%; left: 50%; }
  .bio-cycle .bio-think { top: 48%; left: 50%; }
  .bio-cells { text-align: center; }
  .bio-cells input { position: absolute; clip-path: inset(50%); width: 1px; height: 1px; }
  .bio-cells label {
    margin: 0 0 1.2rem; padding: .75rem .9rem; cursor: pointer; font-size: .9rem;
    border-bottom: 2px solid var(--global-divider-color); min-height: 46px;
  }
  #bio-single:checked ~ label[for="bio-single"], #bio-mean:checked ~ label[for="bio-mean"] {
    color: var(--bio-rust); border-color: currentColor; font-weight: 600;
  }
  #bio-single:focus-visible ~ label[for="bio-single"], #bio-mean:focus-visible ~ label[for="bio-mean"] {
    outline: 2px solid currentColor;
  }
  .bio-pair { display: grid; grid-template-columns: 1fr 1fr; gap: 6%; align-items: center; }
  .bio-pair b { font-size: .9rem; }
  .bio-cells .bio-pair svg { max-width: 270px; margin: .6rem auto; }
  .bio-cells figcaption { text-align: left; }
  #bio-mean:checked ~ * .bio-resolved, #bio-single:checked ~ * .bio-pooled { display: none; }
  .bio-outline { stroke: var(--bio-muted); stroke-width: 1.4; fill: var(--bio-muted); fill-opacity: .05; }
  .bio-dots { stroke: var(--bio-rust); stroke-width: 9; stroke-linecap: round; }
  .distill .bio-fig :is(div, span, b, label) { color: inherit; }
  .distill .bio-fig .bio-orange, .distill .bio-fig .gain { color: var(--bio-rust); }
  .distill .bio-fig .rate { color: var(--bio-green); }
  .distill .bio-fig .bio-term, .distill .bio-fig .bio-pair b { color: var(--global-text-color); }
  .distill .bio-fig .bio-think { color: var(--bio-rust); }
  .bio-trends { position: relative; margin-top: .5rem; padding-right: 28%; }
  .bio-trends b { position: absolute; left: 74%; transform: translateY(-50%); font-size: clamp(.73rem, 2.2vw, .9rem); }
  .bio-trends .rate { top: 10%; }
  .bio-trends .gain { top: 38%; }
  .bio-trends .baseline { top: 72%; }
  .bio-trends .time { position: absolute; right: 28%; bottom: -1.5rem; }
  .bio-pace .bio-trends { margin-bottom: 2.4rem; }
  .bio-pace .axis { font-size: .87rem; line-height: 1.4; }
---

<div class="lang-en" lang="en">
  <p class="bio-question">Imagine that by the end of this year AI has worked out everything we can learn from the biological data we already have. <strong>How much closer would we be to solving biology? And what would AI do next year?</strong></p>
</div>
<div class="lang-zh" lang="zh-Hans">
  <p class="bio-question">假设到今年年底，AI 已经从人类积累的生物学数据里，学到了所有能学到的东西。<strong>那时，我们离解决生物学问题还有多远？明年，AI 又会做什么？</strong></p>
</div>

<h2 data-part="01" id="where-are-we-today"><span class="lang-en">Where Are We Today?</span><span class="lang-zh" lang="zh-Hans">今天，AI 已经走到了哪一步？</span></h2>

<div class="lang-en" lang="en">
  <p>In <a href="/blog/2026/claude-opus-5-5-protein-sequences/">our work on protein sequences</a>, we asked what a general model had learned from biology. <a href="https://www.anthropic.com/conjectures">Claude Conjectures</a> raises a further question. Can a model find something biologists missed?</p>
  <p>In <a href="https://conjectures.claude.com/genome-gazing/25">one example</a>, a comparison across fish genomes supports the idea that a human RNA may encode a short peptide. What that peptide might do remains open. How often can existing records take us all the way from a conjecture to an answer? We can’t extrapolate from this small corner of genomics to all of biology.</p>
</div>
<div class="lang-zh" lang="zh-Hans">
  <p>在之前的<a href="/blog/2026/claude-opus-5-5-protein-sequences/">蛋白质序列研究</a>里，我们问的是通用模型从生物学数据中学到了什么。<a href="https://www.anthropic.com/conjectures">Claude Conjectures</a> 把问题往前推了一步。模型能从中发现生物学家遗漏的东西吗？</p>
  <p>其中<a href="https://conjectures.claude.com/genome-gazing/25">一个例子</a>用不同鱼类的基因组作比较，给一段人类 RNA 可能编码短肽的猜想提供了证据。至于这条肽有什么功能，问题依然悬而未决。在整个生物学里，有多少猜想仅靠已有的记录就能得到验证？这个局部的例子还不足以回答。</p>
</div>

<h2 data-part="02" id="what-does-it-take-to-solve-biology"><span class="lang-en">What Does It Take to Solve Biology?</span><span class="lang-zh" lang="zh-Hans">解决生物学问题需要什么？</span></h2>

<p class="bio-quote" lang="en">Science is the process of <em>acquiring information</em> about the world, <em>compressing it into knowledge</em>, and using that knowledge to <em>acquire more information</em>.</p>

<div class="lang-en" lang="en">
  <p>In <a href="/blog/2026/compressing-the-world/">Compressing the World</a>, we ended at the point where a model has to ask the world a question. I want to follow what happens next. A general model, its understanding of biology and the lab it can direct form one system.</p>
  <p>Two questions run through the whole system. What <strong>information</strong> can it get from the world? How much <strong>intelligence</strong> can it bring to bear on that information, both to learn a rule and to decide what to ask next?</p>
</div>
<div class="lang-zh" lang="zh-Hans">
  <p>在 <a href="/blog/2026/compressing-the-world/">Compressing the World</a> 的结尾，我们写到，模型得向真实世界提问了。我想接着往下问。把通用模型、它对生物世界的理解，以及它能调动的实验室看作一个整体，这个系统怎样才能持续解决新的问题？</p>
  <p>可以从两个角度来看。它能从世界获得什么样的<strong>信息（Information）</strong>？它有多强的<strong>智能（Intelligence）</strong>，能从这些信息中学到规律，再据此决定下一步问什么？</p>
</div>

<figure class="bio-fig" markdown="0">
  <div class="bio-cycle">
    <svg viewBox="0 0 600 252" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round">
      <g stroke-width="1.8">
        <path d="M100 68 C189 9 411 9 500 68 M485 68 L500 68 L493 54"/>
        <path d="M500 191 C411 244 189 244 100 191 M115 191 L100 191 L107 205" class="bio-orange"/>
      </g>
      <g class="bio-green" stroke-width="7">
        <path id="bio-samples" d="M27 85h.1 M39 92h.1 M48 82h.1 M56 87h.1 M65 99h.1 M73 94h.1 M80 102h.1 M86 93h.1 M94 117h.1 M99 109h.1 M106 126h.1 M110 138h.1 M116 130h.1 M123 145h.1 M132 136h.1 M139 145h.1 M148 141h.1 M161 149h.1"/>
        <path id="bio-noise" opacity=".45" d="M29 98h.1 M45 102h.1 M59 80h.1 M64 86h.1 M75 113h.1 M89 109h.1 M96 98h.1 M98 132h.1 M110 112h.1 M114 142h.1 M123 128h.1 M135 151h.1 M151 153h.1 M160 133h.1"/>
        <g transform="translate(408 0)" opacity=".23">
          <use href="#bio-samples"/><use href="#bio-noise"/>
        </g>
      </g>
      <path class="bio-orange" stroke-width="4" d="M435 89C530 85 478 146 569 144"/>
    </svg>
    <div class="bio-term bio-observe">Information</div>
    <div class="bio-term bio-rule">Knowledge</div>
    <div class="bio-term bio-think">Intelligence</div>
    <div class="bio-learn"><span class="lang-en">Learn a pattern</span><span class="lang-zh">从观测中学到规律</span></div>
    <div class="bio-ask bio-orange"><span class="lang-en">Choose the next observation</span><span class="lang-zh">决定下一次观测什么</span></div>
  </div>
  <figcaption>
    <span class="lang-en">Intelligence works in both directions. It helps us see a pattern in the measurements we have and choose the measurement we still need.</span>
    <span class="lang-zh">智能在两个方向上都起作用。它帮我们从已有的观测中学到规律，也帮我们选择接下来最值得做的观测。</span>
  </figcaption>
</figure>

<h2 data-part="03" id="what-are-the-remaining-blockers"><span class="lang-en">What Are the Remaining Blockers?</span><span class="lang-zh" lang="zh-Hans">今天，生物学发现还卡在哪里？</span></h2>

<div class="lang-en" lang="en">
  <p><strong>Is the answer already in the data?</strong> A model might predict familiar cases well and still fail to anticipate what happens when we change something it has never seen changed.</p>
  <p><strong>Could we get the missing evidence today?</strong> We may know exactly what to measure, yet lack the right samples, the budget or the years of follow-up.</p>
  <p><strong>Would our tools even tell the difference?</strong> If two explanations agree on everything we can currently observe, what new measurement or intervention would make their predictions diverge?</p>
</div>
<div class="lang-zh" lang="zh-Hans">
  <p><strong>答案已经藏在数据里了吗？</strong>模型也许能准确预测熟悉的情形。换成一种从没见过的干预，它学到的规律还管用吗？</p>
  <p><strong>用今天的技术，缺的证据拿得到吗？</strong>有时我们很清楚该测什么，缺的是合适的样本、经费，或者几年的随访时间。</p>
  <p><strong>现有工具分得出两种解释吗？</strong>如果两种解释对我们目前能观察到的一切都给出相同的预测，发明什么样的测量或干预手段，才能让它们给出不同的答案？</p>
</div>

<figure class="bio-fig bio-cells" markdown="0">
  <input type="radio" id="bio-mean" name="bio-view" checked>
  <input type="radio" id="bio-single" name="bio-view">
  <label for="bio-mean"><span class="lang-en">Group average</span><span class="lang-zh">只看平均值</span></label><label for="bio-single"><span class="lang-en">Individual cells</span><span class="lang-zh">看单个细胞</span></label>
  <div class="bio-pair">
    <div>
      <b><span class="lang-en">Sample A</span><span class="lang-zh">样本 A</span></b>
      <svg viewBox="0 0 260 134" aria-hidden="true">
        <defs>
          <g id="bio-membranes" class="bio-outline">
            <path d="M12 15C22 1 51 2 58 21S57 61 35 61 0 40 12 15Z"/>
            <path d="M79 13C95 1 123 7 124 30S109 66 88 59 62 26 79 13Z"/>
            <path d="M137 28C139 9 161 0 179 12S196 46 179 56 132 57 137 28Z"/>
            <path d="M203 20C217 -3 251 4 253 28S242 63 224 61 192 40 203 20Z"/>
            <path d="M7 98C7 74 29 64 49 76S60 116 47 122 6 126 7 98Z"/>
            <path d="M72 89C78 68 105 64 119 81S122 123 102 126 64 114 72 89Z"/>
            <path d="M139 86C150 66 177 67 187 85S185 126 164 126 129 105 139 86Z"/>
            <path d="M200 96C204 74 231 61 247 83S249 124 230 126 196 117 200 96Z"/>
          </g>
          <g id="bio-average">
            <ellipse class="bio-outline" cx="130" cy="67" rx="111" ry="55" stroke-dasharray="4 4"/>
            <path class="bio-dots" d="M45 70h.1 M64 45h.1 M70 88h.1 M86 64h.1 M98 30h.1 M103 93h.1 M112 54h.1 M129 76h.1 M135 36h.1 M139 102h.1 M157 58h.1 M162 83h.1 M173 33h.1 M188 71h.1 M199 51h.1 M212 83h.1"/>
          </g>
        </defs>
        <use class="bio-pooled" href="#bio-average"/>
        <g class="bio-resolved">
          <use href="#bio-membranes"/>
          <path class="bio-dots" d="M28 25h.1 M41 39h.1 M85 34h.1 M104 27h.1 M160 42h.1 M169 26h.1 M217 24h.1 M232 40h.1 M24 105h.1 M41 90h.1 M92 89h.1 M102 105h.1 M153 94h.1 M174 102h.1 M221 109h.1 M232 91h.1"/>
        </g>
      </svg>
      <div class="bio-pooled"><span class="lang-en">2 per cell on average</span><span class="lang-zh">平均每个细胞 2 个</span></div>
      <div class="bio-resolved"><span class="lang-en">2 in every cell</span><span class="lang-zh">每个细胞都有 2 个</span></div>
    </div>
    <div>
      <b><span class="lang-en">Sample B</span><span class="lang-zh">样本 B</span></b>
      <svg viewBox="0 0 260 134" aria-hidden="true">
        <use class="bio-pooled" href="#bio-average"/>
        <g class="bio-resolved">
          <use href="#bio-membranes"/>
          <path class="bio-dots" d="M25 21h.1 M43 29h.1 M27 37h.1 M39 47h.1 M158 21h.1 M176 29h.1 M151 37h.1 M168 45h.1 M88 90h.1 M107 86h.1 M91 106h.1 M109 102h.1 M216 97h.1 M228 86h.1 M240 101h.1 M225 111h.1"/>
        </g>
      </svg>
      <div class="bio-pooled"><span class="lang-en">2 per cell on average</span><span class="lang-zh">平均每个细胞 2 个</span></div>
      <div class="bio-resolved"><span class="lang-en">4 in half, 0 in half</span><span class="lang-zh">一半有 4 个，一半没有</span></div>
    </div>
  </div>
  <figcaption>
    <div class="bio-pooled">
      <span class="lang-en">Each sample contains eight cells and sixteen molecules. Even a perfect measurement of the mean leaves a question open. Does every cell contain the molecule? Tap “Individual cells.”</span>
      <span class="lang-zh">假设两份样本各有 8 个细胞、16 个分子。即使平均值测得完全准确，能知道每个细胞里都有这种分子吗？试试「看单个细胞」。</span>
    </div>
    <div class="bio-resolved">
      <span class="lang-en">The same sixteen molecules in each sample. Measuring cells individually tells us which molecules share a cell. Taking the average erases that information.</span>
      <span class="lang-zh">每份样本里还是那 16 个分子。新的测量保留了平均值抹掉的信息，让我们知道哪些分子在同一个细胞里。</span>
    </div>
  </figcaption>
</figure>

<h2 data-part="04" id="how-much-can-intelligence-accelerate-science"><span class="lang-en">How Much Can Intelligence Accelerate Science?</span><span class="lang-zh" lang="zh-Hans">智能能让科学发现加速多少？</span></h2>

<div class="lang-en" lang="en">
  <p>Take a fixed research budget. If running the same model cost a thousandth as much, how much more could we learn by pursuing more ideas in parallel? What if the model itself got smarter? Could it tell us which single observation would rule out most of the competing explanations?</p>
  <p>Now suppose it helps invent a way to measure something no lab could measure before. Every lab that adopts it can ask new questions. <strong>How much of the speedup carries over to the next round of discovery?</strong></p>
</div>
<div class="lang-zh" lang="zh-Hans">
  <p>在相同的研究预算下，如果模型能力不变，使用成本降到原来的千分之一，同时探索更多想法能让我们多解决多少问题？如果变的是模型本身的能力呢？它能否选出一项关键的观测，一举排除大部分解释？</p>
  <p>再往前一步，如果 AI 帮我们发明了一种技术，让过去没有人测得到的东西变得可测，每个用上它的实验室就都能问新的问题。<strong>这一次的突破，能不能让以后每一轮发现都更快？</strong></p>
</div>

<figure class="bio-fig bio-pace" markdown="0">
  <div class="axis"><span class="lang-en">Questions answered to date</span><span class="lang-zh">累计解决的问题</span></div>
  <div class="bio-trends">
    <svg viewBox="0 0 460 216" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round">
      <path d="M3 4V213H458" opacity=".45"/>
      <path d="M5 211L450 155" stroke-dasharray="4 7" stroke-width="2"/>
      <path d="M5 211L85 201C145 193 156 119 210 112" class="bio-ink" stroke-width="3.5"/>
      <path d="M210 112L450 82" class="gain" stroke-width="3.5"/>
      <path d="M210 112L450 22" class="rate" stroke-width="3.5"/>
      <circle cx="210" cy="112" r="5" class="bio-ink" fill="currentColor"/>
    </svg>
    <b class="rate"><span class="lang-en">Faster pace</span><span class="lang-zh">持续提速</span></b>
    <b class="gain"><span class="lang-en">Head start</span><span class="lang-zh">一次性提速</span></b>
    <b class="baseline"><span class="lang-en">Old pace</span><span class="lang-zh">原来的速度</span></b>
    <div class="axis time"><span class="lang-en">Time →</span><span class="lang-zh">时间 →</span></div>
  </div>
  <figcaption>
    <span class="lang-en">Both futures look identical in the first year. The orange line runs parallel to the old trend. We got a batch of answers early. The green line is steeper. Each new batch takes less time than it used to. The curves are illustrative.</span>
    <span class="lang-zh">第一年，两种情形看起来完全一样。往后看，橙线与虚线平行，意味着我们提前拿到了一批答案。绿线的斜率更大，意味着以后的每一批答案都来得更快。曲线仅为示意。</span>
  </figcaption>
</figure>

<h2 data-part="05" id="so-how-far-are-we"><span class="lang-en">So, How Far Are We?</span><span class="lang-zh" lang="zh-Hans">所以，我们还有多远？</span></h2>

<div class="lang-en" lang="en">
  <p>Which problems are waiting for a better model, which for a new instrument, and which for time to pass in the world? For each, what would change our estimate of how long it will take?</p>
  <p><strong>Here is the test I would come back to next year. Once AI has found the best leads in yesterday’s data, how quickly can it get the evidence to settle them?</strong></p>
</div>
<div class="lang-zh" lang="zh-Hans">
  <p>哪些问题在等更好的模型，哪些在等一种新仪器，哪些得等真实世界里的变化发生？对每一类问题，看到什么进展，我们才会改变对时间尺度的判断？</p>
  <p><strong>回到开头。到了明年，AI 已经从过去的数据中找到了最值得追的线索。接下来，它能多快拿到足以验证这些线索的证据？</strong></p>
</div>
