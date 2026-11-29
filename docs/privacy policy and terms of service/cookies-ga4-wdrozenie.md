# Cookies i GA4 — wdrożenie (egzaminy.net)

Wersja 1.0 · dokument roboczy  
Powiązane: `research.md`, `polityka prywatności.md`, `regulamin serwisu.md`

**Decyzja (Proposal → przyjęta na start):** lekki **self-hosted** baner zgód + **Google Consent Mode v2**. Plan B: Cookiebot/Osano, jeśli utrzymanie własnego CMP okaże się zbyt kosztowne czasowo.

**Zasada twarda:** nie włączać produkcyjnego GA4 bez działającego mechanizmu zgody (baner + blokada skryptów + możliwość wycofania).

---

////////////////////////////////////////////

## TAG GA4

G-D1QB0MEVQM

<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-W9S7TXCG"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
</script>

////////////////////////////////////////////

# Część A — dla człowieka (checklist i decyzje)

## A1. Cel

Wdrożyć zgodny z założeniami v1 pomiar GA4 **dopiero po zgodzie** użytkownika na cookies analityczne, bez marketingu w v1, przy małym zespole i bez konta u vendora CMP.

## A2. Co musisz zrobić Ty (nie agent)

| # | Zadanie | Status |
|---|---|---|
| 1 | Założyć / potwierdzić właściwość **GA4** w Google Analytics | ☐ |
| 2 | Spisać **Measurement ID** (`G-D1QB0MEVQM`) i przekazać do konfiguracji (sekret / env, nie commitować na ślepo) | ☐ |
| 3 | Zdecydować: GA4 przez **gtag.js bezpośrednio** czy przez **Google Tag Manager** (rekomendacja: GTM, jeśli planujecie więcej tagów; na start wystarczy gtag) | ☐ |
| 4 | W Google: wyłączyć zbędne funkcje reklamowe / Google Signals, jeśli nie są potrzebne w v1 | ☐ |
| 5 | Upewnić się, że na produkcji **dziś nie ładuje się** GA przed wdrożeniem CMP (stan na research: brak gtag na homepage) | ☐ |
| 6 | Po wdrożeniu: przetestować ścieżki z części A4 | ☐ |
| 7 | Uzupełnić w Polityce prywatności **[wykaz cookies]** po realnym wdrożeniu | ☐ |
| 8 | Przekazać dokument prawnikowi razem z PP/Regulaminem (to nie jest clearance) | ☐ |

## A3. Założenia produktowe (nie zmieniać bez aktualizacji PP)

- Kategorie: **Niezbędne** (zawsze) · **Analityczne** (GA4, po zgodzie) · **Marketing** (UI może istnieć, **brak skryptów** w v1).
- Baner PL: krótki tekst + **Akceptuj wszystkie** / **Odrzuć opcjonalne** / **Ustawienia**.
- Link do Polityki prywatności w banerze.
- Stopka: **„Ustawienia cookies”** — ponowne otwarcie panelu.
- Storage diagnozy (cookie/localStorage sesji wyniku) ≠ analityka — nie łączyć z kategorią Analityczne.
- Tygodniowy raport e-mail dla rodzica = **wiadomość usługowa**, nie cookie/marketing.

## A4. Testy akceptacyjne (po wdrożeniu przez agenta)

1. **Pierwsza wizyta (incognito):** baner widoczny; w DevTools brak cookies `_ga` / `_gid` i brak requestów do Google Analytics **przed** decyzją.
2. **Odrzuć opcjonalne:** strona działa; nadal brak GA; wybór zapamiętany (niezbędny cookie/localStorage zgody).
3. **Akceptuj analityczne / wszystkie:** pojawia się GA; Consent Mode `analytics_storage=granted`.
4. **Ustawienia cookies (stopka):** można wycofać zgodę; po wycofaniu kolejne pageview nie powinny kontynuować pełnego pomiaru jak przy zgodzie (zgodnie z implementacją — idealnie: update consent + brak dalszego storage analitycznego).
5. **Diagnoza bez zgody na analitykę:** przebieg diagnozy nadal działa (niezbędne storage).
6. **Mobile + desktop + klawiatura / fokus** na przyciskach banera.
7. Link „Polityka prywatności” z banera działa.

## A5. Plan B (Cookiebot / Osano)

