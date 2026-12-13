# Product

<!-- impeccable:product-schema 1 -->

> **Ten plik jest skrótem.** Źródłem prawdy o produkcie jest
> `docs/product/product-context.md`, a późniejsze ustalenia są w
> `docs/product/decisions.md`. Jeśli ten plik się z nimi nie zgadza,
> obowiązują tamte dokumenty, a ten plik trzeba poprawić.
> Skrót powstał 2026-12-06.

## Platform

web

## Users

- **Rodzic ucznia 8. klasy** jest głównym adresatem publicznej strony i
  osobą, która decyduje o zakupie. Zwykle szuka pomocy wieczorem, gdy
  egzamin się zbliża. Chce wiedzieć, czy dziecko pracuje, czy robi
  postępy i na co zwrócić uwagę, ale nie chce codziennie szukać zadań,
  sprawdzać ich i planować powtórek. Obawia się dodatkowego kosztu,
  nieskuteczności, niechęci dziecka i obietnic bez pokrycia.
- **Uczeń 8. klasy** (mniej więcej 14 lat) jest głównym użytkownikiem
  aplikacji. Potrzebuje jasnego następnego zadania, trudności dopasowanej
  do swojego poziomu, podpowiedzi zamiast samej oceny i krótkiego,
  przewidywalnego rytmu. Nie może czuć się zawstydzony błędami. Aplikacja
  ma być przyjazna nastolatkom, ale nie infantylna.
- **Twórcy** to mały zespół. Rozwiązania muszą być tanie we wdrożeniu,
  korzystać ze wspólnych komponentów i wymagać niewiele codziennej obsługi.

## Product Purpose

egzaminy.net przygotowuje uczniów do egzaminu ósmoklasisty z matematyki
(start: rocznik 2027). Organizuje naukę za ucznia i odciąża rodzica.
Wszystko zaczyna się od diagnozy umiejętności. Potem uczeń dostaje
codzienną sesję zadań (około 15 minut) dobieraną adaptacyjnie na podstawie
mapy powiązanych umiejętności. Do zadań są stopniowane podpowiedzi,
wyjaśnienia błędów i powtórki. Rodzic ogląda postępy w osobnym, zwięzłym
panelu.

**Sukces publicznej strony:** rodzic rozumie, dla kogo jest produkt i co
dostanie, a potem uruchamia bezpłatną diagnozę.

## Positioning

Wyróżnikiem jest ciągłość procesu: diagnoza → dopasowanie → ćwiczenie →
wyjaśnienie → powtórka → postęp. Arkusze CKE, repetytoria i portale dają
zadania, ale nie układają ich w spersonalizowany codzienny plan. Gdy uczeń
ma trudność z trudniejszym zagadnieniem, aplikacja może wrócić z nim do
umiejętności bazowych (np. procenty → ułamki).

Aplikacja **uzupełnia** szkołę i korepetycje, a nie je zastępuje. Tej
przewagi nie wolno przedstawiać jako potwierdzonej rynkowo.

## Operating Context

- **Publiczna ścieżka (docelowa):** homepage → „Rozpocznij bezpłatną
  diagnozę” → uczeń rozwiązuje diagnozę bez konta i od razu widzi wynik →
  opcjonalne konto rodzica → link dostępu dla dziecka → jedna bezpłatna
  sesja próbna.
- **Rytm nauki:** codzienna sesja i podsumowanie (np. „+2%”, przykład).
  Ponowna diagnoza odbywa się mniej więcej co 3 tygodnie (założenie).
- **Rodzic:** panel i e-mail. Widzi ogólny wskaźnik przygotowania, zmiany
  w czasie, opanowanie obszarów, obszary do uwagi, wykonanie sesji i
  sygnał nieaktywności. **Nie widzi** poszczególnych zadań ani przebiegu
  sesji.
- **Materiały źródłowe:** wymagania i materiały egzaminacyjne CKE.

## Capabilities and Constraints

- **Działa w becie (dla zaproszonych):** diagnoza, mapa umiejętności,
  rozwiązywanie zadań, podpowiedzi i wyjaśnienia, adaptacyjny dobór i
  powtórki, statystyki, konto rodzica z dostępem dziecka. „Działa” znaczy
  „zaimplementowane”, a nie „publicznie dostępne” ani „przetestowane z
  uczniami”.
