/**
 * Throwaway UI prototype: homepage §03 skill map redesign.
 * Four radical variants + refined E after UX review. ?variant=A|B|C|D|E
 */

const VARIANTS = [
  { key: "A", name: "Historia jednej luki" },
  { key: "B", name: "Scenariusz sesji" },
  { key: "C", name: "Mechanizm adaptacji" },
  { key: "D", name: "Łańcuch zależności" },
  { key: "E", name: "Teza + łańcuch (iter. 2)" }
];

const APPROVED = {
  h2: "Nie zgaduj, co trzeba powtórzyć. Zobacz to na mapie.",
  lead: "Diagnoza daje pierwszy, orientacyjny obraz przygotowania do egzaminu. To punkt startowy, od którego możesz obserwować postępy w nauce.",
  legend: [
    ["good", "Dobrze poszło", "zadania, z którymi uczeń radzi sobie dobrze."],
    ["mid", "Warto utrwalić", "zagadnienia, które warto jeszcze poćwiczyć."],
    ["rep", "Warto powtórzyć", "obszary wymagające więcej uwagi."]
  ],
  outro:
    "Od liczb i procentów po równania i geometrię. Zamiast przerabiać wszystko od początku, możesz skupić się na tym, co wymaga pracy.",
  link: "Zobacz zakres materiału"
};

const STATE = { good: "Dobrze poszło", mid: "Warto utrwalić", rep: "Warto powtórzyć" };

function legendHtml() {
  return `<ul class="legend">${APPROVED.legend
    .map(
      ([k, t, d]) =>
        `<li><span class="glyph glyph--${k}" aria-hidden="true"></span><p><strong>${t}</strong> — ${d}</p></li>`
    )
    .join("")}</ul>`;
}

function shellStart(extraIdx = "") {
  return `
  <section class="map" id="mapa" aria-labelledby="map-title">
    <div class="wrap grid">
      <div class="idx">
        <span class="idx__num">03</span>
        <p class="idx__label">Mapa umiejętności${extraIdx}</p>
      </div>
      <h2 id="map-title" class="h2">${APPROVED.h2}</h2>
      <p class="lead">${APPROVED.lead}</p>
      ${legendHtml()}
    </div>`;
}

function shellEnd() {
  return `
    <div class="wrap grid" style="margin-top:8px">
      <p class="outro">${APPROVED.outro}</p>
      <p class="link-slot"><a class="arrow" href="#">${APPROVED.link}</a></p>
    </div>
  </section>`;
}

/* ---------- A ---------- */
function renderA(root) {
  root.innerHTML =
    shellStart(" · wariant A") +
    `
    <figure class="a-figure">
      <div class="a-meta">
        <span class="tag">Przykład — dane demonstracyjne</span>
        <p class="exp">Eksperyment: pełna mapa jako tło; historia jednej luki na pierwszym planie.</p>
      </div>
      <div class="a-canvas" id="a-canvas"></div>
      <ul class="sr-only" id="a-list"></ul>
    </figure>
    <ol class="a-beats" aria-label="Jak czytać tę mapę">
      <li class="a-beat is-on"><span class="a-beat__n">1</span><div><strong>Trudność wyżej</strong><span>Procenty wymagają powtórki — to nie zawsze znaczy „zacznij temat od zera”.</span></div></li>
      <li class="a-beat"><span class="a-beat__n">2</span><div><strong>Wróć do podstaw</strong><span>Problemy z procentami często biorą się z ułamków. Mapa pokazuje tę zależność.</span></div></li>
      <li class="a-beat"><span class="a-beat__n">3</span><div><strong>Potem idź dalej</strong><span>Po wzmocnieniu podstaw codzienna sesja wraca do trudniejszego materiału.</span></div></li>
    </ol>
    ` +
    shellEnd();
  drawArcMap(document.getElementById("a-canvas"), document.getElementById("a-list"));
}