Wybierz tylko jeśli self-hosted blokuje Was czasowo. Wtedy Ty: konto u vendora, domena, DPA/powierzenie, Measurement ID w GTM/vendorze. Agent: integracja skryptu CMP zamiast własnego banera, z tymi samymi kategoriami i testami A4.

## A6. Po wdrożeniu — Twoja aktualizacja dokumentów

- W `polityka prywatności.md` §10: wstaw realny wykaz cookies / okresów.
- W `research.md`: zaznacz CMP jako wdrożone (gdy będzie).
- Nie publikuj finalnej PP z placeholderami Administratora / e-mail / retencji diagnozy.

---

# Część B — prompt dla agenta AI

Skopiuj poniższy blok do nowego czatu z agentem (lub dołącz ten plik i wskaż „wykonaj Część B”).

```text
# Task: Implement self-hosted cookie consent + GA4 (Consent Mode v2) for egzaminy.net

## Context
Read first (do not invent product/legal facts):
- `docs/privacy policy and terms of service/cookies-ga4-wdrozenie.md` (this file; follow Part A assumptions)
- `docs/privacy policy and terms of service/polityka prywatności.md` §10
- `docs/privacy policy and terms of service/research.md` (CMP section)

Product: Polish educational site egzaminy.net. Small team. v1 has NO marketing cookies.

## Goal
Implement a lightweight **self-hosted** cookie consent UI and wire **Google Analytics 4** so that:
1. GA4 / gtag / GTM analytics tags do **not** load or set analytics cookies before consent to the **Analityczne** category.
2. Google **Consent Mode v2** defaults to denied for analytics (and ads) before user choice; update on accept/reject.
3. User can reopen preferences via footer link **„Ustawienia cookies”**.
4. Diagnosis / session **necessary** storage keeps working without analytics consent.

## Categories
| Category | Behavior |
|---|---|
| Niezbędne | Always on; consent preference storage; session/security; diagnosis-needed storage only |
| Analityczne | GA4 only after grant |
| Marketing | Present in UI as off / unused in v1; no marketing scripts |

## Banner UX (Polish copy — keep concise)
- Short explanation + link to Polityka prywatności
- Buttons: „Akceptuj wszystkie” | „Odrzuć opcjonalne” | „Ustawienia”
- Settings panel: toggles for Analityczne (Marketing disabled or hidden as unavailable)
- Accessible: focus trap or sane focus order, Escape closes settings if modal, sufficient contrast
- Match existing site design tokens where possible; do not invent a purple generic CMP look

## Technical requirements
1. Set Consent Mode **default** to denied **before** any Google tag loads, e.g. analytics_storage, ad_storage, ad_user_data, ad_personalization denied; wait_for_update as appropriate.
2. On accept analytics: consent update granted + load GA4 (Measurement ID from env/config — do not hardcode secrets in docs; use placeholder env var if ID unknown).
3. On reject optional: keep analytics denied; do not load GA4.
4. Persist choice in a **necessary** cookie or localStorage (document the key name).
5. Footer: „Ustawienia cookies” opens the same UI.
6. Do not classify GA identifiers as „niezbędne”.
7. If the repo already has a frontend stack, integrate there; if only `prototype/homepage-illustrated/` exists, implement in the appropriate app entry or document clearly where production wiring must go.
8. Prefer small, reviewable changes. No unrelated refactors.

## Out of scope
- Marketing pixels, Hotjar, Clarity, ads
- Rewriting legal documents (unless filling `[wykaz cookies]` after you know real cookie names — ask before editing approved legal text if unsure)
- Choosing the legal entity / operator data

## Acceptance tests
Run through Part A4 of `cookies-ga4-wdrozenie.md` and report results (pass/fail per item).

## Deliverables
1. Working consent UI + Consent Mode + conditional GA4 load
2. Short note in PR/commit message: how to set Measurement ID
3. List of cookie/storage keys introduced (for later PP §10 table)
4. Explicit statement if production site still needs a separate deploy hook

## Non-goals / compliance note
This is an engineering implementation aligned with project docs. It is not legal clearance.
```

---

## Szybki skrót decyzji

| Temat | Decyzja |
|---|---|
| CMP | Self-hosted + Consent Mode v2 (Plan B: Cookiebot) |
| GA4 przed zgodą | Zakaz |
| Marketing cookies v1 | Brak |
| Raport e-mail dla rodzica | Usługowy (poza tym dokumentem) |
| Retencja diagnozy | Nie tu — placeholder w PP |
