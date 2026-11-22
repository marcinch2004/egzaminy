# Privacy & Terms — research brief

## Purpose

Ten plik jest roboczym briefem do finalizacji **Polityki prywatności** i **Regulaminu** serwisu egzaminy.net. Zachowuje ustalone fakty produktowe, checklistę przed publikacją, rekomendację zgód cookies oraz zweryfikowane (lub otwarte) kwestie prawne z cytowaniem źródeł pierwotnych. **Nie stanowi opinii prawnej ani „clearance”** — drafty wymagają przeglądu przez człowieka (prawnika) przed publikacją.

## Product scope for v1 documents

Fakty już ustalone (z odpowiedzi użytkownika; nie inventujemy nowych faktów produktowych):

- **Publiczny start (docelowy):** Homepage + diagnoza + konta rodziców + sesja próbna.
- **Stan uruchomienia:** produkt w becie / przed publicznym launch (product-context); na żywej stronie `https://egzaminy.net/` istnieje publiczny homepage, **bez** banera zgód cookies (stan na wizytę przy researchu). **Fact (user-provided / site check).**
- **Dane dziecka:** wyniki + identyfikator, **bez imienia**.
- **Diagnoza bez konta:** przechowywanie **w przeglądarce i w bazie na serwerze** (obie lokalizacje).
- **Pomiar:** cookies + GA4 (planowane); **UI zgody cookies jeszcze nie wdrożone**.
- **AI:** brak wysyłki danych uczniów do zewnętrznych modeli AI; analiza własnymi algorytmami.
- **Marketing cookies:** nie w v1.
- **Tożsamość operatora:** firma jeszcze nie założona / decyzja w toku — **nie domknięte** (zob. *Open questions*).
- **E-mail w dokumentach:** wyłącznie placeholder `[adres kontaktowy]`.
- **Dostawcy infrastruktury:** nieznani — **Do sprawdzenia**.

## Competitor / structural inspirations

| Serwis | Co jest przydatne dla egzaminy.net | Ocena |
|---|---|---|
| Egzamin.pl | Konta rodziców, korzystanie przez niepełnoletnich, automatyczna ocena, dane postępów | Najbliższy modelowi kont |
| Wielka Powtórka 8 Klasa | Struktura regulaminu, rozdzielenie usług elektronicznych od sprzedaży, reklamacje, historia wersji | Najlepsza inspiracja strukturalna |
| Eduelo | Definicje rodzica, dziecka, dostępu i licencji do aplikacji | Przydatny dla modelu Free/Premium |
| Szalone Liczby | Konta, dane z testów, cookies i rozdzielenie sklepu od platformy | Dobry prosty punkt odniesienia |
| Matlandia | Techniczne warunki użytkowania i dostęp do aplikacji matematycznej | Przydatny uzupełniająco |

## Decided answers (from prior Q&A)

Odpowiedzi użytkownika oznaczone jako **Fact (user-provided)**. Nierozstrzygnięte — w *Open questions*.

1. **Kto formalnie prowadzi serwis?** — Planujemy założyć firmę **lub** jeszcze nie ustaliliśmy. Traktować jako **nierozstrzygnięte**: firma nie założona / decyzja w toku. **Fact (user-provided)** o stanie decyzji; pełne dane operatora = **Do sprawdzenia**.
2. **Co udostępnić publicznie jako pierwsze?** — Homepage + diagnoza + konta rodziców i sesja próbna. **Fact (user-provided).**
3. **Jak przechowywane są wyniki diagnozy bez konta?** — **Obie:** przeglądarka + baza na serwerze. **Fact (user-provided).**
4. **Jakie dane dziecka zapisujecie?** — Wyniki i identyfikator, bez imienia. **Fact (user-provided).**
5. **Jakie narzędzia pomiarowe?** — Cookies + GA4. **Fact (user-provided).**
6. **Czy dane uczniów idą do zewnętrznych modeli AI?** — Nie; własne algorytmy. **Fact (user-provided).**
7. **Infrastruktura (hosting, DB, e-mail, logowanie, dostawcy)?** — Na razie nieznane. **Fact (user-provided):** unknown → **Do sprawdzenia.**
8. **Dane operatora / e-mail w dokumentach?** — W draftach używać wyłącznie placeholdera e-mail; dane identyfikacyjne operatora uzupełnić po założeniu / wyborze formy. **Fact (user-provided).**
9. **UI zgody cookies / GA4?** — Jeszcze **nie wdrożone**. **Fact (user-provided).** Rekomendacja CMP: sekcja poniżej (*Proposal*).