function drawArcMap(container, listEl) {
  if (!container) return;
  const nodes = [
    { name: "Liczby i działania", state: "good" },
    { name: "Ułamki", state: "mid", story: true },
    { name: "Procenty", state: "rep", story: true },
    { name: "Potęgi i pierwiastki", state: "mid" },
    { name: "Wyrażenia algebraiczne", state: "good" },
    { name: "Równania", state: "mid" },
    { name: "Geometria płaska", state: "good" },
    { name: "Twierdzenie Pitagorasa", state: "rep" },
    { name: "Bryły", state: "rep" }
  ];
  const edges = [[0, 1], [1, 2], [0, 3], [0, 4], [4, 5], [1, 5], [3, 7], [6, 7], [7, 8], [6, 8]];
  const vertical = window.matchMedia("(max-width: 1099px)").matches;
  const n = nodes.length;
  let W, H, pos, edgePath, returnPath;

  if (!vertical) {
    W = 1440; H = 500;
    const y = 310, x0 = 110, step = (W - 2 * x0) / (n - 1);
    pos = nodes.map((_, i) => [x0 + i * step, y]);
    edgePath = (a, b) => {
      const [xa] = pos[a], [xb] = pos[b];
      const rx = (xb - xa) / 2, ry = Math.min(rx * 0.82, 260);
      return `M${xa} ${y} A${rx} ${ry} 0 0 1 ${xb} ${y}`;
    };
    const [xf, xt] = [pos[2][0], pos[1][0]];
    const rr = (xf - xt) / 2, inset = 20;
    returnPath = `M${xf - inset} ${y - 6} A${rr - inset} ${rr * 0.42} 0 0 0 ${xt + inset} ${y - 6}`;
  } else {
    W = 360; const top = 70, step = 82, x = 140;
    H = top + (n - 1) * step + 70;
    pos = nodes.map((_, i) => [x, top + i * step]);
    edgePath = (a, b) => {
      const ya = pos[a][1], yb = pos[b][1];
      const ry = (yb - ya) / 2, rx = Math.min(ry * 0.62, 110);
      return `M${x} ${ya} A${rx} ${ry} 0 0 0 ${x} ${yb}`;
    };
    const [yf, yt] = [pos[2][1], pos[1][1]];
    const rr = (yf - yt) / 2, inset = 16;
    returnPath = `M${x - 6} ${yf - inset} A${rr * 0.34} ${rr - inset} 0 0 1 ${x - 6} ${yt + inset}`;
  }

  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  svg.setAttribute("aria-label", "Mapa: trudność z procentami wraca do ułamków");
  container.textContent = "";
  container.appendChild(svg);

  const defs = document.createElementNS(ns, "defs");
  svg.appendChild(defs);
  const mk = document.createElementNS(ns, "marker");
  mk.setAttribute("id", "head");
  mk.setAttribute("viewBox", "0 0 10 10");
  mk.setAttribute("refX", "5");
  mk.setAttribute("refY", "5");
  mk.setAttribute("markerWidth", "7");
  mk.setAttribute("markerHeight", "7");
  mk.setAttribute("orient", "auto-start-reverse");
  const mp = document.createElementNS(ns, "path");
  mp.setAttribute("d", "M1 1 L5 5 L1 9");
  mp.setAttribute("class", "sm-arrow");
  mk.appendChild(mp);
  defs.appendChild(mk);

  const base = document.createElementNS(ns, "line");
  base.setAttribute("x1", pos[0][0]);
  base.setAttribute("y1", pos[0][1]);
  base.setAttribute("x2", pos[n - 1][0]);
  base.setAttribute("y2", pos[n - 1][1]);
  base.setAttribute("class", "sm-base");
  svg.appendChild(base);

  edges.forEach(([a, b]) => {
    const p = document.createElementNS(ns, "path");
    p.setAttribute("d", edgePath(a, b));
    p.setAttribute("class", a === 1 && b === 2 ? "sm-edge is-story" : "sm-edge");
    svg.appendChild(p);
  });

  const ret = document.createElementNS(ns, "path");
  ret.setAttribute("d", returnPath);
  ret.setAttribute("class", "sm-return");
  ret.setAttribute("marker-end", "url(#head)");
  svg.appendChild(ret);

  if (!vertical) {
    const [px, py] = pos[2];
    const line = document.createElementNS(ns, "path");
    line.setAttribute("d", `M${px} ${py - 20} L${px + 10} ${py - 100}`);
    line.setAttribute("class", "sm-callout-line");
    svg.appendChild(line);
    const rect = document.createElementNS(ns, "rect");
    rect.setAttribute("x", String(px - 4));
    rect.setAttribute("y", String(py - 128));
    rect.setAttribute("width", "150");
    rect.setAttribute("height", "32");
    rect.setAttribute("class", "sm-callout-bg");
    svg.appendChild(rect);
    const tx = document.createElementNS(ns, "text");
    tx.setAttribute("x", String(px + 10));
    tx.setAttribute("y", String(py - 107));
    tx.setAttribute("class", "sm-callout");
    tx.textContent = "Tu widać lukę →";
    svg.appendChild(tx);
  }

  nodes.forEach((node, i) => {
    const [x, y] = pos[i];
    const g = document.createElementNS(ns, "g");
    g.setAttribute("class", node.story ? "sm-node is-story" : "sm-node");
    g.setAttribute("data-state", node.state);
    g.setAttribute("transform", `translate(${x} ${y})`);
    const halo = document.createElementNS(ns, "circle");
    halo.setAttribute("r", "18");
    halo.setAttribute("class", "sm-halo");
    g.appendChild(halo);
    const disc = document.createElementNS(ns, "circle");
    disc.setAttribute("r", "12");
    disc.setAttribute("class", "disc");
    g.appendChild(disc);
    if (node.state === "mid") {
      const half = document.createElementNS(ns, "path");
      half.setAttribute("d", "M-10.75 0 A10.75 10.75 0 0 0 10.75 0 Z");
      half.setAttribute("class", "half");
      g.appendChild(half);
    }
    svg.appendChild(g);

    const label = document.createElementNS(ns, "text");
    if (!vertical) {
      label.setAttribute("x", x);
      label.setAttribute("y", y + 44);
      label.setAttribute("text-anchor", "middle");
    } else {
      label.setAttribute("x", x + 28);
      label.setAttribute("y", y + 5);
    }
    label.setAttribute("class", node.story ? "sm-label is-story" : "sm-label");
    label.textContent = node.name;
    svg.appendChild(label);
  });

  if (listEl) {
    listEl.innerHTML = nodes
      .map((node, i) => {
        let t = `${node.name} — ${STATE[node.state]}.`;
        if (i === 2) t += " Przy trudnościach mapa kieruje z powrotem do ułamków.";
        return `<li>${t}</li>`;
      })
      .join("");
  }
}

