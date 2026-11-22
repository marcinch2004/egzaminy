/* Illustration sketches — C1 and D1: hand-shaped (Bézier) characters. No circles, no stroked-line primitives:
   every part is a smooth cubic outline through anchor points, so the SVGs can be reshaped point by point.
   C1 = C's restraint (thin line, minimal face).  D1 = C4's richness (Croods-style details) built on the same organic parts.
   Local grid: figure centre x = 100, ground y = 318 (busts: baseline 236, head centre (100,104)).
   Output classes are baked into plain attributes by build-svg.js (families "c1" and "d1"). */
(() => {
  "use strict";
  const R = (n) => Math.round(n * 10) / 10;
  const ID = { x: (v) => v, y: (v) => v, r: (v) => v, s: 1 };
  const frame = (ox, gy, s) => ({ x: (v) => ox + (v - 100) * s, y: (v) => gy - (318 - v) * s, r: (v) => v * s, s });
  const hm = (F, hx, hy, k) => ({ x: (v) => F.x(hx + (v - 100) * k), y: (v) => F.y(hy + (v - 104) * k), r: (v) => F.r(v * k), s: F.s * k });

  /* ---------- geometry: anchors -> smooth cubic Béziers ---------- */

  // pts: [x, y] smooth anchor, [x, y, 1] corner anchor. Catmull-Rom converted to cubic segments.
  function spline(pts, F = ID, closed = true) {
    const p = pts.map((q) => [F.x(q[0]), F.y(q[1]), !!q[2]]);
    const n = p.length, k = 1 / 6;
    const at = (i) => closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))];
    let d = `M${R(p[0][0])} ${R(p[0][1])}`;
    for (let i = 0; i < (closed ? n : n - 1); i++) {
      const P0 = at(i - 1), P1 = at(i), P2 = at(i + 1), P3 = at(i + 2);
      const c1 = P1[2] ? [P1[0] + (P2[0] - P1[0]) * 0.25, P1[1] + (P2[1] - P1[1]) * 0.25] : [P1[0] + (P2[0] - P0[0]) * k, P1[1] + (P2[1] - P0[1]) * k];
      const c2 = P2[2] ? [P2[0] - (P2[0] - P1[0]) * 0.25, P2[1] - (P2[1] - P1[1]) * 0.25] : [P2[0] - (P3[0] - P1[0]) * k, P2[1] - (P3[1] - P1[1]) * k];
      d += ` C${R(c1[0])} ${R(c1[1])} ${R(c2[0])} ${R(c2[1])} ${R(P2[0])} ${R(P2[1])}`;
    }
    return d + (closed ? " Z" : "");
  }
  function normals(c) {
    const seg = (i) => { const dx = c[i + 1][0] - c[i][0], dy = c[i + 1][1] - c[i][1], l = Math.hypot(dx, dy); return [-dy / l, dx / l]; };
    return c.map((_, i) => {
      if (i === 0) return seg(0);
      if (i === c.length - 1) return seg(i - 1);
      const a = seg(i - 1), b = seg(i), nx = a[0] + b[0], ny = a[1] + b[1], l = Math.hypot(nx, ny);
      return [nx / l, ny / l];
    });
  }
  // tapered limb along a centre line; round tips unless flatStart / flatEnd (sleeve cuffs, cropped bodies)
  function limb(c, w, F, o = {}) {
    const N = normals(c), n = c.length, L = [], Rt = [];
    for (let i = 0; i < n; i++) {
      const h = w[i] / 2;
      L.push([c[i][0] + N[i][0] * h, c[i][1] + N[i][1] * h]);
      Rt.push([c[i][0] - N[i][0] * h, c[i][1] - N[i][1] * h]);
    }
    const tip = (a, b, h) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); return [b[0] + dx / l * h, b[1] + dy / l * h]; };
    const pts = [];
    L.forEach((q, i) => pts.push([q[0], q[1], (i === 0 && o.flatStart) || (i === n - 1 && o.flatEnd)]));
    if (!o.flatEnd) pts.push(tip(c[n - 2], c[n - 1], w[n - 1] * 0.49));
    for (let i = n - 1; i >= 0; i--) pts.push([Rt[i][0], Rt[i][1], (i === 0 && o.flatStart) || (i === n - 1 && o.flatEnd)]);
    if (!o.flatStart) pts.push(tip(c[1], c[0], w[0] * 0.49));
    return spline(pts, F, true);
  }
  // open curve along one edge of a limb (dashed seams)
  function edge(c, w, sgn, inset, F) {
    const N = normals(c);
    return spline(c.map((q, i) => [q[0] + sgn * N[i][0] * (w[i] / 2 - inset), q[1] + sgn * N[i][1] * (w[i] / 2 - inset)]), F, false);
  }
  function ell(cx, cy, rx, ry, F, rot = 0) {
    const c = Math.cos(rot), s = Math.sin(rot), pts = [];
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, x = Math.cos(a) * rx, y = Math.sin(a) * ry; pts.push([cx + x * c - y * s, cy + x * s + y * c]); }
    return spline(pts, F, true);
  }
  function rrect(x0, y0, x1, y1, r, F) {
    const k = 0.5523 * r, m = (x, y) => `${R(F.x(x))} ${R(F.y(y))}`;
    return `M${m(x0 + r, y0)} L${m(x1 - r, y0)} C${m(x1 - r + k, y0)} ${m(x1, y0 + r - k)} ${m(x1, y0 + r)} L${m(x1, y1 - r)} C${m(x1, y1 - r + k)} ${m(x1 - r + k, y1)} ${m(x1 - r, y1)} L${m(x0 + r, y1)} C${m(x0 + r - k, y1)} ${m(x0, y1 - r + k)} ${m(x0, y1 - r)} L${m(x0, y0 + r)} C${m(x0, y0 + r - k)} ${m(x0 + r - k, y0)} ${m(x0 + r, y0)} Z`;
  }
  // local hand coordinates -> design coordinates (rotate by deg, scale, translate)
  const place = (pts, x, y, deg, s) => { const a = deg * Math.PI / 180, c = Math.cos(a), sn = Math.sin(a); return pts.map(([px, py, cr]) => [x + (px * c - py * sn) * s, y + (px * sn + py * c) * s, cr]); };

  /* ---------- markup (flat classes, baked later) ---------- */

  const fill = (d, p) => p ? `<path d="${d}" class="fillc fc-${p}"/>` : `<path d="${d}" class="bgf"/>`;
  const part = (d, p) => fill(d, p) + `<path d="${d}" class="key"/>`;           // colour/paper fill + contour
  const skin = (d) => `<path d="${d}" class="key bgfill"/>`;
  const ink = (d) => `<path d="${d}" class="f1"/>`;
  const line = (d, cls = "thin") => `<path d="${d}" class="key ${cls}"/>`;
  const dash = (d, base) => `<path d="${d}" class="stitch${base === "tint" ? " on-tint" : ""}"/>`;
  const fk = (d) => `<path d="${d}" class="fk"/>`;
  const tongue = (d) => `<path d="${d}" class="tongue"/>`;
  const bgf = (d) => `<path d="${d}" class="bgf"/>`;
  let CLIP = 0;

  /* ---------- hands ---------- */

  const OPEN = [[-9, 16, 1], [-12, 6], [-21, -3], [-23, -10], [-17, -9], [-11, -2, 1], [-11, -15], [-9, -28], [-4, -28], [-3, -14, 1], [-3, -31], [2, -31], [3, -14, 1], [4, -29], [9, -29], [9, -13, 1], [11, -25], [15, -25], [13, -6], [11, 6], [9, 16, 1]];
  const RELAX = [[-5, -5], [-9, 2], [-12, 9], [-8, 12], [-8, 17], [-3, 21], [4, 21], [8, 16], [8, 4], [5, -4]];
  const FIST = [[-8, -6], [-10, 4], [-8, 14], [0, 18], [8, 14], [10, 4], [8, -6], [0, -9]];
  const openHand = (F, x, y, deg, s) => skin(spline(place(OPEN, x, y, deg, s), F, true));
  function handAtEnd(F, c, s = 0.8) {
    const a = c[c.length - 2], b = c[c.length - 1], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy);
    const deg = Math.atan2(-dx / l, dy / l) * 180 / Math.PI;
    return skin(spline(place(RELAX, b[0] + dx / l * 5, b[1] + dy / l * 5, deg, s), F, true));
  }

  /* ---------- head, face, hair (design coordinates of the 200-unit bust grid) ---------- */

  const HEAD = [[100, 69], [121, 74], [134, 92], [135, 113], [124, 133], [100, 142], [76, 133], [65, 113], [66, 92], [79, 74]];
  const EAR_L = [[68, 102], [60, 100], [56, 110], [61, 120], [69, 118]];
  const EAR_R = EAR_L.map(([x, y]) => [200 - x, y]);

  const HAIR = {
    sweep: (S) => ink(S([[63, 122, 1], [55, 96], [63, 70], [78, 56], [90, 44], [106, 38], [122, 44], [134, 60], [147, 86], [143, 118, 1], [137, 102], [130, 92], [119, 86], [106, 92], [90, 93], [77, 98], [70, 110]])),
    bun: (S) => ink(S([[58, 58], [64, 46], [78, 44], [90, 52], [88, 66], [72, 72]])) +
      ink(S([[62, 122, 1], [54, 94], [66, 66], [90, 54], [116, 56], [138, 68], [147, 96], [139, 122, 1], [134, 105], [128, 94], [112, 98], [98, 101], [80, 96], [72, 99], [67, 110]])) +
      part(S([[74, 62], [82, 58], [88, 63], [86, 72], [77, 74], [72, 68]]), "cobalt"),
    bob: (S) => ink(S([[58, 142, 1], [47, 104], [55, 72], [82, 52], [110, 48], [138, 62], [153, 100], [144, 142, 1], [135, 138, 1], [135, 112], [131, 96], [116, 89], [100, 95], [84, 89], [70, 97], [66, 112], [66, 138, 1]])),
    curls: (S) => {
      const pts = [], N = 9;
      for (let i = 0; i <= N * 2; i++) {
        const a = (150 + i * (240 / (N * 2))) * Math.PI / 180, bump = i % 2 === 0;
        const rr = bump ? 1 : 0.84;
        pts.push([100 + Math.cos(a) * 55 * rr, 96 + Math.sin(a) * 47 * rr, !bump]);
      }
      pts.push([133, 116], [130, 98], [116, 90], [100, 95], [84, 90], [70, 99], [66, 116]);
      return ink(S(pts));
    }
  };

  const mouthOpen = (S, w, dep) => {
    const y0 = 127, y1 = y0 + dep, a = 100 - w, b = 100 + w, tw = w * 0.5;
    return ink(S([[a, y0, 1], [100, y0 + 2], [b, y0, 1], [b - 2, y1 - dep * 0.3], [100, y1], [a + 2, y1 - dep * 0.3]])) +
      bgf(S([[a + 1.5, y0 + 0.8, 1], [100, y0 + 2.6], [b - 1.5, y0 + 0.8, 1], [b - 3, y0 + 4.4], [100, y0 + 6], [a + 3, y0 + 4.4]])) +
      (dep > 8 ? tongue(S([[100 - tw, y1 - 2.4], [100, y1 - 6.4], [100 + tw, y1 - 2.4], [100, y1 - 0.6]])) : "") +
      line(S([[a, y0, 1], [100, y0 + 2], [b, y0, 1], [b - 2, y1 - dep * 0.3], [100, y1], [a + 2, y1 - dep * 0.3]]), "thin");
  };

  // C1: dots, a hooked nose, a tiny mouth. Nothing else.
  function faceC1(S, H, o) {
    const e = (cx, cy) => ink(ell(cx, cy, 2.7, 3.2, H));
    let s = o.lids ? line(S([[82, 113], [88, 118.5], [94, 113]], false) + " " + S([[106, 113], [112, 118.5], [118, 113]], false), "thin") : e(86, 112) + e(114, 112);
    s += line(S([[100, 113], [97, 121], [102, 124]], false)) + line(S([[93, 131], [100, 134.5], [107, 131]], false));
    return s;
  }
  // D1: brows, bigger eyes, freckles, expressive mouths
  function faceD1(S, H, o) {
    const e = (cx, cy, r = 3) => ink(ell(cx, cy, r, r * 1.1, H));
    const brow = (a, b) => line(S(a, false) + " " + S(b, false), "thin");
    const fr = [[79, 122], [85, 125.5], [121, 122], [115, 125.5]].map(([x, y]) => fk(ell(x, y, 1.3, 1.1, H))).join("");
    const nose = line(S([[100, 114], [96, 122], [102, 124]], false));
    const X = {
      focus: () => brow([[79, 101], [86, 97], [93, 100]], [[107, 100], [114, 97], [121, 101]]) + e(86, 112) + e(114, 112) + nose + line(S([[91, 131], [100, 137], [109, 131]], false)),
      smile: () => brow([[79, 99], [86, 94], [93, 98]], [[107, 98], [114, 94], [121, 99]]) + e(86, 112) + e(114, 112) + nose + mouthOpen(S, 9, 7),
      wow: () => brow([[79, 96], [86, 91], [93, 95]], [[107, 95], [114, 91], [121, 96]]) + e(86, 112, 3.4) + e(114, 112, 3.4) + nose + ink(ell(100, 132, 4.6, 5.4, H)),
      joy: () => brow([[78, 97], [86, 90], [94, 95]], [[106, 95], [114, 90], [122, 97]]) + line(S([[80, 115], [86, 106], [92, 115]], false) + " " + S([[108, 115], [114, 106], [120, 115]], false), "thin") + nose + mouthOpen(S, 12, 10),
      unsure: () => brow([[79, 104], [86, 96], [93, 98]], [[107, 98], [114, 96], [121, 104]]) + e(86, 113, 2.9) + e(114, 113, 2.9) + nose + line(S([[91, 135], [95, 131], [99, 135], [103, 139], [109, 134]], false))
    };
    return (X[o.expr || "focus"] || X.focus)() + fr;
  }

  function headFront(F, hx, hy, k, o) {
    const H = hm(F, hx, hy, k), S = (pts, cl = true) => spline(pts, H, cl);
    let s = "";
    if (o.hair !== "bob") s += skin(S(EAR_L)) + skin(S(EAR_R));
    s += skin(S(HEAD)) + HAIR[o.hair](S, o) + (o.rich ? faceD1(S, H, o) : faceC1(S, H, o));
    return s;
  }

  /* ---------- bust ---------- */

  // shoulders: spline through anchors; crop = body continues past the canvas (open bottom edge)
  const SHOULDERS = (w, bottom) => [[100 - w, bottom, 1], [100 - w, 204], [100 - w * 0.76, 178], [100 - w * 0.4, 162], [100 - w * 0.12, 157.5], [100 + w * 0.12, 157.5], [100 + w * 0.4, 162], [100 + w * 0.76, 178], [100 + w, 204], [100 + w, bottom, 1]];
  const SCOOP = [[90, 128], [110, 128], [111, 150], [120, 161], [100, 175], [80, 161], [89, 150]];

  function bust(F, o) {
    const w = o.wide ? 77 : 74, bottom = o.crop ? 340 : 237;
    const pts = SHOULDERS(w, bottom), S = (p, cl = true) => spline(p, F, cl);
    let s = fill(S(pts), o.top) + `<path d="${S(pts, false)}" class="key"/>`;     // open contour: no stroke along the cropped bottom
    if (!o.crop) s += line(S([[100 - w, 237], [100 + w, 237]], false), "");
    if (o.rich) {
      s += line(S([[34, 196], [40, 206], [38, 220]], false)) + line(S([[166, 196], [160, 206], [162, 220]], false));
      if (o.collar) s += `${part(S([[84, 160], [99, 177, 1], [78, 186], [67, 172]]), null)}${part(S([[116, 160], [101, 177, 1], [122, 186], [133, 172]]), null)}`;
    }
    s += skin(S(SCOOP)) + headFront(F, 100, 104, o.k || 1, o);
    return s;
  }

  /* ---------- profile walker ---------- */

  const PHEAD = [[104, 34], [120, 38], [128, 50], [130, 59], [139, 68, 1], [131, 72], [132, 78], [128, 85], [120, 92], [107, 92], [93, 86], [85, 72], [84, 54], [92, 40]];
  const PHAIR = {
    sweep: (S) => ink(S([[84, 74, 1], [79, 50], [88, 36], [98, 28], [111, 21], [124, 28], [133, 44], [134, 56, 1], [124, 50], [112, 47], [100, 52], [94, 64], [92, 82, 1]])),
    bun: (S) => ink(S([[78, 34], [84, 24], [96, 24], [101, 34], [94, 43], [82, 42]])) +
      ink(S([[84, 76, 1], [79, 52], [89, 36], [108, 30], [126, 36], [134, 52], [134, 58, 1], [124, 52], [112, 49], [100, 54], [95, 66], [93, 84, 1]])) +
      part(S([[88, 38], [95, 36], [99, 41], [94, 47], [87, 46]]), "cobalt"),
    curls: (S) => ink(S([[82, 62], [80, 46], [88, 36], [100, 32], [104, 24], [118, 28], [124, 34], [134, 40], [132, 52], [128, 58], [114, 50], [100, 54], [96, 66], [92, 76], [82, 76]]))
  };

  function walker(F, o) {
    const P = (p, cl = true) => spline(p, F, cl), L = (c, w, op) => limb(c, w, F, op);
    const out = [];
    const fa = o.frontArm || [[106, 106], [119, 150], [133, 190]], ba = o.backArm || [[98, 106], [90, 148], [78, 184]];
    const fl = [[102, 190], [114, 248], [130, 304]], bl = [[96, 190], [92, 250], [76, 304]];
    const aw = [19, 16, 14], lw = [27, 25, 31];
    const sleeve = (c, t) => { const e = [c[0], [c[0][0] + (c[1][0] - c[0][0]) * t, c[0][1] + (c[1][1] - c[0][1]) * t]]; return part(L(e, [aw[0] + 4, aw[0] + 3], { flatEnd: true, flatStart: true }), o.top); };
    const arm = (c) => skin(L(c, aw)) + (o.rich ? sleeve(c, 0.55) : "") + handAtEnd(F, c);
    const shoeB = [[70, 298], [88, 296], [103, 304], [108, 314], [104, 318, 1], [66, 318, 1], [63, 306]];
    const shoeF = [[114, 298], [132, 293], [148, 298], [157, 309], [154, 318, 1], [112, 318, 1], [108, 308]];
    const leg = (c, shoe) => {
      let s = part(P(shoe), o.shoe) + line(P([[shoe[shoe.length - 2][0] + 2, 311], [shoe[3][0], 311]], false));
      s += part(L(c, lw, { flatEnd: true }), o.pants);
      if (o.rich) s += dash(edge(c, lw, -1, 4, F), o.pants) + line(P([[c[1][0] - 7, c[1][1] - 6], [c[1][0] - 2, c[1][1] - 3]], false));
      return s;
    };

    out.push(arm(ba));
    out.push(leg(bl, shoeB));
    if (o.bag) {
      out.push(part(P([[56, 100], [74, 98], [86, 106], [88, 130], [88, 160], [80, 172], [62, 174], [52, 164], [50, 130], [50, 110]]), o.bag));
      out.push(line(P([[52, 124], [70, 121], [88, 124]], false)));
      if (o.rich) out.push(line(P([[57, 142], [70, 142], [82, 142], [83, 160], [76, 166], [62, 166], [57, 160]], false)));
    }
    out.push(part(P([[96, 92], [112, 94], [122, 108], [124, 138], [122, 170], [119, 190], [104, 197], [86, 193], [80, 176], [80, 140], [80, 108], [86, 95]]), o.top));
    if (o.rich) out.push(line(P([[100, 94], [96, 112], [88, 130], [83, 150]], false)));
    out.push(leg(fl, shoeF));
    out.push(arm(fa));
    out.push(skin(P([[98, 78], [112, 76], [115, 96], [108, 103], [97, 98]])));
    out.push(line(P([[95, 95], [104, 104], [115, 95]], false)));
    out.push(skin(P(PHEAD)));
    out.push(line(P([[98, 62], [93, 67], [99, 73]], false)));
    out.push(PHAIR[o.hair](P));
    out.push(ink(ell(121, 60, 2.6, 3, F)) + line(P([[125, 79], [129, 81], [132, 78]], false)));
    if (o.rich) {
      out.push(line(P([[114, 53], [120, 50], [127, 53]], false)));
      out.push(fk(ell(115, 69, 1.3, 1.1, F)) + fk(ell(121, 71, 1.3, 1.1, F)));
    }
    return out.join("");
  }

  /* ---------- frontal standing figure (full body groups) ---------- */

  function stander(F, o) {
    const P = (p, cl = true) => spline(p, F, cl), L = (c, w, op) => limb(c, w, F, op);
    const out = [];
    const aL = o.armL || [[75, 110], [64, 152], [66, 192]], aR = o.armR || [[125, 110], [136, 152], [134, 192]];
    const aw = [19, 17, 15], lw = [29, 28, 34];
    const torso = [[72, 110], [78, 99], [100, 95], [122, 99], [128, 110], [131, 150], [130, 184], [118, 197], [100, 199], [82, 197], [70, 184], [69, 150]];
    const shoes = { l: [[66, 314], [68, 303], [82, 298], [97, 303], [101, 314], [99, 318, 1], [68, 318, 1]], r: [[99, 314], [101, 303], [115, 298], [130, 303], [134, 314], [132, 318, 1], [101, 318, 1]] };
    const legs = { l: [[88, 192], [87, 250], [84, 306]], r: [[112, 192], [113, 250], [116, 306]] };
    ["l", "r"].forEach((k, i) => {
      out.push(part(P(shoes[k]), o.shoe));
      out.push(part(L(legs[k], lw, { flatEnd: true }), o.pants));
      if (o.rich) {
        out.push(dash(edge(legs[k], lw, i === 0 ? 1 : -1, 4, F), o.pants));
        out.push(dash(P(i === 0 ? [[75, 199], [83, 211], [95, 208]] : [[125, 199], [117, 211], [105, 208]], false), o.pants));
      }
    });
    if (o.stripes) {
      const id = "cp" + (++CLIP), d = P(torso);
      out.push(`<clipPath id="${id}"><path d="${d}"/></clipPath>` + fill(d, null));
      let rows = ""; for (let y = 108; y < 200; y += 14) rows += `M${R(F.x(60))} ${R(F.y(y))} H${R(F.x(140))} `;
      out.push(`<g clip-path="url(#${id})"><path d="${rows}" class="stripe" stroke-width="${R(6.5 * F.s)}"/></g><path d="${d}" class="key"/>`);
    } else out.push(part(P(torso), o.top));
    out.push(line(P([[70, 184], [100, 188], [130, 184]], false)));
    const sleeve = (c) => part(limb([c[0], [c[0][0] + (c[1][0] - c[0][0]) * 0.55, c[0][1] + (c[1][1] - c[0][1]) * 0.55]], [aw[0] + 4, aw[0] + 3], F, { flatEnd: true, flatStart: true }), o.stripes ? null : o.top);
    const arm = (c, wave) => skin(L(c, aw)) + (o.rich ? sleeve(c) : "") + (wave ? openHand(F, wave[0], wave[1], 12, 0.7) : handAtEnd(F, c));
    out.push(arm(aL), arm(aR, o.wave));
    out.push(skin(P([[92, 84], [108, 84], [110, 100], [90, 100]])));
    out.push(skin(P([[92, 90], [108, 90], [109, 99], [118, 103], [100, 116], [82, 103], [91, 99]])));
    if (o.collar) out.push(part(P([[88, 96], [99, 114, 1], [82, 110], [78, 100]]), null) + part(P([[112, 96], [101, 114, 1], [118, 110], [122, 100]]), null));
    out.push(headFront(F, 100, 60, 0.8, o));
    return out.join("");
  }

  /* ---------- assemble ---------- */

  const fams = { c1: { rich: false }, d1: { rich: true } };
  const defs = {};
  const rule = `<line x1="0" y1="236" x2="200" y2="236" class="rule"/>`;

  for (const [fam, base] of Object.entries(fams)) {
    const rich = base.rich, def = (id, body) => { defs[`${fam}-${id}`] = body; };
    const B = (o) => bust(ID, { rich, ...o });
    if (!rich) {
      def("bust-uczen", B({ top: "cobalt", hair: "sweep" }) + rule);
      def("bust-rodzic", B({ top: "tint", hair: "bun", lids: true, wide: true }) + rule);
      def("bust-uczennica", B({ top: "cobalt", hair: "bob" }) + rule);
    } else {
      // raised hand: arm first, torso covers its root
      const arm = [[150, 208], [178, 176], [178, 132]], aw = [34, 28, 24];
      def("bust-zglasza-sie", skin(limb(arm, aw, ID)) +
        part(limb([arm[0], [arm[0][0] + (arm[1][0] - arm[0][0]) * 0.85, arm[0][1] + (arm[1][1] - arm[0][1]) * 0.85]], [38, 33], ID, { flatEnd: true, flatStart: true }), "cobalt") +
        B({ top: "cobalt", hair: "sweep", expr: "smile" }) + openHand(ID, 180, 110, 6, 1.25) + rule);
      const ph = rrect(93, 161, 125, 229, 7, ID);
      def("bust-telefon", B({ top: "tint", hair: "bun", expr: "focus", wide: true, collar: true }) +
        skin(limb([[160, 252], [142, 236], [120, 230]], [34, 29, 25], ID)) + part(ph, "cobalt") + line(rrect(98, 169, 120, 215, 3, ID)) +
        `<path d="${spline([[101, 207], [107, 199], [112, 203], [117, 184]], ID, false)}" class="hl"/>` +
        skin(spline([[96, 232, 1], [96, 222], [104, 217], [112, 220], [120, 228], [120, 238, 1]], ID, true)) +
        skin(spline([[100, 224], [96, 210], [97, 198], [102, 197], [104, 210], [105, 222]], ID, true)) +
        [[188, 12], [199, 12], [210, 12], [221, 11]].map(([y, w]) => skin(spline([[121, y - 3.6], [128, y - 4.2], [135, y - 2.6], [136, y + 1], [130, y + 4], [121, y + 3.6]], ID, true))).join("") +
        line(spline([[130, 170], [140, 162]], ID, false)) + line(spline([[133, 181], [145, 180]], ID, false)) + line(spline([[127, 160], [130, 149]], ID, false)) + rule);
      ["focus:skupienie", "wow:zdziwienie", "joy:radosc", "unsure:niepewnosc"].forEach((e, i) => {
        const [expr] = e.split(":"), cfg = [{ top: "cobalt", hair: "sweep" }, { top: "tint", hair: "bun", wide: true }, { top: "cobalt", hair: "bob" }, { top: "tint", hair: "curls" }][i];
        def("mimika-" + e.split(":")[1], B({ ...cfg, expr }));
      });
    }
    def("uczen-idzie", walker(frame(100, 318, 1), { rich, top: "cobalt", pants: "tint", shoe: "cobalt", bag: "tint", hair: "sweep" }));
    {
      const Fs = frame(100, 318, 1);
      const sk = { rich };
      def("grupa-popiersia", (() => {
        const mk = (ox, headY, s, o) => bust(frame(ox, headY + 214 * s, s), { ...sk, crop: true, ...o });
        return mk(128, 98, 0.95, { top: "tint", hair: "bun", wide: true, lids: true, expr: "smile", collar: rich }) +
          mk(350, 100, 0.92, { top: "tint", hair: "curls", expr: "joy" }) +
          mk(236, 142, 1.04, { top: "cobalt", hair: "sweep", expr: rich ? "wow" : "x" }) +
          mk(392, 150, 1.0, { top: "cobalt", hair: "bob", expr: rich ? "joy" : "x" });
      })());
    }
    {
      const Fp = frame(100, 318, 1.1), Fs = frame(214, 318, 0.97), Ff = frame(318, 318, 0.84);
      const friend = stander(Ff, { rich, top: "tint", stripes: rich, pants: "cobalt", shoe: "tint", hair: "curls", expr: "joy", armR: [[125, 110], [150, 86], [157, 58]], wave: [160, 46] });
      const student = stander(Fs, { rich, top: "cobalt", pants: "tint", shoe: "cobalt", hair: "sweep", expr: "focus" });
      const parent = stander(Fp, { rich, top: "tint", pants: "cobalt", shoe: "tint", collar: rich, hair: "bun", lids: true, expr: "smile", armR: [[125, 110], [154, 160], [171, 123.5]] });
      def("grupa-pelna", friend + student + parent);
    }
  }

  if (typeof module !== "undefined") module.exports = { defs };
  if (typeof window !== "undefined") window.ORGANIC = { defs };
})();
