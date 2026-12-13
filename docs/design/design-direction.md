# egzaminy.net — Design Direction: specyfikacja stron

> **System:** „Punkt, linia, okrąg”. **Zasady systemu wizualnego (tokeny, typografia, siatka, kształty, komponenty, wizualizacje, ruch, dostępność, ilustracje) są w [`DESIGN.md`](../../DESIGN.md)**, który od 2026-12-06 jest głównym dokumentem systemu (`docs/product/decisions.md`).
> **Ten plik zawiera teraz tylko:** specyfikację układu sekcji homepage (§8), prawdziwość treści (§12), znane luki prototypu (§13), instrukcję dla agentów (§15) i kryteria akceptacji (§16). Numeracja paragrafów zostaje, żeby stare odwołania (np. „§3”) nadal działały: przeniesione paragrafy prowadzą do odpowiedniej sekcji DESIGN.md.
> **Wersja:** 5.0 · 06.12.2026 (podział; poprzednia pełna wersja 4.4 jest w historii git).
> **Implementacja referencyjna:** `prototype/homepage-illustrated/`. Hierarchia źródeł: prototyp → `DESIGN.md` → ten plik.
> **Dokumenty nadrzędne:** `docs/product/product-context.md` (fakty o produkcie), `docs/design/homepage-content.md` (copy i kolejność sekcji).

**Oznaczenia:** **[fakt]** — stan zweryfikowany w kodzie prototypu lub w plikach repo; **[zasada]** — reguła obowiązująca przy dalszej pracy; **[otwarte]** — decyzja do podjęcia przez właściciela projektu.

---

## 1. Idea w jednym akapicie

**Przeniesione do [`DESIGN.md`](../../DESIGN.md)** → Overview (2026-12-06). Treść sprzed przeniesienia jest w historii git.

## 2. Zasady nadrzędne [zasada]

**Przeniesione do [`DESIGN.md`](../../DESIGN.md)** → Overview, Colors i Do's and Don'ts (zasady nadrzędne jako Named Rules) (2026-12-06). Treść sprzed przeniesienia jest w historii git.

## 3. Kolor — tokeny i role [fakt: `styles.css :root`]

**Przeniesione do [`DESIGN.md`](../../DESIGN.md)** → Colors (2026-12-06). Treść sprzed przeniesienia jest w historii git.

## 4. Typografia [fakt]

**Przeniesione do [`DESIGN.md`](../../DESIGN.md)** → Typography (2026-12-06). Treść sprzed przeniesienia jest w historii git.

## 5. Siatka, odstępy, linie [fakt]

**Przeniesione do [`DESIGN.md`](../../DESIGN.md)** → Layout (2026-12-06; zasady układu stron od 2026-12-13: „Układ strony”). Treść sprzed przeniesienia jest w historii git.

## 6. Kolumna indeksu i glify sekcji [fakt]

**Przeniesione do [`DESIGN.md`](../../DESIGN.md)** → Layout → „Kolumna indeksu” (przypisanie glifów do sekcji homepage: §8) (2026-12-06). Treść sprzed przeniesienia jest w historii git.

## 7. Komponenty [fakt]

**Przeniesione do [`DESIGN.md`](../../DESIGN.md)** → Components (2026-12-06). Treść sprzed przeniesienia jest w historii git.

## 8. Sekcje homepage — specyfikacja układu [fakt]

> **Nieaktualne dla `homepage-plansza`.** Ten paragraf opisuje układ z kolumną indeksu z `homepage-illustrated`. Układ zatwierdzonej strony głównej i podstron jest w [`DESIGN.md`](../../DESIGN.md) → Layout (2026-12-13).

Kolumny podane dla ≥ 1100px (12 kolumn; 1–2 = indeks). Kolejność i treść: `homepage-content.md`.

**Header.** Marka (kol. 1–2), nawigacja 4 kotwic: Jak to działa? · Mapa umiejętności · Free i Premium · Najczęstsze pytania (kol. 3–9, tylko ≥ 1100px), mały CTA „Rozpocznij bezpłatną diagnozę” (≥ 700px). Na mobile tylko marka — CTA hero jest od razu widoczne.