/* ---------- B ---------- */
function renderB(root) {
  root.innerHTML =
    shellStart(" · wariant B") +
    `
    <div class="a-meta" style="margin-top:40px">
      <span class="tag">Przykład — dane demonstracyjne</span>
      <p class="exp">Eksperyment: zamiast grafu — trzy kadry sesji. Mapa jako dowód pod spodem.</p>
    </div>
    <ol class="b-strip">
      <li class="b-frame">
        <p class="b-frame__step">Krok 1 · Sesja</p>
        <h3 class="b-frame__title">Zadanie z procentów idzie słabo</h3>
        <p class="b-frame__body">System widzi powtarzającą się trudność w obszarze „Warto powtórzyć” — nie kończy tematu „na siłę”.</p>
        <svg class="b-viz" viewBox="0 0 240 88" aria-hidden="true">
          <circle cx="48" cy="44" r="14" fill="none" stroke="#F27D5E" stroke-width="2.5"/>
          <text x="78" y="40" fill="#F3F0E8" font-family="Schibsted Grotesk,sans-serif" font-size="14" font-weight="700">Procenty</text>
          <text x="78" y="58" fill="#C4C8DA" font-family="Schibsted Grotesk,sans-serif" font-size="11" letter-spacing=".06em">WARTO POWTÓRZYĆ</text>
        </svg>
      </li>
      <li class="b-frame">
        <p class="b-frame__step">Krok 2 · Powrót</p>
        <h3 class="b-frame__title">Sesja wraca do ułamków</h3>
        <p class="b-frame__body">Bo procenty opierają się na ułamkach. Dziecko ćwiczy podstawę, która blokuje dalszy postęp.</p>
        <svg class="b-viz" viewBox="0 0 240 88" aria-hidden="true">
          <circle cx="40" cy="44" r="12" fill="none" stroke="#E3A83E" stroke-width="2.5"/>
          <path d="M40 44 h-6 a18 14 0 0 0 0 0" fill="none"/>
          <path d="M58 44 H170" stroke="#F27D5E" stroke-width="2" stroke-dasharray="5 5" fill="none" marker-end="url(#bhead)"/>
          <defs><marker id="bhead" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1 L8 5 L1 9" fill="none" stroke="#F27D5E" stroke-width="2"/></marker></defs>
          <circle cx="190" cy="44" r="14" fill="none" stroke="#F27D5E" stroke-width="2.5"/>
          <text x="28" y="78" fill="#C4C8DA" font-family="Schibsted Grotesk,sans-serif" font-size="11">Ułamki</text>
          <text x="168" y="78" fill="#C4C8DA" font-family="Schibsted Grotesk,sans-serif" font-size="11">Procenty</text>
        </svg>
      </li>
      <li class="b-frame">
        <p class="b-frame__step">Krok 3 · Dalej</p>
        <h3 class="b-frame__title">Trudniejszy materiał wraca</h3>
        <p class="b-frame__body">Po wzmocnieniu podstaw procenty pojawiają się znowu. Nauka nie jest listą od A do Z — dopasowuje się do wyników.</p>
        <svg class="b-viz" viewBox="0 0 240 88" aria-hidden="true">
          <circle cx="48" cy="44" r="12" fill="none" stroke="#E3A83E" stroke-width="2.5"/>
          <path d="M68 44 H120" stroke="rgba(243,240,232,.5)" stroke-width="1.5"/>
          <circle cx="140" cy="44" r="14" fill="#9DAAFF" stroke="#9DAAFF" stroke-width="2"/>
          <text x="28" y="78" fill="#C4C8DA" font-family="Schibsted Grotesk,sans-serif" font-size="11">Ułamki</text>
          <text x="118" y="78" fill="#C4C8DA" font-family="Schibsted Grotesk,sans-serif" font-size="11">Procenty ↑</text>
        </svg>
      </li>
    </ol>
    <div class="b-proof">
      <div>
        <p class="b-proof__label">Dlaczego to nie jest zwykła lista tematów</p>
        <p>Umiejętności są powiązane. Mapa zależności mówi systemowi, <em>dokąd wrócić</em>, gdy w trudniejszym obszarze pojawiają się problemy — zamiast kazać dziecku przerabiać wszystko od początku.</p>
      </div>
      <div>
        <p class="b-proof__label">Mini-łańcuch</p>
        <svg viewBox="0 0 320 64" width="100%" height="64" aria-hidden="true">
          <circle cx="40" cy="28" r="10" fill="#9DAAFF"/>
          <path d="M56 28 H100" stroke="rgba(243,240,232,.45)" stroke-width="1.5"/>
          <circle cx="118" cy="28" r="10" fill="none" stroke="#E3A83E" stroke-width="2.5"/>
          <path d="M134 28 H178" stroke="rgba(243,240,232,.45)" stroke-width="1.5"/>
          <circle cx="196" cy="28" r="10" fill="none" stroke="#F27D5E" stroke-width="2.5"/>
          <path d="M196 18 A28 16 0 0 0 118 18" fill="none" stroke="#F27D5E" stroke-width="1.75" stroke-dasharray="4 4"/>
          <text x="20" y="56" fill="#C4C8DA" font-family="Schibsted Grotesk,sans-serif" font-size="11">Liczby</text>
          <text x="100" y="56" fill="#C4C8DA" font-family="Schibsted Grotesk,sans-serif" font-size="11">Ułamki</text>
          <text x="172" y="56" fill="#C4C8DA" font-family="Schibsted Grotesk,sans-serif" font-size="11">Procenty</text>
        </svg>
      </div>
    </div>
    ` +
    shellEnd();
}

