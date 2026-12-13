# Product Opportunities

Active backlog of product opportunities for egzaminy.net discovery work.

## How To Use

- Add newest opportunities at the top.
- Use one entry per opportunity.
- Keep entries short and evidence-based.
- Move accepted/rejected outcomes to `docs/product/decisions.md` or `docs/product/rejections.md`.

## Entry Template

### YYYY-MM-DD — [Opportunity title]

- `Status:` proposed | exploring | experimenting | prioritized | deferred | rejected
- `Audience:` parent | student | both
- `ProblemOrOpportunity:` ...
- `Evidence:` ...
- `KeyAssumptions:` ...
- `ExpectedUserValue:` ...
- `ExpectedBusinessValue:` ...
- `Effort:` S | M | L
- `Confidence:` low | medium | high (why)
- `NextAction:` ...
- `OwnerDecisionNeeded:` yes | no
- `LinkedIdeaCard:` `docs/product/ideas/...`
- `LinkedExperiment:` `docs/product/experiments.md` — entry title (required before `prioritize`, or:)
- `NoExperimentBecause:` ... (e.g. dead link fix, legal requirement)
- `LabelsUsed:` VerifiedFact | DirectObservation | ResearchFinding | Hypothesis | Opinion | OpenQuestion

---

## Active opportunities

Newest first. Discovery 2026-11-30: parents, pre-launch, low effort; exclude new in-app features; prefer content / trust / conversion around homepage + beta. Skipped already-owned work: `/zakres-materialu/` (decision + prototype), skill-map D lab, homepage illustration polish.

### 2026-11-30 — Bridge page `/diagnoza/`: expectation + handoff (not the test itself)

- `Status:` completed
- `Audience:` parent
- `ProblemOrOpportunity:` Nearly every homepage CTA points to `diagnoza/`, but that path has no page in the Pages prototype. Public path in product truth starts with a free ~15 min diagnosis without registration; the live beta already has diagnosis in-app. Without a bridge page, parents either hit a dead end (trust break) or land in the app with no pre-click framing (time, no-account, what “orientacyjny poziom” means, what happens next).
- `Evidence:`
  - VerifiedFact: `product-context` §10 — public Free path = CTA → diagnosis page → optional parent account; §8 — ~15 min, result after completion; §13 — prepare diagnosis subpage before public experience.
  - DirectObservation: `prototype/homepage-illustrated/index.html` CTAs (`diagnoza/`) in header, hero, how, Free, final CTA; no `diagnoza/` directory alongside existing `zakres-materialu/`, `polityka-prywatnosci/`, `regulamin/`. Owner note on CTA-404 ticket: wants needed subpages except the actual test/session (those live in the real app).
  - Hypothesis: A short content bridge that sets expectations and hands off to the beta/app converts better and damages trust less than 404 or a fake in-Pages diagnosis.
- `KeyAssumptions:` Parents need reassurance before a 15-minute commitment; handoff URL/access model for beta can be decided without building a new diagnosis UI on Pages.
- `ExpectedUserValue:` Clear “what happens when I click”, less fear of signup trap or exam-score prophecy.
- `ExpectedBusinessValue:` Unblocks the main conversion path before public launch; stops CTA → 404 as a launch blocker.
- `Effort:` S–M (copy + static page + one handoff rule; no in-app feature work)
- `Confidence:` high — CTA concentration + missing page are DirectObservation; product path is VerifiedFact; conversion lift remains Hypothesis
- `NextAction:` Done — stub exists at `prototype/homepage-illustrated/diagnoza/`. Optional: richer bridge copy later (new entry if pursued). Real diagnosis when design merges into the working app.
- `OwnerDecisionNeeded:` no
- `Decision:` 2026-11-30 — open-diagnosis path; stub now, real UI after design→app merge. See `docs/product/decisions.md`.
- `LinkedIdeaCard:` (none yet)
- `RecommendationState:` prioritize
- `LabelsUsed:` VerifiedFact | DirectObservation | Hypothesis

### 2026-11-30 — `/o-nas/`: kto prowadzi serwis i jak powstają zadania