**Uwaga kontekstowa:** przy diagnozie + rejestracji + panelu rodzica przed publicznym startem warto domknąć tożsamość administratora i opis przetwarzania diagnozy (browser + server).

## Pre-publication checklist

Porównanie obowiązków: publiczny homepage vs darmowa aplikacja z kontami (RODO, uśude, cookies/PKE, ochrona konsumentów — szczegóły w sekcji prawnej).

| Obszar | Publiczny homepage | Darmowa aplikacja z kontami |
|---|---|---|
| Identyfikacja operatora i dane kontaktowe | Wymagane (gdy świadczy usługi drogą elektroniczną / przetwarza dane) | Wymagane |
| Polityka prywatności / informacja RODO | Jeśli przetwarzane są dane osobowe (tu: diagnoza na serwerze, IP/logi, planowane GA4) | Wymagana informacja RODO |
| Regulamin usług elektronicznych | Zależnie od umowy o usługę | Wymagany przy kontach / sesjach |
| Obsługa opcjonalnych cookies | Jeśli są używane (GA4 → zgoda) — **obecnie brak banera** | Jeśli są używane |
| Zasady przetwarzania danych dzieci | Jeśli zbierane (diagnoza może dotyczyć dziecka) | Tak |
| Usuwanie konta i żądania RODO | Zależnie od danych | Tak — musi być obsługa żądań |
| Rejestr / ocena ryzyka (w tym ewentualna DPIA) | Stosownie do zakresu | Tak, odpowiednio do ryzyka |
| Bezpieczeństwo kont i linków dostępu | Nie dotyczy samych stron informacyjnych | Konieczne |
| Regulamin sprzedaży Premium | Nie | Dopiero przy sprzedaży |

**Operacyjna checklista:**

### Dokumenty i formalności
- Ustalić prawnego operatora egzaminy.net oraz dane kontaktowe (po decyzji o firmie)
- W draftach: e-mail jako `[adres kontaktowy]` do czasu decyzji
- Uzupełnić, zweryfikować i opublikować regulamin oraz politykę prywatności
- Udostępnić dokumenty w stopce i podczas rejestracji konta
- Zapewnić możliwość zapisania regulaminu oraz rejestrować zaakceptowaną wersję

### Dane i bezpieczeństwo
- Ustalić podstawy prawne przetwarzania danych rodzica i dziecka
- Opisać diagnozę bez konta: **browser + serwer** (okresy retencji nadal otwarte)
- Ustalić okresy przechowywania i procedurę usuwania
- Zweryfikować dostawców infrastruktury i umowy powierzenia (**Do sprawdzenia**)
- Sprawdzić bezpieczeństwo linków dostępu dziecka, sesji i autoryzacji rodzica
- Ocenić ryzyko przetwarzania danych dzieci oraz konieczność DPIA

### Interfejs i komunikacja
- **Wdrożyć CMP / baner zgód przed włączeniem GA4** (rekomendacja poniżej)
- Umożliwić zgłoszenie usunięcia konta i realizację praw RODO
- Przy wynikach: jasna informacja o szacunkowym charakterze diagnozy
- Rozdzielić wiadomości systemowe od marketingowych
- Przetestować ścieżkę: diagnoza → konto → dostęp dziecka

## Recommended cookie / consent approach (Proposal)

**Kontekst Fact:** planowane cookies + GA4; UI zgody **niezaimplementowane**; na `egzaminy.net` brak banera; marketing cookies **nie** w v1; mały zespół, produkt edukacyjny skierowany do rodziców.

### Kategorie (Proposal)

