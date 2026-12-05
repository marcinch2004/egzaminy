# Discovery Review — `/o-nas/` (parent perspective)

## Metadata

- `Date:` 2026-11-30
- `ReviewerRole:` UXDesignPod
- `Scope:` UX + content review of `prototype/homepage-illustrated/o-nas/` from a parent (homepage buyer) perspective. Focus only: marketing clarity (promise vs diagnose CTA), content quality/tone vs `docs/product/product-context.md`, text volume, trust signals/gaps. No copy rewrite.
- `ArtifactsReviewed:`
  - `prototype/homepage-illustrated/o-nas/index.html` (+ `styles.css`)
  - `docs/design/o-nas-content.md` (draft source)
  - `docs/product/product-context.md` (tone / claims baseline)
  - Destination of CTA: `prototype/homepage-illustrated/diagnoza/` (stub)
  - Browser screenshots desktop ~1440×900 and mobile emulation 390×844 (`http://127.0.0.1:8766/o-nas/`)
- `EvidenceLabels:` DirectObservation | Hypothesis | OpenQuestion
- `LabelsUsed:` DirectObservation | Hypothesis | OpenQuestion

## 1) Objective

Assess whether a parent arriving from homepage „Poznaj nas i naszą metodę nauki” understands who egzaminy.net is, what is promised, why diagnose is the next step, and whether trust/limits are credible — without inventing credentials, stats, or features not on the page.

## 2) What Was Observed

### Page structure and chrome

- `DirectObservation:` Six numbered sections: Hero → Skąd to → Materiał → Granice → Po diagnozie → CTA. In-page nav (desktop): Skąd to / Materiał / Granice / Po diagnozie. Draft banner visible: „Draft treści — do wspólnej pracy · źródło: `docs/design/o-nas-content.md`”.
- `DirectObservation:` Mobile 390×844: `.top__nav` and `.top__cta` computed `display: none`; hero CTA remains in first viewport (`ctaBottom` ≈ 742 &lt; `vh` 844).
- `DirectObservation:` Main body ≈ **383 words** across six sections (~55 / 75 / 94 / 53 / 59 / 38). Section heights on desktop ≈ 777–1070 px each → long scroll relative to word count.
- `DirectObservation:` Primary CTA label „Rozpocznij bezpłatną diagnozę” appears **three** times (header, hero, §06); microcopy „Bez rejestracji · Około 15 minut · Wynik od razu” twice (hero + §06). Secondary: „Zobacz zakres materiału” (§06 + craft link + footer).

### Marketing clarity — what we sell / promise vs diagnose CTA

- `DirectObservation:` Hero promise frames product as **rytm / „co ćwiczyć dziś”**, not arkusze/PDF. Story §02 names the process chain: diagnoza → mapa umiejętności → krótka sesja → wyjaśnienie błędu → spokojny obraz dla rodzica; states complementary role vs school/tutoring/arkusze.
- `DirectObservation:` Page does **not** pitch Premium purchase, price, or efficacy stats. Premium appears only as something they refuse to weaponize (§04).
- `DirectObservation:` All primary CTAs point to `../diagnoza/`. Following that link lands on stub: heading „Tu będzie działająca diagnoza.” + note that the interactive test is not on Pages yet — while O nas CTA microcopy still says „Wynik od razu”.
- `DirectObservation:` §05 „Trzy rzeczy, bez magii” sets post-diagnose expectations (orientacyjny punkt startowy / obszary / droga do sesji próbnej after parent account) before §06 asks to start diagnosis.

### Content quality and tone vs product-context

- `DirectObservation:` Tone matches product-context §2 / §11 / §12: parent-peer empathy, organization over materials, complements (does not replace) teacher, calm honesty.
- `DirectObservation:` Non-claims align with product-context: wskaźnik orientacyjny (§04); algorytm ≠ certyfikat CKE (§03 note); zakres from podstawa + Informator CKE with link to `/zakres-materialu/` (§03).
- `DirectObservation:` No invented exam-score guarantees, user counts, named experts, or partnership badges on the page.
- `DirectObservation:` Collective identity only: „małym zespołem rodziców i praktyków edukacji” — no names, roles, faces, or photos.
- `DirectObservation:` Page draft in HTML slightly softens draft MD §04 last bullet (MD: „emocjonalnie lub merytorycznie poza zakresem”; HTML: „poza zakresem narzędzia”).

### Text volume

- `DirectObservation:` Copy is short and scannable (lists in §03–§05). Not a wall of text. Spatial layout is sparse (large empty ruled areas especially §02 on desktop).
- `DirectObservation:` Overlap themes: process/method appears in §02 and again in §03; diagnose expectations in §05 and again in §06 CTA lead; Free-path beats (konto rodzica → sesja próbna) echo homepage Free model without restating full homepage FAQ.

