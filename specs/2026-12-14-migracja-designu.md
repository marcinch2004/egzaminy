# Spec: migracja designu „plansza” do aplikacji — plan

- `Summary:` Plan przeniesienia design systemu plansza do całej aplikacji egzaminy.net: ekrany aplikacji dostają nowy wygląd bez zmian w tekstach, a strony publiczne przechodzą z prototypu razem z treścią (§8).
- `Status:` ready (etap 3.1 i etapy 4–8; pilot zaakceptowany 2026-12-14); decyzje do części 3.2–3.4 podjęte, czekają na teksty z §8
- `OwnerDecisionNeeded:` no — §8.4 rozstrzygnięte 2026-12-14; pytania do prawnika w HP-24
- `Prototype:` `prototype/homepage-plansza/` (wersja 1.47, commit `0e310dc`)
- `Decisions:` `DESIGN.md`; `docs/product/decisions.md` — 2026-12-13 i 2026-12-14 (w tym „Migracja designu do aplikacji”)
- `LabelsUsed:` DirectObservation | VerifiedFact | Proposal

Ścieżki `web/…` i `ui-design/…` dotyczą repozytorium aplikacji (`egzaminy`). Stan aplikacji sprawdzony na commicie `d6b2782`. Lista rzeczy do podłączenia i potwierdzenia zostaje w `2026-12-13-integracja-z-aplikacja.md`; ten plan jej nie powtarza.

## 1) Cel i granice

Po migracji każdy ekran aplikacji używa kolorów, pisma, odstępów i komponentów planszy, a aplikacja robi i mówi to samo co dziś.

**Zasada na czas migracji** (nie dotyczy stron publicznych z §8)**:** teksty, adresy, zapytania do API i kolejność kroków się nie zmieniają. Testy aplikacji szukają elementów głównie po tekście i roli, więc pilnują tej zasady. Gdy test tekstu nie przechodzi, błąd jest w migracji, a nie w teście.

**Poza zakresem:** cennik ze sprzedażą i newsletter (§6); e-maile, ryciny w zadaniach i panel fabryki (`factory/panel.html`).

## 2) Co zastaliśmy

| Obszar | Aplikacja dziś | Plansza | Wniosek |
|---|---|---|---|
| Style | jeden plik `web/src/index.css`, 6884 linie, 673 klasy | `styles.css` + `home.css`, zwykły CSS | Nie trzeba nowych narzędzi ani bibliotek |
| Nazwy klas | `.landing-*`, `.auth-*`, `.diagnostic-*`… | `.part`, `.sheet`, `.btn`… | Powtarzają się tylko `.brand` i `.sr-only`; oba arkusze mogą działać obok siebie |
| Kolory | zmienne `--color-*`, prawie bez kolorów wpisanych ręcznie | 14 kolorów i role | Podmiana wartości zmiennych przemaluje prawie całą aplikację |
| Pismo | Inter lub krój systemowy; 110 ze 194 rozmiarów spoza skali planszy, w tym 11, 12 i 13 px | 3 kroje, stopnie 14/16/18/22/28 | Rozmiary trzeba poprawić ręcznie, ekran po ekranie |
| Kształt | narożniki 8–24 px, pigułki, 23 cienie, 9 gradientów | narożnik 3 px, bez cieni i gradientów | Część załatwią zmienne, resztę trzeba usunąć |
| Motyw ciemny | jest na każdym ekranie, domyślnie według systemu | **nie ma** | Osobny etap 7 (D1) |
| Stany umiejętności | zielony, żółty, czerwony | kobalt, musztarda, koral i kształt znaku | Nowe kolory i znaki (D2) |
| Zasięg | 5 grup ekranów: publiczne, konto, uczeń, rodzic, personel | tylko strony publiczne | Brakuje komponentów (§4) |

Lokalny `main` aplikacji jest 34 commity za `origin/main`, a zmieniły się tam też pliki w `web/`. Migracja zaczyna się od aktualizacji.

## 3) Decyzje (2026-12-14)

