// Figure 4 (A, B, C) and Figure 5: the four states of the information a question needs,
// drawn on C1's loop. draw*(ai): ai = false is Figure 4, ai = true is "With AI" (Figure 5).

const W = 960;

// ---------- shared pieces ----------
function setup(svg, h) {
  svg.innerHTML = "";
  svg.setAttribute("viewBox", `0 0 ${W} ${h}`);
  const defs = el("defs", {}, svg); defs.innerHTML = GLYPHS;
  const gi = el("radialGradient", { id: "gi", cx: "35%", cy: "30%", r: "80%" }, defs);
  el("stop", { offset: 0, "stop-color": COL.peach }, gi); el("stop", { offset: 1, "stop-color": COL.coral }, gi);
  const blur = el("filter", { id: "mist", x: "-60%", y: "-60%", width: "220%", height: "220%" }, defs);
  el("feGaussianBlur", { stdDeviation: 16 }, blur);
  return defs;
}
// information disc with a few dots; insight links some of them (more with AI)
function infoDisc(p, cx, cy, r, ai, rings = [14, 28]) {
  rings.forEach(d => el("circle", { cx, cy, r: r + d, fill: "none", stroke: COL.infoRing, "stroke-width": 1.2 }, p));
  el("circle", { cx, cy, r, fill: COL.pale, stroke: COL.discEdge, "stroke-width": 1.25 }, p);
  const pts = [[-0.5, -0.45], [-0.12, -0.62], [-0.3, -0.05], [0.3, -0.42], [0.55, -0.05], [0.22, 0.18],
               [-0.6, 0.3], [-0.2, 0.5], [0.15, 0.62], [0.5, 0.42], [0.62, -0.38], [-0.05, 0.2]].map(([x, y]) => [cx + x * r, cy + y * r]);
  const links = ai ? [[0, 1], [1, 2], [2, 0], [3, 4], [4, 5], [5, 3], [5, 11], [11, 2], [6, 7], [7, 8], [8, 9], [9, 5]] : [[0, 1], [1, 2], [2, 0]];
  const linked = new Set(links.flat());
  links.forEach(([a, b]) => el("line", { x1: pts[a][0], y1: pts[a][1], x2: pts[b][0], y2: pts[b][1], stroke: COL.coral, "stroke-width": 1.6 }, p));
  pts.forEach((q, i) => el("circle", { cx: q[0], cy: q[1], r: linked.has(i) ? 3.4 : 2.8, fill: linked.has(i) ? COL.coral : COL.ink, opacity: linked.has(i) ? 1 : 0.55 }, p));
}
function intelDisc(p, cx, cy, r, rings = [14, 28]) {
  rings.forEach((d, i) => el("circle", { cx, cy, r: r + d, fill: "none", stroke: i ? COL.intelRing2 : COL.intelRing1, "stroke-width": 1.2 }, p));
  el("circle", { cx, cy, r, fill: "url(#gi)" }, p);
  const fs = Math.min(19, r * 0.39);
  txt("intelligence", { x: cx, y: cy + fs * 0.32, "text-anchor": "middle", fill: "#fff", "font-size": fs }, "serif", p);
}
// glyph + category + plain words; anchor at the glyph's left edge
function stateLabel(p, x, y, glyphId, cat, cls, words) {
  glyph(glyphId, x + 10, y + 7, 20, p);
  txt(cat, { x: x + 28, y: y + 3 }, "cap " + cls, p);
  txt(words, { x: x + 28, y: y + 21 }, "plain", p);
}
const verb = (p, s, x, y, anchor = "middle") => txt(s, { x, y, "text-anchor": anchor }, "cap", p);
// lowest y the curve reaches at each x (for "what the gather arc scoops up")
function envelope(sampler) {
  const m = new Map();
  for (let i = 0; i <= 800; i++) { const [x, y] = sampler(i / 800), k = Math.round(x); m.set(k, Math.max(m.get(k) ?? -1e9, y)); }
  return x => { let best = -1e9; for (let d = -2; d <= 2; d++) best = Math.max(best, m.get(Math.round(x) + d) ?? -1e9); return best; };
}
function dot(p, x, y, kind) {
  const k = {
    got:   { r: 3.6, fill: COL.ink },                                                 // gathered
    could: { r: 3.2, fill: COL.bg, stroke: COL.dotEdge, sw: 1.4 },                      // could get, haven't
    deep:  { r: 3.0, fill: "none", stroke: COL.deepDot, sw: 1.3 },                       // beyond technology
    newly: { r: 3.2, fill: COL.bg, stroke: COL.tech, sw: 1.4 },                        // newly reachable (AI)
    newgot:{ r: 3.6, fill: COL.tech },                                                 // newly reachable and gathered
  }[kind];
  return el("circle", { cx: x, cy: y, r: k.r, fill: k.fill, stroke: k.stroke || "none", "stroke-width": k.sw || 0 }, p);
}

