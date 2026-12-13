# Treść podstrony „Zobacz zakres materiału”

> **Status:** zatwierdzone przez właściciela 2026-12-13 (zmiany K24–K38 w `homepage-copy-proposals.md`, potem teksty po krytyce, zob. `docs/product/decisions.md`) · draft 2026-11-29  
> **Ścieżka:** `/zakres-materialu/`  
> **Wejście:** arrow-link z homepage §03 (`homepage-content.md`)  
> **Odbiorca:** rodzic-nabywca  
> **Źródła faktów:** `docs/product/product-context.md` §6.3; `research/cke-math-skill-taxonomy-for-map.md`  
> **Powiązane:** brief w planie podstrony; okaz metody = `prototype/skill-map-decision/?variant=D`  
> **Zasada:** mikrocopy spoza tego dokumentu wymaga potwierdzenia przed produkcją. Nie sugerować certyfikacji CKE.

## Cel dokumentu

Przechowuje draft copy podstrony zaufania merytorycznego: oficjalny zakres (podstawa + Informator CKE) oraz to, jak diagnoza zamienia zakres w plan sesji. Oddziela decyzje komunikacji od layoutu. Warianty designu mają opierać się o treść poniżej 1:1 po zatwierdzeniu.

## Rola strony (nie copy)

- Homepage §03 sprzedaje zależności i stany na mapie.
- Ta podstrona sprzedaje oficjalny zakres, źródła i okaz metody (diagnoza → sesja).
- Nie jest katalogiem zadań, pełną mapą zależności ani obietnicą wyniku.

## ---------------------------------------------------------------------

# egzaminy.net — zakres materiału (draft)

*Teksty w italiku to wskazówki dla designu / nazwy slotów — nie renderować na stronie.*

---

### 01. Hero zaufania

**Matematyka · Egzamin ósmoklasisty 2027**

# Co będzie na egzaminie z matematyki / i od czego zacząć powtórki

Przygotowanie opieramy na podstawie programowej oraz Informatorze Centralnej Komisji Egzaminacyjnej (CKE) o egzaminie z matematyki.

*Zastrzeżenie o CKE i własnej metodzie doboru zadań jest tylko w sekcji 05.*

**BUTTON: [Rozpocznij bezpłatną diagnozę]**

*Rozwiązuje dziecko · Bez rejestracji · Około 15 minut*

**[Zobacz, jak dobieramy zadania ↓]** *- kotwica do sekcji 04*

*UX: brand hero-level; atmosfera „zeszytu” / papier Informatora; bez kart, chipów i listy działów w pierwszym viewportcie.*

---

### 02. Zakres jak Informator

# Co obejmuje przygotowanie

Na egzaminie pojawia się materiał z tych działów klas VII i VIII.

Zadania egzaminacyjne sięgają też do materiału z klas IV–VI, na przykład ułamków, brył i obliczeń praktycznych.

Egzamin z matematyki trwa 125 minut. W arkuszu jest 20–21 zadań za 30 punktów, a około połowy punktów dają zadania otwarte. Źródło: Informator CKE. *(s. 6, „Opis arkusza egzaminacyjnego”)*

*Wizual — spis / pasek działów (bez procentów i bez stanów diagnozy):*

| Nr | Nazwa | Wyjaśnienie pod nazwą |
|---|---|---|
| I–II | Potęgi i pierwiastki | np. mnożenie potęg, szacowanie pierwiastków |
| III–IV | Wyrażenia i sumy algebraiczne | np. zapisywanie treści zadania za pomocą liter |
| V | Obliczenia procentowe | np. podwyżki, obniżki, procent z liczby |
| VI | Równania z jedną niewiadomą | np. zadania tekstowe, przekształcanie wzorów |
| VII | Proporcjonalność prosta | np. koszt zakupów zależny od liczby sztuk |
| VIII–IX | Figury i wielokąty | np. kąty, pola figur, twierdzenie Pitagorasa |
| X | Oś liczbowa i układ współrzędnych | np. odczytywanie punktów, środek odcinka |
| XI | Geometria przestrzenna | np. objętość i pole powierzchni brył |
| XII–XIII | Kombinatoryka, prawdopodobieństwo i statystyka | np. rzut kostką, średnia, odczytywanie diagramów |
| XIV | Długość okręgu i pole koła | np. obliczanie pola koła z promienia lub średnicy |

