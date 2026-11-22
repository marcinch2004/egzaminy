/* Illustration sketches — C4: C3 construction + the proportions and drawing habits of Blush "Croods" (Vijay Verma).
   Kept from C: ink contour 2.25, flat colour (cobalt / tint) exactly inside the contour, paper-white skin, solid ink hair + shoes.
   Taken from Croods: big head, loose short-sleeve tops, white forearms, wide trousers with dashed seams, sculpted hair masses
   with a lock, dot eyes + short brows, freckle dots (cobalt: coral stays reserved for state colours), open smile, sausage hands.
   Needs figures.js (window.FIG). Local figure coordinates: centre x = 100, ground y = 318. */
(() => {
  "use strict";
  const { r1, ID, mapPath, frame, hmap, bentPoly, circ, shape, headShape, solid, line, dot, union, handOpen, add } = window.FIG;

  const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const ink = (d) => `<path d="${d}" class="key thin ink"/>`;
  const frk = (cx, cy, r = 1.35) => `<circle cx="${r1(cx)}" cy="${r1(cy)}" r="${r1(Math.max(r, 1.15))}" class="frk"/>`;

  // polyline parallel to a limb centre line, k = -1..1 of half width (dashed seams)
  function offsetLine(pts, ws, k) {
    const seg = (i) => { const dx = pts[i + 1][0] - pts[i][0], dy = pts[i + 1][1] - pts[i][1], l = Math.hypot(dx, dy); return [-dy / l, dx / l]; };
    const out = pts.map((p, i) => {
      let nx, ny;
      if (i === 0) [nx, ny] = seg(0);
      else if (i === pts.length - 1) [nx, ny] = seg(i - 1);
      else { const a = seg(i - 1), b = seg(i); nx = a[0] + b[0]; ny = a[1] + b[1]; const l = Math.hypot(nx, ny); nx /= l; ny /= l; }
      return [p[0] + nx * ws[i] / 2 * k, p[1] + ny * ws[i] / 2 * k];
    });
    return "M" + out.map((p) => r1(p[0]) + " " + r1(p[1])).join(" L");
  }


  // like bentPoly, but with a round (shoulder) end at pts[0] and a flat cuff at the other end
  function roundedPoly(pts, ws) {
    const n = pts.length, L = [], R = [];
    const seg = (i) => { const dx = pts[i + 1][0] - pts[i][0], dy = pts[i + 1][1] - pts[i][1], l = Math.hypot(dx, dy); return [-dy / l, dx / l]; };
    for (let i = 0; i < n; i++) {
      let nx, ny;
      if (i === 0) [nx, ny] = seg(0);
      else if (i === n - 1) [nx, ny] = seg(n - 2);
      else { const a = seg(i - 1), b = seg(i); nx = a[0] + b[0]; ny = a[1] + b[1]; const l = Math.hypot(nx, ny); nx /= l; ny /= l; }
      L.push([pts[i][0] + nx * ws[i] / 2, pts[i][1] + ny * ws[i] / 2]);
      R.push([pts[i][0] - nx * ws[i] / 2, pts[i][1] - ny * ws[i] / 2]);
    }
    const f = (p) => r1(p[0]) + " " + r1(p[1]), r = r1(ws[0] / 2);
    return "M" + f(L[0]) + " A" + r + " " + r + " 0 0 1 " + f(R[0]) +
      R.slice(1).map((p) => " L" + f(p)).join("") + L.slice(1).reverse().map((p) => " L" + f(p)).join("") + " Z";
  }

  // sausage hand at wrist W (local), forearm direction dir; flip mirrors the thumb
  function hand4(F, W, dir, flip = 1) {
    const l = Math.hypot(dir[0], dir[1]), d = [dir[0] / l, dir[1] / l];
    const th = Math.atan2(-d[0], d[1]), cs = Math.cos(th), sn = Math.sin(th), s = F.s;
    const wx = F.x(W[0]), wy = F.y(W[1]);
    const T = (x, y) => [r1(wx + (x * cs - y * sn) * s), r1(wy + (x * sn + y * cs) * s)];
    const seg = (x1, y1, x2, y2, w) => { const a = T(x1, y1), b = T(x2, y2); return [a[0], a[1], b[0], b[1], r1(w * s)]; };
    return union([seg(0, 3, 0, 11, 14), seg(7 * flip, 1, 10 * flip, 9, 6.4)], null, "translate(0 0)");
  }

  // arm = skin tube + short (or long) sleeve in the plate colour + hand
  function arm4(F, a, c, flip) {
    const P = (d) => mapPath(d, F);
    const dir = [a.W[0] - a.E[0], a.W[1] - a.E[1]];
    let o = shape(P(bentPoly([a.S, a.E, a.W], [17, 15, 13])), null);
    if (c.long) {
      o += shape(P(roundedPoly([a.S, a.E, lerp(a.E, a.W, 0.8)], [27, 24, 21])), c.top);
    } else {
      o += shape(P(roundedPoly([a.S, lerp(a.S, a.E, 0.78)], [28, 25])), c.top);
    }
    return o + hand4(F, a.W, dir, flip);
  }

  /* ---------- hair + face in v1 head space (centre 100,104, r 34) ---------- */

  const HAIR = {
    swoop: (h) => solid(mapPath("M61 114 C52 66 88 50 120 56 C146 62 150 90 141 114 C136 102 128 94 116 91 C106 97 92 98 78 96 C72 100 66 106 61 114 Z", h)) +
                  solid(mapPath("M108 60 C104 44 122 34 136 42 C128 42 124 48 126 60 Z", h)),
    bob: (h) => solid(circ(h.x(108), h.y(48), h.r(14))) +
                solid(mapPath("M57 128 C46 70 80 52 100 52 C126 52 154 70 143 128 C141 136 129 136 127 128 L127 98 Q100 90 73 98 L73 128 C71 136 59 136 57 128 Z", h)),
    curls: (h) => [[74, 92, 16], [82, 70, 16], [104, 62, 16], [126, 70, 16], [134, 92, 16], [70, 112, 11], [130, 112, 11]]
      .map(([x, y, r]) => solid(circ(h.x(x), h.y(y), h.r(r)))).join("")
  };
  const EXPR = {
    neutral: { brows: "M79 101 Q86 97 94 100 M106 100 Q114 97 121 101", eyes: "dots", d: [0, 0], mouth: "M92 130 Q100 135 108 130" },
    happy:   { brows: "M79 99 Q86 94 94 97 M106 97 Q114 94 121 99", eyes: "arcs", mouth: "M86 126 Q100 150 114 126 Z", open: true },
    think:   { brows: "M79 98 Q86 92 94 96 M106 100 Q114 99 121 102", eyes: "dots", d: [2.2, -2.2], mouth: "M93 132 Q101 128 108 133" },
    worry:   { brows: "M79 103 Q86 100 94 94 M106 94 Q114 100 121 103", eyes: "dots", d: [0, 1.2], mouth: "M91 134 Q96 128 101 132 Q106 136 111 131" },
    calm:    { brows: "", eyes: "lids", mouth: "M90 128 Q100 139 110 128" }
  };
  function face4(h, e, freckles) {
    let s = e.brows ? line(mapPath(e.brows, h), "thin") : "";
    if (e.eyes === "dots") s += dot(h.x(87 + e.d[0]), h.y(113 + e.d[1]), h.r(2.9)) + dot(h.x(113 + e.d[0]), h.y(113 + e.d[1]), h.r(2.9));
    else if (e.eyes === "arcs") s += line(mapPath("M81 115 Q87 108 93 115 M107 115 Q113 108 119 115", h));
    else s += line(mapPath("M81 112 Q87 118 93 112 M107 112 Q113 118 119 112", h));
    s += line(mapPath("M100 114 L97 124 H101", h));
    s += e.open ? ink(mapPath(e.mouth, h)) : line(mapPath(e.mouth, h));
    if (freckles) s += [[74, 119], [81, 122], [76, 126], [126, 119], [119, 122], [124, 126]].map(([x, y]) => frk(h.x(x), h.y(y), h.r(1.5))).join("");
    return s;
  }
  function head4(F, hx, hy, hr, c) {
    const h = hmap(F, hx, hy, hr);
    return headShape(circ(F.x(hx), F.y(hy), F.r(hr))) + HAIR[c.hair](h) + face4(h, EXPR[c.expr || "neutral"], c.freckles);
  }

  /* ---------- walker (profile, facing right) ---------- */

  function walker4(F, c) {
    const P = (d) => mapPath(d, F);
    const o = [];
    const fa = c.frontArm || { S: [108, 118], E: [118, 152], W: [132, 186] };
    const ba = c.backArm || { S: [96, 118], E: [88, 150], W: [76, 182] };
    const fl = [[106, 192], [116, 250], [130, 298]], flw = [36, 34, 38];
    const bl = [[98, 192], [92, 250], [78, 300]], blw = [34, 32, 36];

    o.push(arm4(F, ba, c, 1));
    o.push(shape(P(bentPoly(bl, blw)), c.pants));
    o.push(line(P(offsetLine(bl, blw, 0.45)), "thin dash"));
    o.push(solid(P("M66 292 L90 298 C102 304 108 312 105 316 C103 318 100 318 97 318 L70 317 C64 315 62 304 64 298 Z")));
    if (c.bag) {
      o.push(shape(P("M62 108 H72 A12 12 0 0 1 84 120 V164 A12 12 0 0 1 72 176 H62 A12 12 0 0 1 50 164 V120 A12 12 0 0 1 62 108 Z"), c.bag));
      o.push(line(P("M51 148 H83"), "thin"));
    }
    o.push(line(P("M99 90 V106 M113 90 V106")));
    const torso = c.coat
      ? "M88 104 H114 A14 14 0 0 1 128 118 L132 222 A9 9 0 0 1 123 231 H79 A9 9 0 0 1 70 222 L74 118 A14 14 0 0 1 88 104 Z"
      : "M88 104 H114 A14 14 0 0 1 128 118 L128 184 A10 10 0 0 1 118 194 H84 A10 10 0 0 1 74 184 L74 118 A14 14 0 0 1 88 104 Z";
    o.push(shape(P(torso), c.top));
    const hemY = c.coat ? 226 : 189;
    o.push(line(P(`M86 ${hemY - 6} Q91 ${hemY - 2} 97 ${hemY - 5} M110 ${hemY - 5} Q116 ${hemY - 1} 121 ${hemY - 6}`), "thin"));
    o.push(line(P("M95 104 Q104 115 115 104"), "thin"));
    o.push(shape(P(bentPoly(fl, flw)), c.pants));
    o.push(line(P(offsetLine(fl, flw, 0.45)), "thin dash"));
    o.push(solid(P("M112 296 L134 291 C148 293 158 304 157 312 C156 317 152 318 148 318 L114 318 C110 318 109 310 111 303 Z")));
    o.push(arm4(F, fa, c, 1));

    // head (profile)
    o.push(headShape(circ(F.x(106), F.y(66), F.r(30))));
    o.push(line(P("M97 62 Q91 68 98 74")));
    const cap = "M76 72 C70 38 96 30 114 32 C132 34 142 48 138 62 C130 54 118 52 108 56 C100 60 98 70 96 82 C86 84 78 80 76 72 Z";
    if (c.hair === "bun") o.push(solid(circ(F.x(86), F.y(36), F.r(12))));
    if (c.hair === "curls") {
      o.push([[84, 62, 14], [90, 44, 14], [108, 36, 14], [126, 44, 13], [130, 58, 11], [82, 80, 10]].map(([x, y, r]) => solid(circ(F.x(x), F.y(y), F.r(r)))).join(""));
    } else {
      o.push(solid(P(cap)) + solid(P("M116 33 C118 20 132 18 139 27 C132 27 128 32 129 40 Z")));
    }
    // face: eye, brow, nose bump, mouth, freckles
    o.push(dot(F.x(123), F.y(67), F.r(2.6)));
    o.push(line(P("M116 58 Q123 54 130 58"), "thin"));
    o.push(`<path d="${P("M131 60 L135 60 Q148 68 135 77 L131 77 Z")}" class="bgf"/>`);
    o.push(line(P("M135.4 61 Q147 68.5 135.4 76.4")));
    o.push(line(P("M121 84 Q127 89 132 83"), "thin"));
    if (c.freckles) o.push([[112, 75], [118, 78], [124, 74]].map(([x, y]) => frk(F.x(x), F.y(y), F.r(1.5))).join(""));
    return o.join("");
  }

  /* ---------- stander (frontal) ---------- */

  function stander4(F, c) {
    const P = (d) => mapPath(d, F);
    const o = [];
    const aL = c.armL || { S: [74, 118], E: [64, 156], W: [62, 194] };
    const aR = c.armR || { S: [126, 118], E: [136, 156], W: [138, 194] };
    const ll = [[86, 194], [82, 250], [78, 300]], rl = [[114, 194], [118, 250], [122, 300]], lw = [34, 36, 40];

    o.push(shape(P(bentPoly(ll, lw)), c.pants));
    o.push(shape(P(bentPoly(rl, lw)), c.pants));
    o.push(line(P(offsetLine(ll, lw, -0.55)), "thin dash") + line(P(offsetLine(rl, lw, 0.55)), "thin dash"));
    o.push(solid(P("M54 318 V311 C54 302 64 298 76 298 C88 298 98 302 98 311 V318 Z")));
    o.push(solid(P("M102 318 V311 C102 302 112 298 124 298 C136 298 146 302 146 311 V318 Z")));
    o.push(line(P("M91 94 V108 M109 94 V108")));
    o.push(shape(P("M82 106 H118 A14 14 0 0 1 132 120 L134 186 A10 10 0 0 1 124 196 H76 A10 10 0 0 1 66 186 L68 120 A14 14 0 0 1 82 106 Z"), c.top));
    o.push(line(P("M87 106 Q100 120 113 106"), "thin"));
    o.push(line(P("M74 190 Q80 194 87 191 M113 191 Q120 194 126 190"), "thin"));
    o.push(arm4(F, aL, c, 1));
    o.push(arm4(F, aR, c, -1));
    o.push(head4(F, 100, 66, 30, c));
    return o.join("");
  }

  /* ---------- busts ---------- */

  const BUST_STUDENT = "M26 236 V200 C26 172 52 160 80 156 H120 C148 160 174 172 174 200 V236 Z";
  const BUST_PARENT = "M24 236 V204 C24 176 52 162 82 158 H118 C148 162 176 176 176 204 V236 Z";
  const rule = `<line x1="0" y1="236" x2="200" y2="236" class="rule"/>`;

  function bustRaised() {
    const o = [];
    o.push(line("M88 134 V158 M112 134 V158"));
    o.push(shape(BUST_STUDENT, "cobalt"));
    o.push(line("M82 158 Q100 176 118 158", "thin"));
    o.push(shape(bentPoly([[158, 214], [172, 168], [176, 120]], [24, 21, 19]), null));
    o.push(shape(roundedPoly([[142, 220], [166, 190]], [50, 44]), "cobalt"));
    o.push(handOpen(177, 104, 8, 1.35, null));
    o.push(head4(ID, 100, 104, 34, { hair: "swoop", expr: "happy", freckles: true }));
    o.push(rule);
    return o.join("");
  }
  function bustPhone() {
    const o = [];
    o.push(line("M88 136 V160 M112 136 V160"));
    o.push(shape(BUST_PARENT, "tint"));
    o.push(line("M83 160 Q100 178 117 160", "thin"));
    o.push(shape(bentPoly([[178, 250], [150, 232], [126, 222]], [30, 26, 22]), null));
    o.push(shape(roundedPoly([[180, 252], [156, 236]], [44, 40]), "tint"));
    o.push(`<path d="M96 172 H114 A6 6 0 0 1 120 178 V222 A6 6 0 0 1 114 228 H96 A6 6 0 0 1 90 222 V178 A6 6 0 0 1 96 172 Z" class="key ink"/>`);
    o.push(`<path d="M100 178 H110" class="hl"/>`);
    o.push(union([[106, 230, 120, 230, 28], [100, 224, 98, 206, 10]], null, "translate(0 0)"));
    o.push(union([[118, 190, 128, 189, 8.4], [118, 201, 129, 200, 8.4], [118, 212, 128, 212, 8.4]], null, "translate(0 0)"));
    o.push(`<path d="M80 170 L72 162 M88 164 L85 154 M76 180 L66 178" class="spark"/>`);
    o.push(head4(ID, 100, 104, 34, { hair: "bob", expr: "calm" }));
    o.push(rule);
    return o.join("");
  }
  function bustFace(hair, plate, expr, freckles) {
    const o = [];
    o.push(line("M88 134 V158 M112 134 V158"));
    o.push(shape(hair === "bob" ? BUST_PARENT : BUST_STUDENT, plate));
    o.push(line("M82 158 Q100 176 118 158", "thin"));
    o.push(head4(ID, 100, 104, 34, { hair, expr, freckles }));
    return o.join("");
  }

  /* ---------- assemble ---------- */

  add("k4w", walker4(frame(100, 318, 1), { top: "cobalt", pants: "tint", bag: "tint", hair: "cap", freckles: true }));

  (() => {
    const Fp = frame(112, 318, 1.12), Fs = frame(240, 318, 0.9);
    const M = [174, 178], hp = Fp.inv(M[0], M[1]), hs = Fs.inv(M[0], M[1]);
    const parent = walker4(Fp, { top: "tint", pants: "cobalt", coat: true, long: true, hair: "bun", frontArm: { S: [108, 118], E: [130, 156], W: hp } });
    const student = walker4(Fs, { top: "cobalt", pants: "tint", bag: "tint", hair: "cap", freckles: true, backArm: { S: [96, 118], E: [70, 150], W: hs } });
    add("k4pair", parent + student);
  })();

  (() => {
    const Fp = frame(100, 318, 1.1), Fs = frame(214, 318, 0.97), Ff = frame(318, 318, 0.84);
    const W = Fp.inv(190, 116);
    const friend = stander4(Ff, { top: "tint", pants: "cobalt", hair: "curls", expr: "happy", freckles: true, armR: { S: [126, 118], E: [152, 92], W: [158, 62] } });
    const student = stander4(Fs, { top: "cobalt", pants: "tint", hair: "swoop", expr: "neutral", freckles: true });
    const parent = stander4(Fp, { top: "tint", pants: "cobalt", long: true, hair: "bob", expr: "calm", armR: { S: [126, 118], E: [158, 152], W } });
    add("k4trio", friend + student + parent);
  })();

  add("k4e1", bustRaised());
  add("k4e2", bustPhone());
  add("k4x1", bustFace("swoop", "cobalt", "neutral", true));
  add("k4x2", bustFace("swoop", "cobalt", "think", true));
  add("k4x3", bustFace("curls", "cobalt", "happy", true));
  add("k4x4", bustFace("bob", "tint", "worry", false));
})();
