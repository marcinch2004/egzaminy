# Visual analysis of the references

Source files: `docs/design/illustration-references/` (1448 × 1086 px each, figure on white, no background).

Background reading for reconstruction and review: what each reference shows and why each rule in `SKILL.md` exists. The rules themselves, character sheets and the detail-by-size table live in `SKILL.md`.

Labels: **[observed]** = visible in the PNGs. **[rule]** = approved art-direction decision that unifies or departs from the references.

## 1. `student.png` — standing student [observed]

- **Proportions:** ≈ 5.6 heads tall (head including hair). Head with hair ≈ 18 % of height, neck to shirt hem ≈ 30 %, legs ≈ 50 %. Shoulder span (sleeve to sleeve) ≈ 3 face widths.
- **Pose:** contrapposto. Legs cross at the shin, weight on the back leg; left hand in pocket (hand omitted, wrist disappears into the trouser line); right forearm curls a book against the chest. Head turned slightly to the viewer's right.
- **Head:** face is a slightly tall ellipse with a softened, slightly flattened jaw; one small half-circle ear on the viewer's left (opposite the gaze). Hair: solid ink cloud of 3–4 circular lobes building a raised quiff, ending above the ear, no outline, no strands.
- **Face:** two small solid ink oval eyes; short arched brows; nose = single hook line pointing toward the gaze; open D-shaped smile filled ink; 3–4 cobalt freckle dots per cheek in a loose triangle.
- **Clothing:** flat cobalt T-shirt with no outline; sleeves cut straight at mid upper arm; crew neck as a U arc showing the neck. Ink trousers, straight, slightly tapered; crossed legs separated by a thin white seam. Short skin gap at the ankles (outlined). Cobalt sneakers: rounded toe, open (outlined) sole strip, two short white lace marks.
- **Skin:** unfilled, ink outline only. Arms are near-parallel tubes, no elbow knob.
- **Props:** light-cobalt backpack (rounded bean shape) with ink outline; light-cobalt strap crossing the cobalt shirt; light-cobalt book outlined, fingers wrapped over its edge as 3 rounded lobes.

## 2. `student-parent.png` — student and mother [observed]

- **Student:** identical head, hair, freckles and shirt to `student.png`; frontal stance, feet apart; both hands grip a book in front of the chest (finger lobes drawn).
- **Mother:** about the same height as the student. Hair: large scalloped bob of ≈ 6 lobes framing the face down to the shoulders. Face: dot eyes, small curved nose, closed smile as one arc, no freckles. Long-sleeved cobalt top; cuff marked by a thin white line. Wide trouser-skirt as a long trapezoid with a white centre seam. Ink almond-shaped flats; ankles as short outlined skin segments.
- **Interaction:** her near arm wraps behind his neck, hand resting on his far shoulder (4 curled finger lobes); her other hand touches his upper arm. Where the two cobalt shirts meet, an ink line separates them.
- **Props:** student's backpack and mother's shoulder bag are light-cobalt planes, apparently without outline; bag strap is a thin light-cobalt band.
- **Composition:** two figures overlap by ≈ 15 % of their combined width; the pair reads as one silhouette.

## 3. `student-desk.png` — student at a desk [observed]

- **Pose:** seated, three-quarter view. Chin rests on a fist (fingers as curved lines on a mitten); other hand writes, pencil as one ink line. Thighs foreshortened into short ink masses separated by a white seam; shins vertical; sneakers as in `student.png`.
- **Shirt:** a few internal ink lines separate the near arm from the sleeve.
- **Furniture:** desk built from thick lines — top is a solid ink bar with round ends (≈ 4× outline thickness), legs thinner solid ink lines (≈ 2.5×) splaying slightly outward. Chair is a light-cobalt silhouette (back plus seat), no outline, one ink leg line.
- **Props:** open book with gently curved page edges, outlined, light cobalt; stack of two books (top cobalt with a white page-edge line, bottom light cobalt outlined).

## 4. Synthesis

**Shared language [observed]**
- Three paint roles: ink for mass and structure, cobalt for one garment per person plus small accents, light cobalt for props and planes.
- Skin always unfilled with ink outline.
- One outline weight across the whole figure, round terminals; solid masses unoutlined.
- Measured colour shares of the painted area (via `scripts/raster_palette.py report`): ink 55–63 %, cobalt 22–29 %, light cobalt 14–16 %; skin and soles ≈ 15–18 % of the art; under 0.2 % off-palette pixels.
- No ground, background, shadow, texture or gradient. Figure centred with generous empty space.
- Calm, friendly expressions; the student always smiles; no caricature.

**Differences [observed]**
- Hand detail ranges from hidden (pocket) to four finger lobes.
- Light-cobalt shapes are outlined in some places (book, backpack in `student.png`) and not in others (chair, bag, backpack in `student-parent.png`).
- Same-colour adjacency is separated by white seams (trousers) or ink lines (cobalt shirts).
- Internal ink lines on the shirt appear only in `student-desk.png`.

**Keep [rule]:** head–hair–face construction; freckles as the student's signature; unfilled outlined skin; thick-line furniture; relaxed weight-shifted poses; cobalt sneakers with open sole.

**Simplify or drop [rule]:** internal shirt fold lines (use a seam gap instead); lace marks, freckles and finger lobes below 120 px figure height; finger lobes on idle hands.

## 5. Conflicts and resolutions [rule]

| Conflict | Resolution |
|---|---|
| White seam vs ink line between same-colour masses | Always a gap one stroke wide: separate shapes, or a page-coloured halo on the front shape. Never an ink line or white. Marks inside one shape (laces, cuff, book page edge) are page-coloured lines. |
| Outline on light-cobalt shapes is inconsistent | Outline held, touched or front-of-body props (books, open book, papers). No outline on planes behind the body (chair, backpack body, shoulder bag). |
| Light cobalt as 30 % alpha disappears over cobalt and turns murky over ink | Light cobalt is an opaque tint = 30 % cobalt flattened onto the declared background (paper `#B7BBE3`, raised `#BDC2EC`, white `#BFC5F3`). |
| Skin is white in the references, but must hide what is behind it (arm over shirt, face over back hair) | Skin is filled with the declared page colour, so it reads as unpainted and still occludes. |
| Both figures wear cobalt | Max two cobalt garments per scene; distinguish by silhouette (sleeve length, trouser width, hair shape). |
| Navy section variants in earlier sketches | Out of scope: ink outlines are illegible on navy. Light backgrounds only. |

## 6. Fitting the website

Source: `docs/design/design-direction.md` (v4.1) and `prototype/homepage-illustrated/styles.css`.

- The site is paper `#F3F0E8` with ink text, 1 px rule lines and 1.5 px ink accent lines; illustration outlines rendering at 1.5–2.5 px sit in the same family.
- Cobalt on the site means action (CTA, links, "Dobrze poszło"). In illustrations keep cobalt to garments and small accents so a figure never out-shouts a CTA beside it.
- Panels are rectangular and unshadowed: place figures directly on the page or on a `--raised` panel, without frames, blobs or tinted backdrops behind them.
- The site's geometry is point, line, circle. Illustrations echo it through round dots (eyes, freckles), round-capped lines (furniture, pencils) and circular hair lobes — do not add decorative geometry around figures.
- Expected display sizes: 88 px wide (small inline figure in `prototype/homepage-illustrated/`) up to ≈ 480 px tall. Below 120 px figure height apply the small-size reductions.
