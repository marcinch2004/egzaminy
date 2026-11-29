import {
  UNITS,
  GENERAL,
  ROADMAP,
  MATRIX,
  STRATA,
  COUNTS
} from "./data.js";

const VARIANTS = [
  { key: "A", name: "Siatka zakresu (Khan)" },
  { key: "B", name: "Roadmapa zależności" },
  { key: "C", name: "Macierz CKE 4×działy" },
  { key: "D", name: "Warstwy szkoły" },
  { key: "E", name: "Okładka Informatora" },
  { key: "F", name: "Atlas egzaminu · Pass 2" },
  { key: "G", name: "Przekrój zeszytu" },
  { key: "H", name: "Jeden dział, cała metoda" },
  { key: "I", name: "Diagnoza → decyzja" }
];

const STATE_PL = { good: "Dobrze poszło", mid: "Warto utrwalić", rep: "Warto powtórzyć" };

function head(title, lead, extra = "") {
  return `
  <section class="sec" aria-labelledby="t-title">
    <div class="wrap sec-head">
      <div class="sec__idx-block">
        <div class="sec__idx">03</div>
        <p class="sec__label">Mapa umiejętności · trust lab</p>
      </div>
      <div class="sec__copy">
        <h2 id="t-title" class="sec__h">${title}</h2>
        <p class="sec__lead">${lead}</p>
        <span class="tag">Przykład — dane demonstracyjne</span>
        <p class="disclaimer">Zakres oparty o podstawę programową i Informator CKE. Algorytm aplikacji nie jest certyfikatem CKE.</p>
        ${extra}
      </div>
    </div>`;
}

function foot() {
  return `</section>`;
}

function legend() {
  return `<ul class="legend-inline" aria-label="Legenda stanów">
    <li><i class="g"></i>Dobrze poszło</li>
    <li><i class="m"></i>Warto utrwalić</li>
    <li><i class="r"></i>Warto powtórzyć</li>
    <li><i class="e"></i>Jeszcze niećwiczone</li>
  </ul>`;
}

function stats() {
  return `<div class="meta-row" aria-label="Zakres demonstracyjny">
    <p class="stat">${COUNTS.units}<span>obszary materiału</span></p>
    <p class="stat">${COUNTS.skills}<span>klastry umiejętności</span></p>
    <p class="stat">${COUNTS.general}<span>wymagania ogólne CKE</span></p>
    <p class="stat">${COUNTS.examDepts}<span>działy VII–VIII (egzamin)</span></p>
  </div>`;
}

/* ----- A: Khan-like mastery grid ----- */
function renderA(root) {
  const rows = UNITS.map((u, i) => {
    const focus = u.id === "procenty";
    const cells = u.skills
      .map(
        ([s, name]) =>
          `<span class="cell" data-s="${s}" title="${name} — ${STATE_PL[s]}"></span>`
      )
      .join("");
    return `<div class="grid-unit${focus ? " is-focus" : ""}">
      <div>
        <p class="grid-unit__name">${u.label}</p>
        <p class="grid-unit__stage">${u.stage === "fundament" ? "Fundament IV–VI+" : u.stage === "cross" ? "Łączone" : "Klasy VII–VIII"}</p>
        ${focus ? `<span class="focus-pill">Tu wracamy do ułamków</span>` : ""}
      </div>
      <div class="grid-cells">${cells}<svg class="bolt" viewBox="0 0 18 18" aria-hidden="true"><path d="M10 1 L4 10 H9 L8 17 L14 8 H9 Z" fill="currentColor"/></svg></div>
    </div>`;
  }).join("");

  root.innerHTML =
    head(
      "Cały zakres egzaminu — w jednej siatce.",
      "Jak w solidnym kursie: widać obszary, klastry umiejętności i stany po diagnozie. Rodzic od razu wie, że to nie losowe karty pracy, tylko uporządkowany materiał szkoły podstawowej."
    ) +
    `<div class="wrap">${stats()}${legend()}
      <div class="grid-board" role="img" aria-label="Siatka ${COUNTS.units} obszarów i ${COUNTS.skills} klastrów z przykładowymi stanami">
        ${rows}
      </div>
      <p class="disclaimer" style="margin-top:20px">Inspiracja układem: Khan Academy mastery grid. Treści: działy podstawy / Informator — demonstracyjnie.</p>
    </div>` +
    foot();
}

