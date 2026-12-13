import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const links = (html, cls) => {
  const nav = html.match(new RegExp(`<nav class="${cls}"[^>]*>([\\s\\S]*?)</nav>`));
  return nav && nav[1].match(/<a [^\n]*<\/a>/g);
};

describe("header menu", () => {
  for (const page of ["index.html", "o-nas/index.html", "zakres-materialu/index.html", "diagnoza/index.html",
    "polityka-prywatnosci/index.html", "regulamin/index.html"]) {
    it(`${page}: the phone menu has the same links as the desktop nav`, () => {
      const html = read(page);
      assert.ok(links(html, "top__nav")?.length);
      assert.deepEqual(links(html, "top__menu-list"), links(html, "top__nav"));
    });
  }
});