// ---------- 4A: the world as a cross-section ----------
function draw4A(svg, ai) {
  const H = 520; const defs = setup(svg, H);
  const L = 330, R = 630, cy = 146, r = 46, rings = [14, 28];
  const top = 306, edge0 = 392, edge = ai ? 448 : edge0, bottom = 500, mistX = 720;

  // ground: top layer and deep layer
  const gg = el("linearGradient", { id: "gfade", x1: 0, x2: W, y1: 0, y2: 0, gradientUnits: "userSpaceOnUse" }, defs);
  [[0, 1], [mistX / W - 0.04, 1], [(mistX + 140) / W, 0]].forEach(([o, a]) => el("stop", { offset: o, "stop-color": COL.bg, "stop-opacity": 1 - a }, gg));
  el("rect", { x: 0, y: top, width: W, height: edge - top, fill: COL.ground }, svg);
  el("rect", { x: 0, y: edge, width: W, height: bottom - edge, fill: COL.deep }, svg);
  if (ai) el("rect", { x: 0, y: edge0, width: W, height: edge - edge0, fill: COL.band }, svg);   // ground newly in reach
  el("line", { x1: 0, x2: W, y1: top, y2: top, stroke: COL.groundEdge, "stroke-width": 1.2 }, svg);

  // the gather arc (drawn later, but its shape decides which dots it scoops up)
  const rr = r + rings[1] + 10;
  const p0 = onCircle(R, cy, rr, 1.25), p3 = onCircle(L, cy, rr, Math.PI - 1.25);
  const dip = ai ? edge - 14 : 372, spread = ai ? 120 : 40;
  const cyc = (dip - 0.25 * p0[1]) / 0.75;
  const c1 = [R + spread, cyc], c2 = [L - spread, cyc];
  const env = envelope(cubic(p0, c1, c2, p3));

  // dots
  for (let x = 252; x <= 700; x += 24) {
    [top + 20, top + 44, top + 68].forEach(y => dot(svg, x, y, env(x) > y + 8 ? "got" : "could"));
    [edge0 + 20, edge0 + 44, edge0 + 68, edge0 + 92].forEach(y => {
      if (y > bottom - 8) return;
      if (y < edge) dot(svg, x, y, env(x) > y + 8 ? "newgot" : "newly");
      else if (!(x > mistX - 168 && x < mistX - 8 && Math.abs(y - edge) < 14)) dot(svg, x, y, "deep");   // keep the label clear
    });
  }
  // mist: the ground fades out, and a soft haze sits over it
  el("rect", { x: 0, y: top - 2, width: W, height: bottom - top + 4, fill: "url(#gfade)" }, svg);
  el("ellipse", { cx: 868, cy: 414, rx: 140, ry: 112, fill: COL.mist, filter: "url(#mist)" }, svg);

  // edge of technology
  if (ai) el("line", { x1: 40, x2: mistX - 10, y1: edge0, y2: edge0, stroke: COL.tech, "stroke-width": 1, "stroke-dasharray": "3 5", opacity: 0.4 }, svg);
  el("line", { x1: 40, x2: mistX - 160, y1: edge, y2: edge, stroke: COL.tech, "stroke-width": 1.8, "stroke-dasharray": "7 6" }, svg);
  el("line", { x1: mistX - 18, x2: mistX + 20, y1: edge, y2: edge, stroke: COL.tech, "stroke-width": 1.8, "stroke-dasharray": "7 6", opacity: 0.5 }, svg);
  txt("edge of technology", { x: mistX - 88, y: edge + 4, "text-anchor": "middle" }, "cap tech", svg);

  // loop
  infoDisc(svg, L, cy, r, ai, rings); intelDisc(svg, R, cy, r, rings);
  txt("information", { x: L - r - rings[1] - 16, y: cy + 7, "text-anchor": "end", fill: COL.ink, "font-size": 21 }, "serif", svg);
  const q0 = onCircle(L, cy, rr, -0.9), q3 = onCircle(R, cy, rr, -Math.PI + 0.9);
  const learn = curveArrow(q0, [L + 60, cy - rr - 40], [R - 60, cy - rr - 40], q3, COL.ink, 3.5, svg);
  verb(svg, "learn", 480, learn(0.5)[1] - 14);
  curveArrow(p0, c1, c2, p3, COL.coral, ai ? 6 : 3.5, svg);
  verb(svg, "gather", 480, top - 14);
  txt("world", { x: 40, y: top - 12, fill: COL.groundText, "font-size": 20 }, "serif", svg);

  // the four states
  stateLabel(svg, 60, cy + 54, "g-insight", "insight", "ins", "have it, not understood");
  stateLabel(svg, 40, top + 22, "g-effort", "effort", "effort", "can get, haven't");
  stateLabel(svg, 40, edge + 22, "g-tech", "technology", "tech", "can't get yet");
  stateLabel(svg, 800, ai ? top + 82 : top + 64, "g-time", "time", "time", "hasn't happened");

  if (ai) {   // ways around what hasn't happened: stop at the mist
    // early signal: from the deep layer, up to just under the time label
    curveArrow([706, edge + 40], [744, edge + 40], [770, edge + 30], [784, edge + 4], COL.tech, 2, svg, "5 5");
    txt("early signal", { x: 800, y: edge + 44 }, "cap tech", svg);
    // prediction: from intelligence, down to just above the time label
    curveArrow([R + r + rings[1] + 8, cy + 4], [770, cy + 4], [812, cy + 60], [812, top + 54], COL.coral, 2, svg, "5 5");
    txt("prediction", { x: 826, y: cy + 104 }, "cap ins", svg);
  }
  return H;
}