/* ----- B: roadmap.sh style ----- */
function renderB(root) {
  const { nodes, edges, returns } = ROADMAP;
  const ns = "http://www.w3.org/2000/svg";
  // Build SVG as string for simplicity
  const edgePaths = edges
    .map(([a, b]) => {
      const A = nodes.find((n) => n.id === a);
      const B = nodes.find((n) => n.id === b);
      const mx = (A.x + B.x) / 2;
      return `<path d="M${A.x} ${A.y} C ${mx} ${A.y}, ${mx} ${B.y}, ${B.x} ${B.y}" fill="none" stroke="rgba(243,240,232,.35)" stroke-width="1.5"/>`;
    })
    .join("");
  const returnPaths = returns
    .map(([a, b]) => {
      const A = nodes.find((n) => n.id === a);
      const B = nodes.find((n) => n.id === b);
      return `<path d="M${A.x} ${A.y - 18} C ${A.x - 40} ${A.y - 70}, ${B.x + 40} ${B.y - 70}, ${B.x} ${B.y - 18}" fill="none" stroke="#F27D5E" stroke-width="2.25" stroke-dasharray="5 5" marker-end="url(#rhead)"/>`;
    })
    .join("");
  const nodeEls = nodes
    .map((n) => {
      const fill =
        n.state === "good" ? "#9DAAFF" : n.state === "mid" ? "#111A3B" : "#111A3B";
      const stroke =
        n.state === "good" ? "#9DAAFF" : n.state === "mid" ? "#E3A83E" : "#F27D5E";
      const lines = n.label.split("\n");
      const text = lines
        .map(
          (line, i) =>
            `<tspan x="${n.x}" dy="${i === 0 ? 0 : 14}">${line}</tspan>`
        )
        .join("");
      return `<g>
        <circle cx="${n.x}" cy="${n.y}" r="16" fill="${fill}" stroke="${stroke}" stroke-width="2.5"/>
        ${n.state === "mid" ? `<path d="M${n.x - 14} ${n.y} A14 14 0 0 0 ${n.x + 14} ${n.y} Z" fill="#E3A83E"/>` : ""}
        <text x="${n.x}" y="${n.y + 36}" text-anchor="middle" fill="#F3F0E8" font-family="Schibsted Grotesk,sans-serif" font-size="12" font-weight="600">${text}</text>
      </g>`;
    })
    .join("");

  root.innerHTML =
    head(
      "Matematyka ma kierunek — nie tylko listę tematów.",
      "Roadmapa pokazuje, z czego wyrasta trudniejszy materiał. Gdy procenty się sypią, widać drogę powrotu do ułamków — tak budujemy zaufanie do metody, nie do „kolejnej karty pracy”."
    ) +
    `<div class="wrap">${stats()}${legend()}
      <div class="road-wrap">
        <svg class="road-svg" viewBox="0 0 800 500" role="img" aria-label="Roadmapa zależności umiejętności z pętlami powrotu">
          <defs>
            <marker id="rhead" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M1 1 L8 5 L1 9" fill="none" stroke="#F27D5E" stroke-width="2"/>
            </marker>
          </defs>
          <text x="40" y="36" fill="#AEB3C9" font-family="Schibsted Grotesk,sans-serif" font-size="11" letter-spacing=".08em">PODSTAWY → ZAGADNIENIA ZŁOŻONE</text>
          ${edgePaths}${returnPaths}${nodeEls}
        </svg>
      </div>
      <div class="road-caption">
        <p><strong>Koralowa linia przerywana</strong> — możliwy powrót do podstawy, gdy trudności się powtarzają.</p>
        <p>Inspiracja: <em>roadmap.sh</em> (terytorium + zależności). Układ demonstracyjny, nie oficjalny schemat CKE.</p>
      </div>
    </div>` +
    foot();
}

