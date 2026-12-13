# egzaminy.net — Product Context

> **Wersja:** 2.0 · 18 października 2026  
> **Status:** dokument roboczy oparty na ustaleniach twórców; do aktualizacji po testach i przed uruchomieniem publicznym  
> **Przeznaczenie:** źródło prawdy o produkcie dla projektowania homepage, UX/UI, materiałów informacyjnych i agentów AI pracujących nad aplikacją.  
> **Dokumenty powiązane:** `docs/design/homepage-content.md` (zatwierdzona treść homepage, wersja 3.0), `docs/design/design-direction.md` (kierunek wizualny), `docs/design/visual-references.md` (inspiracje).  
> **Zasada nadrzędna:** ten dokument opisuje produkt i jego aktualny stan. **Nie służy do automatycznego zmieniania zatwierdzonego copy homepage.**

## 1. Streszczenie produktu

**egzaminy.net** to polska aplikacja pomagająca uczniom ósmej klasy przygotować się do egzaminu z matematyki poprzez diagnozę umiejętności, krótkie codzienne sesje zadań, adaptacyjny dobór ćwiczeń, podpowiedzi, wyjaśnienia błędów i monitorowanie postępów.

Jej główną wartością jest **organizowanie procesu nauki za ucznia i odciążanie rodzica**. Uczeń nie musi sam wyszukiwać arkuszy, analizować braków ani układać planu powtórek. System dobiera zadania na podstawie aktualnego opanowania powiązanych umiejętności.

Rodzic otrzymuje orientacyjny obraz przygotowania, postępy w poszczególnych obszarach matematyki i informację o regularności pracy dziecka, bez konieczności sprawdzania każdego rozwiązania.

**Zakres startowy:** matematyka, egzamin ósmoklasisty 2027. Inne przedmioty nie należą do potwierdzonego zakresu startowego.

**Produkt jest już funkcjonalny, ale nie jest publicznie uruchomiony:** obecnie jest dostępny w wersji beta dla zaproszonych osób. Płatności za pełny dostęp nie są wdrożone; planowany jest jednorazowy zakup za **199 zł**. Nie ma jeszcze działalności umożliwiającej rozpoczęcie sprzedaży, nie przeprowadzono docelowych testów z grupą uczniów, a homepage, podstrony informacyjne i materiały SEO są w przygotowaniu.

## 2. Dlaczego produkt powstał

Twórcy znają z własnego doświadczenia sytuację rodzica przygotowującego dziecko do egzaminu: powtórki, korepetycje, arkusze i niepewność, na czym skoncentrować wysiłek.

Problemem nie jest wyłącznie brak materiałów. Darmowe arkusze i repetytoria istnieją, ale wymagają samodzielnego wyboru, organizacji pracy, analizy błędów i pilnowania regularności.

egzaminy.net ma uprościć ten proces: **uczeń siada do przygotowanej sesji i pracuje; aplikacja analizuje poziom umiejętności i proponuje kolejne ćwiczenia**. Rodzic ma móc pomagać dziecku niewielkim nakładem czasu, zachęcając je do systematycznej pracy i obserwując postępy.

Aplikacja **uzupełnia** szkołę, korepetycje i arkusze egzaminacyjne — nie deklaruje zastąpienia nauczyciela ani indywidualnej pomocy człowieka.

## 3. Odbiorcy i potrzeby

### Rodzic — główny odbiorca homepage i potencjalny nabywca

Potrzebuje:
- wiedzieć, czy dziecko pracuje regularnie i jak zmienia się jego przygotowanie;
- zobaczyć, które zagadnienia wymagają uwagi;
- zapewnić dziecku prostą, możliwą do powtarzania rutynę nauki;
- uniknąć codziennego szukania zadań, ich sprawdzania i planowania powtórek;
- móc wypróbować aplikację przed zakupem.

