# Spec: integracja strony plansza z aplikacją — do uzupełnienia i potwierdzenia

- `Summary:` Lista tekstów i elementów nowej strony, które trzeba podłączyć do aplikacji albo potwierdzić, że aplikacja naprawdę to robi.
- `Status:` draft
- `OwnerDecisionNeeded:` no
- `Prototype:` `prototype/homepage-plansza/`
- `ApprovedCopy:` strona `prototype/homepage-plansza/index.html`; przyjęte zmiany K15–K38 w `docs/design/homepage-copy-proposals.md` i teksty nowej mapy na `/o-nas/` (HP-11)
- `Decisions:` `docs/product/decisions.md` — 2026-11-30 (zaślepka `/diagnoza/`), 2026-12-13 (14 dni na serwerze, e-mail raz w tygodniu, newsletter)
- `LabelsUsed:` VerifiedFact | DirectObservation | OpenQuestion

Wracamy do tej listy, gdy design połączy się z aplikacją. Każdy punkt to tekst, który już jest na stronie, a którego nie potwierdziliśmy w aplikacji, albo element, który czeka na aplikację. Ogólne wymagania przekazania są w §6.

## 1) Do zbudowania albo podłączenia

| Co | Gdzie na stronie | Co zrobić | Zadanie |
|---|---|---|---|
| Prawdziwa diagnoza | wszystkie przyciski „Rozpocznij bezpłatną diagnozę” | Zastąpić zaślepkę `/diagnoza/`. Teksty ekranu startowego: `prototype/homepage-conversion/README.md`, do akceptacji | HP-4 |
| Newsletter o starcie pełnego dostępu | notka pod „Pełny dostęp”, FAQ „Kiedy ruszy pełny dostęp?” | Dobrowolny zapis dla rodzica z kontem, osobny od zakładania konta; wypisanie się z każdej wiadomości | HP-18 |
| Zachowanie wyniku bez konta | ekran wyniku w aplikacji, notka pod wynikiem, FAQ o danych | Na ekranie wyniku pokazać: „Przechowujemy go 14 dni. Załóż bezpłatne konto rodzica, żeby go zachować.” | HP-12 |

## 2) Teksty do uzupełnienia z dokumentacji aplikacji

| Tekst na stronie | Czego brakuje |
|---|---|
| „Sprawdziany co jakiś czas i obserwowanie postępów” (lista pełnego dostępu) | Jak często, z czego, jak długo i co po nich widzi rodzic. Czy różnią się od ponownej diagnozy opisanej w `product-context.md` §8 |

## 3) Teksty do potwierdzenia w aplikacji

| Tekst na stronie | Pytanie |
|---|---|
| „Raz w tygodniu wyślemy Ci e-mail z postępami dziecka” | Czy wysyłka działa, co zawiera i czy jest częścią pełnego dostępu |
| Wynik bez konta „przechowujemy przez 14 dni na serwerze w Polsce” (FAQ, polityka) | Od kiedy liczy się 14 dni, jak długo trzymane są kopie zapasowe, kto jest dostawcą serwera |
| „Jedna bezpłatna sesja próbna” po założeniu konta | Czy jest dostępna dla nowych rodziców |
| „Około 15 minut” (diagnoza i sesja) | Rzeczywisty czas ukończenia |
| Trzy podpowiedzi i wyjaśnienie po błędzie | Czy każde zadanie ma trzy podpowiedzi |
| Dziewięć tematów, powiązania na mapie i nazwy stanów | Czy zgadzają się z danymi aplikacji (też HP-8) |
| Podsumowanie po sesji: „+2%” i lista tematów | Czy uczeń widzi właśnie to. Liczby na stronie są demonstracyjne |
| Wynik 55%, „5 z 7 dni z sesją”, „55% → 63% w 6 tygodni” | Dane demonstracyjne; po integracji tag „Przykład — dane demonstracyjne” zostaje albo wchodzą prawdziwe widoki |

## 4) Polityka prywatności

- `DirectObservation:` §3 mówi, że komunikacja marketingowa nie jest stosowana w wersji startowej, a strona zaprasza do newslettera. Odłożone do integracji (decyzja 2026-12-13). Jeśli newsletter nie powstaje, usunąć go ze strony. Jeśli powstaje, zmienić politykę przed startem przez `/legal-document-review`: cel, podstawa, dostawca wysyłki, czas przechowywania, wycofanie zgody (HP-18).
- Pozostałe luki w dokumencie są oznaczone `.todo-fill`.

## 5) Przed publikacją

Lista techniczna (ruch, zaślepki, numer wersji, `noindex`): `prototype/homepage-plansza/LAUNCH-CHECKLIST.md`, zadanie HP-15.

## 6) Wymagania przekazania

Przeniesione ze `specs/2026-12-05-homepage.md` (zamknięty).

**Zachowanie**
- Wszystkie przyciski diagnozy uruchamiają prawdziwą diagnozę bez konta (decyzja 2026-11-30).
- W aplikacji linki względne prototypu zastąpić routingiem aplikacji; sprawdzić kotwice menu (np. `/#mapa`).
- Obsłużyć `prefers-reduced-motion`, także w animowanych SVG ładowanych jako `<img>`.
- Zadanie demo działa bez konta: wybór odpowiedzi, trzy podpowiedzi, wyjaśnienie z fokusem, „Spróbuj ponownie”.

**Czego nie dodawać i nie obiecywać**
- Wynik to „orientacyjny poziom przygotowania”, nie prognoza wyniku CKE; bez sugestii certyfikatu CKE.
- Bez ceny pełnego dostępu, przycisku zakupu, opinii, statystyk, logotypów partnerów, funkcji AI i harmonogramu powtórek.
- GA4 ładuje się dopiero po zgodzie.

**Kryteria odbioru**
- [ ] Teksty zgodne 1:1 ze stroną plansza.
- [ ] Linki zaufania i prawne działają, bez 404.
- [ ] Bez numeru wersji prototypu, `.todo-fill` i placeholderów.
- [ ] Klawiatura i czytnik ekranu (zadanie, mapa); WCAG AA; stan umiejętności nie tylko kolorem.
- [ ] Przejrzane przy 390 px.

