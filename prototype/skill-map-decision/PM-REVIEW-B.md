# PM / Design — ocena marketingowa wariantu B

- `Lab:` http://127.0.0.1:8769/?variant=B
- `Baseline kept:` B niezmieniony; iteracja = **D** (`?variant=D`)
- `Date:` 2026-11-29
- `Role:` product designer + product manager (rodzic = nabywca homepage)

## Werdykt

**B jest mocnym okazem produktu, ale słabym dowodem na obietnicę mapy.**  
Wartość marketingowa: **wysoka jako „co dzieje się po diagnozie”**, **średnia jako dowód H2 „zobacz to na mapie”** — dopóki powrót Procenty → Ułamki jest tekstem, a nie plastycznym łukiem.

Owner wybrał B do dalszej pracy: **fact**. Iteracja D zachowuje layout B i naprawia dwa ryzyka (copy + łuki).

---

## Co B sprzedaje dobrze

| Sygnał | Dlaczego działa na rodzica |
|---|---|
| Jeden okaz `--raised` jak wynik diagnozy | Czyta się jak prawdziwy ekran, nie jak infografika marketingowa |
| Lewa → prawa: wynik → decyzja | Jedna historia w 8–12 s: „widzę lukę → wiem, co zrobi aplikacja” |
| Paski + stany (rep / good) | Ten sam język co §02 → spójność marki, mniej nauki UI |
| Krok 2 o powrocie do ułamków | Trafia w różnicujący claim produktu (zależności + powrót), nie w marketplace „więcej arkuszy” |

## Co B niedosprzedaje

1. **H2 obiecuje mapę; B pokazuje paski.** Rodzic, który skanuje H2, może poczuć rozjazd („gdzie mapa?”).  
   *Założenie:* bez plastycznego powrotu łukiem B wygrywa zaufanie „to produkt”, ale przegrywa z oryginalną mapą na emocji „aha, wracamy”.
2. **`.return-mark` jest typograficzny.** Chipy „Procenty ← … Ułamki” powtarzają krok 2 zamiast *pokazać* zależność. To największa strata marketingowa w B.
3. **Copy wewnętrzne wycieka** („język wizualny”, „--raised”) — nie mówi do rodzica; mówi do zespołu.
4. **Trzy kroki + return-mark** opowiadają tę samą historię dwa razy — ryzyko skimming fatigue.

## Ocena wartości (skala 1–5)

| Kryterium | B | Komentarz |
|---|---|---|
| Zaufanie („to wygląda jak produkt”) | **5** | Najsilniejsza strona |
| Różnicowanie vs arkusze / korepetycje | **3.5** | Tekst o powrocie jest, wizualnie słabo |
| Zgodność z H2 „mapa” | **2.5** | Bez łuków obietnica wisząca |
| Emocja rodzica (ulga, nie panika) | **4** | „Nie od zera” + „dobrze poszło” obok luki |
| Gotowość do micro-testu | **4** | Po D (łuki + copy rodzica) — tak |

**Łącznie:** B jako baza layoutu — **tak**. B jako finalny screen marketingowy bez plastycznego powrotu — **nie**.

---

## Propozycje tekstów do rodzica (prototyp D)

Zatwierdzone H2 / lead §03 **nie ruszamy** (approved content). Poniżej tylko teksty *wewnątrz okazu* — do testu, nie do homepage bez zgody.

### Lewa kolumna (wynik)

| Slot | Propozycja |
|---|---|
| Lead | Wynik pokazuje, gdzie dziecko potrzebuje więcej pracy — i gdzie już radzi sobie dobrze. |
| (bez zmian) | Nagłówki grup: Warto powtórzyć / Dobrze poszło |

### Prawa kolumna (decyzja)

| Slot | Propozycja |
|---|---|
| Lead | Nie musicie sami układać planu. Sesja reaguje na wynik i wybiera, co ćwiczyć dalej. |
| Krok 1 strong | Nie każe zaczynać całego działu od zera |
| Krok 1 body | Skupia się na tym, co blokuje postęp — bez przerabiania wszystkiego po kolei. |
| Krok 2 strong | Gdy procenty się sypią, może wrócić do ułamków |
| Krok 2 body | Trudności często biorą się z podstaw. Sesja wraca do powiązanego tematu zamiast kazać „wszystko od początku”. |
| Krok 3 strong | Potem znów idzie wyżej |
| Krok 3 body | Po wzmocnieniu podstaw trudniejszy temat wraca do codziennych ćwiczeń. |
| Podpis pod łukiem | Przy trudnościach sesja może wrócić po zależności — zamiast kazać przerabiać cały dział. |

### Alternatywy (do A/B copy w micro-teście)

- Lead decyzji (krótszy): „Aplikacja nie zgaduje kolejnych kart. Układa sesję pod to, co widać w wyniku.”
- Krok 2 (bardziej emocjonalny): „Luka w procentach nie znaczy «cała matematyka od zera» — często trzeba wrócić do ułamków.”

---

## Kierunek D (wariant B, niezmienione B)

1. Layout B 1:1 (jeden okaz finding \| decision).
2. Copy rodzica jak wyżej.
3. `.return-mark` → **plastyczna winieta 2 węzłów z łukami** (język oryginalnej mapy: dyski stanów, łuk forward, koralowy dashed return, runner) — na `--raised`, nie na navy.
4. Kroki zostają; łuk *pokazuje* to, co krok 2 *mówi*.

## Next

- Micro-test: B vs D (60–75 s, pytanie: „Co aplikacja zrobi, gdy dziecko utknie w procentach?”).
- Nie scalać do `homepage-illustrated` bez decyzji ownera.
- Jeśli D wygra: rozważyć, czy H2 §03 nadal obiecuje „mapę”, czy okaz wyniku→decyzja wystarczy z łukiem lokalnym.