**01 Hero.** Tekst kol. 3–8: H1 (zdanie 1 tusz, zdanie 2 kobalt), lead, CTA + notka. Kol. 9–12: panel `--raised` z zadaniem, **dochodzący do krawędzi okna**, oddzielony pionową linią. Zadanie: tytuł z kobaltowym punktem („Sprawdź, jak pomagamy zrozumieć błędy”), meta „Przykład zadania / Procenty” nad linią 1.5 px, treść zadania, 4 opcje A–D jako wiersze z okrągłym kluczem, 3 stopniowane podpowiedzi (lewa belka kobaltu 30% → 62% → 100%), przycisk `btn--ink` „Sprawdź odpowiedź” (nieaktywny do wyboru) i link „Podpowiedź 1/3”. Po sprawdzeniu: poprawna opcja kobalt + „poprawna”, błędna — koralowy obrys + „wybrana”, blok wyjaśnienia z **paskiem 800 zł = 4 × 25% + kobaltowy segment +25%**, „Spróbuj ponownie”, a pod linią most do diagnozy: zdanie + `arrow-link` „Rozpocznij bezpłatną diagnozę” (copy K1, 2026-12-06). Mobile: panel na pełną szerokość pod tekstem.

**02 Jak to działa?** H2 kol. 3–8, lead kol. 9–12 (wyrównany do dołu). Trzy kroki w proporcji **3fr / 4fr / 3fr** połączone jedną poziomą linią procesu („stacje”): krok 1 — kobaltowy punkt; krok 2 — linia z podziałką (sesje) i **koralowa przerywana pętla powrotu**; krok 3 — okrąg z łukiem postępu. Duże numery kroków 800. Mobile: linia pionowa po lewej. Pod krokami **okaz „Wynik diagnozy”** (`--raised`, górna linia 1.5 px tusz, tag demo): lewa część 4/10 — pierścień 62% z 50 znacznikami (co 5. dłuższy), etykieta „orientacyjny poziom przygotowania”, werdykt, opis i drobny dopisek „To orientacyjny wskaźnik, nie prognoza wyniku egzaminacyjnego.”; prawa 6/10 — trzy grupy (Dobrze poszło / Warto utrwalić / Warto powtórzyć) po 3 obszary z poziomym paskiem i %. Pod spodem CTA „Rozpocznij bezpłatną diagnozę”. **Pierścień wyniku jest w sekcji 02, nie w 03** — ilustruje wynik kroku 1.

**03 Mapa umiejętności — jedyna ciemna, pełnoszeroka płaszczyzna.** Tło granat. H2 kol. 3–9, lead kol. 3–7, legenda 3 stanów kol. 8–12 z linią po lewej. Diagram łukowy na pełną szerokość (max 1680px): 9 obszarów na jednej osi „Podstawy → Bardziej złożone zagadnienia”, **łuki nad osią = „umiejętność bazowa → umiejętność, która z niej korzysta”**, koralowa przerywana strzałka powrotu Procenty → Ułamki oraz koralowy punkt krążący po pętli powrotu. Hover/focus na węźle podświetla jego łuki i przygasza resztę. Pod diagramem tekst końcowy (kol. 3–7) i `arrow-link` (kol. 8–12). < 1100px: diagram pionowy (max 460px), etykiety po prawej. Mapa pokazuje **zależności**, pierścień i paski w 02 — **poziomy**; nie łączyć tych obrazów w jeden.

**04 Dla rodzica i ucznia.** H2 rozdzielony na dwie kolumny linią pionową: „Dziecko ćwiczy samodzielnie.” (kol. 3–7) | „Ty widzisz, jak mu idzie.” (kobalt, kol. 8–12). Pod każdą połową: etykieta („Dla ucznia” / „Dla rodzica”), mała abstrakcyjna figura SVG i dwa wiersze definicji. Figura ucznia: trzy rosnące stopnie 1-2-3 (obrys → półtón → pełny kobalt). Figura rodzica: linia trendu + 8 kropek dni (pełna = sesja wykonana, pusta = brak). Bez scen z postaciami.