/* ---------- C ---------- */
function renderC(root) {
  root.innerHTML =
    shellStart(" · wariant C") +
    `
    <div class="a-meta" style="margin-top:40px">
      <span class="tag">Przykład — dane demonstracyjne</span>
      <p class="exp">Eksperyment: mapa jako mechanizm (punkt–linia–pętla), nie jako gęsty graf.</p>
    </div>
    <div class="c-stage">
      <div class="c-diagram">
        <ol class="c-flow">
          <li class="c-step">
            <svg class="c-mark" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="7" fill="#2B3FD6"/><circle cx="28" cy="28" r="18" fill="none" stroke="rgba(243,240,232,.35)" stroke-width="1.5"/></svg>
            <div>
              <strong>Diagnoza ustala punkt startu</strong>
              <p>Orientacyjny obraz przygotowania — stany „Dobrze poszło / Warto utrwalić / Warto powtórzyć”, nie prognoza wyniku egzaminu.</p>
            </div>
          </li>
          <li class="c-step">
            <svg class="c-mark" viewBox="0 0 56 56" aria-hidden="true"><circle cx="10" cy="28" r="5" fill="#9DAAFF"/><line x1="18" y1="28" x2="46" y2="28" stroke="rgba(243,240,232,.55)" stroke-width="2"/><circle cx="48" cy="28" r="5" fill="none" stroke="#F27D5E" stroke-width="2"/></svg>
            <div>
              <strong>Codzienna sesja idzie po powiązaniach</strong>
              <p>Zadania dobierane są automatycznie według umiejętności ucznia — nie według sztywnej listy „temat tygodnia”.</p>
            </div>
          </li>
          <li class="c-step">
            <svg class="c-mark" viewBox="0 0 56 56" aria-hidden="true"><path d="M40 38 A16 16 0 1 1 40 18" fill="none" stroke="#F27D5E" stroke-width="2.25" stroke-dasharray="4 4"/><path d="M36 16 L40 18 L38 22" fill="none" stroke="#F27D5E" stroke-width="2"/></svg>
            <div>
              <strong>Trudność wyżej → powrót do podstaw</strong>
              <p>Jeśli procenty się sypią, system wraca do ułamków. Po wzmocnieniu podstaw trudniejszy materiał wraca do sesji.</p>
            </div>
          </li>
          <li class="c-step">
            <svg class="c-mark" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="18" fill="none" stroke="rgba(243,240,232,.4)" stroke-width="1.5"/><path d="M28 10 A18 18 0 0 1 44 34" fill="none" stroke="#9DAAFF" stroke-width="3"/><circle cx="44" cy="34" r="3.5" fill="#9DAAFF"/></svg>
            <div>
              <strong>Postęp widać w czasie</strong>
              <p>Dobrze opanowane obszary wracają rzadziej, ale okresowo — żeby wiedza została, a nie tylko „zaliczona”.</p>
            </div>
          </li>
        </ol>
      </div>
      <aside class="c-aside">
        <h3>Mapa to nie katalog CKE</h3>
        <p>Zakres opiera się na wymaganiach egzaminacyjnych, ale dobór ćwiczeń i powroty do podstaw to mechanizm aplikacji — dlatego rodzic widzi <em>zależności</em>, nie sam spis działów.</p>
        <ul class="c-chain" aria-label="Przykładowy łańcuch">
          <li><span class="c-dot c-dot--good"></span>Liczby i działania</li>
          <li><span class="c-dot c-dot--mid"></span>Ułamki</li>
          <li><span class="c-dot c-dot--rep"></span>Procenty</li>
        </ul>
        <p class="c-return-note">↓ powrót przy trudnościach: Procenty → Ułamki</p>
      </aside>
    </div>
    ` +
    shellEnd();
}

