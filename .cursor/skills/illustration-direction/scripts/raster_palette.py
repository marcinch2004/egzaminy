#!/usr/bin/env python3
"""Check and snap raster illustrations to the egzaminy.net illustration palette.

  report IN.png                       palette compliance and area shares
  snap IN.png OUT.png --bg paper      map every pixel to the palette for a background
       [--crop] [--height H] [--transparent]

Requires Pillow and numpy.
"""

import argparse
import sys

import numpy as np
from PIL import Image, ImageDraw

ROLES = ("ink", "cobalt", "tint", "page")

# Colours a generated image is expected to contain (generated on white, like the references).
SOURCE = np.array(
    [
        (0x16, 0x18, 0x1D),  # ink
        (0x2B, 0x3F, 0xD6),  # cobalt
        (0xBF, 0xC5, 0xF3),  # tint: 30 % cobalt on white
        (0xFF, 0xFF, 0xFF),  # page: white
    ],
    dtype=np.float32,
)

# Target values per declared background: 30 % cobalt flattened onto the page colour.
TARGET = {
    "paper": [(0x16, 0x18, 0x1D), (0x2B, 0x3F, 0xD6), (0xB7, 0xBB, 0xE3), (0xF3, 0xF0, 0xE8)],
    "raised": [(0x16, 0x18, 0x1D), (0x2B, 0x3F, 0xD6), (0xBD, 0xC2, 0xEC), (0xFB, 0xFA, 0xF6)],
    "white": [(0x16, 0x18, 0x1D), (0x2B, 0x3F, 0xD6), (0xBF, 0xC5, 0xF3), (0xFF, 0xFF, 0xFF)],
}

OFF_PALETTE_DISTANCE = 30.0  # RGB distance from the nearest palette colour or blend of two
PAGE = ROLES.index("page")


def load_rgb(path):
    img = Image.open(path)
    if img.mode in ("RGBA", "LA", "P"):
        img = img.convert("RGBA")
        white = Image.new("RGBA", img.size, (255, 255, 255, 255))
        img = Image.alpha_composite(white, img)
    return img.convert("RGB")


def classify(rgb):
    """Index of the nearest source role for every pixel."""
    px = np.asarray(rgb, dtype=np.float32)
    dist = np.linalg.norm(px[:, :, None, :] - SOURCE[None, None, :, :], axis=-1)
    return dist.argmin(axis=-1)


def blend_distance(rgb):
    """Distance of every pixel to the nearest palette colour or anti-aliased blend of two."""
    px = np.asarray(rgb, dtype=np.float32)
    best = np.full(px.shape[:2], np.inf, dtype=np.float32)
    for i in range(len(SOURCE)):
        for j in range(i + 1, len(SOURCE)):
            a, b = SOURCE[i], SOURCE[j]
            ab = b - a
            t = np.clip(((px - a) @ ab) / (ab @ ab), 0.0, 1.0)
            d = np.linalg.norm(px - (a + t[..., None] * ab), axis=-1)
            best = np.minimum(best, d)
    return best


def outer_background(roles):
    """Boolean mask of page pixels connected to the image border (not enclosed skin)."""
    h, w = roles.shape
    # copy(): floodfill silently does nothing on an image backed by a numpy buffer
    mask = Image.fromarray(np.where(roles == PAGE, 255, 0).astype(np.uint8)).copy()
    pixels = mask.load()
    border = [(x, 0) for x in range(w)] + [(x, h - 1) for x in range(w)]
    border += [(0, y) for y in range(h)] + [(w - 1, y) for y in range(h)]
    for xy in border:
        if pixels[xy] == 255:
            ImageDraw.floodfill(mask, xy, 128)
    return np.asarray(mask) == 128