Obawy: dodatkowy koszt, nieskuteczność, niechęć dziecka do nauki, kolejny obowiązek dla rodzica, niepokojące wyniki i niewiarygodne obietnice egzaminacyjne.

### Uczeń ósmej klasy — główny użytkownik doświadczenia edukacyjnego

Potrzebuje:
- jasnego kolejnego zadania, bez planowania materiału;
- trudności dobranej do jego aktualnych umiejętności;
- stopniowanych podpowiedzi i zrozumiałych wyjaśnień;
- krótkiego, przewidywalnego rytmu nauki;
- informacji o postępach bez zawstydzania za błędy.

Aplikacja ma być przyjazna nastolatkom, ale nie infantylna.

### Twórcy — mały zespół

egzaminy.net jest pomyślane jako użyteczny, docelowo rentowny produkt możliwy do utrzymywania przez mały zespół. Wybory funkcjonalne i projektowe powinny uwzględniać koszt wdrożenia, ponowne wykorzystanie komponentów i niski nakład codziennej obsługi.

## 4. Problem → odpowiedź produktu

| Problem użytkownika | Odpowiedź egzaminy.net |
|---|---|
| „Nie wiem, co dziecko już umie”. | Wstępna diagnoza i orientacyjny wskaźnik przygotowania. |
| „Nie wiem, jakie zadania wybrać”. | Automatycznie przygotowana codzienna sesja. |
| „Trudniejsze zadania ciągle sprawiają kłopot”. | Wykrywanie trudności i możliwy powrót do umiejętności bazowych. |
| „Dziecko nie rozumie błędów”. | 2–3 stopniowane podpowiedzi i pełne wyjaśnienie po błędnej odpowiedzi. |
| „Nie wiem, czy przygotowania pomagają”. | Podsumowania codzienne i okresowa ponowna diagnoza. |
| „Nie mam czasu codziennie siedzieć z dzieckiem”. | Samodzielna praca ucznia i panel rodzica z syntetycznym stanem nauki. |
| „Darmowe arkusze już mam”. | Nie tylko zadania, ale organizacja, dopasowanie, wyjaśnienia i monitorowanie procesu. |

## 5. Aktualny stan produktu — potwierdzenie twórców

**Wszystkie poniższe funkcjonalności działają w obecnej aplikacji beta:**

| Moduł | Status |
|---|---|
| Wstępna diagnoza matematyczna | Działa |
| Mapa powiązanych umiejętności | Działa |
| Rozwiązywanie zadań | Działa |
| Podpowiedzi i wyjaśnienia błędów | Działa |
| Adaptacyjny dobór zadań i powtórki | Działa |
| Statystyki i monitorowanie postępów | Działa |
| Konto rodzica i dostęp dla dziecka | Działa |

**Jeszcze niegotowe / nieuruchomione:**
- płatności i sprzedaż pełnego dostępu;
- publiczne uruchomienie produktu (obecnie beta tylko dla zaproszonych);
- docelowe testy produktu na grupie uczniów;
- komplet publicznych podstron informacyjnych i materiały SEO.

**Ważne:** „działa” oznacza potwierdzenie twórców o zaimplementowaniu funkcji, a nie jej publiczną dostępność, niezależną walidację edukacyjną ani pełne przetestowanie UX.

## 6. Metoda nauki: mapa umiejętności i adaptacja

### 6.1. Mapa zależności

Umiejętności matematyczne są ze sobą powiązane. Bardziej złożone zagadnienia opierają się na prostszych — np. trudność z zagadnieniem zaawansowanym może wynikać z niedostatecznego opanowania umiejętności podstawowych.

System śledzi **szacowany procent opanowania poszczególnych umiejętności**.

### 6.2. Reakcja na odpowiedzi