/* ---------- D ---------- */
function renderD(root) {
  root.innerHTML =
    shellStart(" · wariant D") +
    `
    <div class="a-meta" style="margin-top:40px">
      <span class="tag">Przykład — dane demonstracyjne</span>
      <p class="exp">Eksperyment: jeden czytelny łańcuch zamiast 9 węzłów naraz; reszta materiału jako cicha lista.</p>
    </div>
    <div class="d-split">
      <div class="d-chain-wrap">
        <ol class="d-chain">
          <li class="d-node" data-state="good">
            <span class="d-node__mark" aria-hidden="true"></span>
            <div>
              <p class="d-node__name">Liczby i działania</p>
              <p class="d-node__state">Dobrze poszło</p>
            </div>
          </li>
          <li class="d-node" data-state="mid">
            <span class="d-node__mark" aria-hidden="true"></span>
            <div>
              <p class="d-node__name">Ułamki</p>
              <p class="d-node__state">Warto utrwalić</p>
              <p class="d-node__note">Podstawa pod procenty — tu wracamy, gdy wyższy temat się sypie.</p>
            </div>
          </li>
          <li class="d-return" aria-label="Powrót">Trudność w procentach → sesja wraca do ułamków</li>
          <li class="d-node is-focus" data-state="rep">
            <span class="d-node__mark" aria-hidden="true"></span>
            <div>
              <p class="d-node__name">Procenty</p>
              <p class="d-node__state">Warto powtórzyć</p>
              <p class="d-node__note">Tu widać lukę. System nie każe „przerobić całego działu od zera” — szuka brakującej podstawy.</p>
            </div>
          </li>
          <li class="d-node" data-state="mid">
            <span class="d-node__mark" aria-hidden="true"></span>
            <div>
              <p class="d-node__name">Równania</p>
              <p class="d-node__state">Warto utrwalić</p>
            </div>
          </li>
        </ol>
      </div>
      <aside class="d-side">
        <h3>Reszta materiału jest na mapie — ale nie musi krzyczeć naraz</h3>
        <p>Pełny zakres obejmuje m.in. algebrę i geometrię. Na start pokazujemy <strong>jeden łańcuch zależności</strong>, żeby było widać metodę: powiązania + powrót do podstaw + dalsza praca.</p>
        <ul class="d-list">
          <li>Potęgi i pierwiastki <em>utrwalić</em></li>
          <li>Wyrażenia algebraiczne <em>dobrze</em></li>
          <li>Geometria płaska <em>dobrze</em></li>
          <li>Twierdzenie Pitagorasa <em>powtórzyć</em></li>
          <li>Bryły <em>powtórzyć</em></li>
        </ul>
      </aside>
    </div>
    ` +
    shellEnd();
}