**05 Free i Premium.** H2 kol. 3–10. **Free** (kol. 3–7): górna linia 2 px tusz, „FREE —” + ogromne „0 zł” (800, do 7.5rem), lead, **łańcuch dwóch etapów** (kobaltowe punkty na pionowej linii): „Bez zakładania konta:” → „Po założeniu konta rodzica:”, CTA „Rozpocznij bezpłatną diagnozę”. **Premium** (kol. 8–12): ramka przerywana, „PREMIUM —” + „wkrótce” (kursywa 600, `--ink-2`), lista z przerywanymi separatorami, notka kursywą. **Bez przycisku, bez ceny.**

**06 Dlaczego egzaminy.net?** H2 XL kol. 3–11, dwa akapity lead kol. 3–8, trzy zasady jako wiersze definicji 4/6 między liniami, `arrow-link` „Poznaj nas i naszą metodę nauki”. Najspokojniejsza sekcja — bez grafiki.

**07 Najczęstsze pytania.** H2, sześć par pytanie/odpowiedź jako wiersze definicji 4/6 — **wszystkie odpowiedzi widoczne** (bez akordeonu). Tylko typografia i linie.

**08 Końcowe CTA.** H2 XL kol. 3–8, lead, `btn--large`, notka. Po prawej, wychodząc poza krawędź okna, **duży okrąg z podziałką i kobaltowym punktem na szczycie** — echo pierścienia wyniku. Po wejściu sekcji w widok punkt „podskakuje” na 0, a potem kobaltowy łuk rysuje się od 0 do 88 (liczba w punkcie, podziałka zapala się za punktem); na końcu pojawiają się gwiazdki przy ilustracji. Animacja odtwarza się przy każdym wejściu w widok (`main.js`, `FINAL`). Liczba jest symbolem drogi „od startu do celu”, nie danymi ani prognozą (decyzja 2026-12-06). Mobile: mały okrąg nad tekstem.

**Footer.** Marka + 6 kotwic sekcji + linki podstron zaufania (`Zakres materiału`, `O nas`) + linki prawne. Header homepage bez tych podstron — tylko kotwice + CTA (decyzja UX 2026-11-30).

## 9. Wizualizacje danych [zasada]

**Przeniesione do [`DESIGN.md`](../../DESIGN.md)** → Components → „Wizualizacje danych” (2026-12-06). Treść sprzed przeniesienia jest w historii git.

## 10. Ruch i interakcje [fakt]

**Przeniesione do [`DESIGN.md`](../../DESIGN.md)** → Components → „Ruch” (2026-12-06). Treść sprzed przeniesienia jest w historii git.

## 11. Dostępność [fakt / zasada]

**Przeniesione do [`DESIGN.md`](../../DESIGN.md)** → Components → „Dostępność” (2026-12-06). Treść sprzed przeniesienia jest w historii git.

## 12. Treść i prawdziwość [zasada]

- Copy z `homepage-content.md` 1:1. Znana literówka w zatwierdzonym tekście: „gdzie potrzebuje wsparcia **.**” (spacja przed kropką). **Poprawia ją tylko właściciel w `homepage-content.md`**, potem prototyp.
- **Mikrocopy spoza zatwierdzonego dokumentu** (ilustracje i UI demo) — wymaga potwierdzenia przed produkcją: nawigacja i etykiety indeksu (nazwy sekcji); „Przykład zadania”, „Procenty”, treść zadania, opcje, 3 podpowiedzi, teksty „Dlaczego nie A/C/D?”, „Dobrze — 25%”, „poprawna”, „wybrana”, „Sprawdź odpowiedź”, „Podpowiedź n/3”, „Spróbuj ponownie”; „Wynik diagnozy”, „Przykład — dane demonstracyjne”, „orientacyjny poziom przygotowania”, „Dobry punkt startowy”, „Część zagadnień idzie już dobrze…”, „To orientacyjny wskaźnik, nie prognoza wyniku egzaminacyjnego.”; nazwy 9 obszarów i ich wartości; osie mapy „Podstawy” / „Bardziej złożone zagadnienia”.
- Nie dodawać: ceny Premium (199 zł to założenie wewnętrzne), przycisku zakupu, opinii, statystyk, logotypów partnerów, funkcji AI, harmonogramu powtórek (np. „Podobne zadanie wróci za kilka dni” z ekranu aplikacji — harmonogram nie jest ustalony w `product-context.md`).
- 2–3 stopniowane podpowiedzi to fakt produktowy; prototyp pokazuje 3.