// ---------- 4B: nested bands spreading out from us ----------
function draw4B(svg, ai) {
  const H = 560; const defs = setup(svg, H);
  const cx = 480, cy = 300, L = 410, R = 560, r = 40, dy = 22;
  const zones = [   // rx, ry of the outer boundary of each band
    { rx: 172, ry: 112 },                 // us
    { rx: 262, ry: 168 },                 // can get
    { rx: 352, ry: 222 },                 // can't get yet
    { rx: 452, ry: 272 },                 // hasn't happened (mist)
  ];
  const techR = ai ? { rx: 312, ry: 198 } : zones[1];
  // mist band: a soft radial fade
  const rg = el("radialGradient", { id: "mistg", cx: "50%", cy: "50%", r: "50%" }, defs);
  [[0.74, COL.mist, 1], [1, COL.mist, 0]].forEach(([o, c, a]) => el("stop", { offset: o, "stop-color": c, "stop-opacity": a }, rg));
  el("ellipse", { cx, cy, rx: zones[3].rx, ry: zones[3].ry, fill: "url(#mistg)" }, svg);
  el("ellipse", { cx, cy, rx: zones[2].rx, ry: zones[2].ry, fill: COL.deep }, svg);
  if (ai) el("ellipse", { cx, cy, rx: techR.rx, ry: techR.ry, fill: COL.band }, svg);
  el("ellipse", { cx, cy, rx: zones[1].rx, ry: zones[1].ry, fill: COL.ground }, svg);
  el("ellipse", { cx, cy, rx: zones[0].rx, ry: zones[0].ry, fill: COL.bg, stroke: COL.groundEdge, "stroke-width": 1.2 }, svg);

  // gather arc shape first
  const rr = r + 12, dcy = cy + dy;
  const p0 = onCircle(R, dcy, rr, 1.1), p3 = onCircle(L, dcy, rr, Math.PI - 1.1);
  const dip = ai ? cy + techR.ry - 12 : cy + zones[1].ry - 26, spread = ai ? 110 : 60;
  const cyc = (dip - 0.25 * p0[1]) / 0.75, c1 = [R + spread, cyc], c2 = [L - spread, cyc];
  const env = envelope(cubic(p0, c1, c2, p3));
  const inside = (x, y, z, pad = 0) => ((x - cx) / (z.rx - pad)) ** 2 + ((y - cy) / (z.ry - pad)) ** 2 < 1;
  // dots on a grid, kept to the bands
  for (let x = cx - 336; x <= cx + 336; x += 28) for (let y = cy - 210; y <= cy + 210; y += 28) {
    if (inside(x, y, zones[0], -10) || !inside(x, y, zones[2], 8)) continue;
    if (Math.abs(x - cx) < 150 && y < cy - 100) continue;            // label column
    const scooped = y > cy && env(x) > y + 8;
    if (inside(x, y, zones[1], 6)) dot(svg, x, y, scooped ? "got" : "could");
    else if (ai && inside(x, y, techR, 6)) dot(svg, x, y, scooped ? "newgot" : "newly");
    else if (!inside(x, y, techR, -6)) dot(svg, x, y, "deep");
  }
  if (ai) el("ellipse", { cx, cy, rx: zones[1].rx, ry: zones[1].ry, fill: "none", stroke: COL.tech, "stroke-width": 1, "stroke-dasharray": "3 5", opacity: 0.45 }, svg);
  el("ellipse", { cx, cy, rx: techR.rx, ry: techR.ry, fill: "none", stroke: COL.tech, "stroke-width": 1.8, "stroke-dasharray": "7 6" }, svg);

  infoDisc(svg, L, dcy, r, ai, []); intelDisc(svg, R, dcy, r, []);
  txt("information", { x: L - r - 10, y: dcy + 6, "text-anchor": "end", fill: COL.ink, "font-size": 18 }, "serif", svg);
  const q0 = onCircle(L, dcy, rr, -0.55), q3 = onCircle(R, dcy, rr, -Math.PI + 0.55);
  const lrn = curveArrow(q0, [L + 40, dcy - 62], [R - 40, dcy - 62], q3, COL.ink, 3.2, svg);
  verb(svg, "learn", cx, lrn(0.5)[1] - 12);
  curveArrow(p0, c1, c2, p3, COL.coral, ai ? 5.5 : 3.2, svg);
  verb(svg, "gather", cx, dcy + 64);

  // labels: one per band, up the top of each band
  const lab = (z0, z1, g, cat, cls, words) => {
    const yy = cy - (z0.ry + z1.ry) / 2;
    glyph(g, cx - 4 - 64, yy - 4, 18, svg);
    txt(cat, { x: cx - 50, y: yy - 8 }, "cap " + cls, svg);
    txt(words, { x: cx - 50, y: yy + 9 }, "plain", svg);
  };
  // band labels sit to the left of centre so the top dots stay visible either side
  { const yy = cy - zones[0].ry + 30;
    glyph("g-insight", cx - 68, yy - 4, 18, svg);
    txt("insight", { x: cx - 50, y: yy - 8 }, "cap ins", svg);
    txt("have it, not understood", { x: cx - 50, y: yy + 9 }, "plain", svg); }
  lab(zones[0], zones[1], "g-effort", "effort", "effort", "can get, haven't");
  lab(zones[1], zones[2], "g-tech", "technology", "tech", "can't get yet");
  lab(zones[2], zones[3], "g-time", "time", "time", "hasn't happened");
  txt("world", { x: cx + zones[2].rx + 6, y: cy + zones[2].ry - 6, fill: COL.groundText, "font-size": 19 }, "serif", svg);

  if (ai) {
    curveArrow([cx + 250, cy + 150], [cx + 300, cy + 170], [cx + 360, cy + 150], [cx + 372, cy + 118], COL.tech, 2, svg, "5 5");
    txt("early signal", { x: cx + 384, y: cy + 108 }, "cap tech", svg);
    curveArrow([R + r + 6, dcy - 14], [R + 160, cy - 40], [cx + 330, cy - 120], [cx + 352, cy - 150], COL.coral, 2, svg, "5 5");
    txt("prediction", { x: cx + 364, y: cy - 156 }, "cap ins", svg);
  }
  return H;
}
function stateLabelInline(p, cx, y, g, cat, cls, words) {
  // small centred two-line label (used inside the inner zone)
  glyph(g, cx - 82, y - 4, 16, p);
  txt(cat, { x: cx - 70, y: y }, "cap " + cls, p);
  txt(words, { x: cx - 70 + 52, y: y }, "plain", p).setAttribute("font-size", 12);
}