/* ---------- E: D-led hybrid (iteration after UX review #1) ---------- */
function renderE(root) {
  root.innerHTML =
    shellStart(" · wariant E") +
    `
    <p class="e-hero-line">Gdy procenty się sypią, nie zaczynamy całego działu od zera — możemy wrócić do ułamków, potem iść dalej.</p>
    <div class="a-meta" style="margin-top:18px">
      <span class="tag">Przykład — dane demonstracyjne</span>
    </div>
    <div class="e-stage">
      <div class="e-silhouette" aria-hidden="true">
        <svg viewBox="0 0 720 120" preserveAspectRatio="none">
          <line x1="40" y1="78" x2="680" y2="78" stroke="rgba(243,240,232,.7)" stroke-width="1"/>
          <path d="M80 78 A70 48 0 0 1 220 78" fill="none" stroke="rgba(243,240,232,.7)" stroke-width="1.25"/>
          <path d="M220 78 A90 55 0 0 1 400 78" fill="none" stroke="rgba(243,240,232,.55)" stroke-width="1.25"/>
          <path d="M400 78 A70 42 0 0 1 560 78" fill="none" stroke="rgba(243,240,232,.45)" stroke-width="1"/>
          <circle cx="80" cy="78" r="5" fill="rgba(157,170,255,.8)"/>
          <circle cx="220" cy="78" r="5" fill="none" stroke="rgba(227,168,62,.9)" stroke-width="1.5"/>
          <circle cx="400" cy="78" r="5" fill="none" stroke="rgba(242,125,94,.95)" stroke-width="1.5"/>
          <circle cx="560" cy="78" r="4" fill="rgba(243,240,232,.35)"/>
          <circle cx="680" cy="78" r="4" fill="rgba(243,240,232,.25)"/>
        </svg>
      </div>
      <div class="e-chain-wrap">
        <ol class="e-chain">
          <li class="e-node" data-state="good">
            <span class="e-node__mark" aria-hidden="true"></span>
            <div>
              <p class="e-node__name">Liczby i działania</p>
              <p class="e-node__state">Dobrze poszło</p>
            </div>
          </li>
          <li class="e-node" data-state="mid">
            <span class="e-node__mark" aria-hidden="true"></span>
            <div>
              <p class="e-node__name">Ułamki</p>
              <p class="e-node__state">Warto utrwalić · podstawa pod procenty</p>
            </div>
          </li>
          <li class="e-return">
            <span class="e-return__arrow">↑ przy trudnościach sesja może wrócić tutaj</span>
            <p class="e-return__hint">Gdy problemy z procentami się powtarzają, ćwiczenia mogą wrócić do ułamków — zamiast kazać przerabiać wszystko od początku.</p>
          </li>
          <li class="e-node is-focus" data-state="rep">
            <span class="e-node__mark" aria-hidden="true"></span>
            <div>
              <p class="e-node__name">Procenty</p>
              <p class="e-node__state">Warto powtórzyć · tu widać lukę</p>
              <p class="e-node__note">To nie wyrok „cały dział od zera” — sygnał, że warto wzmocnić powiązaną podstawę.</p>
            </div>
          </li>
        </ol>
        <p class="e-continue"><strong>Potem dalej:</strong> po wzmocnieniu podstaw trudniejszy temat może wrócić do codziennej sesji.</p>
      </div>
    </div>
    <div class="e-foot">
      <p class="outro" style="margin:0">${APPROVED.outro}</p>
      <p class="link-slot" style="margin:0"><a class="arrow" href="#">${APPROVED.link}</a></p>
    </div>
  </section>`;
}

