# Skill map section redesign (throwaway)

**Question:** How should homepage §03 convince a parent that egzaminy.net is methodically strong — when the current full dependency graph is poorly understood without interaction?

**Constraint:** Does **not** modify `prototype/homepage-illustrated/`. Approved H2 / lead / legend / outro from `homepage-content.md` stay 1:1 where shown; explanatory microcopy is experimental and marked.

## Run

```bash
python3 -m http.server 8767 --directory prototype/skill-map-redesign
```

Open http://127.0.0.1:8767/?variant=A — use the bottom bar or ← →.

## Variants

| Key | Name | Structure |
|---|---|---|
| A | Historia jednej luki | Muted full map + permanent 3-beat captions |
| B | Scenariusz sesji | 3-frame editorial storyboard (session causality) |
| C | Mechanizm adaptacji | Geometric method diagram (point → line → return loop) |
| D | Łańcuch zależności | Vertical 4-node chain + quiet curriculum list |
| E | Teza + łańcuch | D-led hybrid: thesis + 3-node HTML chain + muted map silhouette |

Research: `research/skill-map-comprehension-alternatives.md`  
Review notes: `prototype/skill-map-redesign/UX-REVIEW.md`
