/**
 * Shared site footer for the illustrated homepage prototype.
 * Mark a host with data-site-footer and optional data-root ("" | "../" | "../../").
 * Homepage: omit data-root (section anchors stay on-page; brand → #top).
 */
(() => {
  "use strict";

  const SECTIONS = [
    { href: "#jak-to-dziala", label: "Jak to działa?" },
    { href: "#mapa", label: "Mapa umiejętności" },
    { href: "#rodzic-uczen", label: "Dla rodzica i ucznia" },
    { href: "#free-premium", label: "Free i Premium" },
    { href: "#dlaczego", label: "Dlaczego egzaminy.net?" },
    { href: "#pytania", label: "Najczęstsze pytania" }
  ];

  const META = [
    { path: "zakres-materialu/", label: "Zakres materiału", match: /\/zakres-materialu(\/|$)/ },
    { path: "o-nas/", label: "O nas", match: /\/o-nas(\/|$)/ },
    { path: "polityka-prywatnosci/", label: "Polityka prywatności", match: /\/polityka-prywatnosci(\/|$)/ },
    { path: "regulamin/", label: "Regulamin", match: /\/regulamin(\/|$)/ }
  ];

  const BRAND_SVG = `<svg class="brand__mark" viewBox="0 0 28 28" aria-hidden="true">
        <path d="M14 3 A11 11 0 1 1 3 14" fill="none" stroke="currentColor" stroke-width="2.4"/>
        <circle cx="14" cy="14" r="3.6" fill="var(--cobalt)"/>
      </svg>
      <span>egzaminy<span class="brand__tld">.net</span></span>`;

  function normalizeRoot(raw) {
    if (raw == null || raw === "") return "";
    return raw.endsWith("/") ? raw : `${raw}/`;
  }

  function currentMetaKey(pathname) {
    const hit = META.find((item) => item.match.test(pathname));
    return hit ? hit.path : null;
  }

  function renderFooter(root) {
    const isHome = root === "";
    const brandHref = isHome ? "#top" : root;
    const brandLabel = isHome
      ? "egzaminy.net — do góry strony"
      : "egzaminy.net — strona główna";
    // root is "" | "../" | "../../" — keep the slash so "../" + "#mapa" → "../#mapa".
    const current = currentMetaKey(window.location.pathname);

    const sectionLinks = SECTIONS.map(
      (item) => `<a href="${root}${item.href}">${item.label}</a>`
    ).join("\n      ");

    const metaLinks = META.map((item) => {
      const currentAttr = item.path === current ? ' aria-current="page"' : "";
      return `<a href="${root}${item.path}"${currentAttr}>${item.label}</a>`;
    }).join("\n      ");

    return `<div class="wrap grid">
    <a class="brand" href="${brandHref}" aria-label="${brandLabel}">
      ${BRAND_SVG}
    </a>
    <nav class="foot__nav" aria-label="Sekcje strony — stopka">
      ${sectionLinks}
    </nav>
    <nav class="foot__meta" aria-label="Podstrony i dokumenty">
      ${metaLinks}
    </nav>
  </div>`;
  }

  function mount(el) {
    const root = normalizeRoot(el.getAttribute("data-root"));
    el.innerHTML = renderFooter(root);
  }

  function mountAll(root = document) {
    root.querySelectorAll("footer.foot[data-site-footer], [data-site-footer].foot").forEach(mount);
  }

  mountAll();

  window.egzaminySiteFooter = { mount, mountAll, renderFooter };
})();