### Trust-building signals and gaps

- `DirectObservation:` Trust strengths on page: parent-origin story; method bullets; explicit **granice**; CKE non-certification; parent-owned account; link out to zakres materiału; legal links in footer.
- `DirectObservation:` Trust gaps on page: no named people; no visual of team or product; draft banner; diagnose CTA → stub (promise vs destination mismatch).
- `DirectObservation:` Homepage entry points to this page: body link „Poznaj nas i naszą metodę nauki” + footer „O nas”.

## 3) Research Findings (If Any)

- None beyond product-context as approved product truth (not a research pass).

## 4) Key Insights

1. **O nas already does the right trust job for a short subpage:** who-why, method sketch, ethical limits, then handoff to diagnose — without overselling Premium or inventing proof.
2. **The sharpest parent-facing friction is CTA honesty, not missing adjectives:** three „start diagnosis / result now” CTAs lead to an explicit stub. That undercuts the trust the granice section just built.
3. **„Who we are” stays collective and thin:** enough for empathy, weak for „anonymous edtech” skeptics who want a person or a concrete role behind „praktyków edukacji”.
4. **Volume is lean in words, long in scroll:** parents may perceive emptiness / unfinished draft more than overload; redundancy is mild (process + diagnose expectations), not fatal.
5. **Tone vs product-context is strong** as a draft; remaining risk is shipping draft banner + over-promising live diagnosis before the stub is replaced or messaging gated.

## 5) Assumptions And Gaps

- `Hypothesis:` A parent who came for „kim jesteście” will accept diagnose as the primary action **if** the destination matches the microcopy; mismatch after granice feels like bait-and-switch.
- `Hypothesis:` Without names/roles/faces, some parents will still treat the page as marketing voice, not accountable authors — even with strong limits copy.
- `Hypothesis:` Large whitespace + draft banner together read as „not ready” more than „premium calm”.
- `Hypothesis:` §05 partially duplicates homepage Free-path education; high-trust parents may skim it; first-time parents may need it if they skipped homepage middle.
- `OpenQuestion:` Before public launch, should O nas CTAs keep full diagnose promise, soften to „dowiedz się, jak zacząć”, or only enable when `/diagnoza/` is real?
- `OpenQuestion:` How much personal identity (first names, roles, photo/illustration) is owner-approved without inventing credentials?
- `OpenQuestion:` Should O nas own „who + why + limits” and defer method depth entirely to homepage + zakres — or keep §03 as the bridge?

## 6) Risks

| Risk | Why it matters for a parent |
|---|---|
| CTA → stub while promising „wynik od razu” | Breaks trust right after ethical claims |
| Draft banner on a trust page | Signals unfinished / internal doc, not product |
| Anonymous „praktycy edukacji” | Soft claim; easy to dismiss without names/roles |
| Scroll-heavy airy layout | Feels thin or incomplete on desktop |
| Overlap with homepage Free path | Mild dilution of „O nas” unique job |

## 7) Recommended Next Actions

1. **Fix diagnose CTA honesty before polish:** either replace stub with real handoff, or change O nas CTA/microcopy so it does not promise immediate wyniki while destination says „w przygotowaniu”. (Highest trust risk.)
2. **Decide and document the „who” level:** keep collective only **or** add minimal real identity (e.g. first names + roles you can stand behind) — no invented titles; update `o-nas-content.md` then HTML.
3. **Approve copy and remove draft banner** for any public/Pages surface; treat `docs/design/o-nas-content.md` as the approval gate (same discipline as homepage-content).
4. **Tighten job split vs homepage:** keep §04 granice + origin as O nas core; consider shortening §05 if homepage Free path already covers „po diagnozie”, or keep §05 only if journey tests show parents skip homepage mid-page.
5. **Optional layout pass (not copy):** reduce empty vertical budget on §02/§04 so lean text does not feel unfinished — after copy approval.

## 8) Recommendation State

- `RecommendationState:` prioritize
- `Reason:` Draft content quality and ethical framing are already close to product-context; the blocking issue for parent trust is promise/destination mismatch on diagnose CTAs, plus unresolved „who” specificity and draft-shipping hygiene. Fix those before rewriting prose for style.

## 9) Owner Decision Needed

- yes
- If yes, decision prompt:
  1. While `/diagnoza/` is a stub, should O nas keep „Rozpocznij bezpłatną diagnozę + Wynik od razu”, soften the CTA, or hide primary diagnose until live?
  2. Approve collective-only byline, or authorize minimal real personal identity (names/roles/visual) for §01?
