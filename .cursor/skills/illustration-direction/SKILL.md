---
name: illustration-direction
description: Visual language for egzaminy.net figurative illustrations (students, parents, desks, books) in ink, cobalt and light cobalt, for SVG or PNG output. Use when creating a new illustration or scene, a variation of an existing character, reconstructing a reference, writing an image-generation prompt, or reviewing an illustration SVG or generated image.
---

# Illustration direction

One illustration family: flat figures built from few deliberate shapes, three paints on a light page, one uniform outline. Maximum clarity and character with minimum geometry. The art direction below is the same for every output format and every tool.

Primary references — look at them before every task: `docs/design/illustration-references/` → `student.png`, `student-parent.png`, `student-desk.png`.

This skill governs **how** illustrations look. Figurative illustrations on the homepage are approved (`docs/design/design-direction.md` §14); the reference implementation is `prototype/homepage-illustrated/`.

## Format routing

1. Read this file completely.
2. Determine the output format. If the task does not state it, **ask the user: SVG or PNG.**
3. Read only the matching technical file:
   - SVG (hand-authored vector): [references/svg-guidelines.md](references/svg-guidelines.md)
   - PNG (image-generation model): [references/raster-guidelines.md](references/raster-guidelines.md)
4. For reconstruction or review, also read [references/visual-analysis.md](references/visual-analysis.md) (per-reference analysis and why each rule exists).

## Palette and paint roles

| Role | Value | Used for |
|---|---|---|
| Ink | `#16181D` | Hair, trousers, outlines, facial features, furniture, pencils |
| Cobalt | `#2B3FD6` | One main garment per figure, sneakers, freckles, one accent prop |
| Light cobalt | 30 % `#2B3FD6` flattened onto the target background — paper `#F3F0E8` → `#B7BBE3` (default) · raised `#FBFAF6` → `#BDC2EC` · white → `#BFC5F3` | Books, bags, backpacks, chairs, secondary props |
| Page | the target background (paper `#F3F0E8` default) | Skin and other unpainted shapes |
| Transparent | none | Background around the art, gaps between shapes |

- Light cobalt and page are **opaque**: an arm crossing a shirt hides the shirt; a face hides the hair behind it. Skin is never a skin tone — it is the page.
- Every illustration has one declared target background; tint and page values follow it.
- Nothing else: no other colours, gradients, shading, shadows, highlights, textures, paper grain or glow. Light backgrounds only.
- **Area budget** of the painted area (page and background excluded; outlines count as ink): ink 50–65 % · cobalt 20–30 % · light cobalt 10–20 %. The references measure 55–63 / 22–29 / 14–16 %. Cobalt is the eye's first stop — keep it on the protagonist. At most two cobalt garments per scene; tell figures apart by silhouette, never by colour.

## Line

- One outline weight everywhere: **figure height ÷ 160**, round ends and round corners, no tapering, no sketchy doubling.
- On screen it must render 1.5–2.5 px. Small display sizes get a heavier outline and fewer details (see Detail by size).
- Only two heavier ink lines exist: furniture tops (4× outline) and furniture legs and pencils (2.5× outline), both with round ends.

## Mass, outline, seams

- **Masses have no outline; open shapes do.** Ink and cobalt shapes, and light-cobalt planes behind the body (chair, backpack body, shoulder bag), have no outline. Skin and light-cobalt props that are held, touched or in front of the body (books, papers, open book) get the ink outline.
- **Seams are gaps.** Two touching shapes of the same paint (crossed legs, two thighs, sleeve over torso, two cobalt shirts) are separated by a page-coloured gap one outline wide — never by an ink line.
- **Marks inside one shape** (two lace marks on a sneaker, a cuff on a long sleeve, the page edge of a cobalt book) are short page-coloured lines one outline wide.

## Proportion canon

Measured on a standing figure; keep these ratios in every format.

| Measure | Ratio |
|---|---|
| Total height | ≈ 5.6 heads (head measured with hair) |
| Head with hair | ≈ 18 % of height; hair rises ≈ ½ face height above the face |
| Face | ellipse ≈ 0.85 : 1 (width : height); eye line ≈ 47 % down the face |
| Neck | width ≈ 35 % of face width; visible length ≈ 20 % of face height |
| Shoulder span (sleeve to sleeve) | ≈ 3 face widths |
| Neck to shirt hem | ≈ 30 % of height |
| Legs (hem to sole) | ≈ 50 % of height |
| Trouser leg | ≈ 0.65 face width at hip, ≈ 0.55 at hem |
| Upper arm | ≈ 0.3 face width; wrist ≈ 80 % of upper arm |
| Hand | ≈ 0.5 face height long |
| Shoe | ≈ 1 face height long |
| Parent | same face size, 0–5 % taller than the student |

