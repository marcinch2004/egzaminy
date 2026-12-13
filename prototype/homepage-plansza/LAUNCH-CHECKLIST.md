# Homepage illustrated — before public launch

Prototype skips some production hardening so motion and experiments stay easy to review. Check these off before shipping.

## Motion / accessibility

- [ ] Restore global `prefers-reduced-motion` in `styles.css` (was temporarily removed):

```css
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after {
    transition: none !important;
    animation: none !important;
  }
}
```

- [ ] Confirm intentional loops still behave well under that rule (or exempt illustration accents explicitly):
  - [ ] How-section plan bars (`.how__plan-bar`)
  - [ ] Animated SVGs loaded as `<img>` (e.g. `girl-learning-steps-animated.svg`) — page CSS does not reach inside them; add `@media (prefers-reduced-motion: reduce)` inside each animated SVG if they should freeze
  - [ ] JS motion gated by `prefers-reduced-motion` in `main.js`
  - [ ] Hero task nudge: bubble pop + bob (`.is-nudge`) and A→D sweep (`.is-sweep`). in `initTask` set `taskReduce` to `matchMedia("(prefers-reduced-motion: reduce)").matches` (now hard-coded `false` for testing) so both are skipped and the bubble stays visible and still
  - [ ] /zakres-materialu/ section 04 arc runner (`#arc-run`): in the page script set `arcReduce` from `matchMedia("(prefers-reduced-motion: reduce)").matches` (now hard-coded `false`) and restore the commented `@media (prefers-reduced-motion: reduce) { .arc-return__runner { display: none; } }` in `zakres-materialu/styles.css`
  - [ ] /o-nas/ method map runner (`#map-run`): in the page script set `mapReduce` from `matchMedia("(prefers-reduced-motion: reduce)").matches` (now hard-coded `false`); the drawing stays complete without it
  - [ ] /zakres-materialu/ final CTA ring map: draw-in, one pulse (`.zm-map.is-traced`) and the mustard point hopping along. In the page script set `mapReduce` to `matchMedia("(prefers-reduced-motion: reduce)").matches` (now hard-coded `false` for testing) so the rings stay static
- [ ] Smoke-test with OS “reduce motion” on and off
- [ ] **Important (HP-21):** homepage skill map: one Tab stop with arrow keys between topics, instead of 9 Tab stops

## Placeholders on subpages (owner decision 2026-12-06)

- [ ] `/o-nas/`: replace the placeholder photo `founders-duo.jpg` with the real one (and drop the visible "placeholder do wymiany" caption)
- [ ] `/o-nas/`: name the team (names, roles) in „Zespół”; remove the `.todo-fill` notes
- [ ] `/o-nas/`: real contact e-mail instead of the mock-up button (`href="#kontakt"` points at its own section)
- [ ] All pages: diagnosis CTAs lead to the real diagnosis instead of the `/diagnoza/` stub

## Newsletter vs privacy policy (HP-18, deferred by the owner 2026-12-13)

- [ ] **Blocks launch:** the homepage invites parents to a newsletter (note under "Pełny dostęp", FAQ "Kiedy ruszy pełny dostęp?"), while the privacy policy §3 says there is no marketing communication at launch. Either ship the sign-up and describe it in the policy, or remove the newsletter from both texts

## Related (if still open)

- [ ] Local font hosting (no production dependency on Google Fonts CDN alone)
- [x] Footer legal links (privacy / terms) wired to real pages (`/polityka-prywatnosci/`, `/regulamin/`)
- [ ] Hide the prototype version badge next to the logo (`.top__ver`, fed by `--proto-ver`) — keep the variable for the commit bump rule
- [ ] Demo microcopy reconciled with approved `docs/design/homepage-content.md`
