# Discovery Review — strona główna (perspektywa rodzica, mobile first)

## Metadata

- `Date:` 2026-12-05
- `ReviewerRole:` UXDesignPod (AI, bez udziału użytkowników)
- `Scope:` UX + UI strony głównej `prototype/homepage-illustrated/` na telefonie, z perspektywy rodzica ucznia 7–8 klasy. Bez przepisywania copy (`docs/design/homepage-content.md` jest zatwierdzony — problemy z tekstem tylko zgłaszam).
- `Goal (ze specu):` rodzic ma uwierzyć, że diagnoza pokaże, co dziecko umie i co ćwiczyć dalej, i uruchomić bezpłatną diagnozę bez rejestracji (`specs/2026-12-05-homepage.md`).
- `ArtifactsReviewed:`
  - `prototype/homepage-illustrated/index.html`, `styles.css`, `main.js` (wersja 0.89)
  - cel CTA: `prototype/homepage-illustrated/diagnoza/` (stub)
  - zrzuty headless Chrome 390×844 (pierwszy ekran) i 390×pełna wysokość, pocięte na 16 ekranów; lokalny serwer `http://127.0.0.1:8767/`
- `Limits:` zrzuty statyczne — interakcje (zadanie, mapa, animacje) oceniane z kodu, nie z dotyku na prawdziwym telefonie. Animacje liczników w headless mogły nie dobiec do końca.
- `EvidenceLabels:` DirectObservation | Hypothesis | OpenQuestion

## 1) Podsumowanie

Pierwszy ekran działa dobrze: obietnica, główne CTA i uspokajający mikrotekst mieszczą się w 844 px. Słabszy jest **środek i dół strony**. Strona ma ok. 13 200 px (≈ 15,6 ekranu). Między kolejnymi CTA trzeba przewinąć 4–5,5 ekranu, a nagłówek na mobile nie ma ani CTA, ani nawigacji. Do tego dochodzą drobne niespójności w przykładowym wyniku i w tym, do kogo mówią poszczególne sekcje. Przed wdrożeniem trzeba też rozwiązać to, że CTA prowadzi do stuba.

## 2) Ustalenia według priorytetu

Waga: **P1** — blokuje cel (start diagnozy) · **P2** — utrudnia zrozumienie lub zaufanie · **P3** — kosmetyka.

### P1-1. Każde CTA prowadzi do strony „w przygotowaniu”

- `DirectObservation:` wszystkie 4 przyciski diagnozy linkują do `diagnoza/`. Tam jest tylko komunikat „Diagnoza · w przygotowaniu … Tu będzie działająca diagnoza.” i link powrotny.
- `Hypothesis:` w teście z rodzicami (Runda 1) kliknięcie CTA kończy ścieżkę ślepym zaułkiem. To zaburzy odbiór zaufania, choć nie dotyczy samego zadania (c), które mierzy tylko *znalezienie* CTA.
- `OpenQuestion:` czy na czas testu stub ma zbierać sygnał zainteresowania (np. „Powiadom mnie”)? Czy uruchomienie strony bez działającej diagnozy jest w ogóle dopuszczalne?

### P1-2. Na mobile nie ma stałego dostępu do CTA

- `DirectObservation:` poniżej 700 px `.top__nav` i `.top__cta` mają `display: none` (`styles.css:331–332`), a hamburgera nie ma. Przyciski diagnozy są mniej więcej na wysokości y ≈ 670 (hero), ≈ 4060 (po wyniku), ≈ 8170 (Free) i ≈ 12 780 (finał). Przerwy wynoszą ok. 3,4k, 4,1k i 4,6k px, czyli 4–5,5 ekranu.
- `DirectObservation:` FAQ (sekcja 07) nie zawiera CTA. Najbliższe jest dopiero w sekcji 08, ok. 1,5 ekranu niżej.
- `Hypothesis:` rodzic, który przekonał się w połowie strony (np. na mapie albo w „Dla rodzica”), musi albo wrócić do góry, albo przewinąć dalej. To dokładnie hipoteza (c) z Rundy 1 i ticket „Mobile chrome” w `docs/product/backlog.md`. Ten review ją potwierdza, ale tylko obserwacją, bez danych od użytkowników.
- Propozycja (do decyzji): kompaktowy sticky przycisk na dole albo w nagłówku, który pojawia się, gdy CTA z hero zniknie z ekranu, i chowa się przy CTA sekcji. Nawigację sekcji na mobile warto dodać tylko wtedy, gdy test pokaże, że jest potrzebna.

