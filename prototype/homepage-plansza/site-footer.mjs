/**
 * Shared site footer — one source, written as static HTML into every page.
 *
 * Pages mark the footer with <footer class="foot" data-site-footer data-root="../">.
 * data-root: "" on the homepage (section anchors stay on-page, brand → #top),
 * "../" one level down, "../../" two levels down.
 *
 *   node site-footer.mjs          rewrite the footer in every page
 *   node site-footer.mjs --check  exit 1 if any page is out of date (used by the test)
 *
 * The footer needs no JavaScript at runtime: legal links work with scripts off.
 */
import { readFileSync, writeFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

export const SECTIONS = [
  { href: "#jak-to-dziala", label: "Jak to działa?" },
  { href: "#wynik", label: "Wynik diagnozy" },
  { href: "#mapa", label: "Mapa umiejętności" },
  { href: "#rodzic-uczen", label: "Dla rodzica i ucznia" },
  { href: "#free-premium", label: "Bezpłatnie i pełny dostęp" },
  { href: "#dlaczego", label: "Dlaczego egzaminy.net?" },
  { href: "#pytania", label: "Najczęstsze pytania" }
];

export const META = [
  { path: "zakres-materialu/", label: "Zakres materiału" },
  { path: "o-nas/", label: "O nas" },
  { path: "polityka-prywatnosci/", label: "Polityka prywatności" },
  { path: "regulamin/", label: "Regulamin" }
];

const FOOTER_RE = /<footer class="foot" data-site-footer(?: data-root="([^"]*)")?>[\s\S]*?<\/footer>/;
const SCRIPT_RE = /\n?<script src="(?:\.\.\/)*site-footer\.js"><\/script>/;

/** Which META entry a page belongs to, from its path relative to the site root. */
export function currentMeta(pagePath) {
  const p = pagePath.split(sep).join("/");
  return META.find((item) => p.startsWith(item.path))?.path ?? null;
}

export function renderFooter(root, pagePath = "index.html") {
  const isHome = root === "";
  const brandHref = isHome ? "#top" : root;
  const brandLabel = isHome ? "egzaminy.net — do góry strony" : "egzaminy.net — strona główna";
  const current = currentMeta(pagePath);
  const rootAttr = isHome ? "" : ` data-root="${root}"`;

  const sections = SECTIONS.map((s) => `      <a href="${root}${s.href}">${s.label}</a>`).join("\n");
  const meta = META.map((m) => {
    const cur = m.path === current ? ' aria-current="page"' : "";
    return `      <a href="${root}${m.path}"${cur}>${m.label}</a>`;
  }).join("\n");

  return `<footer class="foot" data-site-footer${rootAttr}>
  <div class="wrap grid">
    <a class="brand" href="${brandHref}" aria-label="${brandLabel}">
      <svg class="brand__mark" viewBox="0 0 28 28" aria-hidden="true">
        <path d="M14 3 A11 11 0 1 1 3 14" fill="none" stroke="currentColor" stroke-width="2.4"/>
        <circle cx="14" cy="14" r="3.6" fill="var(--cobalt)"/>
      </svg>
      <span>egzaminy<span class="brand__tld">.net</span></span>
    </a>
    <nav class="foot__nav" aria-label="Sekcje strony — stopka">
${sections}
    </nav>
    <nav class="foot__meta" aria-label="Podstrony i dokumenty">
${meta}
    </nav>
  </div>
</footer>`;
}

/** Returns the page HTML with an up-to-date footer, or null if the page has none. */
export function applyFooter(html, pagePath) {
  const m = html.match(FOOTER_RE);
  if (!m) return null;
  return html.replace(FOOTER_RE, renderFooter(m[1] ?? "", pagePath)).replace(SCRIPT_RE, "");
}

export const SITE_ROOT = fileURLToPath(new URL(".", import.meta.url));

export function listPages(dir = SITE_ROOT) {
  const out = [];
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name.startsWith(".")) continue;
    const full = join(dir, name);
    if (statSync(full).isDirectory()) out.push(...listPages(full));
    else if (name.endsWith(".html")) out.push(full);
  }
  return out;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const check = process.argv.includes("--check");
  const stale = [];
  for (const file of listPages()) {
    const rel = relative(SITE_ROOT, file);
    const html = readFileSync(file, "utf8");
    const next = applyFooter(html, rel);
    if (next === null || next === html) continue;
    if (check) stale.push(rel);
    else { writeFileSync(file, next); console.log(`footer → ${rel}`); }
  }
  if (check && stale.length) {
    console.error(`Footer out of date in:\n  ${stale.join("\n  ")}\nRun: node site-footer.mjs`);
    process.exit(1);
  }
}