- Poprawne rozwiązanie zadania zwiększa szacowany poziom opanowania powiązanej umiejętności.
- Niepoprawne rozwiązanie go obniża.
- Powracające trudności w bardziej złożonym obszarze mogą spowodować skierowanie ucznia do ćwiczenia prostszych umiejętności.
- Po wzmocnieniu podstaw zadania bardziej zaawansowane ponownie pojawiają się w codziennych sesjach.
- Dobrze opanowane umiejętności są sprawdzane **rzadziej**, lecz system okresowo do nich wraca, aby sprawdzić trwałość wiedzy.

Nauka nie jest zatem jednokierunkowym przechodzeniem po liście tematów, ale powtarzającym się procesem dopasowywania trudności do aktualnych wyników.

**Nie ustalono w tym dokumencie** matematycznych wzorów, progów opanowania, parametrów wag, sposobu liczenia wskaźnika ani dokładnego harmonogramu powtórek. Projektant nie powinien ich wymyślać.

### 6.3. Powiązanie z wymaganiami egzaminacyjnymi

Zakres przygotowania opiera się na wymaganiach i materiałach egzaminacyjnych **Centralnej Komisji Egzaminacyjnej (CKE)**. Dobór zadań i algorytm adaptacyjny są elementami rozwiązania egzaminy.net — **nie należy sugerować, że CKE stworzyła, zatwierdziła lub certyfikowała algorytm aplikacji**.

## 7. Codzienna sesja edukacyjna

- Zestaw zadań jest przygotowywany **automatycznie** na podstawie umiejętności ucznia.
- Sesja zawiera **z góry określoną liczbę zadań**; dokładna liczba nie została tu potwierdzona.
- **Około 15 minut** to projektowany czas trwania sesji, według którego dobiera się liczbę zadań.
- To **nie jest** limit czasu ani średnia potwierdzona badaniami. Faktyczny czas zależy od ucznia i trudności zadań.
- Celem jest wypracowanie regularności: krótka praktyka każdego dnia zamiast polegania wyłącznie na jednej długiej sesji raz w tygodniu.

### 7.1. Podpowiedzi

Uczeń może skorzystać z **dwóch lub trzech stopniowanych podpowiedzi**. Kolejne podpowiedzi coraz wyraźniej naprowadzają na rozwiązanie; ostatnia (druga lub trzecia) pomaga szczególnie mocno.

### 7.2. Informacja po rozwiązaniu

Po zakończeniu zadania uczeń dowiaduje się, czy odpowiedź jest poprawna. Jeśli odpowiedź jest błędna, otrzymuje **dokładne wyjaśnienie prawidłowego sposobu rozwiązania**.

Komunikacja ma być życzliwa i nieoceniająca, ale jednoznaczna. Nie ukrywamy faktu błędu i nie zastępujemy wyjaśnienia samym pocieszeniem.

### 7.3. Podsumowanie sesji

Po codziennej sesji uczeń widzi:
- zmianę szacowanego ogólnego wskaźnika przygotowania do egzaminu, np. **+2%** (liczba przykładowa);
- obszary, w których nastąpiła poprawa;
- obszary, w których nadal pojawiają się trudności lub nastąpił spadek wyniku.

Należy odróżniać **wskaźnik opanowania pojedynczej umiejętności** od **ogólnego wskaźnika przygotowania do egzaminu**. Nie podawać niezweryfikowanej formuły ich zależności.

## 8. Diagnoza wstępna i ponowna diagnoza

### Diagnoza początkowa

Planowana publiczna ścieżka rozpoczyna się od **bezpłatnej diagnozy matematyki**, bez obowiązku rejestracji. Jej orientacyjny czas wynosi **około 15 minut**; wynik jest dostępny po ukończeniu.

Wynik przedstawia orientacyjny procent przygotowania i pierwszy obraz mocniejszych oraz słabszych obszarów.

**Nie jest to prognoza wyniku uzyskanego na egzaminie CKE.** Nie należy wizualizować wskaźnika jako gwarancji sukcesu lub precyzyjnej predykcji.

### Okresowe diagnozy