| Kategoria | Status v1 | Uwagi |
|---|---|---|
| **Niezbędne** | Zawsze włączone | Sesja, bezpieczeństwo, zapamiętanie wyboru zgody, ewentualnie storage **konieczny** do działania diagnozy (cookie / localStorage wyniku lub ID sesji — kwalifikować ostrożnie) |
| **Analityczne** | Tylko po zgodzie | GA4 — **nie ładować** skryptu przed zgodą |
| **Marketing** | Wyłączone / nieużywane w v1 | Kategoria może istnieć w UI jako „wyłączona”, bez skryptów |

### Wymagania behawioralne (Proposal, oparte o PKE art. 399–400)

- Pierwsza warstwa banera (PL): krótki tekst + **Akceptuj wszystkie** / **Odrzuć opcjonalne** / **Ustawienia**.
- Link do Polityki prywatności w banerze.
- Wycofanie / zmiana zgody: stały link w stopce **„Ustawienia cookies”**.
- GA4: dopiero po zgodzie na Analityczne; przy Google — **Consent Mode v2** (sygnały `analytics_storage` itd.).
- Nie mylić Consent Mode z samym obowiązkiem zgody: Consent Mode **nie zastępuje** banera ani zgody (art. 399 PKE + art. 400 → standardy RODO).

### Diagnoza a „niezbędne” vs analityka (Proposal)

- **Fact:** wynik diagnozy bez konta jest w **przeglądarce i w DB**.
- Storage w przeglądarce (cookie / localStorage) służący wyłącznie do dokończenia / odtworzenia diagnozy lub powiązania z serwerowym ID sesji **może** kwalifikować się jako konieczny do usługi żądanej przez użytkownika (wyjątek art. 399 ust. 3 pkt 2 PKE) — **Assumption**, do potwierdzenia przy audycie technicznym (co dokładnie zapisuje klient).
- Identyfikatory GA4 / pomiar ruchu = **analityczne**, nie „niezbędne”.
- Nie wrzucać ID analitycznego do tej samej „niezbędnej” kategorii co sesja diagnozy.

### Wybór CMP — trade-offy (Proposal)

| Opcja | Zalety | Wady | Rekomendacja dla egzaminy.net |
|---|---|---|---|
| **Minimalny self-hosted banner + Google Consent Mode v2** | Pełna kontrola, niski koszt, dopasowanie do PL copy i 3 kategorii | Trzeba samemu utrzymać blokadę skryptów, zapis zgody, a11y, testy | **Preferowana na start** przy małym zespole i braku marketingu |
| **Cookiebot (free / paid)** / podobny SaaS (np. Osano) | Szybszy time-to-compliance, skan cookies, gotowy revoke | Koszt / limity free, zależność od vendora, DPA z CMP, brand UI | Dobra, jeśli brak czasu na utrzymanie własnego banera |
| Ciężki enterprise CMP | Nadmiar funkcji | Overkill przy v1 bez marketingu | Nie na start |

**Rekomendacja (Proposal → przyjęta 2026-11-15):** wdrożyć **lekki self-hosted baner (3 kategorie) + Consent Mode v2** przed włączeniem GA4; Plan B: **Cookiebot/Osano**. Brak marketing cookies w v1; stopka z „Ustawienia cookies”; PP opisuje kategorie i GA4. Specyfikacja: `cookies-ga4-wdrozenie.md`. Raport e-mail dla rodzica = **wiadomość usługowa** (nie marketing).

**Blokada publikacji z GA4:** nie włączać produkcyjnego GA4 bez działającego mechanizmu zgody (Fact: UI jeszcze nie ma; Fact: live homepage bez banera).

## Legal / compliance notes (with citations)

Każde twierdzenie: **Fact** / **Assumption** / **Proposal**. Źródła pierwotne w nawiasach. To nie jest clearance prawny.

### 1. Dane osobowe nawet bez imienia

