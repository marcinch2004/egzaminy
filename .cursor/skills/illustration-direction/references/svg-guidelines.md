# SVG guidelines

How to build the visual language from `SKILL.md` as a hand-authored, native SVG. This file covers technique only; the look is defined in `SKILL.md`.

All snippets use an 800-unit standing figure in a `0 0 360 840` viewBox (20-unit margin top and bottom, centre line x = 180). They were rendered and checked; treat them as starting geometry, not as a finished character.

## 1. Canon in coordinates

The SKILL.md ratios as landmarks for a standing student (y from the top of the viewBox):

| Landmark | y | Notes |
|---|---|---|
| Hair top | 20 | Quiff rises ≈ 50 above face top |
| Face | 69–165 | Ellipse `rx 40 ry 48`, centre (180, 117) |
| Eye line | 114 | |
| Mouth | 134–150 | |
| Neck | 150–192 | Width 28; visible part ≈ 20 |
| Shoulder line | 184–200 | Sleeve-to-sleeve span 200–240 |
| Sleeve cut | 282–292 | Mid upper arm |
| Shirt hem | 404–410 | |
| Trouser hem | 776 | |
| Sole bottom | 818 | Shoe length ≈ 96 |

Widths: upper arm 24–28, trouser leg 54 at hip → 42 at hem.

**Outline:** 5 units (800 ÷ 160). Rendered width = `5 × display height ÷ 840` px; it must land at 1.5–2.5 px. For figures shown under ≈ 240 px tall, make a separate small variant with a heavier stroke and the SKILL.md detail reductions.

## 2. Geometric primitives

| Element | Primitive |
|---|---|
| Face, ear, eyes, freckles | `ellipse`, `circle` |
| Hair | One closed `path` whose contour is a chain of arcs (3–6 lobes) |
| Books, soles, bags, phone | `rect` with `rx` 4–7 |
| Desk top, desk legs, pencil | `line` with a thick round-capped class |
| Limbs, garments, chair, backpack | Closed `path`; straight `L`/`H`/`V` where the edge is straight |

Use a primitive whenever the shape is one; reach for `path` only for silhouettes.

## 3. Minimal anchors and Bézier construction

- Place anchors only at **extrema** (top, bottom, leftmost, rightmost point of a curve), **corners** and **inflection points**. Nowhere else.
- One `C` per gentle bend; one `q`/`Q` per small hook (nose, brow, finger lobe, lace).
- Handle length ≈ ⅓ of the segment it shapes. Longer handles make bulges; shorter ones make kinks.
- At a smooth join, the outgoing handle is collinear with the incoming one (or use `S`). At a corner they differ deliberately.
- A limb side needs 2–4 anchors; a hair lobe is one `C`; a garment silhouette is mostly straight segments with one curve per seam or collar.
- A contour needing more than ≈ 8 segments is two shapes, or detail to drop.
- Whole-unit coordinates (halves only for eyes and freckles). Relative commands (`q`, `l`) are fine for small marks.

## 4. Construction recipes

### Head (layer order: ear → face → hair → features)

```svg
<g id="head">
  <circle class="i-skin i-line" cx="142" cy="120" r="10"/>
  <ellipse class="i-skin i-line" cx="180" cy="117" rx="40" ry="48"/>
  <path id="hair" class="i-ink" d="M142 118 C126 98 132 70 154 64 C156 40 186 30 204 44
    C224 36 244 56 232 78 C224 90 210 88 200 82 C190 90 170 94 156 96 C152 104 150 112 142 118 Z"/>
  <ellipse class="i-ink" cx="174" cy="114" rx="3.5" ry="4.5"/>
  <ellipse class="i-ink" cx="200" cy="114" rx="3.5" ry="4.5"/>
  <path class="i-line" d="M168 102 q6 -5 12 0 M195 102 q6 -5 12 0"/>
  <path class="i-line" d="M189 114 l-3 12 q5 2 9 -2"/>
  <path class="i-ink" d="M176 134 H200 Q198 150 188 150 Q178 150 176 134 Z"/>
  <g class="i-cobalt">
    <circle cx="164" cy="128" r="2.2"/><circle cx="170" cy="132" r="2.2"/><circle cx="162" cy="136" r="2.2"/>
    <circle cx="208" cy="128" r="2.2"/><circle cx="214" cy="132" r="2.2"/><circle cx="206" cy="136" r="2.2"/>
  </g>
</g>
```

