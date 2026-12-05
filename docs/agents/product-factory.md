# Product Factory

Ręcznie uruchamiany proces discovery i designu dla egzaminy.net: pytanie → dowody → rekomendacja → Twoja decyzja → zapis w repo. Działa przed implementacją w repo aplikacji. Zastępuje dawny playbook i quick manual (2026-12-05).

## Role

| Ty (właściciel) | Agent (Cursor lub Claude Code) |
|---|---|
| Zadajesz **jedno** pytanie na sesję | Dobiera workflow, czyta jeden dokument źródłowy |
| Decydujesz: approve / zmień / defer / reject | Zbiera dowody, etykietuje je, wypełnia szablony |
| Mówisz „zatwierdzam”, gdy praca ma trafić do commita | Robi challenger pass i zapisuje wynik w repo |

Szablony to checklisty agenta, nie formularze do wypełniania przez Ciebie.

## Zasady (nie do negocjacji)

- Bez automatycznego publish/deploy i bez decyzji produktowych bez Ciebie.
- Bez wymyślonych statystyk, wolumenów SEO, funkcji konkurencji i „badań z użytkownikami”.
- Zatwierdzone copy (`docs/design/homepage-content.md`) zmienia się tylko za Twoją zgodą.
- Analiza prawna to szkic, nie porada prawna.
- Obserwacja prototypu ≠ dowód o działaniu aplikacji.

## Etykiety dowodów

Każde nietrywialne twierdzenie ma etykietę (pole `LabelsUsed:` we wpisie):

| Etykieta | Skrót w rozmowie |
|---|---|
| `VerifiedFact`, `DirectObservation`, `ResearchFinding` | fakt |
| `Hypothesis`, `OpenQuestion` | założenie |
| `Opinion` | propozycja |

## Stany rekomendacji

`explore` (zbierz więcej dowodów) · `experiment` (mały test teraz) · `prioritize` (planuj jako następną pracę) · `defer` (nie teraz) · `reject` (nie, chyba że zmienią się dowody).

**Bramka testu:** nic nie dostaje `prioritize` bez pola `LinkedExperiment:` (wpis w `experiments.md`) albo `NoExperimentBecause:` (np. martwy link, wymóg prawny). Dashboard pokazuje brak jako tag **brak testu**.

Tanie testy przed launchem: 3–5 rodziców ze znajomych, 60–75 s na stronie + 3 pytania bez podpowiedzi; porównanie dwóch wariantów; krótka rozmowa telefoniczna. Notatki: `docs/agents/templates/test-session-template.md`.

## Workflowy

| Co | Powiedz np. | Szablon | Zapis |
|---|---|---|---|
| Szanse (`factory-discover`) | „Zrób discovery szans dla rodziców, niski wysiłek przed launchem, max 3.” | — | `docs/product/opportunities.md` |
| Ocena pomysłu (`factory-evaluate`) | „Oceń pomysł: [2–5 zdań]. Odbiorca: rodzic. Karta + challenger.” | `templates/idea-card-template.md` | `docs/product/ideas/RRRR-MM-DD-tytul.md` |
| Przegląd UX / designu | „Przegląd UX homepage z perspektywy rodzica, screenshoty desktop + mobile. Oddziel obserwacje od hipotez.” | `templates/review-template.md` | tickety → `docs/product/backlog.md`; podróże → `docs/design/user-journeys.md`; decyzje UX → `docs/design/ux-decisions.md` |
| Eksperyment | „Zamień założenie [X] na 1–3 tanie testy z kryteriami sukcesu i porażki.” | wpis w `experiments.md` | `docs/product/experiments.md` |
| Zapis decyzji | „Zapisz decyzję: [zdanie]. Kontekst: … Konsekwencje: …” | — | `docs/product/decisions.md`; defer/reject → `docs/product/rejections.md` |

Inne starterki: „Miesięczny przegląd (`factory-review`): top szanse, otwarte założenia, najmniejsze testy”, „Szanse SEO wokół bezpłatnej diagnozy dla 8 klasy — bez wymyślonych wolumenów, źródła do `research/sources.md`”, „Omówiliśmy X — zapisz tylko trwały wniosek we właściwym pliku”.