| Id | Decyzja | Co z niej wynika |
|---|---|---|
| **D1** | Motyw ciemny dorobimy na podstawie nowego designu, w osobnym kroku. | Etapy 1–6 robimy tylko w motywie jasnym, ciemny powstaje w etapie 7. Do tego czasu aplikacja jest zawsze jasna, a przełącznik motywu jest ukryty. Zapisany wybór użytkownika zostaje w przeglądarce i zadziała znowu po etapie 7. |
| **D2** | Stany umiejętności zmieniają kolory: zielony → kobalt, żółty → musztarda, czerwony → koral, zawsze ze znakiem i słowem. | API i nazwy stanów bez zmian. Czwarty stan, szary, potrzebuje własnego znaku (§4). |
| **D3** | Nowy design zastępuje stary w repozytorium aplikacji. | Treść `ui-design/design-system-foundations.md` zastępujemy zasadami planszy pod tą samą ścieżką (etap 1). Stary dokument zostaje obok jako `ui-design/design-old.md`, tylko do wglądu. Od tej chwili rządzi ten plik, a to repozytorium zostaje miejscem prototypów. |
| **D4** | Panel personelu na razie bez przebudowy układu. | Tylko kolory, pismo i wspólne komponenty (etap 6). |
| **D5** | Strona główna i podstrony z prototypu wchodzą do migracji razem z treścią. | Etap 3 dzieli się na 3.1–3.4 (§5, §8). Strony głównej nie przebudowujemy najpierw z dzisiejszymi tekstami, żeby nie robić jej dwa razy. |