W trakcie regularnej nauki przeprowadzana jest ponowna diagnoza podobna do początkowej. Zakładana częstotliwość to **orientacyjnie raz na trzy tygodnie**, ale nie została zadeklarowana jako niezmienna reguła.

Jej zadaniem jest pokazanie, jak zmienia się przygotowanie w dłuższym okresie i które obszary wymagają szczególnej uwagi.

**Rozróżnienie:** codzienne podsumowanie pokazuje bieżące zmiany, a okresowa diagnoza daje dodatkowy punkt porównania w dłuższej perspektywie.

## 9. Doświadczenie rodzica

Rodzic korzysta z osobnego widoku o charakterze **syntetycznego przeglądu nauki**, a nie szczegółowego dziennika poszczególnych zadań.

Widoczne informacje:
- ogólny, szacowany procent przygotowania do egzaminu;
- zmiany przygotowania w czasie;
- opanowanie poszczególnych obszarów matematyki;
- obszary wymagające uwagi;
- informacja, czy dziecko wykonało codzienną sesję;
- sygnał przedłużającej się nieaktywności — obecnie czerwony tekst.

**Rodzic nie widzi przebiegu poszczególnych sesji ani rozwiązania każdego zadania.** Ma móc odpowiedzieć na trzy pytania: czy dziecko pracuje, czy robi postępy i na co warto zwrócić uwagę.

### E-mail

Zgodnie z deklarowanym modelem informacje dla rodzica docierają przez **panel oraz e-mail**. Przed publikacją szczegółowych opisów tej funkcji trzeba zweryfikować, które typy wiadomości są już aktywne, z jaką częstotliwością i jaką zawierają treść.

**Dodatkowe przypomnienia e-mail o dłuższej nieaktywności są jedynie rozważane.** Nie ustalono progu ani częstotliwości. Należy unikać spamowania i wzbudzania presji.

Czerwony kolor nie powinien być jedynym sposobem komunikowania nieaktywności; potrzebny jest także jasny tekst.

## 10. Ścieżka użytkownika i model Bezpłatnie / Pełny dostęp

### Docelowa publiczna ścieżka bezpłatna

1. Rodzic trafia na homepage i rozumie, dla kogo jest produkt.
2. Klika **„Rozpocznij bezpłatną diagnozę”**, przechodząc na osobną podstronę.
3. Uczeń wykonuje diagnozę bez zakładania konta; wynik jest dostępny od razu po ukończeniu.
4. Opcjonalne utworzenie konta rodzica pozwala zachować wynik.
5. Rodzic może wygenerować dla dziecka link dostępu.
6. Dziecko może bezpłatnie wypróbować **jedną jednodniową sesję nauki**.

To uzgodniony model wejścia i treść zatwierdzonego homepage. **Nie należy utożsamiać docelowej publicznej ścieżki z obecnym ograniczonym dostępem do bety.** Przed uruchomieniem trzeba potwierdzić jej pełną dostępność produkcyjną.

### Planowany pełny dostęp

- **Model płatności:** jednorazowy zakup dostępu, a nie subskrypcja miesięczna.
- **Planowana cena:** **199 zł**.
- **Dostępne w przyszłej ofercie:** regularne adaptacyjne sesje, powtórki, podpowiedzi i wyjaśnienia, sprawdziany i monitorowanie postępów.
- **Dokładny czas obowiązywania dostępu:** do ostatecznego potwierdzenia; dokumenty marketingowe odnoszą się do okresu przygotowania do egzaminu 2027.
- **Stan obecny:** podstawowe funkcje edukacyjne są wdrożone, ale sprzedaż, płatności i formalna możliwość prowadzenia sprzedaży nie są jeszcze gotowe.

**Cena 199 zł jest wewnętrznym założeniem, nie zatwierdzoną publiczną ofertą.** Aktualne zatwierdzone copy homepage przedstawia pełny dostęp jako „wkrótce” i **nie zawiera ceny**. Agent projektowy nie może samodzielnie wstawić 199 zł na stronę ani utworzyć działającego przycisku zakupu.