/* ----- C: CKE matrix ----- */
function renderC(root) {
  const headRow = GENERAL.map(
    (g) => `<th scope="col" title="${g.full}">${g.short}</th>`
  ).join("");
  const body = MATRIX.map((row) => {
    const cells = GENERAL.map((g) => {
      const v = row.scores[g.id];
      return `<td><span class="heat" style="--v:${v}" title="${g.full}: intensywność ${v}/3"></span></td>`;
    }).join("");
    return `<tr class="${row.gap ? "is-gap" : ""}">
      <th scope="row" class="row-label">${row.label}</th>${cells}
    </tr>`;
  }).join("");

  root.innerHTML =
    head(
      "Egzamin sprawdza umiejętności — nie tylko działy.",
      "Informator CKE wyróżnia cztery wymagania ogólne. Ta macierz pokazuje, że przygotowanie obejmuje rachunki, informacje, reprezentacje i rozumowanie w każdym obszarze materiału."
    ) +
    `<div class="wrap">${stats()}
      <div class="matrix">
        <table>
          <thead><tr><th scope="col">Obszar materiału</th>${headRow}</tr></thead>
          <tbody>${body}</tbody>
        </table>
      </div>
      <p class="matrix-note">Wiersze z koralowym tłem: obszary, w których diagnoza pokazała lukę — i gdzie sesja może wrócić do powiązanej podstawy. Intensywności są demonstracyjne.</p>
      <p class="disclaimer">Cztery kolumny = wymagania ogólne z Informatora CKE o egzaminie ósmoklasisty z matematyki.</p>
    </div>` +
    foot();
}

/* ----- D: strata ----- */
function renderD(root) {
  const layers = STRATA.layers
    .map((layer, idx) => {
      const cls = idx === 0 ? "stratum--base" : idx === 1 ? "stratum--mid" : "stratum--top";
      const chips = layer.items
        .map((item) => {
          const gap = STRATA.gaps.find((g) => g.layer === layer.id && g.item === item);
          const anchor = STRATA.gaps.some((g) => g.returnsTo === item);
          return `<li class="chip${gap ? " is-gap" : ""}${anchor ? " is-anchor" : ""}">${item}</li>`;
        })
        .join("");
      return `<div class="stratum ${cls}">
        <h3 class="stratum__title">${layer.title}</h3>
        <ul class="stratum__chips">${chips}</ul>
        ${
          idx === 1
            ? `<p class="strata-callout">↑ Luka w procentach → sesja może wrócić do ułamków w warstwie fundamentu. Luka w Pitagorasie → do pól z klas IV–VI.</p>`
            : ""
        }
      </div>`;
    })
    .join("");

  root.innerHTML =
    head(
      "Pod egzaminem leży cała szkoła podstawowa.",
      "Zaufanie buduje się wtedy, gdy widać, że aplikacja nie zaczyna „od działu z podręcznika klasy 8”, tylko rozumie warstwy: fundament IV–VI, rozszerzenie VII–VIII, a na wierzchu — cztery umiejętności z Informatora."
    ) +
    `<div class="wrap">
      <div class="strata">${layers}</div>
      <p class="disclaimer" style="margin-top:18px">Warstwy odpowiadają etapom podstawy programowej (IV–VI / VII–VIII) oraz wymaganiom ogólnym egzaminu. To model zaufania, nie geologia CKE.</p>
    </div>` +
    foot();
}