Plik w `ui-design/` fabryka aplikacji obejmuje, a D1 i D2 zmieniają to, co widzą uczeń i rodzic. **Właściciel aplikacji wyraził zgodę 2026-12-14** na zmiany widoczne dla ucznia i rodzica i na zastąpienie dokumentu designu (`CLAUDE.md` aplikacji, „Always the Owner's”).

## 4) Czego brakuje w design systemie

`DESIGN.md` opisuje strony publiczne. Zgodnie z The System First Rule najpierw projektujemy i zapisujemy komponent, potem go używamy.

| Brak | Gdzie potrzebny | Propozycja wyjściowa |
|---|---|---|
| Pole formularza, lista wyboru, checkbox | konto, rodzic, personel | `raised`, obrys 1.5 px `ink-2` (8,0:1). Obrys `rule` ma tylko 1,6:1, czyli za mało dla pola. |
| Przycisk drugorzędny, cichy i usuwający | wszędzie | Obrys `ink`, `.link-btn`, obrys i tekst `coral-ink`. Dziś `DESIGN.md` mówi, że `.btn` prowadzi tylko do diagnozy; w aplikacji będzie to główna akcja ekranu. |
| Komunikat: błąd, sukces, informacja | wszędzie | `.sheet` ze znakiem i tekstem; błąd w `coral-ink`, sukces w kobalcie |
| Powłoka aplikacji: pasek, menu boczne, szuflada | rodzic, uczeń | papier i linie `rule`, aktywna pozycja jak w headerze planszy |
| Tabela, lista sesji, plakietka stanu | rodzic, personel | `.rows` i `.tag` |
| Znak stanu „szary” (za mało danych) | uczeń, rodzic | okrąg z przerywanym obrysem `ink-2` |
| Ładowanie, pusty ekran, błąd ekranu | wszędzie | `.sheet`, bez nowych rysunków |
| Pozostałe typy odpowiedzi: otwarta, Prawda/Fałsz, dopasowanie, pole matematyczne, karty rozumowania | uczeń | te same cztery stany co w `answer-option` |

Znaki `√ ≤ ≥ π °` i wzory MathML trzeba sprawdzić w nowych krojach; pliki fontów zawierają tylko zestaw `latin` i `latin-ext`.

## 5) Etapy

Każdy etap to osobna gałąź i osobne scalenie. Po każdym aplikacja nadaje się do wydania. Wielkość: S — jedna sesja, M — dwie–trzy, L — cztery i więcej (szacunek).

### Etap 0 — przygotowanie (S) — zrobiony 2026-12-14
- Zaktualizować `main`, uruchomić testy i zapisać ich wynik jako punkt odniesienia.
- Zrobić zrzuty wszystkich ekranów przy 360 i 1280 px, w obu motywach.
- Zapisać zgodę Właściciela aplikacji na D1–D3.

**Gotowe, gdy:** testy są zielone, a do każdego ekranu jest zrzut „przed”.

**Wynik:** `main` na commicie `ecea95d`; 837 testów jednostkowych i 60 testów przeglądarkowych przechodzi, 5 przeglądarkowych jest pominiętych, bo wymagają osobnych danych (m.in. codzienna nauka i sprawdzian; uruchomić przed etapem 4). Zrzuty, skrypt i wyniki są w `.dev/migracja-designu/` w repozytorium aplikacji, poza gitem. Błąd sprzed migracji: strona główna przewija się w bok przy 360 px.

### Etap 1 — fundament (M)
- `web/src/styles/fonts.css` i pliki krojów z licencjami; `web/src/styles/tokens.css` z kolorami, rolami i skalami planszy.
- **Most:** stare zmienne `--color-*`, `--radius-*`, `--shadow-*` dostają wartości z ról planszy, np. `--color-brand-primary: var(--action)`. Cała aplikacja zmienia wygląd naraz, bez zmian w komponentach.
- Przyciski, linki, focus, pola, komunikaty, znak marki. Usunąć gradienty i cienie.
- Wyłączyć motyw ciemny i ukryć przełącznik (D1). Testy przeglądarkowe, które sprawdzają motyw ciemny, pomijamy z dopiskiem „etap 7”, a nie usuwamy.
- Skopiować stary dokument do `ui-design/design-old.md` z dopiskiem na górze, że nie obowiązuje, i zastąpić treść `ui-design/design-system-foundations.md` (D3). Wygląd bierzemy z planszy; zasady zachowania ekranów ze starego rozdziału 8 (np. kolejność pomocy w zadaniu, brak liczby w wyniku gościa) zostają.
- Zmienić testy przeglądarkowe, które wymagają starego wyglądu: narożnik 16 px (5 miejsc) i cień przy zaznaczonym polu (1 miejsce), w `responsive-design.spec.ts` i `evaluation-entry-point.spec.ts`. To wyjątek od zasady z §1, bo sprawdzają styl, a nie tekst.
- Zmienić zdanie o kolorach na stronie głównej (§6).
- `prefers-reduced-motion` działa od początku (w prototypie jest wyłączone).
- Przenieść `tokens.test.mjs` do testów aplikacji: kolor, rozmiar i narożnik tylko z tokenów. Nieprzerobione części starego arkusza są na liście wyjątków, która z każdym etapem się skraca.

**Gotowe, gdy:** żaden ekran nie ma indygo, gradientu ani cienia, kontrast spełnia WCAG AA, a dokument w `ui-design/` opisuje nowy design.

### Etap 2 — pilot na trzech ekranach (M)
Zadanie w codziennej nauce, rejestracja i karta dziecka u rodzica. Razem wymagają prawie wszystkich komponentów z §4.

**Gotowe, gdy:** właściciel zaakceptował trzy ekrany na telefonie i komputerze, a komponenty są opisane w design systemie. **Bez tej akceptacji nie ruszają dalsze etapy.**

**Wynik:** właściciel zaakceptował trzy ekrany 2026-12-14. Commity `891c1e6` i `2fe09d1` są na `origin/main`. Zostało: opisać komponenty z pilota w `ui-design/design-system-foundations.md` (razem z zaległą wymianą tego dokumentu z etapu 1).

### Etap 3 — strony publiczne i wejście (L)
Cztery części, każda to osobna gałąź i osobne scalenie. Szczegóły łączenia są w §8. Numery etapów 4–8 się nie zmieniają, bo odwołują się do nich testy aplikacji.

| Część | Co robimy | Zależy od | Wielkość |
|---|---|---|---|
| **3.1 Rama i wejście** | wspólny nagłówek i stopka; logowanie i rejestracja, `/claim`, `/join`, `/status`, 404 i wynik gościa w nowym układzie, z dzisiejszymi tekstami | — (pilot zaakceptowany) | M |
| **3.2 O nas i Zakres materiału** | `/o-nas` i `/zakres-materialu` z treścią prototypu | 3.1; zgoda na teksty; Zakres według P3 i P4; opis zespołu, zdjęcie i e-mail (O nas). Zakres może wejść pierwszy | S |
| **3.3 Strona główna** | nowa strona główna w miejsce dzisiejszej, z działającym startem diagnozy | 3.1 i 3.2; według P1–P5 | M |
| **3.4 Regulamin i polityka prywatności** | obie strony i linki do nich przy zgodach | 3.1; gotowe teksty prawne (HP-22–HP-25), według P6 | S |

Do czasu 3.3 strona główna zostaje taka jak po etapie 1. Gdy 3.2–3.4 czekają na teksty, można robić etapy 4–6.

**Gotowe, gdy:** każda część spełnia te kryteria z §8.5, które jej dotyczą.

### Etap 4 — uczeń (L)
Start, diagnoza, codzienna nauka, podsumowanie, sprawdzian i karty rozumowania. Wszystkie typy zadań, podpowiedzi, klawiatura matematyczna. Ryciny zadań zostają na jasnym tle.

### Etap 5 — rodzic (M)
Powłoka z menu, pulpit, dzieci, postępy, przegląd sesji i sprawdzianu, raport tygodniowy, urządzenia, usuwanie konta.

### Etap 6 — personel (S)
Zakres według D4. Ekran „Zobacz jak uczeń” ma wyglądać dokładnie jak ekran ucznia z etapu 4.

### Etap 7 — motyw ciemny (M)
- Punkt wyjścia: role „na tuszu” (`.map` w `styles.css`), które mają policzony kontrast. Dobrać brakujące wartości: tło strony i karty, wybrana odpowiedź, tekst błędu, pole formularza, przycisk.
- Uzgodnić, czy motyw ciemny obejmuje strony publiczne, czy tylko aplikację po zalogowaniu.
- Najpierw trzy ekrany z pilota do akceptacji, potem reszta. Komponenty się nie zmieniają, zmieniają się tylko wartości ról.
- Przywrócić przełącznik i pominięte testy.

**Gotowe, gdy:** wszystkie objęte ekrany są sprawdzone w obu motywach, a kontrast spełnia WCAG AA.

### Etap 8 — porządki (S)
Usunąć most, stare klasy i listę wyjątków z testu.

**Gotowe, gdy:** w `web/src` nie ma żadnej zmiennej `--color-*`.

### Sprawdzenie na końcu każdego etapu
- `npm run lint`, `npm run typecheck`, `npm test`, `npm run e2e:image`.
- Nazwy klas, których używają testy, zostają. Jeśli nazwa musi się zmienić, test zmienia się w tym samym commicie.
- Zrzuty „przed” i „po” przy 360 i 1280 px, w motywie jasnym (od etapu 7 w obu): ładowanie, pusty ekran, błąd, sukces, długi tekst. Strony publiczne także przy 960 i 1440 px.
- Klawiatura, focus i cele dotyku co najmniej 44 px.

## 6) Odłożone

Na później, po migracji: newsletter (HP-18), cennik ze sprzedażą i GA4 z banerem zgód. Sprzeczności między planszą a aplikacją są teraz decyzjami w §8.4.

Nagłówek „Korepetytor, który pamięta każdy błąd.” kończy się kropką, a nad nagłówkami stoją krótkie etykiety. `DESIGN.md` zabrania obu rzeczy; to znane wyjątki, które znikną w etapie 3.3.

**Jeden tekst nie może czekać:** „Zielone, żółte, czerwone. Widzisz luki, zanim pokaże je egzamin.” na stronie głównej przestanie być prawdą po D2. Nowy tekst, zaakceptowany 2026-12-14, wchodzi w etapie 1 razem z kolorami: „Widzisz, co już idzie dobrze, a co warto powtórzyć, zanim pokaże to egzamin.”

## 7) Ryzyka

| Ryzyko | Co robimy |
|---|---|
| Od etapu 1 do 7 użytkownicy nie mają motywu ciemnego | Etap 7 zaraz po etapie 6. Jeśli to za długo, można go przesunąć zaraz za etap 4, gdy gotowe są ekrany ucznia |
| Most zmienia też ekrany, których nikt nie obejrzał | Zrzuty wszystkich ekranów w etapie 0 i porównanie po etapie 1 |
| Kobalt znaczy naraz „wybrane”, „poprawne” i „dobrze poszło” | Stan zawsze ma też znak i słowo; sprawdzamy w pilocie |
| Szeryf i wąski krój są słabo czytelne w zadaniach na telefonie | Pilot obejmuje długie zadanie z ułamkami przy 360 px |
| Równoległe zmiany w `web/` na `origin/main` | Krótkie gałęzie, scalanie po każdym etapie |
| Design zmienia się w trakcie (cztery decyzje o kolorach i odpowiedziach z 2026-12-14; wariant `homepage-plansza-warm` niezacommitowany) | Wzorcem jest wersja 1.47. Późniejsza zmiana kolorów to zmiana w `tokens.css` |
| Fonty ważą 332 KB | Ładują się tylko używane kroje i wagi; Barlow Condensed 800 nie jest używany w arkuszach planszy, więc go nie przenosimy |
| Strona główna obiecuje coś, czego aplikacja nie robi | Każde zdanie o produkcie sprawdzamy w aplikacji przed 3.3 (§8.4 i `2026-12-13-integracja-z-aplikacja.md` §3) |
| Teksty prawne się opóźnią | 3.4 nie blokuje innych etapów; blokuje publiczne otwarcie |

## 8) Strony publiczne: przeniesienie i połączenie z aplikacją

Wzorcem jest `prototype/homepage-plansza/` w wersji 1.49.

### 8.1 Co przenosimy

| Strona | Adres w aplikacji | Dziś w aplikacji | Czego brakuje w prototypie | Część |
|---|---|---|---|---|
| Strona główna | `/` | inna strona pod tym adresem | zgodności z aplikacją (§8.4) | 3.3 |
| O nas | `/o-nas` | nie ma | opisu zespołu, własnego zdjęcia (teraz jest zastępcze), adresu e-mail | 3.2 |
| Zakres materiału | `/zakres-materialu` | nie ma | przykładowego wyniku i oferty zgodnych z P3 i P4 | 3.2 |
| Polityka prywatności | `/polityka-prywatnosci` | nie ma | danych administratora, dostawców, okresów przechowywania, podstawy prawnej dla danych dziecka, daty | 3.4 |
| Regulamin | `/regulamin` | nie ma | danych usługodawcy, zasad kont i linku dla dziecka, trybu rozwiązania umowy, daty | 3.4 |
| Diagnoza (`/diagnoza/`) | nie przenosimy | działa: start na `/`, zadania na `/guest/diagnostic` | to tylko zaślepka | — |

Nie przenosimy też `o-nas/warianty/`, szkiców ilustracji, zdjęcia zastępczego, numeru wersji przy logo ani `noindex`.

### 8.2 Nagłówek i stopka (3.1)

Jeden nagłówek i jedna stopka dla wszystkich stron publicznych. Ekrany po zalogowaniu zachowują własne menu.

| Element | Aplikacja dziś | Prototyp | Po połączeniu |
|---|---|---|---|
| Logo i podpis | logo | logo, „Matematyka · Egzamin ósmoklasisty 2027” | jak w prototypie |
| Menu | brak | 5 sekcji strony głównej, na węższych ekranach rozwijane | jak w prototypie, od 3.3; wcześniej tych sekcji nie ma |
| Logowanie | „Zaloguj się” | brak | zostaje; na telefonie w rozwijanym menu |
| Główny przycisk | brak | „Rozpocznij bezpłatną diagnozę” | prowadzi do startu diagnozy na stronie głównej; gdy diagnoza jest zamknięta: „Załóż konto rodzica” |
| Przełącznik motywu | ukryty do etapu 7 | brak | miejsce dla niego ustala etap 7 |
| Stopka: sekcje | brak | 7 sekcji strony głównej | jak w prototypie, od 3.3 |
| Stopka: podstrony | brak | 4 podstrony | każdy link pojawia się razem ze swoją stroną |
| Stopka: aplikacja | „Zaloguj się”, „Dołącz z kodem”, „Stan systemu” | brak | zostają |

Na logowaniu, rejestracji, `/claim` i `/join` nagłówek ma tylko logo, żeby nie odciągał od formularza. Stopka jest pełna.

### 8.3 Strona główna (3.3)

Bierzemy układ i teksty prototypu, a z aplikacji to, co działa:

| Część | Skąd | Uwaga |
|---|---|---|
| Otwarcie ze schematem | prototyp | zamiast samego przycisku wchodzi formularz startu z aplikacji |
| Start diagnozy | aplikacja | zostają wszystkie stany: otwarta, zamknięta, limit, błąd, przeglądarka z kontem ucznia |
| Linki „Załóż konto rodzica” i „Mam kod od rodzica” | aplikacja | zostają przy formularzu |
| Przykładowe zadanie z trzema podpowiedziami | prototyp | to samo zadanie o rowerze, teraz klikalne; używa komponentów odpowiedzi z pilota |
| Wynik, mapa, rodzic i uczeń, oferta, dlaczego my, pytania, zamknięcie | prototyp | według decyzji z §8.4 |
| Dzisiejsze sekcje: trzy kroki, dla rodzica, dla ucznia, lista 15 umiejętności, „Mówimy wprost” | — | znikają; ich temat jest w sekcjach prototypu |

**Jak to zrobić najprościej**
1. Każda strona to komponent w `web/src/features/` i trasa w `AppRoutes.tsx`. Bez nowych bibliotek; serwer odda nowe adresy bez zmian w konfiguracji.
2. HTML przepisujemy na komponenty. Z CSS dodajemy tylko to, czego nie wniósł już pilot; wartości biorą się z `tokens.css`.
3. Skrypty prototypu (`main.js`, `site-nav.js`) przepisujemy na małe komponenty: menu, dolny pasek na telefonie, zadanie, mapa. Nie ładujemy ich obok Reacta.
4. Dzisiejsze testy strony głównej szukają starych tekstów. Testy tekstów zmieniamy w tym samym commicie, a testy startu diagnozy zostają.

**Na co uważać**
- Link z podstrony do sekcji, np. `/#mapa`, wymaga obsługi przewijania: React Router sam tego nie robi.
- Na stronie jest jeden `<main>` i obejmuje dziś wszystko; nagłówek i stopka powinny stać poza nim.
- Każda strona ma własny tytuł i opis.
- Ruch wyłącza się przy `prefers-reduced-motion`; w prototypie jest to wyłączone na czas testów.
- Mapa z klawiatury: jeden przystanek Tab i strzałki (HP-21), przed wydaniem 3.3.

### 8.4 Decyzje (2026-12-14)

Właściciel aplikacji podjął je 2026-12-14, po sprawdzeniu faktów w aplikacji i prototypie. Poprawione zdania, których nie ma jeszcze w prototypie, pokazujemy mu do akceptacji przed scaleniem.

| Id | Decyzja | Co z niej wynika | Część |
|---|---|---|---|
| **P1** | Strona główna ma teksty prototypu. | Poprawiamy tylko to, co przeczy aplikacji, np. „Nie widzisz każdego zadania z osobna”: dzisiejsza strona obiecuje rodzicowi podgląd zadań i odpowiedzi. | 3.3 |
| **P2** | Pytanie o klasę 7 lub 8 zostaje w formularzu startu. | Aplikacja wylicza z klasy rok egzaminu. Reszta strony bez zmian. | 3.3 |
| **P3** | Przykładowy wynik bez konta wygląda jak w aplikacji. | Poziom słowami i fakty w działach („3 z 4 poprawnie”), bez 55% i bez ocen tematów; także w Zakresie materiału. Znika pytanie o „procent przygotowania”. Procenty w części o postępach rodzica zostają, bo aplikacja je tam pokazuje. | 3.2 (Zakres), 3.3 |
| **P4** | Oferta opisuje to, co aplikacja daje dziś. | Po założeniu konta codzienna nauka, postępy i raporty są bezpłatne w okresie próbnym, z jego datą. Znikają „jedna sesja próbna”, „wkrótce” i newsletter, także w Zakresie materiału. Przed wydaniem sprawdzić na produkcji datę końca (podręcznik: do końca 30 czerwca 2027) i że limit sesji jest wyłączony. | 3.2 (Zakres), 3.3 |
| **P5** | Mapa ma 9 tematów, a nazwy stanów są wszędzie z prototypu. | Przy mapie dopisek, że to wybór tematów, i link do pełnego zakresu. Nazwy: „Dobrze poszło”, „Warto utrwalić”, „Warto powtórzyć” oraz „Do sprawdzenia”, gdy danych jest za mało. Zmieniają się też teksty na ekranach ucznia (etap 4) i rodzica (etap 5); to wyjątek od zasady z §1. | 3.3, etapy 4 i 5 |
| **P6** | Publikujemy regulamin i politykę z tego repozytorium, z nowymi numerami wersji (np. `terms-v2`, `privacy-v2`). Robimy to w 3.4. | Najpierw Właściciel potwierdza, że osoba wskazana przy porzuconej karcie `FAC-89` nie robi tego równolegle. Trzy poprawki w polityce: HP-22. Pozostałe rozbieżności z aplikacją: HP-23 i HP-25. | 3.4 |

**Otwarte, dla prawnika (HP-24):** czy dotychczasowi rodzice muszą zaakceptować dokumenty ponownie i jaka jest podstawa prawna przetwarzania danych dziecka.

### 8.5 Gotowe, gdy

- [ ] Wszystkie linki w nagłówku i stopce działają, także z podstron do sekcji strony głównej.
- [ ] Diagnozę da się zacząć ze strony głównej, a gdy to niemożliwe (zamknięta, limit, konto ucznia), strona mówi dlaczego albo prowadzi dalej.
- [ ] Nie ma tekstów zastępczych w nawiasach kwadratowych, zdjęcia zastępczego ani oznaczenia „wersja robocza”.
- [ ] Regulamin i polityka są podlinkowane wszędzie, gdzie rodzic je akceptuje: przy rejestracji, dodawaniu dziecka i zapisie wyniku gościa.
- [ ] Właściciel zaakceptował każdą stronę na telefonie i komputerze.
- [ ] Przeszło sprawdzenie z końca §5.