- Gaze: shift both eyes and the nose 6–10 units toward it; ear on the opposite side.
- Closed smile: `<path class="i-line" d="M176 134 q8 7 16 0"/>`.
- Parent bob: ≈ 6 larger lobes down both sides of the face to shoulder height as back hair (drawn before the face) plus one fringe lobe after it.

### Neck and shirt

```svg
<path id="neck" class="i-skin i-line" d="M167 150 V192 H195 V150"/>
<path id="shirt" class="i-cobalt" d="M150 184 Q181 202 212 184 L258 200 L280 282 L238 292
  L236 410 L126 410 L124 292 L82 282 L104 200 Z"/>
```

The neck is drawn before the shirt; the crew neck is the shirt's `Q` dip. Long sleeves extend to the wrist with an `.i-cut` cuff line.

### Arms and hands

```svg
<path id="arm-back" class="i-skin i-line" d="M108 282 C104 330 106 360 112 392 L134 392 C130 360 130 330 132 288"/>
<path id="arm-front" class="i-skin i-line" d="M240 290 C256 306 266 330 262 350 C258 366 238 372 212 372
  L212 348 C226 348 236 346 238 338 C240 322 234 306 228 294"/>
<path id="hand" class="i-skin i-line" d="M214 360 C200 352 186 356 184 366 C182 378 196 386 212 384 L222 378"/>
<path class="i-line" d="M190 364 q8 -3 14 1 M188 374 q8 -2 14 2"/>
```

Leave the contour **open where a limb enters a sleeve** and draw that limb before the shirt so the sleeve hides the join. A forearm crossing in front of the body is drawn after the shirt.

### Legs and shoes

```svg
<g id="legs">
  <path class="i-ink" d="M126 404 H180 L176 776 H134 Z"/>
  <path class="i-ink" d="M186 404 H238 L230 776 H190 Z"/>
</g>
<g id="shoes">
  <path class="i-cobalt" d="M178 776 H132 C110 780 96 792 94 808 H182 Z"/>
  <rect class="i-skin i-line" x="90" y="804" width="96" height="14" rx="7"/>
  <path class="i-cut" d="M128 784 l-8 8 M140 782 l-8 8"/>
  <path class="i-cobalt" d="M188 776 H232 C254 780 268 792 270 808 H186 Z"/>
  <rect class="i-skin i-line" x="182" y="804" width="96" height="14" rx="7"/>
  <path class="i-cut" d="M226 784 l8 8 M238 782 l8 8"/>
</g>
```

The 6-unit gap between the two leg paths is the seam. Crossed legs: the front leg gets `.i-halo`.

### Props and furniture

```svg
<rect id="book" class="i-tint i-line" x="186" y="250" width="58" height="80" rx="4"/>
<path id="backpack" class="i-tint" d="M110 230 C80 232 70 260 72 300 L76 360 C78 380 92 388 112 386 L128 384 L128 232 Z"/>
<line class="i-bar" x1="60" y1="500" x2="560" y2="500"/>   <!-- desk top -->
<line class="i-rod" x1="90" y1="512" x2="70" y2="820"/>    <!-- desk leg, splayed outward -->
```

Held props: `.i-tint i-line`. Background planes: `.i-tint` only. Closed cobalt book: `.i-cobalt` plus an `.i-cut` page edge. Pencil: one `.i-rod` line.

## 5. Shape layering and grouping

1. Order inside a figure: back props → back limbs → legs → shoes → shirt → straps → front limbs → held props → hands on props → head.
2. Two figures: the back figure's group comes completely first.
3. Same paint touching same paint: separate paths with a 1-outline gap, or `.i-halo` on the front shape (page-coloured stroke 2× wide painted under its fill via `paint-order: stroke`).
4. Different paints touching: no seam; the outline only if one side is skin or a held tint prop.
5. Tint and page fills are opaque; never rely on transparency to show one shape through another.
6. At most one `clipPath`, only when a shape truly disappears into another; ending a path is usually enough.
7. Group ids are semantic and stable so variations can copy them: `figure-student`, `figure-parent`, `head`, `hair`, `legs`, `shoes`, `props`, `desk`.