### P2-1. Przykładowy wynik nie jest spójny z paskami

- `DirectObservation:` pierścień pokazuje „41%” jako orientacyjny poziom. Paski obszarów mają wartości 82/74/71, 58/55/52 i 38/34/31 (`index.html:190–210`), co daje średnią ≈ 55%. Obszary z 71% są w grupie „Dobrze poszło”, a ogólny wynik 41% nazwano „Dobry punkt startowy”.
- `Hypothesis:` uważny rodzic (a tacy są docelowymi odbiorcami) zapyta, skąd 41%, skoro wszystkie paski są wyżej. To podważa wiarygodność wskaźnika, który i tak jest opisany jako „orientacyjny”.
- Propozycja: dopasować dane demo tak, żeby się bilansowały, albo dodać jednozdaniowe wyjaśnienie, skąd bierze się poziom (np. wagi tematów). To zmiana danych demonstracyjnych, nie copy.

### P2-2. Mieszane zwracanie się do rodzica i ucznia

- `DirectObservation:` hero mówi do rodzica („Twoje dziecko”, „Zacznijcie”). Sekcja 02 ma nagłówek „Twój plan na egzamin”, a kroki zwracają się do ucznia („Ucz się na własnym poziomie”, „żeby zobaczyć, co udało Ci się opanować”). W kroku 2 jest jednak zdanie do rodzica („Po założeniu konta rodzica możesz…”).
- `Hypothesis:` rodzic na chwilę traci pewność, czy strona jest dla niego, czy do przekazania dziecku. To hipoteza (d) z Rundy 1. Copy jest zatwierdzone, więc zostaje do decyzji właściciela po teście.
- **Rozstrzygnięte 2026-12-05:** strona mówi do rodzica (`docs/product/decisions.md`). Nowe brzmienie kroków i nagłówka zatwierdzone i wprowadzone tego samego dnia.

### P2-3. Premium „wkrótce” bez ceny i terminu

- `DirectObservation:` karta Premium ma listę 6 korzyści, nagłówek „wkrótce” i tekst „Przygotowujemy uruchomienie sprzedaży”. Nie ma widełek ceny, terminu ani sposobu, by dowiedzieć się o starcie. FAQ powtarza tę samą informację.
- `Hypothesis:` rodzic, który planuje budżet na naukę (alternatywą są korepetycje), nie ma punktu odniesienia. Dla części rodziców „0 zł teraz, nieznana cena później” obniża zaufanie.
- `OpenQuestion:` czy cena albo przedział jest już decyzją produktową, którą można pokazać? Czy zbieramy e-maile „powiadom o Premium”? (To decyzja biznesowa i prawna, czyli zgody RODO, a nie UI.)

### P2-4. Mapa umiejętności zajmuje ok. 2 ekrany na telefonie

- `DirectObservation:` na 390 px mapa to pionowa lista 9 węzłów z łukami. Od legendy do linku „Zobacz zakres materiału” zajmuje ok. 1700 px. Na wąskim ekranie łuki zależności nachodzą na siebie i nie mają podpisów.
- `Hypothesis:` rodzic łapie legendę (trzy stany) i pierwsze węzły, ale sens łuków („co wynika z czego”) na mobile ginie. Sekcja wydłuża drogę do CTA bez proporcjonalnego zysku. Warto rozważyć krótszy wariant mobilny (np. 4–5 węzłów albo zwinięcie) i sprawdzić to w teście, zanim cokolwiek zmienimy.

### P2-5. Sekcja „Dla rodzica” powtarza tę samą myśl