## 11. Pozycjonowanie i główne korzyści

**Główna propozycja wartości:** „Nie musisz planować nauki ani szukać kolejnych arkuszy. egzaminy.net pomaga uczniowi ćwiczyć regularnie, na odpowiednim poziomie, a rodzicowi śledzić postępy bez codziennego sprawdzania zadań”.

To **synteza strategiczna**, nie zatwierdzone brzmienie copy.

### Pięć filarów wartości

1. **Organizacja nauki za użytkownika.** System dobiera zadania i wskazuje, co ćwiczyć dalej.
2. **Krótka, regularna praktyka.** Około 15 minut dziennie to dostępniejsza rutyna niż sporadyczne wielogodzinne sesje.
3. **Dopasowanie i powrót do podstaw.** Nauka uwzględnia wyniki oraz zależności między umiejętnościami.
4. **Wyjaśnienie zamiast samej oceny.** Podpowiedzi i poprawne rozwiązania uczą również podczas popełniania błędów.
5. **Mniejsze obciążenie rodzica.** Rodzic widzi aktywność i postępy bez stałego nadzoru nad zadaniami.

### Przygotowanie do egzaminu

Egzamin ósmoklasisty sprawdza określony zakres umiejętności i typy zadań. Twórcy zakładają, że wyćwiczenie sprawnego rozwiązywania typowych, prostszych zadań może pomóc uczniowi przeznaczyć więcej czasu na trudniejsze problemy egzaminacyjne.

Aplikacja zawiera również zadania trudniejsze.

**To hipoteza wartości edukacyjnej, nie udowodniony efekt działania egzaminy.net.** Nie obiecywać konkretnych oszczędności czasu ani wyniku egzaminu.

### Wobec alternatyw

- **Arkusze CKE i repetytoria:** wartościowe źródła zadań, ale nie organizują automatycznie spersonalizowanego codziennego procesu.
- **Korepetycje:** zapewniają kontakt z człowiekiem i indywidualne wyjaśnienia; egzaminy.net ma je uzupełniać, nie zastępować.
- **Portale z zadaniami:** egzaminy.net aspiruje do wyróżnienia się ciągłością procesu: diagnoza → dopasowanie → ćwiczenie → wyjaśnienie → powtórka → postęp.

Nie przedstawiać tej różnicy jako potwierdzonej przewagi rynkowej bez porównania produktów i badań.

## 12. Doświadczenie emocjonalne, etyka i dostępność

- Nie zawstydzać dziecka za błąd ani za spadek wskaźnika opanowania.
- Informacja zwrotna ma być prawdziwa, spokojna i pomagać w wykonaniu kolejnego kroku.
- Nie przedstawiać przygotowania jako nieustannego wyścigu o wyższy procent.
- Nie straszyć rodzica konsekwencjami niewykupienia pełnego dostępu.
- Dbać o kontrast, nawigację klawiaturą, responsywność, czytelne komunikaty tekstowe i dostępność interakcji.
- Nie opierać statusu umiejętności ani nieaktywności jedynie na czerwieni/zieleni.
- Ze względu na użytkowników niepełnoletnich szczególnie ostrożnie podchodzić do komunikacji i danych o postępach.

## 13. Stan projektu, plan premiery i priorytety

**Stan na 18 października 2026:**
- aplikacja ma wdrożoną podstawową funkcjonalność edukacyjną;
- dostępna jest jako **beta dla zaproszonych**;
- brak wdrożonego procesu sprzedaży i płatności;
- twórcy nie mają jeszcze działalności umożliwiającej rozpoczęcie sprzedaży;
- nie odbyły się jeszcze docelowe testy z grupą uczniów;
- brakuje kompletnego publicznego homepage, podstron informacyjnych i treści SEO;
- praca nad homepage i jego autorskim designem jest **pierwszym krokiem do publicznego udostępnienia aplikacji**.