## 13. Znane luki prototypu — do zamknięcia przed produkcją [otwarte]

1. Linki `/diagnoza/`, `/zakres-materialu/`, `/o-nas/` prowadzą do nieistniejących podstron i nie są oznaczone jako niepodłączone.
2. Fonty z Google Fonts CDN → hostować lokalnie (§4).
3. Footer bez linków do Polityki prywatności, Regulaminu i ustawień cookies (wymagane po wdrożeniu CMP).
4. Ciągła animacja punktu na mapie — zaakceptować jako wyjątek czy uruchamiać tylko raz / przy interakcji.
5. Relacje na mapie i nazwy obszarów — potwierdzić z danymi aplikacji.
6. Mikrocopy z §12 — zatwierdzić lub przenieść do `homepage-content.md`.

## 14. Ilustracje figuratywne [zasada]

**Przeniesione do [`DESIGN.md`](../../DESIGN.md)** → Components → „Ilustracje figuratywne” (2026-12-06). Treść sprzed przeniesienia jest w historii git.

## 15. Jak pracować z tym dokumentem (dla agentów AI)

1. Przeczytaj: [`DESIGN.md`](../../DESIGN.md) (system) → ten plik (układ konkretnych sekcji, treść, luki) → `homepage-content.md` → (gdy potrzeba faktów) `product-context.md` → (gdy potrzeba uzasadnienia formy) `visual-references.md`.
2. **Nowe widoki = design system.** Zasady budowy nowych widoków, tokeny, komponenty i zakazy są w `DESIGN.md` (Do's and Don'ts). Brakujący komponent → najpierw dodaj do design systemu (CSS + `DESIGN.md` → Components), potem użyj.
3. Nowe postaci / sceny figuratywne → skill `illustration-direction`.
4. Przed oddaniem: kontrola copy (§12), oznaczenia danych demo, kontrast (`DESIGN.md` → Colors), klawiatura i reduced motion, render desktop/tablet/mobile.
5. Zmiana kierunku wizualnego → najpierw aktualizacja `DESIGN.md` i wpis w `docs/product/decisions.md`, potem kod. Zmiana układu sekcji homepage → najpierw §8 tutaj.

## 16. Kryteria akceptacji

- [ ] Tylko tokeny z `DESIGN.md`; kobalt wyłącznie jako kolor działania / stanu „Dobrze poszło”.
- [ ] Widoczna siatka: kolumna indeksu z numerem i glifem, linia marginesu, separatory sekcji.
- [ ] Panele prostokątne; zaokrąglenia tylko w pigułkach i kołach; brak cieni i gradientów dekoracyjnych.
- [ ] Grotesk do skanowania, szeryf do czytania.
- [ ] Jedna ciemna sekcja (mapa).
- [ ] Pierścień + paski (poziomy) oddzielone od mapy łuków (zależności).
- [ ] Wszystkie dane demo oznaczone; brak sugestii prognozy CKE; Premium bez ceny i przycisku.
- [ ] Copy 1:1; mikrocopy spoza dokumentu oznaczone jako do potwierdzenia.
- [ ] Nowe widoki oparte o design system (`DESIGN.md`); listy prozy z `class="list"`.
- [ ] Ilustracje figuratywne zgodne z `illustration-direction` (`DESIGN.md` → Components); nie maskotki / stock.
- [ ] WCAG AA dla tekstu; stan nie tylko kolorem; działa bez animacji.