/* ----- E: Informator editorial ----- */
function renderE(root) {
  const tocItems = [
    ["I–II", "Potęgi i pierwiastki", "mid"],
    ["III–IV", "Wyrażenia i sumy algebraiczne", "mid"],
    ["V", "Obliczenia procentowe", "rep"],
    ["VI", "Równania z jedną niewiadomą", "rep"],
    ["VII", "Proporcjonalność prosta", "mid"],
    ["VIII–IX", "Figury i wielokąty", "good"],
    ["X", "Oś liczbowa i układ współrzędnych", "mid"],
    ["XI", "Geometria przestrzenna", "rep"],
    ["XII–XIII", "Dane, statystyka, elementy losowości*", "mid"]
  ];
  const cov = { good: "Dobrze", mid: "Utrwalić", rep: "Powtórzyć" };
  const lis = tocItems
    .map(
      ([num, name, s]) =>
        `<li><span class="toc__num">${num}</span><span class="toc__name">${name}</span><span class="toc__cov" data-s="${s}">${cov[s]}</span></li>`
    )
    .join("");

  root.innerHTML =
    head(
      "Język Informatora — nie język marketplace’u.",
      "Rodzic rozpoznaje działy z oficjalnego dokumentu egzaminacyjnego. To buduje powagę: przygotowujemy do tego samego zakresu, o którym mówi CKE — bez udawania pieczątki Komisji."
    ) +
    `<div class="wrap">
      <div class="informator">
        <p class="informator__kicker">Wzór redakcyjny · nie dokument CKE</p>
        <h3 class="informator__title">Zakres przygotowania z matematyki</h3>
        <p class="informator__sub">Numeracja działów nawiązuje do podstawy programowej dla klas VII i VIII (I–XIII w zasięgu egzaminu). Stany po przykładowej diagnozie.</p>
        <ol class="toc">${lis}</ol>
        <p class="informator__foot"><strong>*</strong> Fragmenty kombinatoryki/prawdopodobieństwa bywają realizowane elastycznie względem terminu egzaminu — w Informatorze i podstawie warto czytać warunki realizacji. Tu: demonstracja układu zaufania.<br><br><strong>Nie sugerujemy,</strong> że CKE stworzyła lub certyfikowała algorytm egzaminy.net.</p>
      </div>
    </div>` +
    foot();
}

/* ----- F: Atlas — Informator spine + living grid + foundation stitch (Pass 2) ----- */
function skillRow(skills) {
  return skills
    .map(
      ([s, name]) =>
        `<li class="atlas-skill">
          <span class="cell" data-s="${s}" aria-hidden="true"></span>
          <span class="atlas-skill__name">${name}</span>
          <span class="atlas-skill__state">${STATE_PL[s]}</span>
        </li>`
    )
    .join("");
}

