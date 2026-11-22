#!/usr/bin/env node
/* Exports every figure from figures.js as a standalone, editable SVG.
   Usage:  node build-svg.js         (from prototype/illustration-sketches/)
   Output: svg/c/*.svg, svg/c4/*.svg  (light)   and   *-navy.svg  (for the navy panel of the homepage)

   "Baked": every CSS class is turned into plain presentation attributes with concrete hex colours,
   so the files have no <style>, no CSS variables, no blend modes. They open as-is in Figma, Illustrator,
   Inkscape, and render the same in <img>. Hands are ink/paper stroke pairs (expand strokes if you need one
   outline path). Contour: 2.25 (C) / 2.8 (C4) in the 200-unit figure grid. */

const fs = require("fs");
const path = require("path");
const { defs } = require("./figures.js");
Object.assign(defs, require("./organic.js").defs);      // C1 and D1: hand-shaped Bézier characters

const THEMES = {
  light: { hair: "#16181D", f1: "#16181D", bg: "#FBFAF6", pc: "#2B3FD6", pt: "#B7BBE3" },
  navy:  { hair: "#F3F0E8", f1: "#F3F0E8", bg: "#111A3B", pc: "#4F63E6", pt: "#5C69AC" }
};
const WIDTHS = {
  c: { kw: 2.25, kwt: 1.7, hw: 1.7 }, c4: { kw: 2.8, kwt: 2.1, hw: 2 },
  c1: { kw: 2.25, kwt: 1.7, hw: 1.7 }, d1: { kw: 2.8, kwt: 2.1, hw: 2 }
};

const VB = {
  bust: "0 34 200 206", walker: "0 -16 200 356", pair: "0 -16 380 356", trio: "0 -16 400 356", face: "44 40 112 128",
  crowd: "0 0 500 300"
};

// [def id, family, file name, viewBox, Polish title]
const FILES = [
  ["c1", "c", "uczen-popiersie", VB.bust, "C · uczeń, popiersie"],
  ["c2", "c", "rodzic-popiersie", VB.bust, "C · rodzic, popiersie"],
  ["c3", "c", "uczennica-popiersie", VB.bust, "C · uczennica, popiersie"],
  ["w1", "c", "uczen-idzie", VB.walker, "C · uczeń idzie"],
  ["pair", "c", "rodzic-i-uczen", VB.pair, "C · rodzic i uczeń trzymają się za rękę"],
  ["trio", "c", "rodzic-uczen-kolega", VB.trio, "C · rodzic, uczeń i kolega"],
  ["e41", "c4", "uczen-zglasza-sie", VB.bust, "C4 · uczeń zgłasza się"],
  ["e42", "c4", "rodzic-telefon", VB.bust, "C4 · rodzic z telefonem"],
  ["av4", "c4", "awatar-z-tlem", VB.bust, "C4 · awatar z organicznym tłem"],
  ["x41", "c4", "mimika-skupienie", VB.face, "C4 · mimika: skupienie"],
  ["x42", "c4", "mimika-zdziwienie", VB.face, "C4 · mimika: zdziwienie"],
  ["x43", "c4", "mimika-radosc", VB.face, "C4 · mimika: radość"],
  ["x44", "c4", "mimika-niepewnosc", VB.face, "C4 · mimika: niepewność"],
  ["w4", "c4", "uczen-idzie", VB.walker, "C4 · uczeń idzie"],
  ["pair4", "c4", "rodzic-i-uczen", VB.pair, "C4 · rodzic i uczeń trzymają się za rękę"],
  ["trio4", "c4", "rodzic-uczen-kolega", VB.trio, "C4 · rodzic, uczeń i kolega"],
  ["c1-bust-uczen", "c1", "uczen-popiersie", VB.bust, "C1 · uczeń, popiersie"],
  ["c1-bust-rodzic", "c1", "rodzic-popiersie", VB.bust, "C1 · rodzic, popiersie"],
  ["c1-bust-uczennica", "c1", "uczennica-popiersie", VB.bust, "C1 · uczennica, popiersie"],
  ["c1-uczen-idzie", "c1", "uczen-idzie", VB.walker, "C1 · uczeń idzie"],
  ["c1-grupa-popiersia", "c1", "grupa-popiersia", VB.crowd, "C1 · grupa, popiersia"],
  ["c1-grupa-pelna", "c1", "grupa-pelna", VB.trio, "C1 · grupa, pełna postać"],
  ["d1-bust-zglasza-sie", "d1", "uczen-zglasza-sie", VB.bust, "D1 · uczeń zgłasza się"],
  ["d1-bust-telefon", "d1", "rodzic-telefon", VB.bust, "D1 · rodzic z telefonem"],
  ["d1-mimika-skupienie", "d1", "mimika-skupienie", VB.face, "D1 · mimika: skupienie"],
  ["d1-mimika-zdziwienie", "d1", "mimika-zdziwienie", VB.face, "D1 · mimika: zdziwienie"],
  ["d1-mimika-radosc", "d1", "mimika-radosc", VB.face, "D1 · mimika: radość"],
  ["d1-mimika-niepewnosc", "d1", "mimika-niepewnosc", VB.face, "D1 · mimika: niepewność"],
  ["d1-uczen-idzie", "d1", "uczen-idzie", VB.walker, "D1 · uczeń idzie"],
  ["d1-grupa-popiersia", "d1", "grupa-popiersia", VB.crowd, "D1 · grupa, popiersia"],
  ["d1-grupa-pelna", "d1", "grupa-pelna", VB.trio, "D1 · grupa, pełna postać"]
];

