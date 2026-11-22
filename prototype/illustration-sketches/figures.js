/* Illustration sketches — figure builder for direction C (no print offset) and C4.
   Every part = flat colour (or paper) fill + ink contour. Hair = solid ink. Colour sits exactly inside the contour.
   Local figure coordinates: centre x = 100, ground y = 318. frame(ox, gy, s) places a figure in the world.
   Runs in the browser (fills <defs id="figure-defs">) and in Node (module.exports = { defs }; see build-svg.js). */
(() => {
  "use strict";

  let KEY = 2.25;                   // contour weight (matches .key in sketches.css); C4 switches to KEY4
  const KEY4 = 2.8;
  const r1 = (n) => Math.round(n * 10) / 10;

  /* ---------- geometry ---------- */

  // Map an absolute SVG path string through f = {x(), y(), r()}.
  function mapPath(d, f) {
    const tk = d.match(/[MLHVCQAZ]|-?\d*\.?\d+/g);
    const out = [];
    let i = 0, cmd = "";
    const n = () => parseFloat(tk[i++]);
    const X = () => r1(f.x(n())), Y = () => r1(f.y(n()));
    while (i < tk.length) {
      if (/[A-Z]/.test(tk[i])) {
        cmd = tk[i++];
        if (cmd === "Z") { out.push("Z"); continue; }
      }
      switch (cmd) {
        case "M": case "L": { const c = cmd; out.push(c + X() + " " + Y()); if (c === "M") cmd = "L"; break; }
        case "H": out.push("H" + X()); break;
        case "V": out.push("V" + Y()); break;
        case "C": out.push("C" + X() + " " + Y() + " " + X() + " " + Y() + " " + X() + " " + Y()); break;
        case "Q": out.push("Q" + X() + " " + Y() + " " + X() + " " + Y()); break;
        case "A": { const rx = r1(f.r(n())), ry = r1(f.r(n())), rot = n(), la = n(), sw = n(); out.push(`A${rx} ${ry} ${rot} ${la} ${sw} ${X()} ${Y()}`); break; }
        default: i++;
      }
    }
    return out.join(" ");
  }

  const ID = { x: (v) => v, y: (v) => v, r: (v) => v, s: 1 };
  const frame = (ox, gy, s) => ({
    x: (v) => ox + (v - 100) * s,
    y: (v) => gy - (318 - v) * s,
    r: (v) => v * s,
    s,
    inv: (wx, wy) => [100 + (wx - ox) / s, 318 - (gy - wy) / s]
  });
  // head-space: v1 head coordinates (centre 100,104, r 34) -> world
  const hmap = (F, hx, hy, hr) => {
    const k = hr / 34;
    return { x: (v) => F.x(hx + (v - 100) * k), y: (v) => F.y(hy + (v - 104) * k), r: (v) => F.r(v * k), k: k * F.s };
  };

  // Limb / garment outline from a centre polyline and widths (local coords).
  function normals(pts) {
    const n = pts.length, out = [];
    const seg = (i) => { const dx = pts[i + 1][0] - pts[i][0], dy = pts[i + 1][1] - pts[i][1], l = Math.hypot(dx, dy); return [-dy / l, dx / l]; };
    for (let i = 0; i < n; i++) {
      let nx, ny;
      if (i === 0) [nx, ny] = seg(0);
      else if (i === n - 1) [nx, ny] = seg(n - 2);
      else { const a = seg(i - 1), b = seg(i); nx = a[0] + b[0]; ny = a[1] + b[1]; const l = Math.hypot(nx, ny); nx /= l; ny /= l; }
      out.push([nx, ny]);
    }
    return out;
  }
  // open = true: left unclosed between the two starting corners (sleeves whose top edge hides inside the torso)
  function bentPoly(pts, ws, open) {
    const N = normals(pts), L = [], R = [];
    pts.forEach((p, i) => {
      L.push([p[0] + N[i][0] * ws[i] / 2, p[1] + N[i][1] * ws[i] / 2]);
      R.push([p[0] - N[i][0] * ws[i] / 2, p[1] - N[i][1] * ws[i] / 2]);
    });
    const all = L.concat(R.reverse());
    return "M" + all.map((p) => r1(p[0]) + " " + r1(p[1])).join(" L") + (open ? "" : " Z");
  }
  // line running along one edge of a limb (inset from the edge): seams, dashed stitching
  function sideLine(pts, ws, sgn, inset) {
    const N = normals(pts);
    return "M" + pts.map((p, i) => {
      const o = ws[i] / 2 - inset;
      return r1(p[0] + sgn * N[i][0] * o) + " " + r1(p[1] + sgn * N[i][1] * o);
    }).join(" L");
  }
  // short line across a limb at parameter t of segment i (cuffs, creases)
  function across(pts, i, t, w) {
    const a = pts[i], b = pts[i + 1];
    const x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t;
    const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), nx = -dy / l, ny = dx / l;
    return `M${r1(x - nx * w / 2)} ${r1(y - ny * w / 2)} L${r1(x + nx * w / 2)} ${r1(y + ny * w / 2)}`;
  }
  const circ = (cx, cy, r) => `M${r1(cx - r)} ${r1(cy)} A${r1(r)} ${r1(r)} 0 1 0 ${r1(cx + r)} ${r1(cy)} A${r1(r)} ${r1(r)} 0 1 0 ${r1(cx - r)} ${r1(cy)} Z`;

  /* ---------- markup helpers ---------- */

  // Flat classes only (no descendant selectors): the build step bakes each class into plain SVG attributes.
  const fillc = (d, p) => p ? `<path d="${d}" class="fillc fc-${p}"/>` : `<path d="${d}" class="bgf"/>`;   // colour fill, no contour
  const shape = (d, p) => fillc(d, p) + `<path d="${d}" class="key"/>`;          // colour (or paper) fill + ink contour
  const headShape = (d) => `<path d="${d}" class="key bgfill"/>`;                // paper fill + contour (print offset removed)
  const solid = (d) => `<path d="${d}" class="f1"/>`;
  const line = (d, cls = "thin") => `<path d="${d}" class="key ${cls}"/>`;
  const hl = (d) => `<path d="${d}" class="hl"/>`;
  const dot = (cx, cy, r) => `<circle cx="${r1(cx)}" cy="${r1(cy)}" r="${r1(Math.max(r, 2.1))}" class="f1"/>`;
  const earOf = (cx, cy, r) => `<path d="${circ(cx, cy, r)}" class="key bgfill thin"/>`;

  // "union" shapes (hands): thick round-capped lines; outline = union perimeter only.
  function union(items, p, tf, s = 1) {
    const L = (it, extra, cls) => `<path d="M${it[0]} ${it[1]} L${it[2]} ${it[3]}" class="ul ${cls}" stroke-width="${r1(it[4] + extra)}"/>`;
    const inner = (extra, cls) => items.map((it) => L(it, extra, cls)).join("");
    // ink pass wider by 2*KEY, paper pass on top: only the perimeter of the union stays visible
    return `<g transform="${tf}">${inner(2 * KEY / s, "ul-out")}${inner(0, "ul-in")}</g>`;
  }

  /* ---------- hair + face vocabulary (v1 head space) ---------- */

  const HAIR = {
    cap: (h) => solid(mapPath("M64 112 C58 68 92 56 114 60 C138 64 146 86 138 108 C128 94 112 90 96 92 C84 94 72 100 64 112 Z", h)),
    bun: (h) => solid(circ(h.x(72), h.y(60), h.r(15))) + solid(mapPath("M66 106 C60 68 92 58 114 64 C136 70 142 92 136 106 C126 92 112 86 96 88 C84 90 72 96 66 106 Z", h)),
    curls: (h) => [[76, 92, 15], [84, 72, 15], [104, 64, 15], [124, 72, 15], [132, 92, 14], [72, 110, 11], [128, 110, 11]]
      .map(([x, y, r]) => solid(circ(h.x(x), h.y(y), h.r(r)))).join("")
  };
  const HAIR_LINES = {
    cap: (h) => hl(mapPath("M78 86 Q98 72 124 80 M70 96 Q74 82 86 74", h)),
    bun: (h) => hl(mapPath("M76 84 Q98 70 124 82 M72 96 Q78 84 92 78", h)),
    curls: (h) => ""
  };
  const FACE = {
    dots: (h) => dot(h.x(86), h.y(113), h.r(2.7)) + dot(h.x(112), h.y(113), h.r(2.7)) + line(mapPath("M100 112 L97 124 H101", h)),
    lids: (h) => line(mapPath("M82 113 Q88 119 94 113 M106 113 Q112 119 118 113", h)) + line(mapPath("M100 112 L97 124 H101", h))
  };
  const FINE = {
    neutral: { brows: "M78 97 Q87 92 96 96 M106 96 Q115 92 124 97", eyes: "open", pup: [0, 0], mouth: "M91 138 Q100 143 109 138" },
    think:   { brows: "M78 94 Q87 87 96 91 M106 97 Q115 95 124 99", eyes: "open", pup: [2.4, -2], mouth: "M92 140 Q101 137 109 141" },
    happy:   { brows: "M78 95 Q87 89 96 93 M106 93 Q115 89 124 95", eyes: "closed", pup: [0, 0], mouth: "M89 135 Q100 149 111 135" },
    worry:   { brows: "M78 99 Q87 96 96 91 M106 91 Q115 96 124 99", eyes: "open", pup: [0, 2.2], mouth: "M92 143 Q100 137 108 143" }
  };
  function faceFine(h, e) {
    let s = line(mapPath(e.brows, h));
    if (e.eyes === "open") {
      s += line(mapPath("M82 111 Q88 104 94 111 Q88 117 82 111 Z M106 111 Q112 104 118 111 Q112 117 106 111 Z", h));
      s += dot(h.x(88 + e.pup[0]), h.y(111 + e.pup[1]), h.r(2.9)) + dot(h.x(112 + e.pup[0]), h.y(111 + e.pup[1]), h.r(2.9));
    } else {
      s += line(mapPath("M82 112 Q88 105 94 112 M106 112 Q112 105 118 112", h));
    }
    s += line(mapPath("M100 112 L97 125 Q100 128 104 125", h)) + line(mapPath(e.mouth, h));
    return s;
  }
  // frontal head (centre local hx,hy; radius hr); fine = detailed face + ears + hair strands
  function frontHead(F, hx, hy, hr, c) {
    const h = hmap(F, hx, hy, hr);
    const cx = F.x(hx), cy = F.y(hy), R = F.r(hr);
    let s = "";
    if (c.fine) s += earOf(cx - R * 1.02, cy + R * 0.06, R * 0.2) + earOf(cx + R * 1.02, cy + R * 0.06, R * 0.2);
    s += headShape(circ(cx, cy, R), c.plate);
    s += HAIR[c.hair](h);
    if (c.fine) s += HAIR_LINES[c.hair](h);
    s += c.fine ? faceFine(h, FINE[c.expr || "neutral"]) : (c.hair === "bun" ? FACE.lids(h) : FACE.dots(h));
    return s;
  }

  /* ---------- hands ---------- */

  function handOpen(x, y, rot, s, p) {
    const items = [
      [-3, 6, 3, 8, 24],
      [-9, -2, -9, -19, 6.6], [-3, -3, -3, -25, 6.6], [3, -3, 3, -23, 6.6], [9, -2, 9, -17, 6.6],
      [-11, 8, -23, -3, 7.4]
    ];
    const tf = `translate(${r1(x)} ${r1(y)}) rotate(${rot}) scale(${s})`;
    return union(items, p, tf, s) + `<g transform="${tf}">` + line("M-6 -15 V-2 M0 -19 V-2 M6 -17 V-2 M-11 3 L-5 6", "thin") + "</g>";
  }
  function handMitten(x, y, s, p, dirX = 1) {
    const items = [[0, 0, 1, 6, 12 * s], [-3 * dirX, 1, 4 * dirX, 8, 5 * s]];
    return union(items, p, `translate(${r1(x)} ${r1(y)})`);
  }

  /* ---------- walker (profile, facing right) ---------- */

  function walker(F, c) {
    const P = (d) => mapPath(d, F);
    const W = (pts) => pts.map(([x, y]) => [F.x(x), F.y(y)]);
    const o = [];
    const fa = c.frontArm || [[104, 104], [116, 150], [130, 192]];
    const ba = c.backArm || [[100, 104], [90, 150], [76, 188]];
    const fl = [[100, 188], [112, 240], [128, 294]], bl = [[98, 188], [94, 246], [76, 298]];
    const armW = [17, 15, 13], legW = [25, 22, 19];
    const handAt = (pts) => { const a = pts[pts.length - 2], b = pts[pts.length - 1]; const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); return [b[0] + dx / l * 3, b[1] + dy / l * 3]; };
    const hand = (pts) => {
      const [hx, hy] = handAt(pts);
      return c.detail ? handMitten(F.x(hx), F.y(hy), F.s, c.top, 1) : headShape(circ(F.x(hx), F.y(hy), F.r(7.5)), c.top);
    };

    // back arm
    o.push(shape(P(bentPoly(ba, armW)), c.top));
    o.push(hand(ba));
    // back leg + shoe
    o.push(shape(P(bentPoly(bl, legW)), c.pants));
    o.push(solid(P("M68 292 L90 298 C102 304 108 312 105 316 C103 318 100 318 97 318 L72 317 C66 315 64 304 66 298 Z")));
    // backpack
    if (c.bag) {
      o.push(shape(P("M64 98 H72 A12 12 0 0 1 84 110 V160 A12 12 0 0 1 72 172 H64 A12 12 0 0 1 52 160 V110 A12 12 0 0 1 64 98 Z"), c.bag));
      if (c.detail) o.push(line(P("M53 128 H84 M58 146 H80"), "thin"));
    }
    // torso
    const torso = c.coat
      ? "M96 92 H104 A16 16 0 0 1 120 108 L125 222 A9 9 0 0 1 116 232 H84 A9 9 0 0 1 75 222 L80 108 A16 16 0 0 1 96 92 Z"
      : "M96 92 H104 A16 16 0 0 1 120 108 V176 A16 16 0 0 1 104 192 H96 A16 16 0 0 1 80 176 V108 A16 16 0 0 1 96 92 Z";
    o.push(shape(P(torso), c.top));
    // front leg + shoe
    o.push(shape(P(bentPoly(fl, legW)), c.pants));
    o.push(solid(P("M114 296 L136 292 C148 294 156 304 155 312 C154 317 151 318 147 318 L114 318 C110 318 109 310 111 303 Z")));
    // front arm
    o.push(shape(P(bentPoly(fa, armW)), c.top));
    o.push(hand(fa));
    // neck + head (profile)
    o.push(line(P("M98 84 V96 M110 82 V96")));
    o.push(headShape(circ(F.x(104), F.y(62), F.r(24)), c.top));
    o.push(line(P("M97 61 Q92 66 98 71")));   // ear: open arc, so it never reads as a second eye
    const hairCap = "M81 70 C76 44 90 36 106 37 C120 38 128 46 127 56 C118 50 108 49 98 53 C92 56 90 62 88 76 C84 76 82 74 81 70 Z";
    if (c.hair === "curls") {
      o.push([[84, 58, 13], [90, 43, 13], [105, 37, 13], [120, 42, 12], [124, 54, 10], [83, 74, 10]].map(([x, y, r]) => solid(circ(F.x(x), F.y(y), F.r(r)))).join(""));
    } else {
      if (c.hair === "bun") o.push(solid(circ(F.x(86), F.y(38), F.r(11))));
      o.push(solid(P(hairCap)));
    }
    o.push(dot(F.x(117), F.y(63), F.r(2.4)));
    o.push(line(P("M126 60 Q134 65 127 72")));
    if (c.detail) {
      o.push(hl(P("M90 50 Q102 43 118 47 M84 62 Q86 55 91 50")));
      o.push(line(P("M111 55 Q117 51 123 54")));
      o.push(line(P("M113 63 Q117 59 121 63")));
      o.push(line(P("M117 79 Q122 82 127 78")));
      // garment details
      o.push(line(P("M80 183 H120")));
      o.push(line(P("M95 96 L94 124 M105 96 L106 122")));
      o.push(dot(F.x(94), F.y(126), F.r(2.2)) + dot(F.x(106), F.y(124), F.r(2.2)));
      o.push(line(P(across(fa, 1, 0.78, 15))));
      o.push(line(P(across(ba, 1, 0.78, 14))));
      o.push(line(P(across(fl, 1, 0.1, 18))) + line(P(across(bl, 1, 0.12, 18))));
      o.push(line(P(across(fl, 1, 0.88, 17))) + line(P(across(bl, 1, 0.88, 17))));
      // soles and laces
      o.push(hl(P("M113 313 L152 313")) + hl(P("M72 312 L102 313")));
      o.push(hl(P("M125 297 L130 300 M130 296 L135 300 M135 295 L140 299")));
      o.push(hl(P("M80 301 L85 303 M85 302 L90 305")));
    }
    return o.join("");
  }

  /* ---------- stander (frontal) ---------- */

  function stander(F, c) {
    const P = (d) => mapPath(d, F);
    const o = [];
    const aL = c.armL || [[70, 108], [61, 152], [63, 192]];
    const aR = c.armR || [[130, 108], [139, 152], [137, 192]];
    const armW = [17, 15, 13];
    const handAt = (pts, extra = 8) => { const a = pts[pts.length - 2], b = pts[pts.length - 1]; const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); return [b[0] + dx / l * extra, b[1] + dy / l * extra]; };
    const hand = (pts, r = 8) => { const [hx, hy] = handAt(pts, r - 1); return headShape(circ(F.x(hx), F.y(hy), F.r(r)), c.top); };

    o.push(shape(P(bentPoly([[88, 190], [87, 246], [85, 302]], [27, 23, 20])), c.pants));
    o.push(shape(P(bentPoly([[112, 190], [113, 246], [115, 302]], [27, 23, 20])), c.pants));
    o.push(solid(P("M66 318 V311 C66 303 74 299 83 299 C92 299 99 303 99 311 V318 Z")));
    o.push(solid(P("M101 318 V311 C101 303 108 299 117 299 C126 299 134 303 134 311 V318 Z")));
    o.push(shape(P("M86 96 H114 A16 16 0 0 1 130 112 V176 A16 16 0 0 1 114 192 H86 A16 16 0 0 1 70 176 V112 A16 16 0 0 1 86 96 Z"), c.top));
    o.push(line(P("M70 180 H130")));
    if (c.straps) o.push(line(P("M84 98 C83 130 82 160 82 184 M116 98 C117 130 118 160 118 184")));
    o.push(shape(P(bentPoly(aL, armW)), c.top)); o.push(hand(aL));
    o.push(shape(P(bentPoly(aR, armW)), c.top)); o.push(hand(aR));
    o.push(line(P("M92 86 V98 M108 86 V98")));
    o.push(frontHead(F, 100, 62, 26, { plate: c.top, hair: c.hair }));
    return o.join("");
  }

  /* ---------- busts (frontal, v1 proportions) ---------- */

  const BUST_STUDENT = "M26 236 V200 C26 172 52 160 80 156 H120 C148 160 174 172 174 200 V236 Z";
  const BUST_PARENT = "M24 236 V204 C24 176 52 162 82 158 H118 C148 162 176 176 176 204 V236 Z";

  function bustRaised() {           // student, hand up, detailed face
    const o = [];
    o.push(shape(bentPoly([[140, 196], [178, 164], [174, 124]], [34, 30, 26]), "cobalt"));
    o.push(shape(BUST_STUDENT, "cobalt"));
    o.push(line("M89 133 V160 M111 133 V160"));
    o.push(frontHead(ID, 100, 104, 34, { plate: "cobalt", hair: "cap", fine: true, expr: "neutral" }));
    o.push(handOpen(176, 100, 8, 1.4, "cobalt"));
    o.push(`<line x1="0" y1="236" x2="200" y2="236" class="rule"/>`);
    return o.join("");
  }
  function bustPhone() {            // parent holding a phone, detailed face
    const o = [];
    o.push(shape(BUST_PARENT, "tint"));
    o.push(shape(bentPoly([[156, 250], [140, 232], [118, 228]], [32, 28, 24]), "tint"));      // forearm entering from the bottom right
    o.push(shape("M98 160 H118 A6 6 0 0 1 124 166 V222 A6 6 0 0 1 118 228 H98 A6 6 0 0 1 92 222 V166 A6 6 0 0 1 98 160 Z", "cobalt"));  // phone
    o.push(line("M97 168 H119 V214 H97 Z"));                                                  // screen
    o.push(hl("M100 206 L106 198 L111 202 L116 182"));                                         // tiny trend line on the screen
    o.push(union([[104, 230, 116, 230, 28], [101, 222, 98, 202, 9]], "tint", "translate(0 0)")); // palm under the phone + thumb on its face
    o.push(union([[122, 188, 131, 186, 7.2], [122, 199, 132, 198, 7.2], [122, 210, 131, 210, 7.2], [121, 220, 129, 221, 7.2]], "tint", "translate(0 0)")); // fingers wrapping the right edge
    o.push(line("M89 133 V160 M111 133 V160"));
    o.push(frontHead(ID, 100, 104, 34, { plate: "tint", hair: "bun", fine: true, expr: "neutral" }));
    o.push(`<line x1="0" y1="236" x2="200" y2="236" class="rule"/>`);
    return o.join("");
  }
  function bustFace(hair, plateColor, expr) {   // head + shoulders stub for the expression row
    const o = [];
    o.push(shape(hair === "bun" ? BUST_PARENT : BUST_STUDENT, plateColor));
    o.push(line("M89 133 V160 M111 133 V160"));
    o.push(frontHead(ID, 100, 104, 34, { plate: plateColor, hair, fine: true, expr }));
    return o.join("");
  }

  /* ====================== C4 ======================
     C3 construction + the language of the reference sheet: heavier contour, bare paper-white skin with
     short sleeves, cropped trousers with a visible ankle, coloured sneakers, dashed stitching,
     freckles, open laughing mouths, bigger heads, polo collars, striped tee. Palette stays cobalt / tint. */

  const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const scaled = (F, ax, ay, k) => ({ x: (v) => F.x(ax + (v - ax) * k), y: (v) => F.y(ay + (v - ay) * k), r: (v) => F.r(v * k), s: F.s * k });
  const stitch = (d, base) => `<path d="${d}" class="stitch${base === "tint" ? " on-tint" : ""}"/>`;
  const fk = (cx, cy, r) => `<circle cx="${r1(cx)}" cy="${r1(cy)}" r="${r1(Math.max(r, 1))}" class="fk"/>`;
  const scrunch = (cx, cy, r) => `<circle cx="${r1(cx)}" cy="${r1(cy)}" r="${r1(r)}" class="key thin fillc fc-cobalt"/>`;
  let CLIP = 0;

  // bare arm + short sleeve (sleeve top edge left open so it melts into the torso)
  function arm4(P, pts, ws, p, t) {
    const sp = [lerp(pts[0], pts[1], -0.12), lerp(pts[0], pts[1], t)], sw = [ws[0] + 4, ws[0] + 3];
    return shape(P(bentPoly(pts, ws)), null) + fillc(P(bentPoly(sp, sw)), p) + `<path d="${P(bentPoly(sp, sw, true))}" class="key"/>`;
  }

  const HAIR4 = {
    sweep: (h) => solid(mapPath("M62 116 C52 72 78 50 106 52 C138 54 152 82 140 118 C136 104 130 92 120 86 C112 92 98 94 84 92 C74 94 68 104 62 116 Z", h)) +
      solid(mapPath("M92 60 C86 38 112 32 124 52 Z", h)),
    bun: (h) => solid(circ(h.x(72), h.y(58), h.r(14))) +
      solid(mapPath("M63 116 C54 72 80 52 104 54 C132 56 148 78 137 116 C133 104 130 96 126 92 Q100 100 76 92 C71 98 67 106 63 116 Z", h)) +
      scrunch(h.x(81), h.y(68), h.r(5.5)),
    curls: (h) => [[76, 92, 15], [82, 72, 16], [104, 62, 16], [126, 72, 16], [133, 92, 15], [72, 110, 12], [130, 110, 12]]
      .map(([x, y, r]) => solid(circ(h.x(x), h.y(y), h.r(r)))).join(""),
    bob: (h) => solid(mapPath("M60 128 C48 70 84 46 106 50 C138 54 154 84 142 128 L132 128 C134 104 128 92 116 86 Q100 94 84 90 C72 96 68 106 68 128 Z", h))
  };

  const brows4 = (h, d) => line(mapPath(d, h));
  const eyes4 = (h, dy = 0, r = 2.9) => dot(h.x(86), h.y(112 + dy), h.r(r)) + dot(h.x(114), h.y(112 + dy), h.r(r));
  const nose4 = (h) => line(mapPath("M100 114 Q96 122 102 123", h));
  const freck4 = (h) => [[79, 122], [85, 125], [121, 122], [115, 125]].map(([x, y]) => fk(h.x(x), h.y(y), h.r(1.2))).join("");
  function mouthOpen(h, w, depth) {
    const y0 = 127, y1 = y0 + depth, xa = 100 - w, xb = 100 + w, tw = w * 0.55;
    const d = `M${xa} ${y0} Q100 ${y0 + 3} ${xb} ${y0} Q${xb - 1} ${y1} 100 ${y1} Q${xa + 1} ${y1} ${xa} ${y0} Z`;
    const teeth = `M${xa + 1.5} ${y0 + 0.8} Q100 ${y0 + 3.6} ${xb - 1.5} ${y0 + 0.8} L${xb - 2.4} ${y0 + 4.2} Q100 ${y0 + 6.8} ${xa + 2.4} ${y0 + 4.2} Z`;
    const tongue = `M${100 - tw} ${y1 - 2.2} Q100 ${y1 - 7.5} ${100 + tw} ${y1 - 2.2} Q100 ${y1 - 0.4} ${100 - tw} ${y1 - 2.2} Z`;
    return solid(mapPath(d, h)) + `<path d="${mapPath(teeth, h)}" class="bgf"/>` +
      (depth > 8 ? `<path d="${mapPath(tongue, h)}" class="tongue"/>` : "") + line(mapPath(d, h), "thin");
  }
  const FACE4 = {
    focus: (h) => brows4(h, "M79 101 Q86 97 93 100 M107 100 Q114 97 121 101") + eyes4(h) + nose4(h) + line(mapPath("M91 131 Q100 137 109 131", h)) + freck4(h),
    smile: (h) => brows4(h, "M79 99 Q86 94 93 98 M107 98 Q114 94 121 99") + eyes4(h) + nose4(h) + mouthOpen(h, 9, 7) + freck4(h),
    wow: (h) => brows4(h, "M79 96 Q86 91 93 95 M107 95 Q114 91 121 96") + eyes4(h, 0, 3.6) + nose4(h) +
      `<path d="${mapPath("M95.5 132 A4.5 5 0 1 0 104.5 132 A4.5 5 0 1 0 95.5 132 Z", h)}" class="f1"/>` + freck4(h),
    joy: (h) => brows4(h, "M78 97 Q86 90 94 95 M106 95 Q114 90 122 97") + line(mapPath("M80 115 Q86 106 92 115 M108 115 Q114 106 120 115", h)) + nose4(h) + mouthOpen(h, 12, 10) + freck4(h),
    unsure: (h) => brows4(h, "M79 104 Q86 96 93 98 M107 98 Q114 96 121 104") + eyes4(h, 1, 3) + nose4(h) + line(mapPath("M91 135 Q95 131 99 135 Q103 139 109 134", h)) + freck4(h)
  };
  function frontHead4(F, hx, hy, hr, c) {
    const h = hmap(F, hx, hy, hr), cx = F.x(hx), cy = F.y(hy), R = F.r(hr);
    let s = "";
    if (c.hair !== "bob") s += earOf(cx - R * 1.0, cy + R * 0.1, R * 0.17) + earOf(cx + R * 1.0, cy + R * 0.1, R * 0.17);
    s += headShape(circ(cx, cy, R), null) + HAIR4[c.hair](h) + FACE4[c.expr || "focus"](h);
    return s;
  }

  // sneaker: coloured upper, sole line
  const SHOE_BACK = "M68 292 L90 298 C102 304 108 312 105 316 C103 318 100 318 97 318 L72 317 C66 315 64 304 66 298 Z";
  const SHOE_FRONT = "M114 296 L136 292 C148 294 156 304 155 312 C154 317 151 318 147 318 L114 318 C110 318 109 310 111 303 Z";

  function walker4(F, c) {
    const P = (d) => mapPath(d, F);
    const Hd = scaled(F, 104, 90, 1.02), PH = (d) => mapPath(d, Hd);
    const o = [];
    const fa = c.frontArm || [[104, 104], [116, 150], [130, 192]];
    const ba = c.backArm || [[100, 104], [90, 150], [76, 188]];
    // Croods trousers: long, loose, flaring to the floor; only the toe of the sneaker peeks out
    const fl = [[100, 188], [113, 246], [128, 301]], bl = [[98, 188], [94, 248], [78, 301]];
    const armW = [17, 15, 13], legW = [26, 24, 31];
    const st = c.coat ? 1.0 : 0.55;
    const hand = (pts) => {
      const a = pts[pts.length - 2], b = pts[pts.length - 1], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy);
      return handMitten(F.x(b[0] + dx / l * 3), F.y(b[1] + dy / l * 3), F.s, null, 1);
    };
    const leg = (pts, shoe, soleD, extra) => {
      o.push(shape(P(shoe), c.shoe) + line(P(soleD)));
      if (extra) o.push(extra);
      o.push(shape(P(bentPoly(pts, legW)), c.pants));
      o.push(stitch(P(sideLine(pts, legW, -1, 4)), c.pants));
      o.push(line(P(across(pts, 0, 0.9, 10))));       // fold at the knee
    };

    o.push(arm4(P, ba, armW, c.top, st) + hand(ba));
    leg(bl, SHOE_BACK, "M66 310 L104 312");
    if (c.bag) {
      o.push(shape(P("M64 98 H72 A12 12 0 0 1 84 110 V160 A12 12 0 0 1 72 172 H64 A12 12 0 0 1 52 160 V110 A12 12 0 0 1 64 98 Z"), c.bag));
      o.push(line(P("M53 122 H84")) + line(P("M59 142 H80 M59 142 V162 Q59 166 63 166 H80")));
    }
    const torso = c.coat
      ? "M96 92 H104 A16 16 0 0 1 120 108 L125 222 A9 9 0 0 1 116 232 H84 A9 9 0 0 1 75 222 L80 108 A16 16 0 0 1 96 92 Z"
      : "M96 92 H104 A16 16 0 0 1 120 108 V176 A16 16 0 0 1 104 192 H96 A16 16 0 0 1 80 176 V108 A16 16 0 0 1 96 92 Z";
    o.push(shape(P(torso), c.top));
    o.push(line(P("M100 94 C96 114 88 130 82 150")));                       // strap / seam
    o.push(line(P(c.coat ? "M77 214 H123" : "M80 181 H120")));               // hem
    leg(fl, SHOE_FRONT, "M111 311 L155 311", line(P("M142 296 Q148 303 148 311")));
    o.push(arm4(P, fa, armW, c.top, st) + hand(fa));
    o.push(line(P("M98 84 V96 M110 82 V96")));
    o.push(line(P("M97 95 Q104 104 113 95")));                               // crew neckline
    // head: larger, scaled about the neck so strokes stay constant
    o.push(headShape(circ(Hd.x(104), Hd.y(62), Hd.r(24)), null));
    o.push(line(PH("M97 61 Q92 66 98 71")));
    if (c.hair === "curls") {
      o.push([[84, 58, 13], [90, 43, 13], [105, 36, 13], [120, 42, 12], [124, 54, 10], [83, 74, 10]].map(([x, y, r]) => solid(circ(Hd.x(x), Hd.y(y), Hd.r(r)))).join(""));
    } else {
      if (c.hair === "bun") o.push(solid(circ(Hd.x(86), Hd.y(36), Hd.r(11))));
      o.push(solid(PH("M80 72 C71 44 90 32 108 33 C125 35 133 46 131 58 C122 50 112 49 102 53 C94 56 92 64 90 78 C85 78 82 76 80 72 Z")));
      if (c.hair === "bun") o.push(scrunch(Hd.x(91), Hd.y(45), Hd.r(4.6)));
      else o.push(solid(PH("M92 42 C88 22 114 22 124 40 Z")));
    }
    o.push(dot(Hd.x(117), Hd.y(62), Hd.r(2.8)));
    o.push(line(PH("M111 54 Q117 50 123 53")));
    o.push(line(PH("M126 59 Q135 65 127 72")));
    o.push(line(PH("M113 76 Q119 80 124 76")));
    o.push(fk(Hd.x(109), Hd.y(70), Hd.r(1.2)) + fk(Hd.x(114), Hd.y(71), Hd.r(1.2)));
    return o.join("");
  }

  function stander4(F, c) {
    const P = (d) => mapPath(d, F);
    const o = [];
    const aL = c.armL || [[70, 108], [61, 152], [63, 192]];
    const aR = c.armR || [[130, 108], [139, 152], [137, 192]];
    const armW = [17, 15, 13], legW = [27, 25, 31];
    const st = c.coat ? 1.0 : 0.55;
    const handAt = (pts, extra) => { const a = pts[pts.length - 2], b = pts[pts.length - 1], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); return [b[0] + dx / l * extra, b[1] + dy / l * extra]; };
    const hand = (pts) => { const [hx, hy] = handAt(pts, 6); return handMitten(F.x(hx), F.y(hy), F.s, null, 1); };

    const side = (xs, shoe, sgn) => {
      const L = [[xs, 190], [xs - sgn * 0.5, 246], [xs - sgn * 1.5, 304]];
      o.push(shape(P(shoe), c.shoe) + line(P(`M${shoe === SH_L ? "66 312 H99" : "101 312 H134"}`)));
      o.push(shape(P(bentPoly(L, legW)), c.pants));
      o.push(stitch(P(sideLine(L, legW, sgn, 4)), c.pants));
      o.push(stitch(P(sgn > 0 ? "M75 198 Q83 210 95 207" : "M125 198 Q117 210 105 207"), c.pants));   // hip pocket
    };
    const SH_L = "M66 318 V311 C66 303 74 299 83 299 C92 299 99 303 99 311 V318 Z";
    const SH_R = "M101 318 V311 C101 303 108 299 117 299 C126 299 134 303 134 311 V318 Z";
    side(88, SH_L, 1); side(112, SH_R, -1);

    const torso = "M86 96 H114 A16 16 0 0 1 130 112 V176 A16 16 0 0 1 114 192 H86 A16 16 0 0 1 70 176 V112 A16 16 0 0 1 86 96 Z";
    if (c.stripes) {
      const id = "cp" + (++CLIP);
      o.push(`<clipPath id="${id}"><path d="${P(torso)}"/></clipPath>`);
      o.push(fillc(P(torso), null));
      let rows = "";
      for (let y = 106; y < 192; y += 14) rows += `M60 ${y} H140 `;
      o.push(`<g clip-path="url(#${id})"><path d="${P(rows)}" class="stripe" style="stroke-width:${r1(6.5 * F.s)}"/></g>`);
      o.push(`<path d="${P(torso)}" class="key"/>`);
    } else {
      o.push(shape(P(torso), c.top));
    }
    o.push(line(P("M70 180 H130")));
    if (c.straps) o.push(line(P("M84 98 C83 130 82 160 82 184 M116 98 C117 130 118 160 118 184")));
    o.push(arm4(P, aL, armW, c.stripes ? null : c.top, st) + hand(aL));
    o.push(arm4(P, aR, armW, c.stripes ? null : c.top, st) + (c.wave ? handOpen(F.x(c.wave[0]), F.y(c.wave[1]), 10, 0.62 * F.s, null) : hand(aR)));
    o.push(line(P("M93 86 V98 M107 86 V98")));
    if (c.collar) {
      o.push(`<path d="${P("M88 94 L99 113 L83 108 Z")}" class="key bgfill"/><path d="${P("M112 94 L101 113 L117 108 Z")}" class="key bgfill"/>`);
    } else {
      o.push(line(P("M91 97 Q100 109 109 97")));
    }
    o.push(frontHead4(F, 100, 59, 27, { hair: c.hair, expr: c.expr }));
    return o.join("");
  }

  /* C4 busts */
  const neck4 = () => line("M89 133 V160 M111 133 V160");
  const neckline4 = () => line("M82 159 Q100 175 118 159");
  function bust4Raised() {
    const o = [];
    o.push(arm4((d) => d, [[140, 196], [178, 164], [174, 124]], [34, 30, 26], "cobalt", 0.85));   // arm first, torso covers its root
    o.push(shape(BUST_STUDENT, "cobalt"));
    o.push(neck4() + neckline4());
    o.push(frontHead4(ID, 100, 104, 34, { hair: "sweep", expr: "smile" }));
    o.push(handOpen(176, 100, 8, 1.4, null));
    o.push(`<line x1="0" y1="236" x2="200" y2="236" class="rule"/>`);
    return o.join("");
  }
  function bust4Phone() {
    const o = [];
    o.push(shape(BUST_PARENT, "tint"));
    o.push(shape(bentPoly([[156, 250], [140, 232], [118, 228]], [32, 28, 24]), null));
    o.push(shape("M98 160 H118 A6 6 0 0 1 124 166 V222 A6 6 0 0 1 118 228 H98 A6 6 0 0 1 92 222 V166 A6 6 0 0 1 98 160 Z", "cobalt"));
    o.push(line("M97 168 H119 V214 H97 Z"));
    o.push(hl("M100 206 L106 198 L111 202 L116 182"));
    o.push(union([[104, 230, 116, 230, 28], [101, 222, 98, 202, 9]], null, "translate(0 0)"));
    o.push(union([[122, 188, 131, 186, 7.2], [122, 199, 132, 198, 7.2], [122, 210, 131, 210, 7.2], [121, 220, 129, 221, 7.2]], null, "translate(0 0)"));
    o.push(line("M128 170 L139 162 M131 181 L144 180 M126 160 L129 148"));      // notification burst
    o.push(neck4());
    o.push(frontHead4(ID, 100, 104, 34, { hair: "bun", expr: "focus" }));
    o.push(`<line x1="0" y1="236" x2="200" y2="236" class="rule"/>`);
    return o.join("");
  }
  function bust4Face(hair, plateColor, expr) {
    const o = [];
    o.push(shape(hair === "bun" ? BUST_PARENT : BUST_STUDENT, plateColor));
    o.push(neck4() + neckline4());
    o.push(frontHead4(ID, 100, 104, 34, { hair, expr }));
    return o.join("");
  }

  // "Avatar and backdrop": organic shapes behind the head, no contour (as in the reference collection)
  function bust4Avatar() {
    return fillc("M30 120 C22 86 52 58 88 60 C124 62 150 90 146 126 C142 160 112 186 78 178 C48 172 36 148 30 120 Z", "tint") +
      fillc("M126 48 C158 40 182 70 178 106 C175 130 160 146 140 152 C140 110 136 80 126 48 Z", "cobalt") +
      bust4Face("sweep", "cobalt", "wow");
  }

  /* ---------- assemble ---------- */

  const defs = {};
  const def = (id, body) => { defs[id] = body; };

  // the three approved C busts (were static <symbol>s in the HTML; now generated like everything else)
  const rule = `<line x1="0" y1="236" x2="200" y2="236" class="rule"/>`;
  def("c1", shape(BUST_STUDENT, "cobalt") + line("M89 133 V157 M111 133 V157", "") +
    headShape(circ(100, 104, 34)) +
    solid("M64 112 C58 68 92 56 114 60 C138 64 146 86 138 108 C128 94 112 90 96 92 C84 94 72 100 64 112 Z") +
    dot(86, 113, 2.6) + dot(112, 113, 2.6) + line("M100 112 L97 124 H101") + rule);
  def("c2", shape("M22 236 V204 C22 176 50 162 78 158 H118 C146 162 174 176 174 204 V236 Z", "tint") + line("M87 135 V159 M109 135 V159", "") +
    headShape(circ(98, 106, 34)) + solid(circ(70, 62, 15)) +
    solid("M64 108 C58 70 90 60 112 66 C134 72 140 94 134 108 C124 94 110 88 94 90 C82 92 70 98 64 108 Z") +
    line("M80 114 Q86 119 92 114 M104 114 Q110 119 116 114") + line("M98 114 L95 126 H99") + rule);
  def("c3", shape("M28 236 V202 C28 174 54 162 82 158 H124 C150 162 174 174 174 202 V236 Z", "cobalt") +
    line("M82 166 C84 192 86 214 88 236 M128 166 C126 192 124 214 122 236") + line("M95 136 V159 M115 136 V159", "") +
    headShape(circ(104, 108, 33)) +
    [[80, 96, 15], [88, 76, 15], [108, 68, 15], [128, 76, 15], [136, 96, 14], [76, 114, 11], [132, 114, 11]].map(([x, y, r]) => solid(circ(x, y, r))).join("") +
    dot(92, 114, 2.6) + dot(116, 114, 2.6) + line("M104 114 L101 126 H105") + rule);

  // single walking student
  def("w1", walker(frame(100, 318, 1), { top: "cobalt", pants: "tint", bag: "tint", hair: "cap" }));
  def("w1d", walker(frame(100, 318, 1), { top: "cobalt", pants: "tint", bag: "tint", hair: "cap", detail: true }));

  // parent + student walking, holding hands (world meeting point M)
  const pairOf = (detail) => {
    const Fp = frame(112, 318, 1.12), Fs = frame(240, 318, 0.9);
    const M = [172, 176];
    const hp = Fp.inv(M[0], M[1]), hs = Fs.inv(M[0], M[1]);
    const parent = walker(Fp, { top: "tint", pants: "cobalt", coat: true, hair: "bun", detail, frontArm: [[104, 104], [132, 152], hp] });
    const student = walker(Fs, { top: "cobalt", pants: "tint", bag: "tint", hair: "cap", detail, backArm: [[100, 104], [66, 144], hs] });
    return parent + student;
  };
  def("pair", pairOf(false));
  def("pair3", pairOf(true));

  // frontal group: parent, student, friend
  (() => {
    const Fp = frame(100, 318, 1.1), Fs = frame(214, 318, 0.97), Ff = frame(318, 318, 0.84);
    const sh = Fs.inv(0, 0); // unused; kept for clarity
    const friend = stander(Ff, { top: "tint", pants: "cobalt", hair: "curls", armR: [[130, 108], [152, 84], [158, 56]] });
    const student = stander(Fs, { top: "cobalt", pants: "tint", hair: "cap", straps: true });
    const handTarget = Fp.inv(178, 104);
    const parent = stander(Fp, { top: "tint", pants: "cobalt", hair: "bun", armR: [[130, 108], [156, 158], handTarget] });
    def("trio", friend + student + parent);
  })();

  // mini walker for the process-line strip (screen coordinates: ground y = 76)
  def("w1mini", walker(frame(600, 76, 0.3), { top: "cobalt", pants: "tint", bag: "tint", hair: "cap" }));

  // C3 busts + faces
  def("e1", bustRaised());
  def("e2", bustPhone());
  def("x1", bustFace("cap", "cobalt", "neutral"));
  def("x2", bustFace("cap", "cobalt", "think"));
  def("x3", bustFace("curls", "cobalt", "happy"));
  def("x4", bustFace("bun", "tint", "worry"));

  // ---- C4 (heavier contour: hands/unions must follow) ----
  KEY = KEY4;
  def("w4", walker4(frame(100, 318, 1), { top: "cobalt", pants: "tint", shoe: "cobalt", bag: "tint", hair: "sweep" }));
  (() => {
    const Fp = frame(112, 318, 1.12), Fs = frame(240, 318, 0.9);
    const M = [172, 176], hp = Fp.inv(M[0], M[1]), hs = Fs.inv(M[0], M[1]);
    const parent = walker4(Fp, { top: "tint", pants: "cobalt", shoe: "tint", coat: true, hair: "bun", frontArm: [[104, 104], [132, 152], hp] });
    const student = walker4(Fs, { top: "cobalt", pants: "tint", shoe: "cobalt", bag: "tint", hair: "sweep", backArm: [[100, 104], [66, 144], hs] });
    def("pair4", parent + student);
  })();
  (() => {
    const Fp = frame(100, 318, 1.1), Fs = frame(214, 318, 0.97), Ff = frame(318, 318, 0.84);
    const friend = stander4(Ff, { top: null, stripes: true, pants: "cobalt", shoe: "tint", hair: "curls", expr: "joy", armR: [[130, 108], [152, 84], [158, 56]], wave: [160, 45] });
    const student = stander4(Fs, { top: "cobalt", pants: "tint", shoe: "cobalt", hair: "sweep", expr: "focus", straps: true });
    const parent = stander4(Fp, { top: "tint", pants: "cobalt", shoe: "tint", collar: true, hair: "bun", expr: "smile", armR: [[130, 108], [156, 158], Fp.inv(178, 104)] });
    def("trio4", friend + student + parent);
  })();
  def("e41", bust4Raised());
  def("e42", bust4Phone());
  def("av4", bust4Avatar());
  def("x41", bust4Face("sweep", "cobalt", "focus"));
  def("x42", bust4Face("bun", "tint", "wow"));
  def("x43", bust4Face("bob", "cobalt", "joy"));
  def("x44", bust4Face("curls", "tint", "unsure"));

  if (typeof document !== "undefined") {
    const root = document.getElementById("figure-defs");
    if (root) root.innerHTML = Object.entries(defs).map(([id, body]) => `<g id="${id}">${body}</g>`).join("");
  }
  if (typeof module !== "undefined") module.exports = { defs };
})();