**Skille factory** (w repo, `.cursor/skills/` = `.claude/skills/`): `factory-discover` (szanse), `factory-evaluate` (karta pomysłu + challenger), `factory-challenge` (osobny pass krytyka, np. „challenge #3”), `factory-review` (miesięczny przegląd + sprzątanie stale / brak testu), `legal-document-review` (polityka, regulamin, cookies). Globalne, spoza repo: `/research`, `/handoff`, `/grill-me`, `/prototype`.

**Przekazanie do aplikacji:** gdy strona ma zatwierdzone copy i jest gotowa do przeniesienia z prototypu, agent pisze `specs/RRRR-MM-DD-strona.md` z `templates/page-spec-template.md` (copy, komponenty, stany, non-claims, kryteria akceptacji). Dashboard pokazuje ją jako **app spec**: `draft` → Decide approve → `ready` → `handed-off` (Completed).

**Perspektywy w jednej sesji** (nie osobne agenty): discovery (szanse, założenia, tańsza alternatywa), SEO/growth (intencje wyszukiwania), UX/design (przepływy, zaufanie, zgodność z design systemem), **challenger** (słabe dowody, złożoność, koszt alternatywny, co by to obaliło). Challenger jest obowiązkowy przed `prioritize`.

## Definicja „zrobione” dla sesji

1. Dowody mają etykiety i źródła.
2. Założenia są jawne i testowalne.
3. Oceniono co najmniej jedną tańszą alternatywę.
4. Jest jeden stan rekomendacji z uzasadnieniem (i bramka testu przy `prioritize`).
5. Wynik zapisany we właściwym pliku; zatwierdzona decyzja w `decisions.md`.

## Dashboard

Powiedz **start dashboard** (albo `python3 tools/factory-dashboard/server.py`) → `http://127.0.0.1:8765`. Tylko lokalnie, nie trafia na Pages.

- **Kolejki:** Needs decision (Twoja skrzynka) → Open → Not now (defer/reject/cancel) → Completed. Niezdecydowane nigdy nie trafiają do Not now.
- **`#N`:** stały numer do rozmowy: „Challenge #2”, „Decide on #1”, „Zrób #4”. Agent rozwiązuje go przez `/api/items` (`byNumber`).
- **Decide:** approve / complete / defer / reject z powodem (defer i reject wymagają powodu); aktualizuje pola we wpisie źródłowym. Użyj, gdy znasz już decyzję; czatu — gdy chcesz challengera albo implementacji.
- **Tagi ostrzegawcze:** **⚠ stale** — pola sobie przeczą (np. `completed` + `OwnerDecisionNeeded: yes`); **brak testu** — `prioritize` bez bramki testu. Naprawia się je w markdownie.
- **Skróty:** `1`–`4` kolejki, `0` wszystko, `/` szukaj, `R` odśwież; **Copy prompt** daje gotową linię do czatu.

## Zatwierdzanie i publikacja

„zatwierdzam” → agent commituje tylko zatwierdzone pliki i podbija `--proto-ver` o 0.01 (szczegóły: `AGENTS.md`, sekcja Approve → commit). Push tylko na Twoją prośbę. Po pushu `main` GitHub Pages buduje `prototype/homepage-illustrated/` → `https://marcinch2004.github.io/egzaminy/`.

## Integracje

- **Teraz:** WebSearch/WebFetch, przeglądarka + screenshoty, Lighthouse/a11y; Playwright lokalnie dopiero przy powtarzalnych testach UX.
- **Później:** Search Console (po launchu), GA4 (tylko ze zgodą cookies), Google Trends (kierunkowo), Figma MCP tylko przy przejściu na Figma-first.
- **Nie teraz:** płatne narzędzia SEO, cięższa automatyzacja, zanim ręczny proces okaże się powtarzalny.

## Szybkość

- Jedno pytanie na sesję. Zawsze proś o stan rekomendacji.
- Za długo? „Tylko rekomendacja + 5 punktów + następny krok.”
- Agent zaczyna budować strony lub zmieniać copy bez prośby? Zatrzymaj: najpierw discovery.
- Przed nowym pomysłem: „Sprawdź `rejections.md`, zanim zaproponujesz coś podobnego.”