### Logiczna sekwencja kolejnych działań

1. Zaprojektować i wdrożyć homepage z użyciem zatwierdzonego copy.
2. Przygotować podstronę diagnozy i potrzebne podstrony informacyjne do publicznego doświadczenia.
3. Przeprowadzić testy z uczniami i rodzicami, zweryfikować zrozumiałość diagnozy, dopasowania i postępów.
4. Przygotować podstawowe materiały SEO i pomiar zachowań użytkowników.
5. Uporządkować kwestie formalne i uruchomić proces sprzedaży pełnego dostępu, gdy produkt i zespół będą na to gotowe.

Powyższa kolejność to **rekomendowana sekwencja prac**, a nie zatwierdzony harmonogram czy zobowiązanie do konkretnej daty.

## 14. Hipotezy do przetestowania

| Hipoteza | Jak można ją sprawdzić |
|---|---|
| Krótkie sesje ułatwiają regularność. | Regularność uczestnictwa i wywiady z rodzinami. |
| Automatyczny dobór zmniejsza wysiłek organizacyjny. | Obserwacja procesu rozpoczęcia i ukończenia sesji. |
| Powroty do podstaw pomagają przy trudniejszych umiejętnościach. | Analiza postępów w konkretnych obszarach i porównywalnych zadaniach. |
| Podpowiedzi pomagają w samodzielnym rozwiązaniu. | Testy z uczniami i analiza korzystania z podpowiedzi. |
| Rodzic rozumie raport postępów. | Testy zrozumienia panelu i wywiady. |
| 15 minut jest realistycznym celem sesji. | Pomiar rzeczywistych czasów ukończenia. |
| Regularna praktyka zwiększa sprawność egzaminacyjną. | Porównywalne zadania na czas i ocena skuteczności. |

**Wskaźnik przygotowania i procent opanowania nie są samodzielnym dowodem skuteczności edukacyjnej.** Potrzebne są testy i właściwe metody oceny.

## 15. Planowane lub rozważane rozszerzenia

- **Krótkie materiały dodatkowe**, np. animacje objaśniające twierdzenie Pitagorasa — pomysł, nie wdrożona funkcja.
- **Ostrożne przypomnienia e-mail** do rodzica o dłuższej przerwie w nauce — pomysł, bez ustalonej częstotliwości.
- **Inne przedmioty** poza matematyką — możliwy dalszy rozwój, poza zakresem startowym.

Nie pokazywać tych elementów jako już dostępnych.

## 16. Otwarte kwestie operacyjne i produktowe

Do doprecyzowania w implementacji lub w osobnej dokumentacji:

1. Liczba zadań w codziennej sesji i jej warianty.
2. Ostateczna częstotliwość okresowej diagnozy.
3. Dokładne algorytmy obliczania wskaźników i ich walidacja.
4. Reguły wykorzystania podpowiedzi w ocenie opanowania, jeżeli mają wpływ na wynik.
5. Harmonogram i zawartość istniejących wiadomości e-mail.
6. Próg dłuższej nieaktywności w panelu rodzica.
7. Dokładne zasady jednorazowego pełnego dostępu i jego okres.
8. Zasady tworzenia kont, powiązania rodzica z dzieckiem, limitów i dostępu przez link.
9. Zakres i wyniki przyszłych testów z grupą uczniów.
10. Ostateczna data uruchomienia publicznego oraz startu sprzedaży.

**Nie zgadywać tych parametrów w projekcie graficznym ani w treści publicznej.**

## 17. Instrukcja dla projektanta / Cursor Agent

### Hierarchia dokumentów

1. **`docs/product/product-context.md`** — fakty o produkcie, model działania, odbiorcy, ograniczenia, stan wdrożenia.
2. **`docs/design/homepage-content.md`** — **jedyny autorytatywny dokument w sprawie zatwierdzonych tekstów, CTA i kolejności sekcji homepage**.
3. **`docs/design/design-direction.md`** — kierunek estetyczny, typografia, kompozycja, kolor, język wizualizacji.
4. **`docs/design/visual-references.md`** — inspiracje, nie wzorce do bezpośredniego kopiowania.