*Źródło wyjaśnień: podstawa programowa, klasy VII i VIII, Dz.U. 2024 poz. 996. Dział XV (Symetrie) pomijamy, bo według podstawy może być zrealizowany po egzaminie.*

*Podpis pod spisem:* Nasze zestawienie według podstawy programowej, nie oficjalny dokument. Niektóre działy łączymy w pary.

*Grupowanie pomocnicze (czwórka „Liczby i rachunek / Algebra / Geometria / Dane i szansa”) usunięte 2026-12-06 decyzją właściciela: własna taksonomia z dopiskiem „CKE nie publikuje takiej czwórki” osłabiała przekaz „zakres jak w oficjalnych dokumentach”; zastąpiona zdaniem pod leadem.*

---

### 03. Warstwy szkoły

*Sekcje 03 i 04 połączone 2026-12-06 decyzją właściciela: rysunek warstw stoi od góry (Egzamin → Nowy materiał → Podstawy), a warstwa „Egzamin” podaje cztery wymagania ogólne w pełnym brzmieniu zamiast skrótów. Nagłówek dawnej sekcji 04 („Egzamin sprawdza też sposób myślenia”) usunięty; jej lead, lista i podpis przeszły tutaj. Kotwica `#wymagania` zostaje na warstwie „Egzamin”.*

*Od 2026-12-13 rysunek to drzewko w odwrotnej kolejności: Podstawy → Nowy materiał → Egzamin. Teksty bez zmian.*

# Egzamin korzysta z tego, czego dziecko uczyło się od IV klasy

W klasach IV–VI dziecko poznaje podstawy, w VII–VIII je rozwija. Egzamin sprawdza jedno i drugie.

Informator CKE wyróżnia cztery wymagania ogólne — nie tylko listę działów.

*Wizual — drzewko, 3 etapy od góry (bez chipów diagnostycznych); max 4–5 tematów na etap:*

**Podstawy · klasy IV–VI (przykłady)**  
Liczby i działania · Ułamki · Pola i obwody · Bryły · Obliczenia praktyczne

**Nowy materiał · klasy VII–VIII**  
Potęgi i pierwiastki · Procenty · Równania · Geometria płaska · Dane i prawdopodobieństwo

**Egzamin · cztery wymagania ogólne**  
I. Sprawność rachunkowa: liczy sprawnie i bez błędów  
II. Wykorzystanie i tworzenie informacji: odczytuje dane z tekstu, tabeli i wykresu  
III. Wykorzystanie i interpretowanie reprezentacji: zapisuje zadanie wzorem, równaniem lub rysunkiem  
IV. Rozumowanie i argumentacja: planuje rozwiązanie i uzasadnia odpowiedź  
*Podpis pod wymaganiami:* Zadania w aplikacji ćwiczą te sprawności w ramach działów z zakresu powyżej.

*Mostu „Ułamki → Procenty” tu nie ma (usunięty 2026-12-13): zależność pokazują krok 2 i rysunek w sekcji 04.*

---

### 04. Okaz metody (diagnoza → sesja)

# Jak zakres staje się planem dnia

Diagnoza pokazuje, które tematy warto powtórzyć. Na tej podstawie sesja wybiera zadania, zamiast przerabiać wszystko po kolei.

*Blok wizualny: embed layoutu okaz D (`skill-map-decision` ?variant=D) — jeden okaz `--raised`, finding | decision. Tag: „Przykład — dane demonstracyjne”.*

#### Lewa kolumna · Po diagnozie

**Co pokazuje wynik?**

Wynik pokazuje, gdzie dziecko potrzebuje więcej pracy — i gdzie już radzi sobie dobrze.

**Warto powtórzyć** — *(dane demonstracyjne)*  
Procenty · Twierdzenie Pitagorasa

**Warto utrwalić** — *(dane demonstracyjne)*  
Ułamki

**Dobrze poszło** — *(dane demonstracyjne)*  
Liczby i działania · Geometria płaska

*Etykiety stanów wyłącznie: Dobrze poszło / Warto utrwalić / Warto powtórzyć (gdy używane).*

#### Prawa kolumna · W codziennej sesji

