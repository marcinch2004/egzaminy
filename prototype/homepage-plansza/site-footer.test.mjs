import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { relative } from "node:path";
import { applyFooter, listPages, renderFooter, SITE_ROOT } from "./site-footer.mjs";

const pages = listPages()
  .map((file) => ({ rel: relative(SITE_ROOT, file), html: readFileSync(file, "utf8") }))
  .filter((p) => p.html.includes("data-site-footer"));

describe("static site footer", () => {
  it("is present on the public pages", () => {
    const rels = pages.map((p) => p.rel);
    for (const must of ["index.html", "o-nas/index.html", "regulamin/index.html", "polityka-prywatnosci/index.html"]) {
      assert.ok(rels.includes(must), `${must} has no data-site-footer`);
    }
  });

  for (const { rel, html } of pages) {
    it(`${rel}: footer is up to date (run: node site-footer.mjs)`, () => {
      assert.equal(applyFooter(html, rel), html);
    });

    it(`${rel}: legal links work without JavaScript`, () => {
      const footer = html.match(/<footer class="foot"[\s\S]*?<\/footer>/)[0];
      assert.match(footer, /href="[./]*polityka-prywatnosci\/"/);
      assert.match(footer, /href="[./]*regulamin\/"/);
      assert.doesNotMatch(html, /site-footer\.js/);
    });
  }

  it("marks the current subpage", () => {
    assert.match(renderFooter("../", "regulamin/index.html"), /href="\.\.\/regulamin\/" aria-current="page"/);
    assert.doesNotMatch(renderFooter("", "index.html"), /aria-current/);
  });
});