- `Summary:` Rodzic potrzebuje wiedzieć, kto stoi za serwisem i jak powstają zadania, zanim zaufa mu w sprawie dziecka.
- `Status:` completed
- `Audience:` parent
- `ProblemOrOpportunity:` Homepage § “Dlaczego…” links to “Poznaj nas i naszą metodę nauki” (`o-nas/`). That destination is missing. Parents buying (or trying) learning software for a minor need a human/operator signal: who you are, why the product exists, how material is prepared — distinct from the CKE-scope trust page already scoped as `/zakres-materialu/`.
- `Evidence:`
  - VerifiedFact: `homepage-content.md` defines the link as a subpage about creators and how tasks are prepared; `product-context` §3 parent fears include effectiveness and untrustworthy exam promises; §13 lists missing public info pages.
  - DirectObservation: Canonical draft at `prototype/homepage-illustrated/o-nas/` = **wariant D** (team + method); copy `docs/design/o-nas-content-d.md` (not approved). Older six-section draft + A/B/C/D mocks remain under `o-nas/warianty/` / `o-nas-content.md`.
  - ResearchFinding: `research/o-nas-about-page-practices.md` (2026-12-05) — ~383 words / 6 sections is not “too much copy” vs peers; primary defect is low density + job overlap; figurative art defer; mock Position A vs B → D chosen as live page.
  - Hypothesis: A short who/why page reduces “anonymous edtech” distrust more cheaply than more product demos on the homepage.
- `KeyAssumptions:` Creator/operator story can be published before formal company setup is final, with careful legal wording; page can stay thin (1 screen + FAQ-adjacent claims only).
- `ExpectedUserValue:` Know who is behind the product and that preparation is deliberate, not random worksheets.
- `ExpectedBusinessValue:` Trust support for diagnosis CTA and later Premium; closes an approved-copy link that currently 404s.
- `Effort:` S–M (layout mock A/B + copy lock; art later)
- `Confidence:` medium–high — link/fears solid; layout diagnosis backed by research; impact size untested
- `NextAction:` Approve D copy (`o-nas-content-d.md`); owner names + real team photo in hero; A/B/C remain comparison mocks only.
- `OwnerDecisionNeeded:` no
- `LinkedIdeaCard:` (none for the page itself yet)
- `LinkedExperiment:` `docs/product/experiments.md` — 2026-12-05 — Runda 1 z rodzicami: strony zaufania + CTA na telefonie
- `RelatedIdeaCard:` `docs/product/ideas/2026-11-30-o-nas-figurative-illustrations.md` (illustrations vs text-first — still defer until copy lock)
- `RecommendationState:` prioritize
- `LabelsUsed:` VerifiedFact | DirectObservation | ResearchFinding | Hypothesis
- `OwnerNote:` 2026-12-13 — stronę o nas już mamy, precyzyjna treść będzie po połączeniu designu z aplikacją

### 2026-11-30 — Align public Free promise with real beta access

- `Status:` completed
- `Audience:` parent
- `ProblemOrOpportunity:` Marketing surface promises “start free diagnosis without an account” (hero, Free section, FAQ). Product truth still says access is invite-only beta, payments/sales not ready. If the homepage goes (semi-)public before open diagnosis, parents who believe FAQ and hit a closed beta experience a trust and conversion failure — worse than slow SEO.
- `Evidence:`
  - VerifiedFact: `product-context` §1 / §13 — beta for invited users only; no public launch yet; Premium sales not ready. Approved FAQ answers “yes” to free diagnosis without registration.
  - DirectObservation: FAQ and Free CTA copy in `homepage-illustrated` match that open promise; no waitlist/invite explanation on the page.
  - Hypothesis: Mismatch between published promise and gate is the highest pre-launch trust risk after dead links; fixing access messaging or the handoff is cheaper than building new product features.
- `KeyAssumptions:` Either (a) diagnosis becomes reachable without invite at soft launch, or (b) copy/CTA must temporarily describe invite/waitlist without changing the long-term Free model.
- `ExpectedUserValue:` Honest next step; no feeling of bait-and-switch for a child’s learning tool.
- `ExpectedBusinessValue:` Protects brand trust at first public traffic; clarifies what “launch” means for conversion measurement.
- `Effort:` S (policy decision + small copy/CTA or bridge-page note; possibly reuse `/diagnoza/` bridge)
- `Confidence:` high on the mismatch (VerifiedFact + DirectObservation); medium on which fix (open diagnosis vs invite messaging)
- `NextAction:` Posture decided — keep Free promise; stub `/diagnoza/` until design merges into the working app (then live diagnosis). Do not switch CTA to invite/waitlist. Revisit only if public traffic hits the stub before merge.
- `OwnerDecisionNeeded:` no
- `Decision:` 2026-11-30 — open diagnosis (not invite/waitlist). Stub bridges the gap until app merge. See `docs/product/decisions.md`.
- `LinkedIdeaCard:` (none yet)
- `RecommendationState:` prioritize
- `LabelsUsed:` VerifiedFact | DirectObservation | Hypothesis