- **Jeszcze nie ma:** płatności, publicznego uruchomienia, testów na grupie
  uczniów, kompletu podstron i SEO. Przyciski diagnozy prowadzą na razie
  do zaślepki `/diagnoza/`.
- **Pełny dostęp:** jednorazowy zakup ważny do dnia egzaminu, bez subskrypcji.
  Na stronie widnieje jako „wkrótce”, **bez ceny**. 199 zł to wyłącznie
  założenie wewnętrzne. Nie budować działającego przycisku zakupu.
- **Publiczna strona:** statyczny HTML/CSS/JS w
  `prototype/homepage-plansza/`, publikowany przez GitHub Pages.
- **Terminologia:** odróżniać *wskaźnik opanowania umiejętności* od
  *ogólnego wskaźnika przygotowania*. Żaden z nich nie jest prognozą
  wyniku CKE.
- **Nieustalone:** liczba zadań w sesji, wzory wskaźników, częstotliwość
  ponownej diagnozy, próg nieaktywności, harmonogram e-maili, oferta dla
  7. klasy. Tych wartości nie wolno wymyślać.

## Brand Commitments

- Nazwa: **egzaminy.net** (zapis małymi literami).
- Strona główna zwraca się do **rodzica**. Uczeń występuje w trzeciej
  osobie (decyzja z 2026-12-05).
- Ton: prosta polszczyzna, spokojny, rzetelny i życzliwy. Błąd nazywamy
  wprost, ale bez oceniania. Nie straszymy i nie tworzymy presji.
- Zatwierdzona treść jest w `docs/design/homepage-content.md`. Zmiany
  wchodzą dopiero po akceptacji propozycji przez właściciela (decyzja z
  2026-12-06).
- Kierunek wizualny „Punkt, linia, okrąg” jest zatwierdzony w
  `DESIGN.md` (układ sekcji homepage: `docs/design/design-direction.md`
  §8). Ilustracje figuratywne powstają
  według skilla `illustration-direction`.

## Evidence on Hand

- Ekrany produktu: `docs/design/references/wynik_diagnozy.png` i
  `docs/design/references/egzaminy.net - przykladowe zadanie.png`.
- Dwa źródłowe dokumenty CKE, opisane na `/zakres-materialu/`.
- Ilustracje w `prototype/homepage-plansza/illustrations/`.
- **Brak (nie wolno tego zmyślać):** opinii, wyników uczniów, danych o
  skuteczności, liczby użytkowników, nazwisk zespołu (podamy je przed
  publikacją), adresu kontaktowego (na razie mock-up), prawdziwego zdjęcia
  twórców i certyfikacji CKE. Dane na makietach zawsze oznaczamy jako
  demonstracyjne.

## Product Principles

1. **Uczciwość ponad obietnice.** Nie przedstawiamy hipotez jako faktów.
   Wskaźnik nie jest prognozą wyniku, CKE niczego nie certyfikuje, a
   status bety i pełnego dostępu jest pokazany zgodnie z prawdą.
2. **Zdejmujemy pracę z rodzica.** Rodzic dostaje trzy odpowiedzi: czy
   dziecko pracuje, czy robi postępy i na co zwrócić uwagę. Nie dostaje
   kolejnego obowiązku.
3. **Krótko, regularnie, na właściwym poziomie.** Rytm jest ważniejszy niż
   intensywność. Trudność wynika z mapy umiejętności, a nie z listy
   tematów.
4. **Błąd uczy.** Zamiast samej oceny są podpowiedzi i wyjaśnienia. Nie
   zawstydzamy ucznia i nie ścigamy procentów.
5. **Na miarę małego zespołu.** Wspólne komponenty, mało obsługi i
   najmniejszy krok, który da się sprawdzić.

## Accessibility & Inclusion

- Kontrast co najmniej WCAG AA (pomiary w `DESIGN.md` → Colors).
  Strona działa z klawiatury i na telefonie, także przy długich polskich
  nagłówkach.
- Stan umiejętności i nieaktywność nigdy nie mogą być pokazane samym
  kolorem (czerwień/zieleń). Zawsze towarzyszy im tekst.
- Szanujemy `prefers-reduced-motion`.
- Użytkownicy są niepełnoletni: komunikaty i dane o postępach traktujemy
  szczególnie ostrożnie.