- **Fact (prawo):** art. 4 pkt 1 RODO — dane osobowe obejmują m.in. identyfikatory i identyfikatory internetowe. ([EUR-Lex 2016/679](https://eur-lex.europa.eu/legal-content/PL/TXT/?uri=CELEX:32016R0679))
- **Fact (prawo):** motyw 26 RODO — identyfikowalność według rozsądnie prawdopodobnych sposobów; pseudonimizacja ≠ anonimowość. (tamże)
- **Fact (produkt):** diagnoza bez konta trafia też na **serwer** → silniejszy argument, że to przetwarzanie danych osobowych (nawet bez imienia), zwłaszcza przy ID sesji / IP / powiązaniu z kontem później.
- **Proposal:** w PP § diagnoza opisać: przeglądarka + serwer; brak imienia nie oznacza anonimowości.

### 2. Identyfikacja operatora / usługodawcy

- **Fact (prawo):** art. 5 ust. 1–2 uśude — e-mail + imię/nazwisko/adres albo firma/siedziba/adres. ([Dz.U. 2024 poz. 1513](https://eli.gov.pl/api/acts/DU/2024/1513/text.pdf))
- **Fact (user-provided):** operator jeszcze nie ustalony / firma do założenia; w dokumentach tylko placeholder e-mail.
- **Assumption:** przed publicznym launch z kontami i diagnozą na serwerze identyfikacja administratora/usługodawcy musi być domknięta; drafty mogą zostać z placeholderami do czasu decyzji.
- **Fact (RODO):** art. 13–14 — tożsamość administratora w informacji dla osób, których dane dotyczą.

### 3. Kiedy wymagany jest regulamin

- **Fact (prawo):** art. 8 uśude — obowiązek określenia i nieodpłatnego udostępnienia regulaminu przed umową; możliwość utrwalenia; treść min. zakres usług, warunki techniczne, zawieranie/rozwiązywanie, reklamacje. ([Dz.U. 2024 poz. 1513](https://eli.gov.pl/api/acts/DU/2024/1513/text.pdf))
- **Assumption (v1 z kontami):** Konto Rodzica / sesja → regulamin wymagany przed rejestracją.
- **Proposal:** log zaakceptowanej wersji (wersja + timestamp + ID konta).

### 4. Cookies / analityka (GA4)

- **Fact (prawo):** art. 399 PKE — informacja + zgoda przed storage/access w urządzeniu; wyjątki: transmisja komunikatu lub usługa żądana przez użytkownika. ([ELI Dz.U. 2024 poz. 1221](https://eli.gov.pl/eli/DU/2024/1221))
- **Fact (prawo):** art. 400 PKE — do zgody stosuje się odpowiednio przepisy o ochronie danych osobowych.
- **Fact (user-provided):** cookies + GA4 planowane; UI zgody nie wdrożone; marketing cookies nie w v1.
- **Fact (site check):** live homepage bez banera zgód.
- **Assumption:** GA4 wymaga zgody przed load; storage diagnozy może (częściowo) być „niezbędny” — rozdzielić w CMP.
- **Proposal:** sekcja *Recommended cookie / consent approach* powyżej.

### 5. Dane dzieci / rola rodzica

- **Fact (prawo):** motyw 38 i art. 8 RODO (usługi IS oferowane bezpośrednio dziecku na podstawie zgody; próg 16 lat, PL bez obniżenia w ustawie krajowej). ([EUR-Lex](https://eur-lex.europa.eu/legal-content/PL/TXT/?uri=CELEX:32016R0679); [ustawa o ochronie danych](https://www.dziennikustaw.gov.pl/D2018000100001.pdf))
- **Assumption:** konto z rodzicem → art. 6 ust. 1 lit. b wobec rodzica często właściwy; podstawa dla danych ucznia — do ustalenia z prawnikiem.
- **Fact (user-provided):** wyniki + ID, bez imienia; brak zewnętrznego AI.
- **Proposal:** rozważyć DPIA (art. 35 RODO).

### 6. Usuwanie konta i prawa osoby, której dane dotyczą

- **Fact (prawo):** art. 12–22 i 77 RODO (prawa + skarga do PUODO).
- **Assumption:** kanał żądań przez placeholder e-mail do czasu decyzji; po launch — realny adres + ewentualnie mechanizm w koncie.
- **Proposal:** retencji nie wymyślać w briefie — uzupełnić później; dla diagnozy na serwerze bez konta trzeba osobno określić TTL / usuwanie.

### 7. Automatyczna analiza / art. 22 RODO

- **Fact (prawo):** art. 22 RODO — decyzje wyłącznie zautomatyzowane o skutkach prawnych lub podobnie istotnym wpływie.
- **Assumption:** szacunkowy wynik edukacyjny może, ale nie musi, wejść w art. 22.
- **Proposal:** disclaimer (nie ocena szkolna / nie CKE) + weryfikacja prawna.

### 8. Działalność nierejestrowana — limit 2026

- **Fact (prawo):** art. 5 Pp — od 2026 limit **225%** minimalnego wynagrodzenia **na kwartał**; min. wynagrodzenie 2026 = **4806 zł** (Dz.U. 2025 poz. 1242) → **10 813,50 zł**/kwartał ([MRiT](https://www.gov.pl/web/rozwoj-technologia/pas-startowy-dla-poczatkujacych-firm)).
- **Assumption:** DN nie zwalnia z RODO / PKE / (gdy ma zastosowanie) uśude.
- **Uwaga:** przy planie założenia firmy limit DN jest tylko kontekstem przejściowym, nie zastępuje decyzji o administratorze.

### 9. Ochrona konsumentów / reklamacje / akceptacja wersji

- **Fact (prawo):** art. 7a PrKonsU — 14 dni na odpowiedź przedsiębiorcy; brak odpowiedzi = uznanie. ([Dz.U. 2026 poz. 1244](https://dziennikustaw.gov.pl/D2026000124401.pdf))
- **Assumption:** przy braku statusu przedsiębiorcy hedguj w regulaminie; art. 8 ust. 3 pkt 4 uśude i tak wymaga trybu reklamacji.
- **Proposal:** checkbox + utrwalenie + zapis wersji przy rejestracji.

### 10. Powierzenie / procesorzy

- **Fact (prawo):** art. 28 RODO — umowa powierzenia.
- **Fact (user-provided):** vendrzy nieznani → w PP kategorie odbiorców ogólnie, bez nazw; uzupełnić po audycie.
- **Proposal:** nie inventować hostingu / e-mail / GA4 role bez faktów.

## Open questions blocking final documents

1. **Forma i pełne dane operatora / administratora / usługodawcy** — firma nie założona / decyzja w toku. **Do sprawdzenia** (blokuje finalne §1 PP i Regulaminu).
2. **Realny adres e-mail** — w draftach tylko `[adres kontaktowy]`. **Do sprawdzenia** przed publikacją.
3. **Dostawcy infrastruktury** — hosting, DB, e-mail, auth, CDN; EOG/transfer; DPA. **Do sprawdzenia.**
4. **Szczegóły techniczne diagnozy na serwerze** — jakie pola, ID, IP, TTL, powiązanie z cookie/localStorage, usuwanie bez konta. **Do sprawdzenia** (fakt „obie lokalizacje” już jest).
5. **Konfiguracja GA4** — Consent Mode v2, IP anonymization, Google Signals, reklamy, transfery, rola Google. **Do sprawdzenia** (po wyborze CMP).
6. **Wybór i wdrożenie CMP** — self-hosted vs Cookiebot/Osano. **Do sprawdzenia** (rekomendacja: Proposal powyżej).
7. **Mechanizm dostępu ucznia** — link, TTL, odwołanie. **Do sprawdzenia.**
8. **Okresy retencji** — konto, diagnoza bez konta (zwłaszcza rekordy serwerowe), logi, korespondencja. **Do sprawdzenia.**
9. **Podstawa prawna danych dziecka** — finalna kwalifikacja z prawnikiem. **Do sprawdzenia.**
10. **DPIA** — czy i kiedy. **Do sprawdzenia.**
11. **Rejestr czynności przetwarzania.** **Do sprawdzenia.**
12. **Marketing e-mail w v1** — jeśli tak, zgody (osobno od cookies). **Do sprawdzenia.**
13. **Data wejścia w życie** dokumentów. **Do sprawdzenia.**

## Implications for draft documents

### Polityka prywatności
- §5 Diagnoza: uzupełnić **Fact** — przechowywanie w **przeglądarce i w bazie serwerowej**; brak imienia ≠ anonimowość; okresy nadal placeholder.
- § analityka / cookies: opisać planowane **GA4** + kategorie (Niezbędne / Analityczne / Marketing wyłączony w v1); mechanizm zgody jako planowany / do wdrożenia; link do ustawień cookies.
- Administrator i e-mail: **placeholdery** do czasu założenia firmy.
- Odbiorcy: ogólne kategorie; bez nazw vendorów.
- Retencja diagnozy bez konta: krytyczna do domknięcia przed publikacją (dane na serwerze).

### Regulamin
- Zakres v1 bez Premium — utrzymać.
- Usługodawca + e-mail: placeholdery; nie publikować finalnie bez danych.
- Diagnoza: spójność z PP (wynik może być też po stronie serwera).
- Rejestracja: akceptacja + utrwalenie + **Proposal** log wersji.
- Reklamacje: 14 dni z hedgem przy braku statusu przedsiębiorcy.

### Wdrożenie / produkt (poza samym tekstem prawnym)
- **Przed GA4 na produkcji:** CMP zgodny z rekomendacją.
- Live homepage dziś bez banera — OK tylko jeśli GA4/opcjonalne cookies **nie** są już ładowane; w przeciwnym razie lukę domknąć przed publicznym launch.
- Stopka: PP, Regulamin, „Ustawienia cookies”.

### Wspólne
- Po decyzji o firmie: jednorazowa aktualizacja identyfikacji we wszystkich dokumentach i stopce.
- **Wymagany przegląd prawny człowieka** przed publikacją.

## Sources

| Źródło | Link / znak |
|---|---|
| RODO — rozporządzenie (UE) 2016/679 | https://eur-lex.europa.eu/legal-content/PL/TXT/?uri=CELEX:32016R0679 |
| Ustawa o świadczeniu usług drogą elektroniczną — t.j. Dz.U. 2024 poz. 1513 | https://eli.gov.pl/api/acts/DU/2024/1513/text.pdf |
| Prawo komunikacji elektronicznej — Dz.U. 2024 poz. 1221 (art. 399–400) | https://eli.gov.pl/eli/DU/2024/1221 · [PDF t.j.](https://eli.gov.pl/api/acts/DU/2024/1221/text/U/D20241221Lj.pdf) |
| Prawo przedsiębiorców — art. 5 (DN; 225%/kwartał od 2026) | https://eli.gov.pl/api/acts/DU/2025/1480/text/T/D20251480L.pdf |
| Rozporządzenie RM — minimalne wynagrodzenie 2026 = 4806 zł (Dz.U. 2025 poz. 1242) | https://dziennikustaw.gov.pl/D2025000124201.pdf |
| MRiT — działalność nierejestrowa (10 813,50 zł/kwartał) | https://www.gov.pl/web/rozwoj-technologia/pas-startowy-dla-poczatkujacych-firm |
| Ustawa o prawach konsumenta — art. 7a | https://dziennikustaw.gov.pl/D2026000124401.pdf |
| UOKiK — reklamacja / 14 dni | https://prawakonsumenta.uokik.gov.pl/reklamacja/niezgodnosc/ |
| Ustawa o ochronie danych osobowych (krajowa) | https://www.dziennikustaw.gov.pl/D2018000100001.pdf |
| Google — Consent Mode / zgoda użytkowników (Analytics Help) | https://support.google.com/analytics/answer/14275483?hl=pl |
| Product context (stan beta / pre-launch) | `docs/product/product-context.md` |

---

*Ostatnia aktualizacja briefu: 2026-11-15 — odpowiedzi użytkownika + przyjęty self-hosted CMP; zaktualizowane drafty PP/Regulamin v1.1; plik `cookies-ga4-wdrozenie.md`. Nie stanowi porady prawnej.*
