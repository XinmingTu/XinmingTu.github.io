// Glyphs copied from Figure 1 (insight, effort, time, technology), as <symbol>s.
const GLYPHS = `
<symbol id="g-insight" viewBox="-20 -20 40 40" overflow="visible"><path d="M-10,9 L0,-11 L11,4 Z" class="s-coral" stroke-width="2" stroke-linejoin="round"/>
  <g class="f-coral"><circle cx="-10" cy="9" r="3.6"/><circle cx="0" cy="-11" r="3.6"/><circle cx="11" cy="4" r="3.6"/></g></symbol>
<symbol id="g-effort" viewBox="-20 -20 40 40" overflow="visible"><g class="f-ink">
    <circle cx="-10" cy="-10" r="3.2"/><circle cx="0" cy="-10" r="3.2"/><circle cx="10" cy="-10" r="3.2"/>
    <circle cx="-10" cy="0" r="3.2"/><circle cx="0" cy="0" r="3.2"/></g>
  <g class="s-faint" stroke-width="1.6">
    <circle cx="10" cy="0" r="2.6"/><circle cx="-10" cy="10" r="2.6"/><circle cx="0" cy="10" r="2.6"/><circle cx="10" cy="10" r="2.6"/></g></symbol>
<symbol id="g-time" viewBox="-20 -20 40 40" overflow="visible"><g class="s-ink" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M-9,-13 H9 M-9,13 H9"/>
    <path d="M-7,-13 C-7,-5 -1.5,-2.5 -1.5,0 C-1.5,2.5 -7,5 -7,13 M7,-13 C7,-5 1.5,-2.5 1.5,0 C1.5,2.5 7,5 7,13"/></g>
  <path d="M-5,12 C-4,8 -1,6.5 0,6.5 C1,6.5 4,8 5,12 Z" class="f-faint"/></symbol>
<symbol id="g-tech" viewBox="-20 -20 40 40" overflow="visible"><path d="M-14,0 C-8,-9 8,-9 14,0 C8,9 -8,9 -14,0 Z" class="s-tech" stroke-width="2.1" stroke-linejoin="round"/>
  <circle cx="0" cy="0" r="3.8" class="f-tech"/>
  <path d="M-11,11 L11,-11" stroke-width="5" stroke-linecap="round" style="stroke:var(--bg)"/>
  <path d="M-11,11 L11,-11" class="s-tech" stroke-width="2.1" stroke-linecap="round"/></symbol>`;

const NS = "http://www.w3.org/2000/svg";
function el(t, a, p) { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }
function txt(str, a, cls, p) { const e = el("text", a, p); if (cls) e.setAttribute("class", cls); e.textContent = str; return e; }
function glyph(id, x, y, size, p) { return el("use", { href: "#" + id, x: x - size / 2, y: y - size / 2, width: size, height: size }, p); }
const COL = { ink: "#1d2433", muted: "#6b7385", faint: "#a3a9b5", hair: "#dfe2e7", pale: "#f4f5f7", coral: "#d97757",
  peach: "#f4c7b2", tech: "#3f63a0", band: "#edf2f9", ground: "#f3f2ef", groundEdge: "#dcd9d3", groundText: "#9a958c", deep: "#eceae5",
  bg: "#ffffff", dotEdge: "#9aa0ab", discEdge: "#b8bdc6", deepDot: "#c3c8d1", infoRing: "#e3e5e9", mist: "#e9ebef",
  intelRing1: "#f6dccf", intelRing2: "#f1c6b2", near: "#fbfaf8" };
// dark mode: same roles, dark values (matching Figure 1's dark palette); follows html[data-theme] set by embed.js
const COL_LIGHT = Object.assign({}, COL), COL_DARK = {
  ink: "#e7e9ee", muted: "#9ea5b2", faint: "#5f6674", hair: "#363a44", pale: "#252830", coral: "#e48b6c", peach: "#f0b89f",
  tech: "#93b4e6", band: "#1f2a3b", ground: "#25272d", groundEdge: "#3a3d45", groundText: "#8a8f99", deep: "#202227",
  bg: "#1a1c21", dotEdge: "#6b7280", discEdge: "#4a4f5a", deepDot: "#3d414a", infoRing: "#30333b", mist: "#24262c",
  intelRing1: "#5a3a30", intelRing2: "#7a4a3a", near: "#1e2025" };
function applyTheme() {
  const root = document.documentElement;
  Object.assign(COL, root.getAttribute("data-theme") === "dark" ? COL_DARK : COL_LIGHT);
  const bg = getComputedStyle(root).getPropertyValue("--bg").trim();
  if (bg) COL.bg = bg;
}
applyTheme();
function arrowHead(x, y, ux, uy, len, half, fill, p) {
  const bx = x - ux * len, by = y - uy * len;
  return el("path", { d: `M${x},${y} L${bx - uy * half},${by + ux * half} L${bx + uy * half},${by - ux * half} Z`,
    fill, stroke: fill, "stroke-width": 2, "stroke-linejoin": "round" }, p);
}
// cubic arrow; returns a sampler f -> [x, y] for the drawn curve
function cubic(p0, c1, c2, p3) {
  return f => { const u = 1 - f; return [0, 1].map(i => u * u * u * p0[i] + 3 * u * u * f * c1[i] + 3 * u * f * f * c2[i] + f * f * f * p3[i]); };
}
function curveArrow(p0, c1, c2, p3, colour, w, p, dash) {
  const hx = p3[0] - c2[0], hy = p3[1] - c2[1], hl = Math.hypot(hx, hy), ux = hx / hl, uy = hy / hl, head = Math.max(12, w * 3.4);
  const e = [p3[0] - ux * head * 0.7, p3[1] - uy * head * 0.7];
  const a = { d: `M${p0} C${c1} ${c2} ${e}`, fill: "none", stroke: colour, "stroke-width": w, "stroke-linecap": "round" };
  if (dash) a["stroke-dasharray"] = dash;
  el("path", a, p);
  arrowHead(p3[0], p3[1], ux, uy, head, Math.max(6.5, w * 2), colour, p);
  return cubic(p0, c1, c2, p3);
}
const onCircle = (cx, cy, r, a) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
// small seeded random so layouts are stable
function rng(seed) { return () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }
