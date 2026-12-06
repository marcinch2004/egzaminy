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
- [ ] Smoke-test with OS “reduce motion” on and off

## Related (if still open)

- [ ] Local font hosting (no production dependency on Google Fonts CDN alone)
- [x] Footer legal links (privacy / terms) wired to real pages (`/polityka-prywatnosci/`, `/regulamin/`)
- [ ] Hide the prototype version badge next to the logo (`.top__ver`, fed by `--proto-ver`) — keep the variable for the commit bump rule
- [ ] Demo microcopy reconciled with approved `docs/design/homepage-content.md`
