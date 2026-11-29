/**
 * Diagnoza → decyzja — 3 layout variants in „Wynik diagnozy” visual language.
 * Beat 2 always on --raised (UX consult).
 */

const VARIANTS = [
  { key: "A", name: "Split · navy + raised" },
  { key: "B", name: "Jeden okaz produktu" },
  { key: "C", name: "Sekwencja pionowa" },
  { key: "D", name: "B + łuki · copy rodzica" }
];

const APPROVED_MAP_H2 = "Nie zgaduj, co trzeba powtórzyć. Zobacz to na mapie.";
const APPROVED_MAP_LEAD =
  "Diagnoza daje pierwszy, orientacyjny obraz przygotowania do egzaminu. To punkt startowy, od którego możesz obserwować postępy w nauce.";

function shellHead(extraLabel = "") {
  return `
  <section class="sec" aria-labelledby="dd-title">
    <div class="wrap sec-head">
      <div class="sec__idx-block">
        <div class="sec__idx">03</div>
        <p class="sec__label">Mapa umiejętności${extraLabel}</p>
      </div>
      <div class="sec__copy">
        <h2 id="dd-title" class="sec__h">${APPROVED_MAP_H2}</h2>
        <p class="sec__lead">${APPROVED_MAP_LEAD}</p>
        <p class="disclaimer" style="margin-top:18px">Opowieść demonstracyjna: wynik → decyzja sesji. Algorytm nie jest certyfikatem CKE.</p>
      </div>
    </div>`;
}

function shellFoot() {
  return `</section>`;
}

/** Finding blocks — same area-bar language as wynik diagnozy */
function findingGroups(navy = false) {
  const wrap = navy ? "finding-navy" : "";
  return `
  <div class="a-finding__groups ${wrap}">
    <section class="group" aria-label="Warto powtórzyć">
      <h3 class="group__title"><span class="glyph glyph--rep" aria-hidden="true"></span>Warto powtórzyć</h3>
      <ul class="areas">
        <li style="--v:38" data-state="rep"><span>Procenty</span><i></i><b>38%</b></li>
        <li style="--v:34" data-state="rep"><span>Twierdzenie Pitagorasa</span><i></i><b>34%</b></li>
      </ul>
    </section>
    <section class="group" aria-label="Dobrze poszło">
      <h3 class="group__title"><span class="glyph glyph--good" aria-hidden="true"></span>Dobrze poszło</h3>
      <ul class="areas">
        <li style="--v:82" data-state="good"><span>Liczby i działania</span><i></i><b>82%</b></li>
        <li style="--v:71" data-state="good"><span>Geometria płaska</span><i></i><b>71%</b></li>
      </ul>
    </section>
  </div>`;
}

function decisionSteps() {
  return `
  <ol class="steps">
    <li>
      <span class="steps__n">1</span>
      <div>
        <strong>Nie zaczyna „całego działu od zera”</strong>
        <span>Unika przerabiania wszystkiego po kolei — skupia się na tym, co blokuje postęp.</span>
      </div>
    </li>
    <li class="is-return">
      <span class="steps__n">2</span>
      <div>
        <strong>Może wrócić do ułamków</strong>
        <span>Gdy trudności z procentami się powtarzają, sesja wraca do powiązanej podstawy z fundamentu.</span>
      </div>
    </li>
    <li>
      <span class="steps__n">3</span>
      <div>
        <strong>Potem znów idzie wyżej</strong>
        <span>Po wzmocnieniu podstaw trudniejszy temat wraca do codziennych ćwiczeń.</span>
      </div>
    </li>
  </ol>
  <div class="return-mark" aria-label="Powrót po zależności">
    <span class="return-mark__from">Procenty</span>
    <span class="return-mark__arrow">← sesja może wrócić —</span>
    <span class="return-mark__to">Ułamki</span>
  </div>
  <p class="okaz__fine">To orientacyjny przykład metody — nie prognoza wyniku egzaminacyjnego. Dobór zadań należy do egzaminy.net, nie do CKE.</p>`;
}

/* ----- A: Split ----- */
function renderA(root) {
  root.innerHTML =
    shellHead(" · I-A") +
    `<div class="wrap">
      <div class="a-stage">
        <div class="a-finding">
          <p class="a-finding__label">Po diagnozie</p>
          <h3 class="a-finding__q">Co widać u dziecka?</h3>
          <p class="sec__lead" style="margin-top:12px;max-width:28rem">Luka w procentach nie oznacza „cała matematyka od początku”. Obok widać też obszary, które idą dobrze.</p>
          <div style="margin-top:16px"><span class="tag">Przykład — dane demonstracyjne</span></div>
          ${findingGroups(true)}
        </div>
        <aside class="a-decision okaz" aria-labelledby="act-a">
          <div class="okaz__head">
            <span class="label" id="act-a">W codziennej sesji</span>
            <span class="tag tag--ink">Okaz metody</span>
          </div>
          <p class="okaz__kicker">Co zrobi aplikacja</p>
          <h3 class="okaz__title">Decyzja po wyniku — nie losowe karty</h3>
          <p class="okaz__lead">Rodzic widzi ten sam język co w wyniku diagnozy (stany, paski), a potem jasny plan sesji na jasnym tle.</p>
          ${decisionSteps()}
        </aside>
      </div>
    </div>` +
    shellFoot();
}

/* ----- B: Single okaz like wynik diagnozy ----- */
function renderB(root) {
  root.innerHTML =
    shellHead(" · I-B") +
    `<div class="wrap">
      <figure class="b-okaz okaz" aria-labelledby="b-cap">
        <figcaption class="okaz__head">
          <span id="b-cap" class="label">Po diagnozie → sesja</span>
          <span class="tag tag--ink">Przykład — dane demonstracyjne</span>
        </figcaption>
        <div class="b-okaz__find">
          <p class="a-finding__label">Po diagnozie</p>
          <h3 class="a-finding__q">Co widać u dziecka?</h3>
          <p style="margin:10px 0 0;color:var(--ink-2);max-width:26rem">Ten sam język wizualny co „Wynik diagnozy”: grupy stanów i paski obszarów.</p>
          <div style="margin-top:28px">${findingGroups(false)}</div>
        </div>
        <div class="b-okaz__act">
          <p class="b-beat-label">W codziennej sesji</p>
          <h3 class="b-beat-q">Co zrobi aplikacja?</h3>
          <p style="margin:10px 0 0;color:var(--ink-2);max-width:30rem">Jasny panel (--raised) jak okaz produktu — łatwiej czytać plan działania.</p>
          ${decisionSteps()}
        </div>
      </figure>
    </div>` +
    shellFoot();
}

/** Compact Procenty → Ułamki arc vignette (original map language, on --raised) */
function returnArcVignette() {
  return `
  <figure class="arc-return" aria-label="Powrót po zależności: Procenty do Ułamków">
    <svg class="arc-return__svg" viewBox="0 0 520 200" role="img" aria-hidden="true">
      <defs>
        <marker id="arc-head" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
          <path d="M1 1 L5 5 L1 9" fill="none" stroke="#D9573A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </marker>
        <filter id="arc-soft" x="-25%" y="-50%" width="150%" height="200%">
          <feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#D9573A" flood-opacity=".35"/>
        </filter>
      </defs>
      <!-- soft depth wash under the main arc -->
      <path class="arc-return__wash" d="M118 122 A148 98 0 0 1 402 122"/>
      <!-- baseline -->
      <line class="arc-return__base" x1="118" y1="122" x2="402" y2="122"/>
      <!-- forward dependency (builds on) -->
      <path class="arc-return__fwd" d="M118 122 A142 94 0 0 1 402 122"/>
      <!-- coral return — plastic, dashed, with arrow -->
      <path class="arc-return__back" d="M384 116 A116 56 0 0 0 136 116" marker-end="url(#arc-head)" filter="url(#arc-soft)"/>
      <!-- runner -->
      <circle class="arc-return__runner" r="6" cx="0" cy="0">
        <animateMotion dur="5.8s" repeatCount="indefinite" rotate="0"
          path="M402 122 A116 56 0 0 0 118 122 A142 94 0 0 1 402 122"
          keyPoints="0;0;0.42;0.42;1;1" keyTimes="0;0.1;0.4;0.5;0.9;1" calcMode="linear"/>
      </circle>
      <!-- Ułamki (mid half-fill) -->
      <g transform="translate(118 122)">
        <circle class="arc-return__halo" r="26"/>
        <circle class="arc-return__disc arc-return__disc--mid" r="16"/>
        <path class="arc-return__half" d="M-16 0 A16 16 0 0 0 16 0 Z"/>
      </g>
      <text class="arc-return__label" x="118" y="164" text-anchor="middle">Ułamki</text>
      <text class="arc-return__state" x="118" y="182" text-anchor="middle">podstawa</text>
      <!-- Procenty (rep ring) -->
      <g transform="translate(402 122)">
        <circle class="arc-return__halo arc-return__halo--on" r="28"/>
        <circle class="arc-return__disc arc-return__disc--rep" r="16"/>
      </g>
      <text class="arc-return__label arc-return__label--focus" x="402" y="164" text-anchor="middle">Procenty</text>
      <text class="arc-return__state arc-return__state--rep" x="402" y="182" text-anchor="middle">luka</text>
      <text class="arc-return__call" x="260" y="42" text-anchor="middle">← sesja może wrócić</text>
    </svg>
    <figcaption class="arc-return__cap">
      Przy trudnościach sesja może wrócić po zależności — zamiast kazać przerabiać cały dział.
    </figcaption>
  </figure>`;
}