**Co zrobi aplikacja?**

Nie musisz układać planu. Sesja reaguje na wynik i wybiera, co ćwiczyć dalej.

*Drobny druk:* Codzienne sesje są częścią pełnego dostępu (wkrótce). Jedną sesję dziecko wypróbuje bezpłatnie.

1. **Zaczyna od tego, co sprawia trudność**  
   Dziecko nie przerabia całego działu od początku.

2. **Gdy procenty nie wychodzą, może wrócić do ułamków**  
   Trudności często biorą się z podstaw, więc sesja sięga po powiązany temat.

3. **Potem znów idzie wyżej**  
   Po wzmocnieniu podstaw trudniejszy temat wraca do codziennych ćwiczeń.

*Winieta łuków (plastyczna): Procenty (warto powtórzyć) ← sesja może wrócić — Ułamki (warto utrwalić).*

*Podpis grafiki przy zamknięciu:* 14 działów z klas VII i VIII. Diagnoza pokaże, od których tematów zacząć  
*Nazwy przy okręgach (w kolejności spisu działów):* Potęgi · Wyrażenia · Procenty · Równania · Proporcje · Figury · Współrzędne · Bryły · Dane i szanse · Koła

**Podpis pod łukiem:** brak (usunięty 2026-12-06 — powtarzał napis „← sesja może wrócić” i lead sekcji; łuk ukryty przed czytnikami, bo powtarza kroki).

*Fine print przy okazie:* To orientacyjny przykład metody — nie prognoza wyniku egzaminu.

*Nie powielać pełnej mapy łukowej z homepage §03.*

---

### 05. Źródła i zastrzeżenia

# Skąd bierzemy zakres

Opieramy się na dwóch oficjalnych dokumentach, które obowiązują rocznik egzaminu 2027. *(Na stronie dokumenty jako lista: Podstawa programowa — linia 2017 z późniejszymi zmianami; Informator CKE · matematyka — od roku szkolnego 2024/2025, z linkami.)*

*Podstawa programowa:* Dotychczasowa, z 2017 r. z późniejszymi zmianami. Nowa podstawa (reforma od 2026 r.) nie obejmuje egzaminu 2027 — dziecko zdaje według dotychczasowej. *(Źródło: rozp. MEN z 11.03.2026, §4 ust. 2 — `research/cke-math-skill-taxonomy-for-map.md`.)*

*Link „Podstawa programowa na stronie CKE”:* https://cke.gov.pl/egzamin-osmoklasisty/podstawa-programowa/  
*Link „Informatory na stronie CKE”:* https://cke.gov.pl/egzamin-osmoklasisty/informatory/  
*Link „Informator w PDF”:* https://bip.cke.gov.pl/attachments/download/9817

**Co warto wiedzieć**

- Zadania dobieramy własną metodą. CKE nie zatwierdza ani nie certyfikuje egzaminy.net.  
- Wskaźniki przygotowania są orientacyjne — nie są prognozą wyniku na egzaminie CKE.

---

### 06. CTA zamykające

# Sprawdź, co z tego zakresu Twoje dziecko już umie

Zacznij od bezpłatnej diagnozy. Od razu zobaczysz orientacyjny poziom przygotowania i tematy, które warto powtórzyć.

**BUTTON: [Rozpocznij bezpłatną diagnozę]**

*Rozwiązuje dziecko · Bez rejestracji · Około 15 minut*

**[Wróć do strony głównej]** *- lub kotwica „Jak to działa?” na homepage*

---

## Czego świadomie nie ma w copy

- Ceny Premium, opinii, logotypów partnerów, „AI”, gwarancji wyniku.  
- Języka wewnętrznego zespołu („wariant D”, „lab”, tokeny CSS).  
- Twierdzeń, że CKE stworzyła lub certyfikowała aplikację.  
- Nagłówków Reforma26 jako zakresu egzaminu 2027.

## Micro-test sukcesu (60–75 s)

Po wizycie rodzic odpowiada bez podpowiedzi:

1. „Na czym opieracie materiał?” → podstawa + Informator CKE.  
2. „Czy CKE certyfikuje aplikację?” → nie.  
3. „Co się stanie, gdy dziecko utknie w procentach?” → sesja może wrócić do ułamków.