## 6. Colour variables and file template

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 840" role="img" aria-labelledby="title" data-bg="paper">
  <title id="title">Student with a book</title>
  <style>
    .i-line   { fill: none; stroke: var(--illo-ink, #16181D); stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; }
    .i-bar    { fill: none; stroke: var(--illo-ink, #16181D); stroke-width: 20; stroke-linecap: round; }
    .i-rod    { fill: none; stroke: var(--illo-ink, #16181D); stroke-width: 12.5; stroke-linecap: round; }
    .i-cut    { fill: none; stroke: var(--illo-page, #F3F0E8); stroke-width: 5; stroke-linecap: round; }
    .i-halo   { stroke: var(--illo-page, #F3F0E8); stroke-width: 10; stroke-linejoin: round; paint-order: stroke; }
    .i-ink    { fill: var(--illo-ink, #16181D); }
    .i-cobalt { fill: var(--illo-cobalt, #2B3FD6); }
    .i-tint   { fill: var(--illo-tint, #B7BBE3); }
    .i-skin   { fill: var(--illo-page, #F3F0E8); }
  </style>
  <g id="figure-student">
    <!-- back props, limbs, legs, shoes, shirt, front limbs, props, head -->
  </g>
</svg>
```

- **Class order matters:** `.i-line` sets `fill: none` and comes first, so `class="i-skin i-line"` gets the page fill plus the outline.
- Change `data-bg` and the fallbacks together, or override the variables from the page:

| `data-bg` | `--illo-page` | `--illo-tint` |
|---|---|---|
| `paper` (default) | `#F3F0E8` | `#B7BBE3` |
| `raised` | `#FBFAF6` | `#BDC2EC` |
| `white` | `#FFFFFF` | `#BFC5F3` |

- No `width`/`height`; the viewBox is cropped to the art plus ≈ 4 % margin.
- `<title>` in the page's language (Polish on egzaminy.net); inline decorative use gets `aria-hidden="true"` instead.
- Inlined in HTML: prefix the classes or scope the `<style>` to avoid collisions with page CSS.

## 7. Rendering and optimization

**Render.** Chrome must run outside the agent sandbox (its own sandbox aborts inside it). Work in `.scratch/illustration-render/`.

```html
<!doctype html>
<html><body style="margin:0;padding:20px;background:#F3F0E8;display:flex;gap:40px;align-items:flex-end">
<img src="../../path/to/art.svg" style="height:720px">
<img src="../../path/to/art.svg" style="height:240px">
</body></html>
```

```bash
cd .scratch/illustration-render && google-chrome --headless=new --disable-gpu --hide-scrollbars \
  --user-data-dir="$PWD/profile" --window-size=1100,780 \
  --screenshot="$PWD/out.png" "file://$PWD/render.html"
```

Read `out.png` as an image. A broken-image icon means the SVG does not parse — check non-ASCII text in `<title>` (file-writing tools can corrupt it). The Cursor browser tab is an alternative for zooming.

**Optimize** by hand, after the image is right:
- Round coordinates to whole units; drop decimals the render cannot show.
- Remove empty groups, unused classes, default attributes, editor metadata and comments other than layer hints.
- Merge same-class siblings that never need separate editing (freckles into one group).
- Automated optimizers are optional; if used, configure them to keep ids, classes, `<style>`, `<title>` and `viewBox`, and re-render afterwards.

## 8. Visual validation

Run the SKILL.md visual checklist on the rendered PNG, then:

- [ ] Parses as XML: `python3 -c "import xml.dom.minidom as m; m.parse('art.svg')"`.
- [ ] Only allowed hex values: `rg -o '#[0-9A-Fa-f]{3,8}' art.svg | sort -u` returns ink, cobalt and the page + tint pair for `data-bg`.
- [ ] Nothing forbidden: `rg -n '<image|<filter|Gradient|<mask|opacity|base64' art.svg` returns nothing.
- [ ] Heavier lines only via `.i-bar` / `.i-rod`; every other stroke is `.i-line` or `.i-cut`.
- [ ] Anchors only at extrema, corners and inflections; no contour over ≈ 8 segments without reason.
- [ ] `<title>` (or `aria-hidden`), semantic group ids, no `width`/`height`.

## 9. Anti-examples in this repo

- `prototype/illustration-svg/*.svg`: auto-traced from the reference PNGs — long chains of `L` segments, opaque fills from tracing, no groups, accidental geometry.
- `prototype/illustration-sketches/` (sets c, c1, c4, d1): every shape outlined including cobalt and ink masses, dashed seams, pale trousers, rigid straight limbs, front-facing poses.

Never auto-trace a raster (including a generated PNG) into SVG; rebuild it by eye with the recipes above.
