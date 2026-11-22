# Raster guidelines

How to produce PNG illustrations with an image-generation model so they belong to the same family as the references and the SVGs. This file covers technique only; the look is defined in `SKILL.md`. A model does not know the rules — the prompt, the reference images and the post-processing carry them.

## 1. Capabilities needed

| Capability | Needed for |
|---|---|
| Text prompt | Scene, style and palette description |
| Reference images | Style and character consistency (strongly preferred) |
| Aspect ratio | 4:3 matches the references; use what the brief needs |

Current tool in this environment: Cursor `GenerateImage` (`description`, `reference_image_paths`, `aspect_ratio`, `filename`). If the tool changes, update only this line; everything else is tool-agnostic.

Post-processing uses `scripts/raster_palette.py` (Python 3 with Pillow and numpy).

## 2. No generation tool available

Do not pretend to generate a PNG. Deliver a **prompt package** and say plainly that no image was produced:

1. The full prompt (§3), ready to paste.
2. Reference images to attach, with repo paths.
3. Aspect ratio, target background, intended display size.
4. The post-processing commands from §6 to run on the result.

The run ends at workflow step 5; steps 6–10 apply when someone brings back the generated image.

## 3. Prompt construction

Write prompts in English, as plain prose, in this block order. Blocks 3, 4 and 6 are fixed text: copy them verbatim every time so all images share one style definition.

1. **Scene and action** — one or two sentences: who, doing what, with which props.
2. **Character capsule** — verbatim descriptors for each character (below).
3. **Style capsule** — fixed.
4. **Palette block** — fixed.
5. **Composition block** — framing for this image.
6. **Exclusions** — fixed.

**Character capsules**

- *Student:* "A 14-year-old boy: black hair in a raised quiff of three or four round lobes ending above the ear; three or four small cobalt freckle dots on each cheek; small solid black oval eyes, short arched brows, a small hook-line nose, an open D-shaped smile filled black; cobalt short-sleeve crew-neck T-shirt; straight black trousers; cobalt sneakers with a white outlined sole and two short white lace marks."
- *Parent:* "His mother, about the same height: black scalloped bob of about six round lobes framing the face down to the shoulders and covering the ears; small solid black oval eyes, a small curved nose, a closed arc smile, no freckles; cobalt long-sleeve top with a thin white cuff mark; wide black trapezoid trousers with a thin white centre seam; black almond-shaped flat shoes."
- New characters: write a capsule in the same pattern (hair silhouette, face features, each garment with its paint) and reuse it verbatim afterwards.

**Style capsule (fixed)**

> Flat editorial illustration built from simple geometric shapes. Faces are ellipses with a softly flattened jaw and one small half-circle ear on the far side. Hair is one solid black silhouette whose edge is a chain of round lobes, with no strands and no outline. Skin is not coloured: it is white, exactly like the background, enclosed by a thin black outline. Solid black and solid blue areas have no outline. Every outline has the same thin, uniform weight with rounded ends. Shapes of the same colour that touch are separated by a thin white gap, never by a line. Clothing is flat colour with no folds. Arms are smooth tubes without elbow knobs; hands are simple mitten shapes with at most four finger lobes, shown only when gripping something. Figures are about 5.6 heads tall with long legs about half the body height, in relaxed, natural, slightly asymmetric poses. Calm, friendly, modern editorial character.

**Palette block (fixed)**

> Use exactly three colours on a plain pure white background: near-black ink #16181D for hair, trousers, outlines, facial features and furniture; saturated cobalt blue #2B3FD6 for the main T-shirt or top, sneakers and freckles; pale periwinkle #BFC5F3 for books, bags, backpacks and chairs. White is used only for skin, soles and the background.

**Composition block (example)**

> Full figure, centred, with generous empty white margin around it. No ground line. Landscape 4:3.

**Exclusions (fixed)**