function renderF(root) {
  const spine = [
    ["I–II", "Potęgi i pierwiastki", "mid"],
    ["III–IV", "Wyrażenia i sumy algebraiczne", "mid"],
    ["V", "Obliczenia procentowe", "rep"],
    ["VI", "Równania z jedną niewiadomą", "rep"],
    ["VII", "Proporcjonalność prosta", "mid"],
    ["VIII–IX", "Figury i wielokąty", "good"],
    ["X", "Oś liczbowa i układ współrzędnych", "mid"],
    ["XI", "Geometria przestrzenna", "rep"],
    ["XII–XIII", "Dane, statystyka, elementy losowości", "mid"]
  ];
  const spineHtml = spine
    .map(
      ([num, name, s]) =>
        `<li class="atlas-spine__item${num === "V" ? " is-open" : ""}" data-s="${s}">
          <span class="atlas-spine__pip" data-s="${s}" aria-hidden="true"></span>
          <span class="atlas-spine__num">${num}</span>
          <span class="atlas-spine__name">${name}</span>
        </li>`
    )
    .join("");

  const focusUnit = UNITS.find((u) => u.id === "procenty");
  const fundSkills = UNITS.find((u) => u.id === "liczby").skills.filter(([, name]) =>
    /Ułamki|Działania mieszane|Naturalne/.test(name)
  );
  const genStrip = GENERAL.map(
    (g) =>
      `<li class="atlas-gen-mini" title="${g.full}"><span>${g.short}</span></li>`
  ).join("");

  root.innerHTML =
    head(
      "Atlas egzaminu: spis działów, który ożywa.",
      "Po lewej — działy w języku Informatora. Po prawej — diagnoza nazwanych umiejętności w otwartym dziale. Gdy procenty się sypią, widać drogę powrotu do ułamków z klas IV–VI."
    ) +
    `<div class="wrap">
      <p class="f-meta">I–XIII · ${COUNTS.skills} klastrów w pełnym zakresie lab · dane demonstracyjne</p>
      ${legend()}
      <div class="atlas">
        <div class="atlas-spine informator">
          <p class="informator__kicker">Działy VII–VIII · wzór redakcyjny</p>
          <ol class="atlas-spine__list">${spineHtml}</ol>
          <p class="atlas-spine__hint"><strong>Wzór redakcyjny — nie dokument CKE.</strong> Numeracja nawiązuje do podstawy / Informatora.</p>
        </div>
        <div class="atlas-live">
          <div class="atlas-panel is-gap">
            <p class="atlas-panel__kicker">Otwarty dział V · po diagnozie</p>
            <h3 class="atlas-panel__title">Obliczenia procentowe</h3>
            <ul class="atlas-gen-strip" aria-label="Wymagania ogólne Informatora CKE">${genStrip}</ul>
            <ul class="atlas-skills" aria-label="Klastry w dziale V">${skillRow(focusUnit.skills)}</ul>
          </div>
          <div class="atlas-stitch" aria-label="Powrót do fundamentu">
            <svg class="atlas-stitch__svg" viewBox="0 0 120 56" preserveAspectRatio="none" aria-hidden="true">
              <path d="M60 2 C 60 18, 60 22, 60 34" fill="none" stroke="#F27D5E" stroke-width="2.25" stroke-dasharray="5 4"/>
              <path d="M54 30 L60 38 L66 30" fill="none" stroke="#F27D5E" stroke-width="2.25"/>
            </svg>
            <p class="atlas-stitch__label">Sesja może wrócić do fundamentu IV–VI · ułamki</p>
          </div>
          <div class="atlas-panel is-fund">
            <p class="atlas-panel__kicker">Fundament · klastry z „Liczby i działania”</p>
            <h3 class="atlas-panel__title">Ułamki i baza liczbowa</h3>
            <ul class="atlas-skills" aria-label="Klastry fundamentu">${skillRow(fundSkills)}</ul>
          </div>
        </div>
      </div>
      <p class="disclaimer" style="margin-top:18px">Zakres i nazwy działów oparte o podstawę programową oraz Informator CKE. Dobór zadań i algorytm adaptacyjny należą do egzaminy.net — <strong>nie są certyfikatem CKE</strong>.</p>
    </div>` +
    foot();
}

/* ----- G: Notebook cutaway — paper Informator torn into school strata ----- */
function renderG(root) {
  const toc = [
    ["I–II", "Potęgi i pierwiastki", "mid"],
    ["III–IV", "Wyrażenia algebraiczne", "mid"],
    ["V", "Obliczenia procentowe", "rep"],
    ["VI", "Równania", "rep"],
    ["VIII–IX", "Figury i wielokąty", "good"],
    ["XI", "Geometria przestrzenna", "rep"],
    ["XIII", "Dane i statystyka", "mid"]
  ]
    .map(
      ([n, name, s]) =>
        `<li class="${n === "V" ? "is-open" : ""}"><span class="n">${n}</span><span class="nm">${name}</span><span class="st" data-s="${s}">${STATE_PL[s].split(" ").pop()}</span></li>`
    )
    .join("");

  root.innerHTML =
    head(
      "Zeszyt z zakresem — i przekrój metody pod spodem.",
      "Lewa strona wygląda jak poważny spis z Informatora. Na przecięciu widać warstwy szkoły: fundament, klasy VII–VIII, egzamin. Luka w procentach ciągnie w dół do ułamków."
    ) +
    `<div class="wrap">
      <span class="tag">Przykład — dane demonstracyjne</span>
      <div class="cutaway">
        <div class="cutaway__tear" aria-hidden="true"></div>
        <div class="cutaway__page">
          <p class="informator__kicker">Wzór redakcyjny · nie dokument CKE</p>
          <h3 class="informator__title" style="font-size:1.55rem">Zakres z matematyki</h3>
          <p class="informator__sub">Działy w języku podstawy / Informatora. Stan po przykładowej diagnozie.</p>
          <ol class="cutaway__toc">${toc}</ol>
        </div>
        <div class="cutaway__depth" aria-label="Przekrój warstw szkoły">
          <div class="cut-layer cut-layer--exam">
            <p class="cut-layer__t">Warstwa egzaminu</p>
            <p class="cut-layer__body">Rachunki · informacje · reprezentacje · rozumowanie</p>
          </div>
          <div class="cut-layer cut-layer--mid">
            <p class="cut-layer__t">Klasy VII–VIII</p>
            <p class="cut-layer__body"><em>Procenty</em> — tu diagnoza pokazała lukę</p>
            <p class="cut-stitch-line">↓ sesja może zejść do fundamentu</p>
          </div>
          <div class="cut-layer cut-layer--fund">
            <p class="cut-layer__t">Klasy IV–VI · fundament</p>
            <p class="cut-layer__body"><span class="anchor">Ułamki</span> — baza pod procenty</p>
          </div>
        </div>
      </div>
      <p class="disclaimer" style="margin-top:18px">Metaforyczny przekrój zeszytu: zakres (papier) + metoda (warstwy). Algorytm należy do egzaminy.net — <strong>nie certyfikat CKE</strong>.</p>
    </div>` +
    foot();
}