function decisionStepsParent() {
  return `
  <ol class="steps">
    <li>
      <span class="steps__n">1</span>
      <div>
        <strong>Nie każe zaczynać całego działu od zera</strong>
        <span>Skupia się na tym, co blokuje postęp — bez przerabiania wszystkiego po kolei.</span>
      </div>
    </li>
    <li class="is-return">
      <span class="steps__n">2</span>
      <div>
        <strong>Gdy procenty się sypią, może wrócić do ułamków</strong>
        <span>Trudności często biorą się z podstaw. Sesja wraca do powiązanego tematu zamiast kazać „wszystko od początku”.</span>
      </div>
    </li>
    <li>
      <span class="steps__n">3</span>
      <div>
        <strong>Potem znów idzie wyżej</strong>
        <span>Po wzmocnieniu podstaw trudniejszy temat wraca do codziennych ćwiczeń.</span>
      </div>
    </li>
  </ol>
  ${returnArcVignette()}
  <p class="okaz__fine">To orientacyjny przykład metody — nie prognoza wyniku egzaminacyjnego. Dobór zadań należy do egzaminy.net, nie do CKE.</p>`;
}

/* ----- C: Vertical sequence ----- */
function renderC(root) {
  root.innerHTML =
    shellHead(" · I-C") +
    `<div class="wrap">
      <div class="c-finding">
        <div class="c-finding__top">
          <div>
            <p class="a-finding__label">Po diagnozie</p>
            <h3 class="a-finding__q">Co widać u dziecka?</h3>
          </div>
          <span class="tag">Przykład — dane demonstracyjne</span>
        </div>
        <p class="c-flow">Wynik → <span>decyzja sesji ↓</span></p>
        <div class="c-finding__groups finding-navy">
          <section class="group" aria-label="Warto powtórzyć">
            <h3 class="group__title"><span class="glyph glyph--rep" aria-hidden="true"></span>Warto powtórzyć</h3>
            <ul class="areas">
              <li style="--v:38" data-state="rep"><span>Procenty</span><i></i><b>38%</b></li>
              <li style="--v:34" data-state="rep"><span>Twierdzenie Pitagorasa</span><i></i><b>34%</b></li>
            </ul>
          </section>
          <section class="group" aria-label="Dobrze poszło">
            <h3 class="group__title"><span class="glyph glyph--good" aria-hidden="true"></span>Dobrze poszło</h3>
            <ul class="areas">
              <li style="--v:82" data-state="good"><span>Liczby i działania</span><i></i><b>82%</b></li>
              <li style="--v:71" data-state="good"><span>Geometria płaska</span><i></i><b>71%</b></li>
            </ul>
          </section>
        </div>
      </div>
    </div>
    <div class="wrap">
      <aside class="c-okaz okaz" aria-labelledby="act-c">
        <div class="okaz__head">
          <span class="label" id="act-c">W codziennej sesji</span>
          <span class="tag tag--ink">Okaz metody · --raised</span>
        </div>
        <p class="okaz__kicker">Co zrobi aplikacja</p>
        <h3 class="okaz__title">Najpierw luka. Potem plan.</h3>
        <p class="okaz__lead">Sekwencja pionowa prowadzi rodzica jak narrację: najpierw wynik (granat), potem decyzja na jasnym okazzie — jak ekran produktu.</p>
        ${decisionSteps()}
      </aside>
    </div>` +
    shellFoot();
}

/* ----- D: B layout + parent copy + plastic return arcs (B unchanged) ----- */
function renderD(root) {
  root.innerHTML =
    shellHead(" · I-D") +
    `<div class="wrap">
      <figure class="b-okaz okaz d-okaz" aria-labelledby="d-cap">
        <figcaption class="okaz__head">
          <span id="d-cap" class="label">Po diagnozie → sesja</span>
          <span class="tag tag--ink">Przykład — dane demonstracyjne</span>
        </figcaption>
        <div class="b-okaz__find">
          <p class="a-finding__label">Po diagnozie</p>
          <h3 class="a-finding__q">Co widać u dziecka?</h3>
          <p style="margin:10px 0 0;color:var(--ink-2);max-width:26rem">Wynik pokazuje, gdzie dziecko potrzebuje więcej pracy — i gdzie już radzi sobie dobrze.</p>
          <div style="margin-top:28px">${findingGroups(false)}</div>
        </div>
        <div class="b-okaz__act">
          <p class="b-beat-label">W codziennej sesji</p>
          <h3 class="b-beat-q">Co zrobi aplikacja?</h3>
          <p style="margin:10px 0 0;color:var(--ink-2);max-width:30rem">Nie musicie sami układać planu. Sesja reaguje na wynik i wybiera, co ćwiczyć dalej.</p>
          ${decisionStepsParent()}
        </div>
      </figure>
    </div>` +
    shellFoot();
}

const RENDER = { A: renderA, B: renderB, C: renderC, D: renderD };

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
  document.title = `Diagnoza → decyzja · ${key}`;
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