const RENDER = { A: renderA, B: renderB, C: renderC, D: renderD, E: renderE };

function currentKey() {
  const v = new URLSearchParams(location.search).get("variant");
  return VARIANTS.some((x) => x.key === v) ? v : "A";
}

function setVariant(key) {
  const url = new URL(location.href);
  url.searchParams.set("variant", key);
  history.replaceState(null, "", url);
  mount();
}

function mount() {
  const key = currentKey();
  const meta = VARIANTS.find((v) => v.key === key);
  document.getElementById("switcher-label").textContent = `${key} · ${meta.name}`;
  const root = document.getElementById("variant-root");
  RENDER[key](root);
  document.title = `Mapa §03 · ${key} · prototyp`;
}

function cycle(dir) {
  const i = VARIANTS.findIndex((v) => v.key === currentKey());
  const next = VARIANTS[(i + dir + VARIANTS.length) % VARIANTS.length];
  setVariant(next.key);
}

document.getElementById("prev").addEventListener("click", () => cycle(-1));
document.getElementById("next").addEventListener("click", () => cycle(1));

window.addEventListener("keydown", (e) => {
  const t = e.target;
  if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
  if (e.key === "ArrowLeft") cycle(-1);
  if (e.key === "ArrowRight") cycle(1);
});

mount();
window.addEventListener("resize", () => {
  if (currentKey() === "A") mount();
});
