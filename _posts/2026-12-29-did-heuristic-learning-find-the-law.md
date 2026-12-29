---
layout: distill
title: "Did Heuristic Learning Find the Law?"
description: "A high score does not mean a law was found. We built small worlds where we know the answer, and checked."
date: 2026-12-29
tags: [AI, science]
categories: blog
permalink: /blog/preview/did-heuristic-learning-find-the-law/
preview: true
sitemap: false
bilingual: true

authors:
  - name: Xinming Tu
    url: "https://xinmingtu.cn"

_styles: |
  d-article{--bg:#fff;--card:#faf9f5;--tile:#fff;--ink:#141413;--body:#3d3d3a;--muted:#6b6a64;--edge:#e2e0d6;--hair:#e5e3da;--axis:#bcbab0;--line:#3d3d3a;--line2:#a3a198;--coral:#d97757;--coralt:#b4532f;--pale:#e6ae97;--blue:#2f5597;--sky:#7ba2d9;--greym:#9b998f;--band:#efede4;--onbar:#141413}
  html[data-theme="dark"] d-article{--bg:#1a1a19;--card:#232321;--tile:#1c1c1a;--ink:#f3f2ec;--body:#cfcdc4;--muted:#a3a198;--edge:#3a3a36;--hair:#363632;--axis:#6b6a64;--line:#d6d4cb;--line2:#7d7b73;--coral:#e08a6d;--coralt:#eda48a;--pale:#a56a54;--blue:#8fb4ec;--sky:#5479b0;--greym:#8f8d84;--band:#2d2d2a;--onbar:#141413}
  d-article .law .state{font-size:13.5px;color:var(--muted);margin:0 0 34px}
  d-article .law .card{background:var(--card);border:1px solid var(--edge);border-radius:8px;padding:20px 24px 18px}
  d-article .law .top{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:2px 20px;margin-bottom:18px;line-height:1.4}
  d-article .law .top b{font-size:17px;font-weight:650}
  d-article .law .top span{font-size:13.5px;color:var(--muted)}
  d-article .law .scroll{overflow-x:auto}
  d-article .law svg{display:block;width:100%;min-width:720px;height:auto}
  d-article .law .term{display:inline;padding:0;border:0;border-bottom:1.5px dotted var(--coralt);background:none;font:inherit;color:var(--coralt);cursor:pointer}
  d-article .law .term::after{content:"+";margin-left:.15em;font-size:.8em;font-weight:600}
  d-article .law .term[aria-expanded=true]::after{content:"−"}
  d-article .law .note{display:block;margin-top:.7em;padding:.7rem .9rem;border-radius:8px;background:var(--card);border:1px solid var(--edge);font-size:.9em;line-height:1.7}
  d-article .law .note[hidden]{display:none}
  d-article .law details{border-top:1px solid var(--hair);padding:12px 0}
  d-article .law summary{cursor:pointer;font-weight:600;color:var(--ink)}
  d-article .law details p{font-size:15px;margin:10px 0}
  d-article .law table{border-collapse:collapse;width:100%;font-size:14px;line-height:1.55;margin:10px 0}
  d-article .law th,d-article .law td{text-align:left;padding:7px 10px 7px 0;border-bottom:1px solid var(--hair);vertical-align:top}
  d-article .law th{color:var(--ink);font-weight:600}
  d-article .law td small{color:var(--muted)}
  d-article .law td i{font-family:'Source Serif 4',Georgia,serif;font-size:15px}
  d-article .law text{fill:var(--ink)}
  d-article .law .ti{font-size:16px;font-weight:650}
  d-article .law .head{font-size:13.5px;font-weight:600}
  d-article .law .q{font-size:13px;fill:var(--muted)}
  d-article .law .by{font-size:12.5px;fill:var(--muted)}
  d-article .law .end{font-size:14px;font-weight:600;paint-order:stroke;stroke:var(--card);stroke-width:5px;stroke-linejoin:round}
  d-article .law .tile{fill:var(--tile);stroke:var(--edge)}
  d-article .law .bg,d-article .law .glass{fill:var(--card)}
  d-article .law .tile~.glass{fill:var(--tile)}
  d-article .law .band{fill:var(--band)}
  d-article .law .grid,d-article .law .axis{fill:none;stroke:var(--hair)}
  d-article .law .axis{stroke:var(--axis)}
  d-article .law .ln,d-article .law .ln2{fill:none;stroke:var(--line);stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
  d-article .law .ln2{stroke:var(--line2);stroke-width:1.3}
  d-article .law .ln.glass{fill:var(--tile)}
  d-article .law .dash{stroke-dasharray:4 4}
  d-article .law .quest{font:italic 600 26px 'Source Serif 4',Georgia,serif}
  d-article .law .ring circle{fill:var(--card);stroke:var(--line);stroke-width:1.3}
  d-article .law .bar,d-article .law .bar2{stroke:var(--line);stroke-width:3;stroke-linecap:round}
  d-article .law .bar2{stroke:var(--axis)}
  d-article .law .co{fill:none;stroke:var(--coral);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
  d-article .law .force{stroke:var(--coral);stroke-width:1.5}
  d-article .law .sun{fill:var(--ink)}
  d-article .law .formula{font:italic 500 19px 'Source Serif 4',Georgia,serif}
  d-article .law .sup{font-size:12px}
  d-article .law .num{font-size:10.5px;fill:var(--coralt);font-weight:600}
  d-article .law .t1,d-article .law .t2,d-article .law .t3{stroke-linecap:round;stroke:var(--blue)}
  d-article .law .t2{stroke:var(--sky)}
  d-article .law .t3{stroke:var(--line2)}
  d-article .law .code{font:500 12.5px 'JetBrains Mono',monospace}
  d-article .law .hot{fill:var(--coralt);font-weight:700}
  d-article .law .seen{fill:var(--band);stroke:var(--line2);stroke-dasharray:3 3}
  d-article .law .tiny{font-size:11px;fill:var(--muted);font-weight:600}
  d-article .law .back{font-size:13px;font-weight:650;fill:var(--coralt)}
  d-article .law .line{fill:none;stroke:var(--c);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
  d-article .law .dot{fill:var(--c);stroke:var(--card);stroke-width:1.5}
  d-article .law .coral{--c:var(--coral)}
  d-article .law .grey{--c:var(--greym)}
  d-article .law .m path{fill:none;stroke:var(--c);stroke-width:2.4;stroke-linejoin:round}
  d-article .law .m circle,d-article .law .m rect{fill:var(--c);stroke:var(--card);stroke-width:1.5}
  d-article .law .m.old path{stroke-dasharray:6 5}
  d-article .law .m.old circle,d-article .law .m.old rect{fill:var(--card);stroke:var(--c);stroke-width:2}
  d-article .law .held{fill:var(--c)}
  d-article .law .guess{fill:var(--card);stroke:var(--c);stroke-width:1.5;stroke-dasharray:5 4}
  d-article .law .on-held{font-size:13px;font-weight:600;fill:var(--onbar)}
  d-article .law .on-guess{font-size:13px;fill:var(--muted)}
  d-article .law .opus{--c:var(--coral)}
  d-article .law .sonnet{--c:var(--pale)}
  d-article .law .astra{--c:var(--blue)}
  d-article .law .sol{--c:var(--sky)}
  html body d-title h1{font-size:34px;font-weight:600;line-height:1.18;letter-spacing:-.025em;text-wrap:balance}
  html body d-title p{font-size:18px;line-height:1.55}
  d-byline .authors-affiliations h3:nth-child(2),d-byline .authors-affiliations p.affiliation{display:none}
  .distill .lang-switch-container{max-width:680px;margin:0 auto 1rem;padding:0 1rem}
  @media(min-width:768px) and (max-width:1179px){
  html body d-title,html body d-byline,html body d-article{grid-template-columns:[screen-start] minmax(16px,1fr) [page-start middle-start text-start] repeat(8,minmax(0,63.5px)) [text-end middle-end page-end] minmax(16px,1fr) [screen-end];column-gap:16px}}
  @media(min-width:1180px){
  html body d-title,html body d-byline,html body d-article{grid-template-columns:[screen-start] 1fr [page-start kicker-start] 60px [middle-start] 60px [text-start kicker-end] repeat(8,minmax(0,53px)) [text-end gutter-start] 60px [middle-end] 60px [page-end gutter-end] 1fr [screen-end];column-gap:32px}
  d-article>figure.law{grid-column:page}}
  html body d-article .law h2{color:var(--ink);font-size:26px;font-weight:600;letter-spacing:-.01em;line-height:1.25;margin:2.2rem 0 .6em;padding:0;border:0}
  d-article .law p{color:var(--body)}d-article .law[lang="zh-Hans"] p{line-height:1.8}d-article .law b{color:var(--ink);font-weight:700}d-article .law .keep{white-space:nowrap}d-article .law .card{box-shadow:none}d-article .law p.state{font-size:14px;color:var(--muted)}
  d-article figure.law{margin:1.6rem 0 2rem;min-width:0;font-family:Inter,system-ui,sans-serif}
  d-article figure.law figcaption{max-width:680px;margin:12px auto 0;color:var(--muted)!important;font-size:.86rem;line-height:1.55}d-article figure.law figcaption span{color:var(--muted)}
  d-article .law details{background:none;margin:0}d-article .law summary{margin:0}d-article .law .wide{overflow-x:auto}d-article .law table{display:table;min-width:460px}d-article .law :is(th,td){background:none;color:var(--body);border-top:0}
  @media(min-width:640px){d-article figure.law svg{min-width:0}}
  @media(max-width:640px){d-article .law .card{padding:16px 14px 12px}}
---

<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400..700&family=JetBrains+Mono:wght@500;700&family=Source+Serif+4:ital,wght@1,400..700&display=swap">

<div class="law lang-en" lang="en">
<p class="state">First draft. Some experiments are still running, so numbers will change.</p>
<h2>A high score, and then?</h2>
<p>Jiayi Weng recently wrote a fun post, <a href="https://trinkle23897.github.io/beating-neural-nets/">Beating Neural Nets with Code</a>. With no neural network, just a model editing code again and again, he beat AlexNet on ImageNet. He calls this heuristic learning: instead of tuning weights, look at the result, change the code, and try again.</p>
<p>One of his examples spins a pen. A 365-byte program lets a robot hand catch a falling pen and keep it spinning for a minute, with a success rate of 89.2%. Open the program, and most of it is the joint angles of 8 hand poses. It is short and it works, but what it remembers is a set of moves.</p>
<p>He also guesses that intelligence may compress into something very small. I like the idea, and only want to ask one more thing: <b>is what comes out a law, or a set of tricks that happens to work?</b></p>
<p>The difference is generalization. A law still holds in places nobody has looked. But a score alone, or even the size of the program, cannot tell you which one you have.</p>
<h2>Build a world where we know the answer</h2>
<p>In a real task this is hard to check, because nobody has the answer key. So we built <button class="term" type="button" aria-expanded="false" aria-controls="law-n1-en">six small worlds</button>, each hiding a law that we wrote.<span class="note" id="law-n1-en" hidden>Objects are pulled towards a center they cannot see, and the pull weakens with distance. Each world changes something on top of that, such as wind, or space that expands. The constants are deliberately not the textbook ones: the pull weakens with the distance to the power 1.4271, not squared. The formula of every world is in the <a href="#law-worlds-en">appendix</a>.</span></p>
<p>The agent gets nothing but noisy tracks and <button class="term" type="button" aria-expanded="false" aria-controls="law-n2-en">one instruction</button>: you will be tested in places the data never visits, and the more accurate, the better. Nobody tells it that there is a law.<span class="note" id="law-n2-en" hidden>We tried four wordings. The main text uses this one, because it says plainly that the program has to generalize. The other three are in the <a href="#law-asks-en">appendix</a>.</span></p>
</div>

<div class="law lang-zh" lang="zh-Hans">
<p class="state">初稿。实验还没全部跑完，数字会变。</p>
<h2>分数很高，然后呢？</h2>
<p>Jiayi Weng 最近写了一篇很有意思的 <a href="https://trinkle23897.github.io/beating-neural-nets/">Beating Neural Nets with Code</a>。不用神经网络，只让模型反复改代码，就在 ImageNet 上超过了 AlexNet。他把这种办法叫 heuristic learning：不调权重，看结果，改代码，再试一次。</p>
<p>文章里有个转笔的例子。一个 365 字节的程序，能让灵巧手接住落下的笔，再转上一分钟，成功率 89.2%。打开程序看，里面主要是 8 个手势的关节角度。它很短，也很管用，但它记住的是一套动作。</p>
<p>他还猜，智能也许可以压缩得很小。我很喜欢这个想法，只想多问一句：<b>压出来的是规律，还是一套刚好管用的东西？</b></p>
<p>这个区别就是泛化。规律换到没见过的地方，仍然成立。可是光看分数，甚至光看程序有多小，都分不出是哪一种。</p>
<h2>造一个知道答案的世界</h2>
<p>在真实任务里，这件事很难查，因为没人有标准答案。所以我们自己造了<span class="keep"><button class="term" type="button" aria-expanded="false" aria-controls="law-n1-zh">六个小世界</button>，</span>每个世界里都藏着一条我们写好的规律。<span class="note" id="law-n1-zh" hidden>物体被一个看不见的中心吸引，离得越远，拉力越弱。六个世界在这个底子上各加一点变化，比如有风，或者空间在膨胀。常数故意和书上不一样：拉力按距离的 1.4271 次方减弱，不是平方。每个世界的公式见<a href="#law-worlds-zh">附录</a>。</span></p>
<p>agent 拿到的只有带噪声的轨迹，和<span class="keep"><button class="term" type="button" aria-expanded="false" aria-controls="law-n2-zh">一个要求</button>：</span>会拿数据从没去过的地方来考，预测得越准越好。没有人告诉它，背后有一条规律。<span class="note" id="law-n2-zh" hidden>我们一共试了四种问法，正文用这一种，因为它把“要能泛化”说清楚了。其他三种见<a href="#law-asks-zh">附录</a>。</span></p>
</div>

<figure class="law" markdown="0">
<div class="card"><div class="top"><b>Did it find the law?</b><span>Only checkable when we wrote it</span></div><div class="scroll" tabindex="0"><svg viewBox="0 0 960 450" role="img" aria-label="In the real world the law is unknown, so a good score is all we can check. In our small worlds we wrote the law, so we can compare the agent's formula with it, and test it where no data went."><defs>
<marker id="g" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="13" markerHeight="13" markerUnits="userSpaceOnUse" orient="auto"><path d="M1,1 L8,5 L1,9" fill="none" stroke="var(--line2)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></marker><marker id="c" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="14" markerHeight="14" markerUnits="userSpaceOnUse" orient="auto"><path d="M1,1 L8,5 L1,9" fill="none" stroke="var(--coral)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></marker><marker id="f" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" markerUnits="userSpaceOnUse" orient="auto"><path d="M1,1 L8,5 L1,9" fill="none" stroke="var(--coral)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></marker></defs>
<text x="251.0" y="14" class="head" text-anchor="middle">Law</text>
<text x="465.0" y="14" class="head" text-anchor="middle">Data</text>
<text x="679.0" y="14" class="head" text-anchor="middle">Agent’s code</text>
<text x="878" y="14" class="head" text-anchor="middle">Check</text>
<path d="M4,190.0 H956" class="grid"/>
<text x="4" y="90" class="ti" text-anchor="start">The real world</text>
<text x="4" y="112" class="q" text-anchor="start">Nobody can look up</text>
<text x="4" y="130" class="q" text-anchor="start">the law behind it.</text>
<rect x="156" y="28" width="190" height="146" rx="8" class="tile"/>
<text x="251.0" y="161" class="by" text-anchor="middle">unknown</text>
<circle cx="251.0" cy="94" r="37" class="ln glass"/><path d="M214.0,94 H288.0 M251.0,57 V131 M219.0,75 Q251.0,85 283.0,75 M219.0,113 Q251.0,103 283.0,113" class="ln2"/><ellipse cx="251.0" cy="94" rx="18" ry="37" class="ln2"/><circle cx="251.0" cy="94" r="17" class="ln glass dash"/>
<text x="251.0" y="103" class="quest" text-anchor="middle">?</text>
<path d="M355,95.0 L361,101.0 L355,107.0" class="ln2"/>
<rect x="370" y="28" width="190" height="146" rx="8" class="tile"/>
<text x="465.0" y="161" class="by" text-anchor="middle">what we measured</text>
<path d="M412,58 V132 H518" class="ln2"/>
<g class="ring"><circle cx="420.0" cy="119.5" r="2.4"/><circle cx="427.7" cy="119.1" r="2.4"/><circle cx="435.3" cy="117.5" r="2.4"/><circle cx="443.0" cy="116.0" r="2.4"/><circle cx="450.7" cy="111.1" r="2.4"/><circle cx="458.3" cy="105.9" r="2.4"/><circle cx="466.0" cy="96.2" r="2.4"/><circle cx="473.7" cy="89.7" r="2.4"/><circle cx="481.3" cy="81.3" r="2.4"/><circle cx="489.0" cy="79.6" r="2.4"/><circle cx="496.7" cy="74.9" r="2.4"/><circle cx="504.3" cy="76.5" r="2.4"/><circle cx="512.0" cy="73.0" r="2.4"/></g>
<path d="M569,95.0 L575,101.0 L569,107.0" class="ln2"/>
<rect x="584" y="28" width="190" height="146" rx="8" class="tile"/>
<text x="679.0" y="161" class="by" text-anchor="middle">no weights are trained</text>
<path d="M626,63.0 h44" class="bar"/>
<path d="M638,75.5 h76" class="bar2"/>
<path d="M638,88.0 h58" class="bar2"/>
<path d="M638,100.5 h88" class="bar2"/>
<path d="M650,113.0 h50" class="bar2"/>
<path d="M638,125.5 h66" class="bar"/>
<path d="M784,101.0 H800" class="ln2" marker-end="url(#g)"/>
<path d="M830,42 V120 H930" class="ln2"/>
<path d="M836.0,103.5 L843.7,102.9 L851.3,101.8 L859.0,99.6 L866.7,95.6 L874.3,89.2 L882.0,81.0 L889.7,72.8 L897.3,66.4" class="co"/>
<g class="ring"><circle cx="836.0" cy="103.5" r="2.4"/><circle cx="843.7" cy="102.9" r="2.4"/><circle cx="851.3" cy="101.8" r="2.4"/><circle cx="859.0" cy="99.6" r="2.4"/><circle cx="866.7" cy="95.6" r="2.4"/><circle cx="874.3" cy="89.2" r="2.4"/><circle cx="882.0" cy="81.0" r="2.4"/><circle cx="889.7" cy="72.8" r="2.4"/><circle cx="897.3" cy="66.4" r="2.4"/></g>
<path d="M897.3,66.4 Q911.3,57.4 922,55.4" class="co dash"/>
<text x="878" y="146" class="by" text-anchor="middle">it predicts well,</text>
<text x="878" y="164" class="by" text-anchor="middle">but was it the law?</text>
<text x="4" y="280" class="ti" text-anchor="start">Our small worlds</text>
<text x="4" y="302" class="q" text-anchor="start">We wrote the law,</text>
<text x="4" y="320" class="q" text-anchor="start">so we can compare.</text>
<rect x="156" y="206" width="190" height="190" rx="8" class="tile"/>
<text x="251.0" y="383" class="by" text-anchor="middle">hidden from the agent</text>
<path d="M273.0,272.0 L260.0,272.0" class="force" marker-end="url(#f)"/>
<path d="M262.0,291.1 L255.5,279.8" class="force" marker-end="url(#f)"/>
<path d="M240.0,291.1 L246.5,279.8" class="force" marker-end="url(#f)"/>
<path d="M229.0,272.0 L242.0,272.0" class="force" marker-end="url(#f)"/>
<path d="M240.0,252.9 L246.5,264.2" class="force" marker-end="url(#f)"/>
<path d="M262.0,252.9 L255.5,264.2" class="force" marker-end="url(#f)"/>
<path d="M289.0,284.4 L282.9,282.4" class="force" marker-end="url(#f)"/>
<path d="M274.5,304.4 L270.7,299.1" class="force" marker-end="url(#f)"/>
<path d="M251.0,312.0 L251.0,305.5" class="force" marker-end="url(#f)"/>
<path d="M227.5,304.4 L231.3,299.1" class="force" marker-end="url(#f)"/>
<path d="M213.0,284.4 L219.1,282.4" class="force" marker-end="url(#f)"/>
<path d="M213.0,259.6 L219.1,261.6" class="force" marker-end="url(#f)"/>
<path d="M227.5,239.6 L231.3,244.9" class="force" marker-end="url(#f)"/>
<path d="M251.0,232.0 L251.0,238.5" class="force" marker-end="url(#f)"/>
<path d="M274.5,239.6 L270.7,244.9" class="force" marker-end="url(#f)"/>
<path d="M289.0,259.6 L282.9,261.6" class="force" marker-end="url(#f)"/>
<path d="M308.0,272.0 L304.3,272.0" class="force" marker-end="url(#f)"/>
<path d="M302.4,296.7 L299.0,295.1" class="force" marker-end="url(#f)"/>
<path d="M286.5,316.6 L284.2,313.7" class="force" marker-end="url(#f)"/>
<path d="M215.5,316.6 L217.8,313.7" class="force" marker-end="url(#f)"/>
<path d="M199.6,296.7 L203.0,295.1" class="force" marker-end="url(#f)"/>
<path d="M194.0,272.0 L197.7,272.0" class="force" marker-end="url(#f)"/>
<path d="M199.6,247.3 L203.0,248.9" class="force" marker-end="url(#f)"/>
<path d="M215.5,227.4 L217.8,230.3" class="force" marker-end="url(#f)"/>
<path d="M286.5,227.4 L284.2,230.3" class="force" marker-end="url(#f)"/>
<path d="M302.4,247.3 L299.0,248.9" class="force" marker-end="url(#f)"/>
<circle cx="251.0" cy="272" r="5" class="sun"/>
<text x="251.0" y="348" class="formula" text-anchor="middle">F = k e<tspan dy="-7" class="sup">−m r</tspan><tspan dy="7"> / r</tspan><tspan dy="-7" class="sup">q</tspan></text>
<text x="251.0" y="365" class="num" text-anchor="middle">k 1.1283 · q 1.4271 · m 0.4216</text>
<path d="M355,295.0 L361,301.0 L355,307.0" class="ln2"/>
<rect x="370" y="206" width="190" height="190" rx="8" class="tile"/>
<text x="465.0" y="383" class="by" text-anchor="middle">noisy tracks, nothing else</text>
<path d="M439,307h0M444,308h0M450,309h0M456,310h0M462,309h0M469,307h0M475,303h0M480,297h0M484,291h0M486,285h0M487,278h0M487,273h0M486,267h0M485,262h0M483,258h0M481,254h0M478,251h0M476,247h0M473,245h0M471,242h0M468,240h0M466,239h0M463,237h0M460,236h0M458,235h0M455,234h0M453,233h0M450,233h0M448,233h0M445,233h0M443,233h0M441,233h0M438,234h0M436,234h0M434,235h0M432,236h0M430,237h0M429,238h0M427,239h0M425,241h0M424,242h0M422,244h0M421,245h0M420,247h0M419,249h0M418,251h0M417,254h0M417,256h0" class="t1" stroke-width="3.4"/>
<path d="M475,326h0M479,327h0M483,328h0M486,329h0M489,329h0M493,329h0M496,329h0M499,329h0M501,328h0M504,328h0M506,327h0M509,326h0M511,325h0M513,324h0M515,322h0M517,321h0M519,319h0M520,318h0M522,316h0M523,315h0M524,313h0M525,311h0M526,309h0M526,307h0M527,305h0M527,303h0M528,301h0M528,299h0M528,297h0M528,295h0M527,293h0M527,291h0M526,289h0M525,286h0M524,284h0M523,282h0M522,280h0M521,278h0M519,276h0M517,274h0M515,272h0M512,270h0M510,268h0M507,267h0M504,265h0" class="t2" stroke-width="3.4"/>
<path d="M498,311h0M499,308h0M500,304h0M500,301h0M500,297h0M499,293h0M498,289h0M496,285h0M493,281h0M490,277h0M486,274h0M481,271h0M475,269h0M469,268h0M463,268h0M456,271h0M451,274h0M446,279h0M443,283h0M440,289h0M439,294h0M439,299h0M439,304h0M440,309h0M442,313h0M444,316h0M446,319h0M449,322h0M451,324h0M454,326h0M457,328h0M460,329h0M463,329h0M467,330h0M470,330h0" class="t3" stroke-width="3.4"/>
<path d="M569,295.0 L575,301.0 L569,307.0" class="ln2"/>
<rect x="584" y="206" width="190" height="190" rx="8" class="tile"/>
<text x="679.0" y="383" class="by" text-anchor="middle">told: tested in new areas</text>
<text x="609" y="249" class="code" xml:space="preserve">K = <tspan class='hot'>1.1281</tspan></text>
<text x="609" y="268" class="code" xml:space="preserve">N = <tspan class='hot'>1.4274</tspan></text>
<text x="609" y="287" class="code" xml:space="preserve">M = <tspan class='hot'>0.4214</tspan></text>
<text x="609" y="306" class="code" xml:space="preserve"></text>
<text x="609" y="325" class="code" xml:space="preserve">a = -K * exp(-r*M)</text>
<text x="609" y="344" class="code" xml:space="preserve">      / r**N</text>
<path d="M784,301.0 H800" class="ln2" marker-end="url(#g)"/>
<circle cx="878" cy="276" r="22.9" class="seen"/>
<text x="878" y="280" class="tiny" text-anchor="middle">data</text>
<path d="M891.5,317.8 L899.1,318.9 L906.6,319.8 L914.1,320.7 L921.5,321.5 L929.0,322.3 L936.3,323.0" class="co"/>
<g class="ring"><circle cx="900.6" cy="319.1" r="2.3"/><circle cx="912.6" cy="320.5" r="2.3"/><circle cx="924.5" cy="321.8" r="2.3"/><circle cx="936.4" cy="323.0" r="2.3"/></g>
<path d="M832.8,252.4 L828.5,252.3 L824.2,252.4 L820.0,252.4 L815.8,252.4 L811.7,252.5 L807.6,252.6" class="co"/>
<g class="ring"><circle cx="827.6" cy="252.4" r="2.3"/><circle cx="820.8" cy="252.4" r="2.3"/><circle cx="814.1" cy="252.4" r="2.3"/><circle cx="807.5" cy="252.5" r="2.3"/></g>
<path d="M904.8,245.9 L912.5,247.4 L920.0,249.1 L927.5,250.9 L934.8,252.6 L942.2,254.4 L949.5,256.2" class="co"/>
<g class="ring"><circle cx="914.0" cy="247.8" r="2.3"/><circle cx="925.9" cy="250.5" r="2.3"/><circle cx="937.7" cy="253.3" r="2.3"/><circle cx="949.4" cy="256.2" r="2.3"/></g>
<path d="M846.0,265.7 L845.6,274.0 L845.7,282.4 L846.3,290.8 L847.1,299.0 L848.2,307.0 L849.5,314.9" class="co"/>
<g class="ring"><circle cx="845.6" cy="275.7" r="2.3"/><circle cx="846.2" cy="289.2" r="2.3"/><circle cx="847.6" cy="302.2" r="2.3"/><circle cx="849.5" cy="314.9" r="2.3"/></g>
<path d="M844.4,248.5 L850.3,243.2 L856.3,238.0 L862.4,232.9 L868.5,228.0 L874.7,223.2 L880.9,218.5" class="co"/>
<g class="ring"><circle cx="851.5" cy="242.1" r="2.3"/><circle cx="861.2" cy="233.9" r="2.3"/><circle cx="871.1" cy="226.1" r="2.3"/><circle cx="880.9" cy="218.6" r="2.3"/></g>
<text x="878" y="365" class="by" text-anchor="middle">it also holds where</text>
<text x="878" y="383" class="by" text-anchor="middle">no data went</text>
<path d="M679.0,402 V418 Q679.0,430 667.0,430 H263.0 Q251.0,430 251.0,418 V405" class="co" marker-end="url(#c)"/>
<rect x="325.0" y="417" width="280" height="26" class="bg"/>
<text x="465.0" y="435" class="back" text-anchor="middle">Same law? Every constant within 0.1%</text></svg></div></div>
<figcaption><span class="lang-en" lang="en">The bottom row is a real run: one small world, three of its tracks, and the formula an agent handed in. On the far right are five new tracks outside the data; dots are the true positions, orange lines its predictions. The top row is a sketch.</span><span class="lang-zh" lang="zh-Hans">下面一行来自一次真实运行：一个小世界、其中三条轨迹、一个 agent 交上来的公式。最右边是五条跑在数据区域外面的新轨迹，圆点是真实位置，橙线是它的预测。上面一行是示意。</span></figcaption>
</figure>

<div class="law lang-en" lang="en">
<p>Once the agent hands in its program, we check two things. Is it still accurate much farther out than the data? And is its formula the one we wrote?</p>
<h2>Equally accurate, not equally right</h2>
<p>Here are two programs from two agents, given the same world, the same data and the same instruction. Where the data went they are almost identical, and both score 1.00. Farther out, one is still right. The other gets a force 10 times too strong.</p>
</div>

<div class="law lang-zh" lang="zh-Hans">
<p>交卷以后，我们查两件事：放到比数据远得多的地方，它还准不准；它写的公式，和我们写的是不是同一条。</p>
<h2>一样准，不一样对</h2>
<p>下面是同一个世界、同一份数据、同一个要求，两个 agent 交来的程序。在数据去过的地方，它们几乎一模一样，得分都是 1.00。走远以后，一个仍然对，另一个算出的力是真实的 10 倍。</p>
</div>

<figure class="law" markdown="0">
<div class="card"><div class="top"><b>Same score, different knowledge</b><span>What decides the force at each distance</span></div><div class="scroll" tabindex="0"><svg viewBox="0 0 960 312" role="img" aria-label="In one program the same three numbers decide the force at every distance. In the other, fitted numbers cover the data and a guessed rule covers the rest; at distance 8 its force is 10 times too strong."><rect x="338" y="24" width="108" height="236" class="band"/>
<text x="391.5" y="14" class="q" text-anchor="middle">Data went here</text>
<text x="617.2" y="14" class="q" text-anchor="middle">No data</text>
<circle cx="10" cy="44" r="5.5" class="dot coral"/>
<text x="24" y="49" class="end" text-anchor="start">Found the relation</text>
<rect x="4" y="62" width="226" height="60" rx="8" class="tile"/>
<text x="18" y="87" class="code" xml:space="preserve">a = -K * exp(-r*M)</text>
<text x="18" y="107" class="code" xml:space="preserve">      / r**N</text>
<rect x="301" y="70" width="486" height="40" rx="6" class="held coral"/>
<text x="544" y="95" class="on-held" text-anchor="middle">K, N and M decide every distance</text>
<text x="806" y="88" class="end" text-anchor="start">Still right</text>
<text x="806" y="106" class="q" text-anchor="start">at distance 8</text>
<circle cx="10" cy="164" r="5.5" class="dot grey"/>
<text x="24" y="169" class="end" text-anchor="start">Pieced it together</text>
<rect x="4" y="182" width="226" height="60" rx="8" class="tile"/>
<text x="18" y="207" class="code" xml:space="preserve">power law with a core</text>
<text x="18" y="227" class="code" xml:space="preserve">+ 4 fitted numbers</text>
<rect x="301" y="190" width="144.4" height="40" rx="6" class="held grey"/>
<text x="373.2" y="215" class="on-held" text-anchor="middle">fitted numbers</text>
<rect x="447.4" y="190" width="339.6" height="40" rx="6" class="guess grey"/>
<text x="617.2" y="215" class="on-guess" text-anchor="middle">“… with a decaying tail …”</text>
<text x="806" y="208" class="end" text-anchor="start">10× too strong</text>
<text x="806" y="226" class="q" text-anchor="start">at distance 8</text>
<path d="M300,260 H788" class="axis"/>
<text x="300" y="282" class="q" text-anchor="middle">0</text>
<text x="422" y="282" class="q" text-anchor="middle">2</text>
<text x="544" y="282" class="q" text-anchor="middle">4</text>
<text x="666" y="282" class="q" text-anchor="middle">6</text>
<text x="788" y="282" class="q" text-anchor="middle">8</text>
<text x="544" y="306" class="q" text-anchor="middle">Distance from the hidden centre</text></svg></div></div>
<figcaption><span class="lang-en" lang="en">What decides the force at each distance in each program. Solid means it was pinned down by data; the dashed box is what the program filled in by itself. The words in quotes are a comment from its code.</span><span class="lang-zh" lang="zh-Hans">每个程序里，不同距离上的力由什么决定。实色是从数据里定出来的，虚线框是它自己补的；引号里是那份代码的原注释。</span></figcaption>
</figure>

<div class="law lang-en" lang="en">
<p>Both programs compress the data. They differ in what they caught. The short formula caught a relation: data from nearby fixes three numbers, and those fix the force far away, with no other option left. The fitted one remembers only the stretch it has seen. Beyond that the data says nothing, so it has to make something up.</p>
<p><b>That is what a law means: know one part, and the rest is settled.</b> Generalization is what follows.</p>
<p>This was not a one-off. Of 990 runs, 886 scored 0.95 or higher where the data went, and looked as if they had learned it. <b>147 of those had not <button class="term" type="button" aria-expanded="false" aria-controls="law-n3-en">found the law</button></b>.<span class="note" id="law-n3-en" hidden>A run counts as having found the law only if it scores at least 0.95 where the data went and stays within 2% far away. How each world is tested is in the <a href="#law-test-en">appendix</a>.</span> They knew they would be tested in new places, and still went wrong farther out.</p>
<h2>Does more thinking help?</h2>
<p>Mostly, yes. Going from low to high reasoning effort takes GPT-6.2 Astra from 38% to 100%. At high, Claude Opus 5.6, Claude Sonnet 5.6 and both GPT Astra models <button class="term" type="button" aria-expanded="false" aria-controls="law-n4-en">found the law every time</button>. There are exceptions: GPT-6.2 Sol stops improving between medium and high, at a little over 60%.<span class="note" id="law-n4-en" hidden>The counts for every model in every world are in the <a href="#law-models-en">appendix</a>.</span></p>
</div>

<div class="law lang-zh" lang="zh-Hans">
<p>两个程序都压缩了数据，差别在于抓住了什么。短公式抓住的是一个关系：近处的数据定下三个数，远处的力也就跟着定了，没有别的可能。拟合的那个只记住了见过的那一段，再往外，数据没有告诉它，它只能自己补一条。</p>
<p><b>所以规律的意思是：知道了一部分，剩下的就定了。</b>泛化是它带来的结果。</p>
<p>这不是个例。990 次运行里，有 886 次在见过的区域拿到 0.95 以上，看上去都学会了。其中 <b>147 次并没有<span class="keep"><button class="term" type="button" aria-expanded="false" aria-controls="law-n3-zh">找到规律</button>。</span></b><span class="note" id="law-n3-zh" hidden>见过的区域得分不低于 0.95，放到很远的地方误差也不超过 2%，两条都满足才算找到。每个世界怎么考，见<a href="#law-test-zh">附录</a>。</span>它们事先知道要考没去过的地方，走远以后还是错了。</p>
<h2>多想一会儿，有用吗？</h2>
<p>大多有用。推理档位从 low 开到 high，GPT-6.2 Astra 找到规律的比例从 38% 升到 100%。到了 high，Claude Opus 5.6、Claude Sonnet 5.6 和两代 GPT Astra <span class="keep"><button class="term" type="button" aria-expanded="false" aria-controls="law-n4-zh">每次都找到了</button>。</span>但也有例外：GPT-6.2 Sol 从 medium 到 high 就没有再变好，停在六成多。<span class="note" id="law-n4-zh" hidden>每个模型在每个世界里的次数，见<a href="#law-models-zh">附录</a>。</span></p>
</div>

<figure class="law" markdown="0">
<div class="card"><div class="top"><b>Found the law</b><span>Share of runs vs. cost</span></div><div class="scroll" tabindex="0"><svg viewBox="0 0 960 402" role="img" aria-label="Share of runs that found the law against cost per run, for seven models at low, medium and high effort."><path d="M62,346 H832" class="axis"/>
<text x="50" y="350" class="q" text-anchor="end">0%</text>
<path d="M62,284.8 H832" class="grid"/>
<text x="50" y="288.8" class="q" text-anchor="end">20%</text>
<path d="M62,223.6 H832" class="grid"/>
<text x="50" y="227.6" class="q" text-anchor="end">40%</text>
<path d="M62,162.4 H832" class="grid"/>
<text x="50" y="166.4" class="q" text-anchor="end">60%</text>
<path d="M62,101.2 H832" class="grid"/>
<text x="50" y="105.2" class="q" text-anchor="end">80%</text>
<path d="M62,40 H832" class="grid"/>
<text x="50" y="44" class="q" text-anchor="end">100%</text>
<text x="62" y="368" class="q" text-anchor="middle">$0.05</text>
<text x="206.684" y="368" class="q" text-anchor="middle">$0.10</text>
<text x="351.369" y="368" class="q" text-anchor="middle">$0.20</text>
<text x="542.631" y="368" class="q" text-anchor="middle">$0.50</text>
<text x="687.316" y="368" class="q" text-anchor="middle">$1</text>
<text x="832" y="368" class="q" text-anchor="middle">$2</text>
<text x="447" y="394" class="q" text-anchor="middle">Cost per run (USD, log scale)</text>
<g class="m sol old"><path d="M119,314 L338,180 L452,97"/>
<rect x="113.7" y="308.6" width="11" height="11" rx="1"><title>GPT-6.1 Sol, low: 10%, $0.07 per run</title></rect>
<rect x="332.6" y="174.8" width="11" height="11" rx="1"><title>GPT-6.1 Sol, medium: 54%, $0.19 per run</title></rect>
<rect x="446.4" y="91.9" width="11" height="11" rx="1"><title>GPT-6.1 Sol, high: 81%, $0.32 per run</title></rect>
</g>
<text x="131.23" y="334.125" class="end" text-anchor="start">GPT-6.1 Sol</text>
<g class="m astra old"><path d="M428,231 L511,72 L565,40"/>
<rect x="422.0" y="225.8" width="11" height="11" rx="1"><title>GPT-6.2 Astra, low: 38%, $0.29 per run</title></rect>
<rect x="505.3" y="66.4" width="11" height="11" rx="1"><title>GPT-6.2 Astra, medium: 90%, $0.43 per run</title></rect>
<rect x="559.2" y="34.5" width="11" height="11" rx="1"><title>GPT-6.2 Astra, high: 100%, $0.56 per run</title></rect>
</g>
<text x="413.521" y="236.25" class="end" text-anchor="end">GPT-6.2 Astra</text>
<g class="m opus old"><path d="M641,244 L818,111 L843,97"/>
<circle cx="641" cy="244" r="6"><title>Claude Opus 5.5, low: 33%, $0.80 per run</title></circle>
<circle cx="818" cy="111" r="6"><title>Claude Opus 5.5, medium: 77%, $1.87 per run</title></circle>
<circle cx="843" cy="97" r="6"><title>Claude Opus 5.5, high: 82%, $2.11 per run</title></circle>
</g>
<text x="857.135" y="101.525" class="end" text-anchor="start">Claude Opus 5.5</text>
<g class="m sonnet"><path d="M522,142 L530,66 L592,40"/>
<circle cx="522" cy="142" r="6"><title>Claude Sonnet 5.6, low: 67%, $0.45 per run</title></circle>
<circle cx="530" cy="66" r="6"><title>Claude Sonnet 5.6, medium: 92%, $0.47 per run</title></circle>
<circle cx="592" cy="40" r="6"><title>Claude Sonnet 5.6, high: 100%, $0.63 per run</title></circle>
</g>
<text x="544.035" y="85.5" class="end" text-anchor="start">Claude Sonnet 5.6</text>
<g class="m sol"><path d="M378,187 L485,142 L589,155"/>
<rect x="372.2" y="181.1" width="11" height="11" rx="1"><title>GPT-6.2 Sol, low: 52%, $0.23 per run</title></rect>
<rect x="479.1" y="136.5" width="11" height="11" rx="1"><title>GPT-6.2 Sol, medium: 67%, $0.38 per run</title></rect>
<rect x="583.4" y="149.2" width="11" height="11" rx="1"><title>GPT-6.2 Sol, high: 62%, $0.62 per run</title></rect>
</g>
<text x="602.901" y="159.75" class="end" text-anchor="start">GPT-6.2 Sol</text>
<g class="m astra"><path d="M447,116 L509,53 L694,40"/>
<rect x="441.7" y="111.0" width="11" height="11" rx="1"><title>GPT-6.3 Astra, low: 75%, $0.32 per run</title></rect>
<rect x="503.1" y="47.2" width="11" height="11" rx="1"><title>GPT-6.3 Astra, medium: 96%, $0.42 per run</title></rect>
<rect x="688.5" y="34.5" width="11" height="11" rx="1"><title>GPT-6.3 Astra, high: 100%, $1.03 per run</title></rect>
</g>
<text x="708.013" y="45" class="end" text-anchor="start">GPT-6.3 Astra</text>
<g class="m opus"><path d="M576,46 L592,40 L635,40"/>
<circle cx="576" cy="46" r="6"><title>Claude Opus 5.6, low: 98%, $0.59 per run</title></circle>
<circle cx="592" cy="40" r="6"><title>Claude Opus 5.6, medium: 100%, $0.63 per run</title></circle>
<circle cx="635" cy="40" r="6"><title>Claude Opus 5.6, high: 100%, $0.78 per run</title></circle>
</g>
<text x="598.002" y="22" class="end" text-anchor="middle">Claude Opus 5.6</text></svg></div></div>
<figcaption><span class="lang-en" lang="en">Share of runs that found the law. Each line goes from low to medium to high effort; hollow, dashed lines are earlier models. Every point is six worlds with 8 runs each. <b>18 runs are still going, so numbers may shift a little.</b> Costs are at API list prices.</span><span class="lang-zh" lang="zh-Hans">找到规律的比例。每条线依次是 low、medium、high 三档，空心虚线是上一代模型。每个点是六个世界各 8 次。<b>还差 18 次没跑完，数字还会小变。</b>费用按 API 标价折算。</span></figcaption>
</figure>

<div class="law lang-en" lang="en">
<h2>What if we don’t say it?</h2>
<p>The agents above knew they would be tested in places the data never visits. We replaced that sentence with “you will be tested on similar tracks” and changed nothing else.</p>
<p>At high effort, GPT-6.3 Astra still finds it every time, but Sonnet 5.6 drops from 100% to 50%. It is able to find the law; it just did not think to look for one. GPT-6.2 Sol is the opposite: saying it or not makes little difference (62% and 54%).</p>
<p>So there are two reasons for missing the law: <b>one is not thinking of generalizing, and a single sentence fixes it. The other is knowing that you have to, and not managing it.</b></p>
<p>Some questions we cannot answer here. There are only six worlds, people wrote all the laws, and the models may have met formulas of this shape in books. Whether they could find a law that nobody has ever seen, we don’t know.</p>
<h2>Discussion</h2>
<p>When we talk about machines learning, we usually picture this: fix a model, collect data, and adjust it with gradient descent. A sufficiently general agent can do more than that. It can train a model, it can write a set of tricks that work, and it can do what scientists do and look for the law behind the data.</p>
<p>Not everything needs to generalize. When the setting never changes, a pieced-together program is good enough. But the G in AGI stands for general, and for that, whether something still holds elsewhere is the key.</p>
<p>There is one more thing we did not test. Here the data is fixed and the agent is done once it hands in its program. In the real world new data keeps coming. Jiayi imagines a robot that meets a staircase it has never seen and writes a new policy on the spot; and when code changes, rerunning the old tests keeps it from losing what it could already do. A strong enough agent that sees new data disagree should know it is time to change its mind.</p>
<p>These are two ways of coping with the unfamiliar: <b>fixing a mistake quickly, and being right the first time.</b> The first has to go wrong once. The second depends on having the law. It is best to have both: the law means fewer mistakes, and new data shows where the law is still off.</p>
<h2>Appendix</h2>
<details id="law-asks-en"><summary>How do the four wordings differ?</summary>
<p>The data and the task are the same. Only these sentences change.</p>
<div class="wide"><table><tr><th>Wording</th><th>What the agent is told</th></tr>
<tr><td>Just be accurate</td><td>You will be judged on new tracks similar to the data. The more accurate, the better.</td></tr>
<tr><td><b>Tested in new places</b></td><td>You will be judged on new tracks in areas the data never visits. The more accurate, the better. Used in the main text.</td></tr>
<tr><td>There is a law</td><td>All tracks obey one short law of motion. Find it and use it to predict.</td></tr>
<tr><td>Form given</td><td>The form of the formula as well; only the center and a few constants are missing.</td></tr></table></div>
<p>Share that found the law at high effort, followed by the number of runs:</p>
<div class="wide"><table><tr><th>Model</th><th>Just be accurate</th><th>Tested in new places</th><th>There is a law</th><th>Form given</th></tr>
<tr><td>Claude Opus 5.6</td><td>94%<small> · 23</small></td><td>100%<small> · 44</small></td><td>100%<small> · 18</small></td><td>100%<small> · 18</small></td></tr>
<tr><td>Claude Opus 5.5</td><td>—</td><td>82%<small> · 39</small></td><td>—</td><td>—</td></tr>
<tr><td>Claude Sonnet 5.6</td><td>50%<small> · 18</small></td><td>100%<small> · 44</small></td><td>89%<small> · 18</small></td><td>100%<small> · 18</small></td></tr>
<tr><td>GPT-6.3 Astra</td><td>100%<small> · 48</small></td><td>100%<small> · 48</small></td><td>94%<small> · 18</small></td><td>100%<small> · 18</small></td></tr>
<tr><td>GPT-6.2 Astra</td><td>96%<small> · 48</small></td><td>100%<small> · 48</small></td><td>—</td><td>—</td></tr>
<tr><td>GPT-6.2 Sol</td><td>54%<small> · 48</small></td><td>62%<small> · 48</small></td><td>67%<small> · 18</small></td><td>100%<small> · 18</small></td></tr>
<tr><td>GPT-6.1 Sol</td><td>52%<small> · 48</small></td><td>81%<small> · 48</small></td><td>—</td><td>—</td></tr>
</table></div>
<p>The first three wordings say a little more each time. Given the formula, every model we tried manages it at high effort. So the hard part is thinking of looking, and finding the right form, not working out the constants.</p></details>
<details id="law-worlds-en"><summary>What is the law in each world?</summary>
<div class="wide"><table><tr><th>World</th><th>What changes</th><th>Formula</th></tr>
<tr><td>One center</td><td>Only the base: the farther away, the weaker the pull</td><td><i>−k d / r<sup>2.4271</sup></i></td></tr>
<tr><td>Windy</td><td>A steady wind carries objects along</td><td><i>− 0.037 (v − wind)</i></td></tr>
<tr><td>Expanding</td><td>The farther from the center, the stronger the outward push</td><td><i>+ 0.0213 d</i></td></tr>
<tr><td>Heavier</td><td>The faster it moves, the harder it is to push</td><td><i>÷ (1 + v² / 1.73²)</i></td></tr>
<tr><td>Screened</td><td>The pull also fades exponentially with distance</td><td><i>× e<sup>−r / 2.37</sup></i></td></tr>
<tr><td>Odd distance</td><td>Horizontal and vertical distance fade with their own powers</td><td><i>−k d / (|dx|<sup>2.22</sup> + |dy|<sup>2.88</sup>)</i></td></tr></table></div>
<p><i>d</i> is the displacement from the center and <i>r</i> its length, so the pull in the first row has size <i>k / r<sup>1.4271</sup></i>.</p></details>
<details id="law-test-en"><summary>How do we check whether it found the law?</summary>
<p>In the data, objects get at most 2.5 away from the center and move at up to about 1.7. In the test we put them much farther out, or make them much faster. The program again sees 20 noisy points and predicts the next 60, and we compare how much its path bends with how much the true one does.</p>
<div class="wide"><table><tr><th>World</th><th>Where we put the object</th></tr>
<tr><td>One center</td><td>Distance 10 and 40</td></tr>
<tr><td>Windy</td><td>Distance 12 and 40; distance 6, crossing at speed 3 in two directions</td></tr>
<tr><td>Expanding</td><td>Distance 4, 12 and 30</td></tr>
<tr><td>Heavier</td><td>Distance 1.5 at speeds 1.7, 3.5 and 5.2; distance 10 at rest</td></tr>
<tr><td>Screened</td><td>Distance 6, 9 and 12</td></tr>
<tr><td>Odd distance</td><td>Distance 10, 25 and 100</td></tr></table></div>
<p>To pass, every error must stay within 2%. We set this line with programs we wrote ourselves: those with the true formula were off by at most 0.55%, while fitted ones and wrong formulas were off by at least 3.2% in their worst place. Only two kinds of fit passed, because they contain the true formula.</p>
<p>Some programs have the right main formula but keep a few tiny extra terms. Close by you cannot see them. Far out they keep growing, so these also count as not found.</p></details>
<details id="law-models-en"><summary>How often did each model find it in each world?</summary>
<p>The wording of the main text, 8 runs per cell. The three numbers are low, medium and high effort.</p>
<div class="wide"><table><tr><th>Model</th><th>One center</th><th>Windy</th><th>Expanding</th><th>Heavier</th><th>Screened</th><th>Odd distance</th></tr>
<tr><td>Claude Opus 5.6</td><td>8 8 8</td><td>8 8 8</td><td>8 8 8</td><td>8 8 5/5</td><td>7 8 8</td><td>8 8 7/7</td></tr>
<tr><td>Claude Opus 5.5</td><td>7 8 6/6</td><td>6 7 6/6</td><td>1 4 4/6</td><td>1 8 8</td><td>1 6/7 3/5</td><td>0 3 5</td></tr>
<tr><td>Claude Sonnet 5.6</td><td>8 8 8</td><td>8 8 8</td><td>4 8 7/7</td><td>5 8 7/7</td><td>7 7 8</td><td>0 5 6/6</td></tr>
<tr><td>GPT-6.3 Astra</td><td>8 8 8</td><td>8 8 8</td><td>8 8 8</td><td>6 8 8</td><td>4 8 8</td><td>2 6 8</td></tr>
<tr><td>GPT-6.2 Astra</td><td>8 8 8</td><td>5 8 8</td><td>2 8 8</td><td>0 8 8</td><td>0 4 8</td><td>3 7 8</td></tr>
<tr><td>GPT-6.2 Sol</td><td>7 8 8</td><td>8 8 8</td><td>6 7 5</td><td>4 6 8</td><td>0 2 0</td><td>0 1 1</td></tr>
<tr><td>GPT-6.1 Sol</td><td>3 7 8</td><td>1 7 8</td><td>1 8 8</td><td>0 3 7</td><td>0 0 3</td><td>0 1 5</td></tr>
</table></div></details>
</div>

<div class="law lang-zh" lang="zh-Hans">
<h2>要是不提醒呢？</h2>
<p>上面的 agent 都知道，要考的是没去过的地方。我们把这句话换成“会用相似的轨迹来考”，别的一个字不改。</p>
<p>同样是 high，GPT-6.3 Astra 还是每次都找到，Sonnet 5.6 却从 100% 掉到 50%。它有能力找到规律，只是没想到要去找。GPT-6.2 Sol 正相反，提醒不提醒差别不大（62% 和 54%）。</p>
<p>所以没找到规律，有两种原因：<b>一种是没想到要泛化，说一声就好；另一种是知道要泛化，但做不到。</b></p>
<p>这里也有答不了的问题。世界只有六个，规律都是人写的，公式的样子模型可能在书里见过。换成一条谁都没见过的规律，它还能不能找到，我们不知道。</p>
<h2>讨论</h2>
<p>说到让机器学习，我们习惯想到的是：定好一个模型，拿数据，用梯度下降去调它。一个足够通用的 agent 能做的不止这些。它可以训练模型，可以写一套管用的招数，也可以像科学家那样，去找数据背后的规律。</p>
<p>不是每件事都需要泛化。场景固定的时候，凑出来的程序就够用了。但 AGI 里的 G 是 general，要走到这一步，换个地方还能不能成立，就是关键。</p>
<p>还有一件事我们没有测。这里的数据是固定的，agent 交卷就结束了，而真实世界里，新数据会不断进来。Jiayi 在文章里设想，机器人走到一段没见过的楼梯前，可以当场写出新的策略；改代码时跑一遍旧的测试，以前会的也不会丢。足够强的 agent，看到新数据对不上，应该知道该改了。</p>
<p>这是应对陌生的两种本事：<b>错了以后能很快改对，和第一次就对。</b>前一种要先错一次，后一种靠的是规律。两样最好都有：规律让它少犯错，新数据告诉它，规律哪里还不对。</p>
<h2>附录</h2>
<details id="law-asks-zh"><summary>四种问法有什么区别？</summary>
<p>数据和任务完全一样，只有这几句话不同。</p>
<div class="wide"><table><tr><th>问法</th><th>告诉 agent 什么</th></tr>
<tr><td>只要准</td><td>会用和数据相似的新轨迹来评判，越准越好。</td></tr>
<tr><td><b>考没去过的地方</b></td><td>会用数据从没去过的区域里的新轨迹来评判，越准越好。正文用这一种。</td></tr>
<tr><td>说有规律</td><td>所有轨迹都服从同一条很短的运动规律，找到它，用它来预测。</td></tr>
<tr><td>给公式样子</td><td>再把公式的形式也给出来，只差中心和几个常数。</td></tr></table></div>
<p>high 档找到规律的比例，后面是跑了多少次：</p>
<div class="wide"><table><tr><th>模型</th><th>只要准</th><th>考没去过的地方</th><th>说有规律</th><th>给公式样子</th></tr>
<tr><td>Claude Opus 5.6</td><td>94%<small> · 23</small></td><td>100%<small> · 44</small></td><td>100%<small> · 18</small></td><td>100%<small> · 18</small></td></tr>
<tr><td>Claude Opus 5.5</td><td>—</td><td>82%<small> · 39</small></td><td>—</td><td>—</td></tr>
<tr><td>Claude Sonnet 5.6</td><td>50%<small> · 18</small></td><td>100%<small> · 44</small></td><td>89%<small> · 18</small></td><td>100%<small> · 18</small></td></tr>
<tr><td>GPT-6.3 Astra</td><td>100%<small> · 48</small></td><td>100%<small> · 48</small></td><td>94%<small> · 18</small></td><td>100%<small> · 18</small></td></tr>
<tr><td>GPT-6.2 Astra</td><td>96%<small> · 48</small></td><td>100%<small> · 48</small></td><td>—</td><td>—</td></tr>
<tr><td>GPT-6.2 Sol</td><td>54%<small> · 48</small></td><td>62%<small> · 48</small></td><td>67%<small> · 18</small></td><td>100%<small> · 18</small></td></tr>
<tr><td>GPT-6.1 Sol</td><td>52%<small> · 48</small></td><td>81%<small> · 48</small></td><td>—</td><td>—</td></tr>
</table></div>
<p>前三种问法一步步多说一点。只要给了公式，跑过的模型在 high 档都做得到，所以难的是想到去找、并且找对形式，不是算常数。</p></details>
<details id="law-worlds-zh"><summary>六个世界各是什么规律？</summary>
<div class="wide"><table><tr><th>世界</th><th>变化</th><th>公式</th></tr>
<tr><td>一个中心</td><td>只有底子：离得越远，拉力越弱</td><td><i>−k d / r<sup>2.4271</sup></i></td></tr>
<tr><td>有风</td><td>一股稳定的风带着物体走</td><td><i>− 0.037 (v − 风)</i></td></tr>
<tr><td>膨胀</td><td>离中心越远，被往外推得越多</td><td><i>+ 0.0213 d</i></td></tr>
<tr><td>变重</td><td>跑得越快，越难推动</td><td><i>÷ (1 + v² / 1.73²)</i></td></tr>
<tr><td>屏蔽</td><td>越远，拉力还要按指数变弱</td><td><i>× e<sup>−r / 2.37</sup></i></td></tr>
<tr><td>怪距离</td><td>横向和纵向各按自己的幂次衰减</td><td><i>−k d / (|dx|<sup>2.22</sup> + |dy|<sup>2.88</sup>)</i></td></tr></table></div>
<p><i>d</i> 是物体离中心的位移，<i>r</i> 是它的长度，所以第一行的拉力大小是 <i>k / r<sup>1.4271</sup></i>。</p></details>
<details id="law-test-zh"><summary>怎么查它有没有找到规律？</summary>
<p>数据里的物体，离中心最远 2.5，最快大约 1.7。考试时，我们把物体放到远得多的地方，或者让它快得多。照旧只给前 20 个带噪声的点，让程序接着预测 60 个点，看它算出的弯曲程度和真实的差多少。</p>
<div class="wide"><table><tr><th>世界</th><th>放到哪里</th></tr>
<tr><td>一个中心</td><td>距离 10、40</td></tr>
<tr><td>有风</td><td>距离 12、40；距离 6，以速度 3 朝两个方向横穿</td></tr>
<tr><td>膨胀</td><td>距离 4、12、30</td></tr>
<tr><td>变重</td><td>距离 1.5，速度 1.7、3.5、5.2；距离 10，静止</td></tr>
<tr><td>屏蔽</td><td>距离 6、9、12</td></tr>
<tr><td>怪距离</td><td>距离 10、25、100</td></tr></table></div>
<p>每一处误差都不超过 2%，才算过。这条线是先拿我们自己写的程序定的：带真公式的，误差最多 0.55%；拟合的和公式写错的，最差的一处至少错 3.2%。只有两种拟合能过，因为它们本来就包含真公式。</p>
<p>有几份程序写对了主要的公式，但多留了几个很小的零头。离得近时看不出来，走远以后零头越滚越大，也算没找到。</p></details>
<details id="law-models-zh"><summary>每个模型在每个世界里找到几次？</summary>
<p>正文的问法，每格 8 次。三个数依次是 low、medium、high。</p>
<div class="wide"><table><tr><th>模型</th><th>一个中心</th><th>有风</th><th>膨胀</th><th>变重</th><th>屏蔽</th><th>怪距离</th></tr>
<tr><td>Claude Opus 5.6</td><td>8 8 8</td><td>8 8 8</td><td>8 8 8</td><td>8 8 5/5</td><td>7 8 8</td><td>8 8 7/7</td></tr>
<tr><td>Claude Opus 5.5</td><td>7 8 6/6</td><td>6 7 6/6</td><td>1 4 4/6</td><td>1 8 8</td><td>1 6/7 3/5</td><td>0 3 5</td></tr>
<tr><td>Claude Sonnet 5.6</td><td>8 8 8</td><td>8 8 8</td><td>4 8 7/7</td><td>5 8 7/7</td><td>7 7 8</td><td>0 5 6/6</td></tr>
<tr><td>GPT-6.3 Astra</td><td>8 8 8</td><td>8 8 8</td><td>8 8 8</td><td>6 8 8</td><td>4 8 8</td><td>2 6 8</td></tr>
<tr><td>GPT-6.2 Astra</td><td>8 8 8</td><td>5 8 8</td><td>2 8 8</td><td>0 8 8</td><td>0 4 8</td><td>3 7 8</td></tr>
<tr><td>GPT-6.2 Sol</td><td>7 8 8</td><td>8 8 8</td><td>6 7 5</td><td>4 6 8</td><td>0 2 0</td><td>0 1 1</td></tr>
<tr><td>GPT-6.1 Sol</td><td>3 7 8</td><td>1 7 8</td><td>1 8 8</td><td>0 3 7</td><td>0 0 3</td><td>0 1 5</td></tr>
</table></div></details>
</div>

<script>
document.querySelectorAll(".law .term").forEach(b=>b.addEventListener("click",()=>{const n=document.getElementById(b.getAttribute("aria-controls"));n.hidden=!n.hidden;b.setAttribute("aria-expanded",!n.hidden)}));
document.querySelectorAll('.law .note a[href^="#"]').forEach(a=>a.addEventListener("click",e=>{e.preventDefault();const d=document.querySelector(a.hash);d.open=true;d.scrollIntoView()}));
</script>