- `DirectObservation:` dwa punkty brzmią prawie tak samo: „Widzisz, nad czym dziecko pracuje i gdzie potrzebuje wsparcia” oraz „Możesz sprawdzić, nad czym dziecko pracuje i co udało mu się poprawić”.
- `Hypothesis:` to jedyna sekcja pisana wprost do rodzica-kupującego, a nie daje mu drugiego konkretnego powodu (np. czas, spokój, mniej kontroli „nad głową”). Zgłoszone jako copy. Zmiana wymaga zgody właściciela.

### P3-1. Literówka w zatwierdzonym copy — poprawione 2026-12-05

- `DirectObservation:` „gdzie potrzebuje wsparcia .” ma spację przed kropką, zarówno w `index.html:296`, jak i w `docs/design/homepage-content.md:107`. Poprawka wymaga zgody, bo dotyczy zatwierdzonego copy.

### P3-2. Małe cele dotyku w stopce — poprawione 2026-12-05 (44 px na mobile)

- `DirectObservation:` linki w stopce są w wierszach co ok. 29 px, obok siebie po dwa.
- `Hypothesis:` to poniżej zalecanych ok. 44 px, więc łatwo o pomyłkę palcem. Wystarczy zwiększyć odstęp pionowy.

### P3-3. Znacznik wersji widoczny w nagłówku — dopisane do `LAUNCH-CHECKLIST.md`

- `DirectObservation:` obok logo widać numer wersji prototypu.
- Do ukrycia przed publicznym wdrożeniem (pozycja na `LAUNCH-CHECKLIST.md`, jeśli jeszcze jej tam nie ma).

### P3-4. Nieaktywny przycisk „Sprawdź odpowiedź” — poprawione 2026-12-05 (obrys zamiast szarej pigułki)

- `DirectObservation:` przed wyborem odpowiedzi przycisk jest szary z białym tekstem o niskim kontraście. Tytuł zadania („Sprawdź, jak pomagamy zrozumieć błędy”) zaczyna się już na pierwszym ekranie, ale same opcje są dopiero na drugim.
- `Hypothesis:` część rodziców może nie zauważyć, że zadanie jest interaktywne. Pomóc może krótka wskazówka „Wybierz odpowiedź” albo wyraźniejszy stan nieaktywny.

## 3) Co działa (zostawić)

- `DirectObservation:` pierwszy ekran ma jasną obietnicę, jedno CTA (y ≈ 670 z 844) i mikrotekst „Bez rejestracji · Około 15 minut · Wynik od razu”, który odpowiada na trzy główne obawy przed kliknięciem.
- `DirectObservation:` przykładowe zadanie pokazuje metodę, zamiast o niej opowiadać: są stopniowane podpowiedzi (1/3 → 3/3) i osobne wyjaśnienie każdego błędnego wyboru (`main.js:50–55`).
- `DirectObservation:` wiele razy pada zastrzeżenie, że wynik to „orientacyjny wskaźnik, nie prognoza wyniku egzaminacyjnego” (wynik, sekcja 06, FAQ). Jest uczciwie i bez obietnic na wyrost.
- `DirectObservation:` FAQ odpowiada na realne pytania rodzica (e-mail dziecka, darmowa sesja, konto).
- `DirectObservation:` są podstawy dostępności: skip link, `:focus-visible`, `aria-live` przy podpowiedziach, opisy `aria-label` ilustracji, a animacje liczników respektują `prefers-reduced-motion`.

## 4) Proponowane następne kroki

1. **Przed Rundą 1:** zdecydować o P1-1 (co widzi rodzic po kliknięciu CTA w teście) i o P2-1 (dane demo). Obie zmiany są małe i nie dotykają copy.
2. **Runda 1 bez zmian w P1-2 i P2-2.** To dokładnie hipotezy (c) i (d), więc lepiej je zmierzyć, niż poprawiać na ślepo. Do notatek z testu warto dopisać obserwację mapy (P2-4) i Premium (P2-3).
3. **Po teście:** decyzje zapisać w `docs/design/ux-decisions.md`, a P3-1 i P2-5 przedstawić jako propozycję zmiany copy do zatwierdzenia.