function attrsFor(classes, T, W) {
  const has = (c) => classes.includes(c);
  const a = {};
  if (has("key")) Object.assign(a, { fill: "none", stroke: T.hair, "stroke-width": has("thin") ? W.kwt : W.kw, "stroke-linecap": "round", "stroke-linejoin": "round" });
  if (has("bgfill") || has("bgf")) a.fill = T.bg;
  if (has("f1")) a.fill = T.f1;
  if (has("fillc")) a.fill = has("fc-cobalt") ? T.pc : T.pt;
  if (has("hl")) Object.assign(a, { fill: "none", stroke: T.bg, "stroke-width": W.hw, "stroke-linecap": "round", "stroke-linejoin": "round" });
  if (has("stitch")) Object.assign(a, { fill: "none", stroke: has("on-tint") ? T.pc : T.bg, "stroke-width": 1.7, "stroke-dasharray": "3.6 3.6", "stroke-linecap": "round" });
  if (has("stripe")) Object.assign(a, { fill: "none", stroke: T.pc, "stroke-linecap": "butt" });
  if (has("fk")) a.fill = T.pc;
  if (has("tongue")) a.fill = T.pt;
  if (has("ul")) Object.assign(a, { fill: "none", stroke: has("ul-out") ? T.hair : T.bg, "stroke-linecap": "round", "stroke-linejoin": "round" });
  if (has("rule")) Object.assign(a, { stroke: T.hair, "stroke-width": 1.5 });
  return a;
}

function bake(markup, theme, family) {
  const T = THEMES[theme], W = WIDTHS[family];
  // one pass: replace class="..." by attributes; an explicit stroke-width on the tag (hands, stripes) wins
  return markup.replace(/<(path|circle|line)\b([^>]*?)\sclass="([^"]*)"([^>]*?)(\/?)>/g, (m, tag, pre, cls, post, close) => {
    const a = attrsFor(cls.split(/\s+/), T, W);
    const own = (pre + post);
    if (/\sstroke-width=/.test(own)) delete a["stroke-width"];
    const attrs = Object.entries(a).map(([k, v]) => `${k}="${v}"`).join(" ");
    return `<${tag}${pre}${post} ${attrs}${close}>`;
  });
}

const outDir = path.join(__dirname, "svg");
fs.rmSync(outDir, { recursive: true, force: true });
let count = 0;
for (const [id, family, name, vb, title] of FILES) {
  if (!defs[id]) throw new Error("missing def " + id);
  const [, , w, h] = vb.split(" ").map(Number);
  for (const theme of ["light", "navy"]) {
    const body = bake(defs[id], theme, family);
    if (/class="/.test(body)) throw new Error("unbaked class in " + id);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${w}" height="${h}" role="img" aria-label="${title}">\n` +
      `<title>${title}</title>\n<g id="${family}-${name}">${body}</g>\n</svg>\n`;
    const dir = path.join(outDir, family);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, name + (theme === "navy" ? "-navy" : "") + ".svg"), svg);
    count++;
  }
}
console.log(`wrote ${count} SVG files to ${path.relative(process.cwd(), outDir) || "."}`);