## Construction vocabulary

- **Head:** one ellipse with a softly flattened jaw. In ¾ view one small half-circle ear on the side away from the gaze; never two ears.
- **Hair:** one solid ink silhouette whose edge is a chain of 3–6 round lobes. No strands, no highlights, no outline. The lower lobe chain is the hairline; hair overlaps the top of the face.
- **Eyes:** small solid ink ovals. **Brows:** short arcs. **Nose:** one small hook line pointing toward the gaze. Shift eyes and nose slightly toward the gaze.
- **Mouths:** open D-shape filled ink (joy, default for the student); closed upward arc (calm, focus, parent); short flat arc (uncertainty). No teeth, no tongue, no lips.
- **Freckles** (student only): 3–4 cobalt dots per cheek in a loose triangle.
- **Neck and collar:** two short parallel lines; the crew neck is a U-dip in the shirt silhouette, with no collar line.
- **Shirt:** one flat cobalt silhouette including the sleeves; short sleeves end in a straight cut at mid upper arm. No folds, no hem line.
- **Arms:** two near-parallel curves; the bend is shown by the curve turning, never by an elbow knob or muscle bump. Arms enter the sleeve with no outline across the join.
- **Hands:** a mitten shape with a rounded thumb bump. Add 2–4 finger lobes only when the hand grips or touches something. Idle hands go into a pocket (the wrist ends at the trouser edge) or behind a prop. Never five separated fingers.
- **Legs:** one solid ink shape per trouser leg, straight and slightly tapered, seam gap between legs. Seated: short foreshortened thigh trapezoid, rounded knee, vertical shin. Wide trousers (parent): a long trapezoid per leg, hem ≈ 1.6× hip width.
- **Ankles:** a short outlined page-coloured gap between hem and shoe when trousers are short.
- **Shoes:** sneaker = cobalt upper with one rounded toe curve, on an outlined page-coloured sole strip, two lace marks; toes point outward when frontal, forward when walking. Flats = one ink almond shape.
- **Props:** books are rounded rectangles; an open book is two outlined pages with gently curved top edges meeting at a fold; bags and backpacks are rounded bean or trapezoid planes with thin straps.
- **Furniture:** built from thick round-ended ink lines — desk top bar, legs splayed slightly outward; chair as a light-cobalt silhouette with one ink leg. No perspective boxes, no wood grain, no drawers.

## Pose and composition

- Relaxed, asymmetric poses: weight on one leg, head slightly turned, hands doing something (holding a book, writing, resting chin on a fist, a hand on a shoulder). Never a stiff front-facing mannequin.
- Pairs overlap ≈ 15 % of their combined width and read as one silhouette; the back figure is fully drawn first.
- The figure or group is centred, cropped to the art with ≈ 4 % margin. No ground line, floor shadow, backdrop shape, frame or decoration around it.
- Furniture is the only "ground"; feet rest on nothing otherwise.

## Detail by size

| Figure height on screen | Keep | Drop or change |
|---|---|---|
| ≥ 240 px | Everything | — |
| 120–240 px | Eyes, brows, smile, hair lobes, 2 larger freckles per cheek, 1 lace mark | Finger lobes (mitten only), second lace mark |
| < 120 px | Eyes, simple smile, hair silhouette | Freckles, brows, lace marks, finger lobes, nose; heavier outline |

## Character sheets

**Student** (8th grader, ≈ 14): quiff of 3–4 lobes, largest at front-top, ending above the ear · dot eyes, arched brows, hook nose, open D smile (default) or closed arc (focused) · freckles · cobalt short-sleeve crew-neck T-shirt · ink straight trousers · cobalt sneakers with page-coloured sole and lace marks · default props: light-cobalt backpack, light-cobalt book.

**Parent** (mother in the reference): scalloped bob of ≈ 6 lobes framing the face to the shoulders, covering the ears · dot eyes, small curved nose, closed arc smile, no freckles · cobalt long-sleeve top with cuff mark · ink wide trapezoid trousers with centre seam · ink almond flats · default prop: light-cobalt shoulder bag on a thin strap.