/* ----- H: Film strip — one open dział, whole method ----- */
function renderH(root) {
  const strip = [
    ["I–II", "Potęgi", "mid"],
    ["III–IV", "Algebra", "mid"],
    ["V", "Procenty", "rep"],
    ["VI", "Równania", "rep"],
    ["VII", "Proporcje", "mid"],
    ["VIII–IX", "Figury", "good"],
    ["X", "Układ", "mid"],
    ["XI", "Bryły", "rep"],
    ["XII–XIII", "Dane", "mid"]
  ]
    .map(
      ([num, name, s]) =>
        `<div class="strip__item${num === "V" ? " is-on" : ""}">
          <span class="strip__num">${num}</span>
          <span class="strip__name">${name}</span>
          <span class="strip__pip" data-s="${s}" aria-hidden="true"></span>
        </div>`
    )
    .join("");

  const topSkills = UNITS.find((u) => u.id === "procenty").skills.slice(0, 4);
  const skills = topSkills
    .map(
      ([s, name]) =>
        `<li><span class="cell" data-s="${s}" aria-hidden="true"></span><span class="atlas-skill__name">${name}</span><span class="atlas-skill__state">${STATE_PL[s]}</span></li>`
    )
    .join("");

  root.innerHTML =
    head(
      "Cały egzamin na pasku. Jedna luka — na wprost.",
      "Nie musisz czytać trzynastu działów naraz. Pasek pokazuje zakres; otwarty dział pokazuje, co diagnoza znalazła i dokąd sesja może wrócić."
    ) +
    `<div class="wrap">
      ${legend()}
      <div class="strip" role="list" aria-label="Działy I–XIII (demonstracyjnie)">${strip}</div>
      <div class="dive">
        <div class="dive__main">
          <p class="dive__kicker">Otwarty dział V · Informator / podstawa</p>
          <h3 class="dive__title">Obliczenia procentowe</h3>
          <ul class="dive__skills">${skills}</ul>
          <p class="dive__more">+2 kolejne klastry w pełnym zakresie · dane demonstracyjne</p>
          <p class="dive__gens"><strong>Egzamin sprawdza też:</strong> sprawność rachunkową, tworzenie informacji, reprezentacje i rozumowanie — nie sam „dział z podręcznika”.</p>
        </div>
        <aside class="dive__side">
          <h3>Co zrobi sesja?</h3>
          <p>Gdy trudności z procentami się powtarzają, codzienna sesja <strong>może wrócić</strong> do ułamków z fundamentu IV–VI — zamiast kazać przerabiać cały dział od zera.</p>
          <ul class="dive__fund">
            <li><span class="cell" data-s="mid" aria-hidden="true"></span>Ułamki zwykłe</li>
            <li><span class="cell" data-s="mid" aria-hidden="true"></span>Ułamki dziesiętne</li>
            <li><span class="cell" data-s="rep" aria-hidden="true"></span>Działania mieszane</li>
          </ul>
        </aside>
      </div>
      <p class="disclaimer" style="margin-top:18px">Pasek = terytorium egzaminu. Panel = metoda. To nie dokument CKE; algorytm nie jest certyfikatem Komisji.</p>
    </div>` +
    foot();
}