def cmd_report(args):
    rgb = load_rgb(args.input)
    roles = classify(rgb)
    off = blend_distance(rgb) > OFF_PALETTE_DISTANCE
    outer = outer_background(roles)
    art = ~outer
    px = np.asarray(rgb, dtype=np.float64)

    print(f"{args.input}: {rgb.width} x {rgb.height}")
    print(f"off-palette share: {off.mean() * 100:.2f} % (regenerate above 5 %)")
    painted = sum(int(((roles == i) & art).sum()) for i in range(3)) or 1
    print("painted area (budget: ink 50-65 %, cobalt 20-30 %, tint 10-20 %):")
    for i in range(3):
        sel = (roles == i) & art
        mean = px[sel].mean(axis=0) if sel.any() else np.zeros(3)
        hexval = "#%02X%02X%02X" % tuple(min(int(round(c)), 255) for c in mean)
        print(f"  {ROLES[i]:<7} {sel.sum() / painted * 100:5.1f} %  mean {hexval}")
    enclosed = (roles == PAGE) & art
    print(f"enclosed page (skin, soles): {enclosed.sum() / max(int(art.sum()), 1) * 100:.1f} % of the art")


def crop_box(outer, scale_margin=0.04):
    ys, xs = np.nonzero(~outer)
    if len(xs) == 0:
        return None
    x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
    margin = int(round(max(x1 - x0, y1 - y0) * scale_margin))
    return x0 - margin, y0 - margin, x1 + margin, y1 + margin


def cmd_snap(args):
    rgb = load_rgb(args.input)
    big = rgb.resize((rgb.width * 2, rgb.height * 2), Image.Resampling.LANCZOS)
    roles = classify(big)
    target = np.array(TARGET[args.bg], dtype=np.uint8)
    out = target[roles]
    alpha = np.full(roles.shape, 255, dtype=np.uint8)

    outer = outer_background(roles) if (args.transparent or args.crop) else None
    if args.transparent:
        alpha[outer] = 0

    img = Image.fromarray(np.dstack([out, alpha]), "RGBA")

    if args.crop:
        box = crop_box(outer)
        if box:
            x0, y0, x1, y1 = box
            fill = (0, 0, 0, 0) if args.transparent else tuple(target[PAGE]) + (255,)
            canvas = Image.new("RGBA", (x1 - x0, y1 - y0), fill)
            canvas.paste(img.crop((max(x0, 0), max(y0, 0), min(x1, img.width), min(y1, img.height))),
                         (max(-x0, 0), max(-y0, 0)))
            img = canvas

    img = img.convert("RGBa")
    img = img.resize((max(img.width // 2, 1), max(img.height // 2, 1)), Image.Resampling.BOX)
    if args.height:
        width = max(int(round(img.width * args.height / img.height)), 1)
        # BOX (area average) when shrinking: LANCZOS rings into off-palette edge colours
        method = Image.Resampling.BOX if args.height < img.height else Image.Resampling.LANCZOS
        img = img.resize((width, args.height), method)
    img = img.convert("RGBA")
    if not args.transparent:
        img = img.convert("RGB")
    img.save(args.output, optimize=True)
    print(f"wrote {args.output}: {img.width} x {img.height}, bg {args.bg}"
          + (", transparent outer background" if args.transparent else ""))


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = parser.add_subparsers(dest="command", required=True)

    rep = sub.add_parser("report", help="palette compliance and area shares")
    rep.add_argument("input")
    rep.set_defaults(func=cmd_report)

    snp = sub.add_parser("snap", help="map pixels to the palette for a target background")
    snp.add_argument("input")
    snp.add_argument("output")
    snp.add_argument("--bg", choices=sorted(TARGET), default="paper", help="declared target background")
    snp.add_argument("--crop", action="store_true", help="trim to the art plus 4 %% margin")
    snp.add_argument("--height", type=int, help="final height in px (export at 2x display height)")
    snp.add_argument("--transparent", action="store_true",
                     help="make the outer background transparent; enclosed skin stays opaque")
    snp.set_defaults(func=cmd_snap)

    args = parser.parse_args(argv)
    args.func(args)


if __name__ == "__main__":
    sys.exit(main())