### Zasady pracy z dokumentem

- Product Context ma pomóc **zrozumieć**, co pokazujemy — nie jest zezwoleniem na przepisywanie homepage.
- Nie wolno zmieniać słów z `docs/design/homepage-content.md`, nawet gdy ten dokument formułuje wartość produktu inaczej.
- Przykładowe dane na makietach muszą być wyraźnie demonstracyjne; nie wymyślać rzeczywistych wyników uczniów.
- Prawdziwymi osiami produktu są: **diagnoza, mapa umiejętności, automatyczna codzienna sesja, pomoc przy błędach, powtórki, widoczne postępy i wgląd rodzica**.
- Nie projektować produktu jako katalogu losowych zadań, szkolnego dziennika elektronicznego ani platformy zastępującej korepetytora.
- Nie przedstawiać pełnego dostępu jako dostępnego do zakupu. Nie umieszczać planowanej ceny 199 zł na homepage, chyba że zatwierdzony dokument copy zostanie świadomie zmieniony.
- Rozróżniać **działanie aplikacji w becie** od **publicznej dostępności**.
- Przy projektowaniu realnych ekranów aplikacji korzystać z rzeczywistego produktu lub jego screenshotów; nie wymyślać stanów UX.
- Design ma być wiarygodny, przyjazny, profesjonalny, czytelny na urządzeniach mobilnych i łatwy do utrzymania przez mały zespół.

## 18. Lista sprawdzająca przed opublikowaniem homepage

- [ ] Wszystkie osiem sekcji i całe copy z `docs/design/homepage-content.md` są zachowane.
- [ ] CTA do diagnozy prowadzi do właściwej osobnej podstrony.
- [ ] Informacje o darmowej diagnozie, koncie rodzica i sesji próbnej odpowiadają faktycznemu wdrożeniu.
- [ ] Status pełnego dostępu brzmi „wkrótce”; brak działającego zakupu i niezatwierdzonej ceny.
- [ ] Procent przygotowania nie jest nazwany prognozą wyniku CKE.
- [ ] Przykładowe zadanie, podpowiedzi i mapa umiejętności odpowiadają rzeczywistym możliwościom aplikacji.
- [ ] Nie sugerujemy oficjalnej certyfikacji CKE.
- [ ] Długie polskie nagłówki, formularze, wykresy i CTA są czytelne na telefonie.
- [ ] Rzeczywista dostępność wersji bezpłatnej i przepływ dostępu z kontem rodzica zostały przetestowane.
- [ ] Strona nie zawiera niepotwierdzonych obietnic skuteczności.

---

## Rejestr statusów — jak interpretować twierdzenia

- **Potwierdzone przez twórców:** działające moduły edukacyjne, logika mapy umiejętności na poziomie koncepcyjnym, model codziennej sesji, podpowiedzi, panel rodzica, dostęp beta.
- **Założenia produktowe:** około 15 minut codziennie, ponowna diagnoza orientacyjnie co trzy tygodnie, docelowa publiczna ścieżka bezpłatna.
- **Plany biznesowe:** jednorazowy zakup pełnego dostępu za 199 zł, uruchomienie sprzedaży po spełnieniu wymagań formalnych i produktowych.
- **Pomysły:** animacje edukacyjne, przypomnienia przy nieaktywności, rozszerzenia przedmiotowe.
- **Hipotezy wymagające testów:** wpływ metody na skuteczność nauki, systematyczność, tempo rozwiązywania zadań oraz odbiór interfejsu przez uczniów i rodziców.

**Każda nowa informacja o produkcie powinna aktualizować właściwy status, zamiast automatycznie stawać się obietnicą marketingową.**