**New characters** (classmate, teacher, father) reuse the face construction, proportions and outline; only hair silhouette, garment silhouette and props change. If two cobalt garments already exist in the scene, dress them in ink and light cobalt.

## Fitting the website

The site is warm paper with ink type, 1 px rules and 1.5 px ink accents; cobalt means action. Illustrations sit directly on paper or a raised panel, never in frames or on blobs, and keep cobalt to garments and small accents so they never out-shout a CTA. Expected sizes: ≈ 88 px wide inline figures up to ≈ 480 px tall. Details: visual-analysis §6.

## Modes

- **New scene:** full workflow; reuse the canon, invent only pose and props.
- **Character variation:** keep the character's head, hair and features identical to the approved version; change pose, props and clothing within the canon.
- **Reconstruction of a reference:** rebuild by eye from the construction vocabulary. Match proportions and silhouette, apply the unified rules where the reference is inconsistent; never trace or auto-convert pixels.
- **Review:** run steps 6–7 and the checklists on the existing file and report findings before changing anything.

## Workflow

Each step ends when its criterion holds.

1. **Brief.** One sentence: who, doing what, with which props; plus format, display size and target background. *Done:* all five are known (ask if format is missing).
2. **References.** Open the three PNGs and the relevant character sheet. *Done:* you can name the reference closest to the requested pose.
3. **Elements and composition.** List every figure, garment and prop with its paint and outlined yes/no; decide overlap and front-to-back order. *Done:* every element has a paint and an outline decision.
4. **Plan.** Turn the canon into concrete measurements for this scene (head size, shoulder line, hem, knees, feet) and the detail level for the display size. *Done:* plan written down.
5. **Produce** following the format file. *Done:* an image file exists — or, for PNG without a generation tool, a prompt package is delivered and the run stops here.
6. **Inspect the actual image** at display size and zoomed — read the pixels, do not reason from code or prompt. *Done:* written list of visible defects (may be empty).
7. **Compare** side by side with the closest reference: head-to-body ratio, outline weight relative to figure, colour areas, expression, overall feel. *Done:* every difference is fixed or is a deliberate unified rule.
8. **Fix** and repeat 5–7 until the defect list is empty.
9. **Simplify.** Remove any detail whose removal does not change the image at display size. *Done:* nothing more can go without visible loss.
10. **Validate** with the checklist below plus the format checklist. *Done:* every item passes.

## Visual checklist (every format)

- [ ] Only the palette roles above, with tint and page matching the declared background; no shading, gradients, textures, shadows.
- [ ] One uniform outline weight, rendering 1.5–2.5 px at display size; heavier lines only on furniture and pencils.
- [ ] Ink and cobalt masses and background planes unoutlined; skin and held props outlined.
- [ ] Every same-paint contact shows a seam gap.
- [ ] Proportions and features match the canon and the character sheet.
- [ ] Area budget respected; at most two cobalt garments.
- [ ] Detail level matches the display size.
- [ ] Hands have no more than 4 finger lobes; idle hands hidden.
- [ ] Centred, tight crop, no ground, backdrop or frame.
- [ ] Final image inspected after the last change.

## DO / DON'T

| DO | DON'T |
|---|---|
| Hair = one ink silhouette with 3–6 round lobes | Strand lines, highlights, outlined hair |
| Face = one ellipse with a softened jaw, one ear on the far side | Separate chin or cheek shapes; two ears in ¾ view |
| Eyes = solid ink ovals; brows = short arcs | Pupils, eye whites, lashes, highlights |
| Arm = two near-parallel curves, wrist ≈ 80 % of upper arm | Elbow knobs, muscle bumps, stick limbs |
| Hand = mitten; 2–4 finger lobes only when gripping | Five separated fingers; detailed idle hands |
| Trousers = one solid ink shape per leg, seam gap | Fold lines, dashed seams, outlined ink trousers |
| Skin = page colour inside an ink outline | Skin tones, blush, cheek colour other than cobalt freckles |
| Desk = thick ink top bar and splayed thick legs | Perspective boxes, wood grain, drawers |
| Separate same-paint shapes with a page-coloured gap | Ink lines or any other colour between them |
| Tight crop on empty background | Ground lines, floor shadows, backdrop shapes |