// ---------- 4C: a field of view from information out into the world ----------
// Near is bright and in reach; the dashed line is how far our instruments see; past it, things are dim;
// at the far end the field fades into what hasn't happened yet.
function draw4C(svg, ai) {
  const H = 520; const defs = setup(svg, H);
  const L = 128, oy = 330, iy = 118, r = 46;               // information (bottom left), intelligence (above it)
  const ox = L + r + 4;                                   // apex of the field
  const slope = 0.27, half = x => (x - ox) * slope;
  const z = { near: 300, edge0: 560, edge: ai ? 680 : 560, mist: 790, end: 950 };
  const wedge = (x0, x1) => `M${x0},${oy - half(x0)} L${x1},${oy - half(x1)} L${x1},${oy + half(x1)} L${x0},${oy + half(x0)} Z`;
  const mg = el("linearGradient", { id: "fmist", x1: z.mist - 40, x2: z.end, y1: 0, y2: 0, gradientUnits: "userSpaceOnUse" }, defs);
  el("stop", { offset: 0, "stop-color": COL.deep }, mg); el("stop", { offset: 0.35, "stop-color": COL.mist }, mg);
  el("stop", { offset: 1, "stop-color": COL.mist, "stop-opacity": 0 }, mg);
  el("path", { d: wedge(ox, z.near), fill: COL.near }, svg);
  el("path", { d: wedge(z.near, z.edge0), fill: COL.ground }, svg);
  if (ai) el("path", { d: wedge(z.edge0, z.edge), fill: COL.band }, svg);
  el("path", { d: wedge(z.edge, z.mist - 40), fill: COL.deep }, svg);
  el("path", { d: wedge(z.mist - 40, z.end), fill: "url(#fmist)" }, svg);
  [-1, 1].forEach(sg => el("line", { x1: ox, y1: oy, x2: z.mist, y2: oy + sg * half(z.mist), stroke: COL.groundEdge, "stroke-width": 1.2 }, svg));

  // gather: from intelligence out over the near field and back into information
  const far = ai ? z.edge - 30 : z.edge0 - 70;
  const p0 = onCircle(L, iy, r + 12, -0.15), p3 = onCircle(L, oy, r + 12, 0.35);
  const samp = curveArrow(p0, [far + 40, iy - 30], [far + 60, oy + half(far) + 40], p3, COL.coral, ai ? 5.5 : 3.4, svg);
  const loop = []; for (let i = 0; i <= 400; i++) loop.push(samp(i / 400));
  const inLoop = (x, y) => { let c = false; for (let i = 0, j = loop.length - 1; i < loop.length; j = i++) {
      const [xi, yi] = loop[i], [xj, yj] = loop[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
  for (let x = z.near + 14; x < z.mist - 44; x += 26) for (let y = oy - 200; y <= oy + 200; y += 26) {
    if (Math.abs(y - oy) > half(x) - 10) continue;
    if (Math.abs(x - z.edge) < 10) continue;
    if (x < z.edge0) dot(svg, x, y, inLoop(x, y) ? "got" : "could");
    else if (x < z.edge) dot(svg, x, y, inLoop(x, y) ? "newgot" : "newly");
    else dot(svg, x, y, "deep");
  }
  // edge of technology
  if (ai) el("line", { x1: z.edge0, x2: z.edge0, y1: oy - half(z.edge0), y2: oy + half(z.edge0), stroke: COL.tech, "stroke-dasharray": "3 5", opacity: 0.45 }, svg);
  el("line", { x1: z.edge, x2: z.edge, y1: oy - half(z.edge) - 8, y2: oy + half(z.edge) + 8, stroke: COL.tech, "stroke-width": 1.8, "stroke-dasharray": "7 6" }, svg);
  txt("edge of technology", { x: z.edge, y: oy + half(z.edge) + 26, "text-anchor": "middle" }, "cap tech", svg);

  infoDisc(svg, L, oy, r, ai, []); intelDisc(svg, L, iy, r, []);
  txt("information", { x: L, y: oy + r + 28, "text-anchor": "middle", fill: COL.ink, "font-size": 19 }, "serif", svg);
  const lrn = curveArrow(onCircle(L, oy, r + 10, -2.3), [L - 70, oy - 60], [L - 70, iy + 60], onCircle(L, iy, r + 10, 2.3), COL.ink, 3.2, svg);
  verb(svg, "learn", L - 72, (oy + iy) / 2 + 4, "end");
  verb(svg, "gather", (ox + far) / 2 + 40, iy - 26);

  // state labels above the field, one per zone
  stateLabel(svg, 24, oy + r + 56, "g-insight", "insight", "ins", "have it, not understood");
  stateLabel(svg, 330, oy + half(480) + 34, "g-effort", "effort", "effort", "can get, haven't");
  stateLabel(svg, z.edge + 16, 150, "g-tech", "technology", "tech", "can't get yet");
  stateLabel(svg, 800, 400, "g-time", "time", "time", "hasn't happened");
  if (ai) {
    curveArrow([z.mist - 60, oy + 40], [z.mist - 20, oy + 40], [z.mist, oy + 30], [z.mist + 16, oy + 6], COL.tech, 2, svg, "5 5");
    txt("early signal", { x: z.mist - 60, y: oy + 66 }, "cap tech", svg);
    curveArrow(onCircle(L, iy, r + 10, -0.6), [400, iy - 80], [z.mist - 60, iy - 20], [z.mist + 10, oy - 60], COL.coral, 2, svg, "5 5");
    txt("prediction", { x: z.mist - 70, y: iy + 6 }, "cap ins", svg);
  }
  return H;
}
