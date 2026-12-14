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
      <span><svg class="brand__name" viewBox="0 -900 4859 1100" aria-hidden="true"><path d="M380 -213H159Q154 -213 154 -208V-163Q154 -132 171 -112Q188 -92 215 -92Q238 -92 254 -106Q271 -121 276 -144Q279 -154 289 -154L378 -150Q383 -150 386 -146Q390 -143 389 -137Q382 -67 338 -30Q294 8 215 8Q133 8 86 -36Q38 -79 38 -154V-357Q38 -430 86 -474Q133 -519 215 -519Q297 -519 344 -474Q392 -430 392 -357V-225Q392 -220 388 -216Q385 -213 380 -213ZM154 -348V-303Q154 -298 159 -298H272Q277 -298 277 -303V-348Q277 -380 260 -400Q243 -419 215 -419Q188 -419 171 -399Q154 -379 154 -348ZM723 -511H815Q820 -511 824 -508Q827 -504 827 -499V-19Q827 89 778 148Q729 206 603 206Q581 206 570 205Q558 204 558 192V115Q558 102 571 104Q628 105 658 90Q689 75 700 46Q711 17 711 -30V-41Q711 -44 709 -44Q707 -45 705 -42Q672 1 611 1Q544 1 509 -42Q474 -86 474 -161V-357Q474 -434 510 -476Q545 -519 611 -519Q672 -519 705 -476Q707 -473 709 -474Q711 -474 711 -477V-499Q711 -504 714 -508Q718 -511 723 -511ZM711 -169V-348Q711 -380 694 -400Q678 -419 651 -419Q624 -419 607 -399Q590 -379 590 -348V-169Q590 -138 607 -118Q624 -99 651 -99Q678 -99 694 -118Q711 -138 711 -169ZM901 -12V-97Q901 -105 905 -112L1077 -400Q1080 -406 1074 -406H917Q912 -406 908 -410Q905 -413 905 -418V-499Q905 -504 908 -508Q912 -511 917 -511H1206Q1211 -511 1214 -508Q1218 -504 1218 -499V-414Q1218 -406 1214 -399L1037 -111Q1034 -105 1040 -105H1211Q1216 -105 1220 -102Q1223 -98 1223 -93V-12Q1223 -7 1220 -4Q1216 0 1211 0H913Q908 0 904 -4Q901 -7 901 -12ZM1652 -352V-12Q1652 -7 1648 -4Q1645 0 1640 0H1548Q1543 0 1540 -4Q1536 -7 1536 -12V-31Q1536 -34 1534 -35Q1532 -36 1530 -33Q1495 8 1428 8Q1371 8 1328 -24Q1284 -57 1284 -143Q1284 -233 1336 -271Q1389 -309 1479 -309H1531Q1536 -309 1536 -314V-340Q1536 -376 1518 -398Q1500 -419 1473 -419Q1452 -419 1438 -406Q1424 -392 1421 -369Q1420 -357 1408 -357H1311Q1299 -357 1300 -369Q1305 -437 1354 -478Q1402 -519 1475 -519Q1554 -519 1603 -473Q1652 -427 1652 -352ZM1536 -160V-217Q1536 -222 1531 -222H1479Q1445 -222 1424 -204Q1403 -185 1403 -150Q1403 -119 1419 -104Q1435 -88 1460 -88Q1490 -88 1513 -107Q1536 -126 1536 -160ZM2322 -347V-12Q2322 -7 2318 -4Q2315 0 2310 0H2219Q2214 0 2210 -4Q2207 -7 2207 -12V-339Q2207 -377 2192 -398Q2177 -419 2151 -419Q2123 -419 2107 -398Q2091 -377 2091 -340V-12Q2091 -7 2088 -4Q2084 0 2079 0H1988Q1983 0 1980 -4Q1976 -7 1976 -12V-339Q1976 -377 1960 -398Q1945 -419 1920 -419Q1892 -419 1876 -398Q1860 -377 1860 -340V-12Q1860 -7 1856 -4Q1853 0 1848 0H1757Q1752 0 1748 -4Q1745 -7 1745 -12V-499Q1745 -504 1748 -508Q1752 -511 1757 -511H1848Q1853 -511 1856 -508Q1860 -504 1860 -499V-483Q1860 -480 1862 -479Q1864 -478 1866 -481Q1886 -501 1911 -510Q1936 -519 1960 -519Q2034 -519 2069 -456Q2072 -452 2078 -459Q2098 -491 2128 -505Q2159 -519 2190 -519Q2255 -519 2288 -474Q2322 -428 2322 -347ZM2410 -652Q2410 -683 2430 -703Q2450 -723 2481 -723Q2512 -723 2532 -703Q2551 -683 2551 -652Q2551 -621 2531 -601Q2511 -581 2481 -581Q2450 -581 2430 -601Q2410 -621 2410 -652ZM2424 -12V-499Q2424 -504 2428 -508Q2431 -511 2436 -511H2528Q2533 -511 2536 -508Q2540 -504 2540 -499V-12Q2540 -7 2536 -4Q2533 0 2528 0H2436Q2431 0 2428 -4Q2424 -7 2424 -12ZM2996 -352V-12Q2996 -7 2992 -4Q2989 0 2984 0H2892Q2887 0 2884 -4Q2880 -7 2880 -12V-343Q2880 -379 2865 -399Q2850 -419 2822 -419Q2793 -419 2777 -398Q2761 -377 2761 -340V-12Q2761 -7 2758 -4Q2754 0 2749 0H2657Q2652 0 2648 -4Q2645 -7 2645 -12V-499Q2645 -504 2648 -508Q2652 -511 2657 -511H2749Q2754 -511 2758 -508Q2761 -504 2761 -499V-479Q2761 -476 2764 -476Q2766 -475 2769 -479Q2803 -519 2864 -519Q2929 -519 2962 -476Q2996 -432 2996 -352ZM3082 187V115Q3082 110 3085 106Q3088 103 3092 103Q3125 102 3144 94Q3163 87 3174 66Q3186 44 3191 3L3190 -3L3064 -499V-503Q3064 -512 3075 -512H3173Q3185 -512 3186 -501L3247 -170Q3248 -167 3250 -167Q3252 -167 3253 -170L3312 -501Q3313 -512 3325 -512L3424 -510Q3438 -510 3435 -497L3301 28Q3282 99 3261 134Q3240 169 3202 184Q3164 199 3093 199H3088Q3086 199 3084 196Q3082 192 3082 187Z"/><path class="brand__tld" d="M3496 -69Q3496 -100 3516 -120Q3536 -140 3567 -140Q3598 -140 3618 -120Q3637 -100 3637 -69Q3637 -38 3617 -18Q3597 2 3567 2Q3536 2 3516 -18Q3496 -38 3496 -69ZM4079 -352V-12Q4079 -7 4076 -4Q4072 0 4067 0H3975Q3970 0 3966 -4Q3963 -7 3963 -12V-343Q3963 -379 3948 -399Q3933 -419 3905 -419Q3876 -419 3860 -398Q3844 -377 3844 -340V-12Q3844 -7 3840 -4Q3837 0 3832 0H3740Q3735 0 3732 -4Q3728 -7 3728 -12V-499Q3728 -504 3732 -508Q3735 -511 3740 -511H3832Q3837 -511 3840 -508Q3844 -504 3844 -499V-479Q3844 -476 3846 -476Q3849 -475 3852 -479Q3886 -519 3947 -519Q4012 -519 4046 -476Q4079 -432 4079 -352ZM4511 -213H4290Q4285 -213 4285 -208V-163Q4285 -132 4302 -112Q4319 -92 4346 -92Q4369 -92 4386 -106Q4402 -121 4407 -144Q4410 -154 4420 -154L4509 -150Q4514 -150 4518 -146Q4521 -143 4520 -137Q4513 -67 4469 -30Q4425 8 4346 8Q4264 8 4216 -36Q4169 -79 4169 -154V-357Q4169 -430 4216 -474Q4264 -519 4346 -519Q4428 -519 4476 -474Q4523 -430 4523 -357V-225Q4523 -220 4520 -216Q4516 -213 4511 -213ZM4285 -348V-303Q4285 -298 4290 -298H4403Q4408 -298 4408 -303V-348Q4408 -380 4391 -400Q4374 -419 4346 -419Q4319 -419 4302 -399Q4285 -379 4285 -348ZM4815 -429H4753Q4748 -429 4748 -424V-162Q4748 -127 4761 -114Q4774 -100 4800 -101H4807Q4812 -101 4816 -98Q4819 -94 4819 -89V-12Q4819 -7 4816 -4Q4812 0 4807 0H4773Q4705 0 4670 -25Q4636 -50 4636 -119V-424Q4636 -429 4631 -429H4596Q4591 -429 4588 -432Q4584 -436 4584 -441V-499Q4584 -504 4588 -508Q4591 -511 4596 -511H4631Q4636 -511 4636 -516V-626Q4636 -631 4640 -634Q4643 -638 4648 -638H4736Q4741 -638 4744 -634Q4748 -631 4748 -626V-516Q4748 -511 4753 -511H4815Q4820 -511 4824 -508Q4827 -504 4827 -499V-441Q4827 -436 4824 -432Q4820 -429 4815 -429Z"/></svg></span>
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