> No shading, no gradients, no shadows, no highlights, no texture, no paper grain, no skin tones, no blush, no floor shadow, no background shapes, no frame, no text, no extra colours.

**Example (complete prompt)**

> A student walks to the left while reading an open book held in both hands, a backpack on one shoulder. A 14-year-old boy: black hair in a raised quiff of three or four round lobes ending above the ear; three or four small cobalt freckle dots on each cheek; small solid black oval eyes, short arched brows, a small hook-line nose, an open D-shaped smile filled black; cobalt short-sleeve crew-neck T-shirt; straight black trousers; cobalt sneakers with a white outlined sole and two short white lace marks. Flat editorial illustration built from simple geometric shapes. [style capsule continues verbatim] Use exactly three colours on a plain pure white background: [palette block verbatim] Full figure, centred, with generous empty white margin around it. No ground line. Landscape 4:3. No shading, no gradients, [exclusions verbatim]

(In a real prompt, paste the full blocks; the brackets here only save space.)

## 4. Reference images

- Always attach the one or two reference PNGs closest to the requested pose (`docs/design/illustration-references/`); `student.png` is the default style anchor.
- For an existing character, also attach a previously **approved** image of that character (SVG render or PNG).
- Add to the prompt: "Match the illustration style, line weight, colours and character design of the reference images. Do not copy their pose or composition."
- Never attach images from other styles (old sketches, photos, the auto-traced SVGs); the model averages everything it sees.

## 5. Consistency

- Same style capsule, palette block and exclusions in every prompt; the same character capsule for the same character.
- One scene per image; do not ask for variations in a grid.
- Generate 2–4 candidates when the tool allows, pick the one closest to the canon, and regenerate instead of accepting a drifted character (wrong hair silhouette, missing freckles, wrong garment colour, extra colour).
- Keep approved outputs next to the artwork and reuse them as character references. Adding them to `docs/design/illustration-references/` needs owner approval.

## 6. Palette post-processing and export

Models drift: slightly off blues, grey anti-aliasing, faint shading, tinted skin. Measure first, then snap.

```bash
S=.cursor/skills/illustration-direction/scripts/raster_palette.py
python3 $S report generated.png
python3 $S snap generated.png final.png --bg paper --crop --height 960
```

- `report` prints the share of each palette role and the **off-palette share** (pixels that are neither a palette colour nor an anti-aliased blend of two). Above 5 % means shading, texture or extra colours: regenerate rather than snap. The three references measure under 1 %.
- `snap` maps every pixel to its nearest role (ink, cobalt, pale, white) and writes the target values for `--bg` (white becomes the page colour, pale becomes the flattened tint). Edges stay anti-aliased with palette blends only.
- `--crop` trims to the art plus ≈ 4 % margin. `--height` resizes the final image (LANCZOS); export at 2× the display height.
- Default output is an **opaque PNG on the declared background** — it sits seamlessly on that background and needs no transparency.
- `--transparent` makes only the outer background transparent (flood fill from the image border); skin enclosed by outlines stays page-coloured. Check the result on the target background for light halos, and use it only when the image must sit on more than one background.

Always inspect the snapped file, not just the original: snapping can turn faint shading into hard blotches.

## 7. Raster review

Run the SKILL.md visual checklist on the final PNG, then check these model-specific failures:

- [ ] Hands: no extra, merged or missing fingers; ≤ 4 finger lobes.
- [ ] Skin is page-coloured; no skin tone, blush or grey shading.
- [ ] No gradients, shadows, highlights, texture or grain (zoom in on large cobalt and ink areas).
- [ ] No stray text, letters, signatures or watermarks.
- [ ] No ground line, floor shadow or backdrop shape.
- [ ] Faces match the character sheet (eye dots, nose hook, mouth type, freckles).
- [ ] Outline weight is uniform and the same as on the references at the same figure size.
- [ ] `report` off-palette share ≤ 5 % before snapping; snapped file inspected.
