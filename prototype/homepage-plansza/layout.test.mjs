// The page layout from DESIGN.md (Layout → "Układ strony"): .opening → .part × n → .final.
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");

// Not here: polityka-prywatnosci/ and regulamin/ have their own document layout (DESIGN.md, "Dokument prawny");
// diagnoza/ waits for HP-4.
const pages = { "index.html": "home.css", "zakres-materialu/index.html": "zakres-materialu/styles.css", "o-nas/index.html": "o-nas/styles.css" };

// DESIGN.md, "The No Full Stop Rule": a heading never ends with a full stop.
describe("headings", () => {
  for (const page of ["index.html", "zakres-materialu/index.html", "o-nas/index.html", "diagnoza/index.html",
    "polityka-prywatnosci/index.html", "regulamin/index.html"]) {
    it(`${page}: no heading ends with a full stop`, () => {
      const bad = [...read(page).matchAll(/<(h[1-6]|dt)\b[^>]*>([\s\S]*?)<\/\1>/g)]
        .map(([, , body]) => body.replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").trim())
        .filter((text) => text.endsWith("."));
      assert.deepEqual(bad, []);
    });
  }
});

describe("page layout", () => {
  for (const [page, sheet] of Object.entries(pages)) {
    const html = read(page);
    const main = html.slice(html.indexOf("<main"), html.indexOf("</main>"));
    // sections of the page itself start at the left edge; nested ones are indented
    const sections = [...main.matchAll(/^<section class="([^"]*)"[^>]*>([\s\S]*?)^<\/section>/gm)]
      .map(([, cls, body]) => ({ cls: cls.split(" "), body }));
    const kind = ({ cls }) => ["opening", "part", "final"].find((k) => cls.includes(k));

    it(`${page}: one opening, then parts, then the cobalt closing`, () => {
      const kinds = sections.map(kind);
      assert.equal(kinds[0], "opening");
      assert.equal(kinds.at(-1), "final");
      assert.ok(kinds.length > 2 && kinds.slice(1, -1).every((k) => k === "part"), kinds.join(" "));
    });

    it(`${page}: every part has the part grid, one heading and no index column`, () => {
      for (const { cls, body } of sections.filter((s) => kind(s) === "part")) {
        assert.match(body, /part__grid/, cls.join(" "));
        assert.equal(body.match(/<h2 [^>]*class="h2 part__title"/g)?.length, 1, cls.join(" "));
      }
      assert.doesNotMatch(main, /class="(idx|[^"]*\b(ruled|split|split__head)\b)/);
      assert.equal(main.match(/<h1 /g)?.length, 1);
    });

    it(`${sheet}: the page stylesheet does not redefine the shared layout`, () => {
      assert.doesNotMatch(read(sheet), /^\s*\.(part|part__\w+|part__head--stick|opening|opening__split|final|photo)\s*\{/m);
    });
  }
});
