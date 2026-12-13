// Design tokens: styles.css (:root) and DESIGN.md say the same, and the stylesheets use the tokens.
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const css = (path) => read(path).replace(/\/\*[\s\S]*?\*\//g, "");

const sheets = ["styles.css", "home.css", "o-nas/styles.css", "zakres-materialu/styles.css", "diagnoza/styles.css"];
const pages = ["index.html", "o-nas/index.html", "zakres-materialu/index.html", "diagnoza/index.html",
  "regulamin/index.html", "polityka-prywatnosci/index.html"];
const scripts = ["main.js", "site-nav.js", "map-focus-autoplay.js", "site-footer.mjs"];

const root = css("styles.css").match(/:root \{([\s\S]*?)\n\}/)[1];
const tokens = Object.fromEntries([...root.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [name, value.trim()]));
const rules = (sheet) => (sheet === "styles.css" ? css(sheet).replace(root, "") : css(sheet));

const front = read("../../DESIGN.md").split("\n---")[0];
const block = (name) => front.match(new RegExp(`^${name}:\\n((?:  .*\\n?)+)`, "m"))[1];
const pairs = (text) => [...text.matchAll(/^  ([\w-]+): "([^"]+)"/gm)].map(([, name, value]) => [name, value]);

describe("DESIGN.md and :root agree", () => {
  it("base colours", () => {
    const doc = Object.fromEntries(pairs(block("colors")));
    const code = Object.fromEntries(Object.entries(tokens).filter(([, value]) => value.startsWith("#")));
    assert.deepEqual(code, doc);
  });

  it("spacing and corners", () => {
    for (const [name, value] of pairs(block("spacing"))) assert.equal(tokens[name], value, name);
    const corners = Object.fromEntries(pairs(block("rounded")));
    assert.equal(tokens.radius, corners.control);
    assert.equal(tokens["radius-focus"], corners.focus);
  });

  it("type sizes", () => {
    const type = block("typography");
    for (const [style, size] of Object.entries({ display: "display", headline: "headline", "headline-xl": "headline-xl",
      title: "title", subtitle: "subtitle", lead: "lead", body: "text", ui: "ui", button: "ui", label: "label", numeral: "numeral" })) {
      const doc = type.match(new RegExp(`^  ${style}:\\n(?:    .*\\n)*?    fontSize: "([^"]+)"`, "m"))[1];
      assert.equal(tokens[`fs-${size}`], doc, style);
    }
  });

  it("five fixed type sizes and eight spaces", () => {
    const px = (prefix) => [...new Set(Object.entries(tokens).filter(([name, value]) => name.startsWith(prefix) && !value.startsWith("clamp"))
      .map(([, value]) => parseFloat(value) * (value.endsWith("rem") ? 16 : 1)))].sort((a, b) => a - b);
    assert.deepEqual(px("fs-"), [14, 16, 18, 22, 28]);
    assert.deepEqual(px("space-"), [4, 8, 12, 16, 24, 32, 48, 64]);
  });

  it("every token is named in the document", () => {
    const doc = read("../../DESIGN.md");
    const missing = Object.keys(tokens).filter((name) => name !== "proto-ver" && !tokens[name].startsWith("#") && !doc.includes(`--${name}\``));
    assert.deepEqual(missing, []);
  });
});

describe("stylesheets use the tokens", () => {
  const all = sheets.map(rules).join("\n");
  const markup = [...pages, ...scripts].map(read).join("\n");

  it("no unused and no unknown variables", () => {
    const used = new Set([...(css("styles.css") + all + markup).matchAll(/var\(--([\w-]+)/g)].map(([, name]) => name));
    assert.deepEqual(Object.keys(tokens).filter((name) => !used.has(name)), [], "unused");
    const defined = new Set([...(css("styles.css") + all + markup).matchAll(/--([\w-]+)["']?\s*[:,]/g)].map(([, name]) => name));
    assert.deepEqual([...used].filter((name) => !defined.has(name)), [], "unknown");
  });

  for (const sheet of sheets) {
    it(`${sheet}: no colour, size, corner or edge that has a token`, () => {
      const text = rules(sheet);
      const todo = "#F0C4B6"; // .todo-fill, gone before launch
      assert.deepEqual([...text.matchAll(/#[0-9a-f]{3,8}\b/gi)].map(([hex]) => hex).filter((hex) => hex !== todo), []);
      const loose = [".625rem", "2.75rem"]; // version badge, numbers in the student's answers (DESIGN.md, Skala)
      const raw = [...text.matchAll(/(?:font-size: |font: (?:italic )?\d+ )([\d.]+rem)/g)].map(([, size]) => size);
      assert.deepEqual(raw.filter((size) => !loose.includes(size)), []);
      assert.doesNotMatch(text, /border-radius: [23]px/);
      assert.doesNotMatch(text, /border(-top|-right|-bottom|-left)?: (1|1\.5|2)px /);
      assert.doesNotMatch(text, /minmax\(0, 4fr\) minmax\(0, 8fr\)/);
    });
  }

  // Numbers that place something against a drawing or an optical edge, not a rhythm of the page.
  const placed = ["padding-left: 64px", "padding: var(--space-16) 0 0 64px", "padding-top: 6px", "margin: -6px 0 0 22px",
    "margin-bottom: 13px", "margin: -5px 0 0 -5px", "margin: 0 0 0 calc(26px + var(--space-12))"];
  for (const sheet of sheets) {
    it(`${sheet}: margins, paddings and gaps come from the spacing scale`, () => {
      const found = [...rules(sheet).matchAll(/(?<![\w-])(?:margin|padding|gap|row-gap|column-gap)(?:-[a-z]+)*:\s*[^;}]+/g)].map(([rule]) => rule.trim());
      const bad = found.filter((rule) => /\d(px|rem)\b/.test(rule.replace(/clamp\([^)]*\)/g, "")) && !placed.includes(rule));
      assert.deepEqual(bad, []);
    });
  }

  it("no class that is neither used nor described in DESIGN.md", () => {
    const words = new Set(markup.match(/[\w-]+/g));
    const classes = new Set([...all.replace(/\{[^{}]*\}/g, "{}").matchAll(/\.([a-z][\w-]*)/gi)].map(([, name]) => name));
    const doc = new Set(read("../../DESIGN.md").match(/[\w-]+/g));
    assert.deepEqual([...classes].filter((name) => !words.has(name) && !doc.has(name)), []);
  });
});