/* ----- I: Diagnosis → decision dialogue ----- */
function renderI(root) {
  root.innerHTML =
    head(
      "Najpierw widać lukę. Potem — decyzję systemu.",
      "Zaufanie rośnie, gdy rodzic rozumie transparentność: diagnoza coś znalazła, a sesja ma konkretny plan. Mapa jest dowodem, nie ozdobą."
    ) +
    `<div class="wrap">
      <div class="dialogue">
        <div class="dialogue__col dialogue__col--out">
          <p class="dialogue__label">Po diagnozie</p>
          <h3 class="dialogue__q">Co widać u dziecka?</h3>
          <div class="finding">
            <p class="finding__area">Dział V · Obliczenia procentowe</p>
            <p class="finding__state">Warto powtórzyć</p>
            <p class="finding__why">To nie wyrok „cała ósmoklasista od zera”. To sygnał, że w powiązanej podstawie może brakować pewności.</p>
          </div>
          <div class="finding" style="border-top-style:dashed">
            <p class="finding__area" style="font-size:1rem;font-weight:600;color:#C4C8DA">Przy okazji widać też obszar „Dobrze poszło”</p>
            <p class="finding__why" style="margin-top:6px">Np. figury podstawowe — rzadziej w sesji, ale okresowo wracają, żeby wiedza została.</p>
          </div>
        </div>
        <div class="dialogue__col dialogue__col--in">
          <p class="dialogue__label">W codziennej sesji</p>
          <h3 class="dialogue__q dialogue__q--act">Co zrobi aplikacja?</h3>
          <div class="decision">
            <div class="decision__step">
              <span class="decision__n">1</span>
              <div><strong>Nie zaczyna „całego działu V”</strong><span>Unika przerabiania wszystkiego od A do Z.</span></div>
            </div>
            <div class="decision__step">
              <span class="decision__n">2</span>
              <div><strong>Może wrócić do ułamków</strong><span>Bo procenty stoją na fundamencie IV–VI — gdy trudności się powtarzają.</span></div>
            </div>
            <div class="decision__step">
              <span class="decision__n">3</span>
              <div><strong>Potem znów idzie wyżej</strong><span>Po wzmocnieniu podstaw trudniejszy temat wraca do ćwiczeń.</span></div>
            </div>
          </div>
        </div>
        <div class="dialogue__proof">
          <p class="dialogue__proof-label">Dowód na mapie zależności (demonstracyjnie)</p>
          <div class="proof-chain">
            <span class="proof-node" data-s="mid">Ułamki</span>
            <span class="proof-arrow">← powrót przy trudnościach —</span>
            <span class="proof-node" data-s="rep">Procenty</span>
            <span class="proof-arrow">— potem znów →</span>
            <span class="proof-node" data-s="mid">Procenty (później)</span>
          </div>
          <p class="proof-note">Zakres trzymamy przy podstawie i Informatorze CKE. Dobór zadań i adaptacja = egzaminy.net — bez pieczątki Komisji.</p>
        </div>
      </div>
    </div>` +
    foot();
}

const RENDER = {
  A: renderA,
  B: renderB,
  C: renderC,
  D: renderD,
  E: renderE,
  F: renderF,
  G: renderG,
  H: renderH,
  I: renderI
};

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
  RENDER[key](document.getElementById("variant-root"));
  document.title = `Trust lab · ${key} · mapa`;
}

function cycle(dir) {
  const i = VARIANTS.findIndex((v) => v.key === currentKey());
  setVariant(VARIANTS[(i + dir + VARIANTS.length) % VARIANTS.length].key);
}

document.getElementById("prev").addEventListener("click", () => cycle(-1));
document.getElementById("next").addEventListener("click", () => cycle(1));
window.addEventListener("keydown", (e) => {
  if (e.target?.tagName === "INPUT" || e.target?.tagName === "TEXTAREA" || e.target?.isContentEditable) return;
  if (e.key === "ArrowLeft") cycle(-1);
  if (e.key === "ArrowRight") cycle(1);
});

mount();
