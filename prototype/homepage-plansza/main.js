import {
  startFocusAutoplay
} from "./map-focus-autoplay.js";

(() => {
  "use strict";

  const SVG = "http://www.w3.org/2000/svg";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const el = (name, attrs = {}, parent) => {
    const node = document.createElementNS(SVG, name);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
    if (parent) parent.appendChild(node);
    return node;
  };

  /* ---------- Tick scales (result ring, final circle) ---------- */

  function drawTicks(group, { cx, cy, r, count, minor, major, majorEvery }) {
    for (let i = 0; i < count; i++) {
      const isMajor = i % majorEvery === 0;
      const a = (i / count) * Math.PI * 2 - Math.PI / 2;
      const len = isMajor ? major : minor;
      el("line", {
        x1: cx + Math.cos(a) * r, y1: cy + Math.sin(a) * r,
        x2: cx + Math.cos(a) * (r + len), y2: cy + Math.sin(a) * (r + len),
        class: isMajor ? "major" : ""
      }, group);
    }
  }

  /* ---------- 01 · Task demo ---------- */

  function initTask() {
    const form = document.getElementById("task");
    if (!form) return;
    const aside = form.closest(".task");
    const check = document.getElementById("task-check");
    const hintBtn = document.getElementById("task-hint");
    const hintCount = document.getElementById("hint-count");
    const hintLabel = document.getElementById("hint-label");
    const hints = [...document.querySelectorAll("#hints li")];
    const explain = document.getElementById("explain");
    const title = document.getElementById("explain-title");
    const text = document.getElementById("explain-text");
    const reset = document.getElementById("task-reset");
    const options = [...form.querySelectorAll(".opt")];
    const msg = document.getElementById("task-msg");

    const CORRECT = "B";
    const feedback = {
      A: ["Dlaczego nie A?", "Różnica została podzielona przez nową cenę. Podwyżkę liczymy względem ceny sprzed zmiany: 200 zł z 800 zł to 25%."],
      B: ["Dobrze — 25%", "Cena wzrosła o 200 zł. Podwyżkę liczymy względem ceny sprzed zmiany: 200 zł z 800 zł to 25%."],
      C: ["Dlaczego nie C?", "80% to stosunek ceny sprzed zmiany do nowej ceny (800 zł : 1000 zł), a nie wzrost. Cena wzrosła o 200 zł, a 200 zł z 800 zł to 25%."],
      D: ["Dlaczego nie D?", "200 to wzrost w złotych, a nie w procentach. Podwyżkę liczymy względem ceny sprzed zmiany: 200 zł z 800 zł to 25%."]
    };

    hints.forEach((li, i) => li.setAttribute("data-n", `Podpowiedź ${i + 1}`));
    let shown = 0;

    // Like the rest of the prototype, this ignores prefers-reduced-motion while motion is
    // being reviewed. Before launch set taskReduce from the media query (LAUNCH-CHECKLIST.md).
    const taskReduce = false;

    form.addEventListener("change", () => {
      aside.classList.add("is-touched");
      aside.classList.remove("is-nudge", "is-sweep");
      msg.textContent = "";
    });

    // A→D sweep: on first view and when "Sprawdź" is pressed with nothing picked.
    let swept = false;
    function sweep() {
      if (taskReduce) return;
      aside.classList.remove("is-sweep");
      void aside.offsetWidth; // restart the animation if it is already set
      aside.classList.add("is-sweep");
      clearTimeout(sweep.t);
      sweep.t = setTimeout(() => aside.classList.remove("is-sweep"), 2700); // last option: 1.35s delay + 1.2s
    }
    // One sequence the first time all four options are on screen: the bubble
    // pops in and bobs, then the options light up A→D once. Without
    // IntersectionObserver or with reduced motion the bubble is simply visible.
    if ("IntersectionObserver" in window && !taskReduce) {
      aside.classList.add("js-nudge"); // bubble hidden until the sequence starts
      const target = options[options.length - 1];
      // Desktop: card already in first viewport — wait for parent to settle.
      // Narrow: user just scrolled to the options — shorter delay.
      const settleMs = window.matchMedia("(max-width: 1099px)").matches ? 400 : 1500;
      const io = new IntersectionObserver((entries) => {
        if (swept || !entries.some((e) => e.intersectionRatio >= 0.9)) return;
        swept = true;
        io.disconnect();
        // Motion ends ~3.5 s after it starts (WCAG 2.2.2: under 5 s).
        setTimeout(() => {
          if (aside.classList.contains("is-touched")) return;
          aside.classList.add("is-nudge");
          setTimeout(() => {
            if (!aside.classList.contains("is-touched")) sweep();
          }, 350);
        }, settleMs);
      }, { threshold: 0.9 });
      io.observe(target);
    }

    hintBtn.addEventListener("click", () => {
      // Opening a hint is also "touching" the task: the nudge bubble has done its job.
      aside.classList.add("is-touched");
      aside.classList.remove("is-nudge", "is-sweep");
      if (shown >= hints.length) return;
      hints[shown].hidden = false;
      shown++;
      if (shown >= hints.length) {
        hintBtn.disabled = true;
        hintLabel.textContent = "Wszystkie podpowiedzi pokazane";
        hintCount.textContent = "";
      } else {
        hintCount.textContent = `(${shown + 1} z 3)`;
      }
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const picked = form.querySelector("input:checked");
      if (!picked) {
        msg.textContent = "Najpierw wybierz odpowiedź.";
        sweep();
        return;
      }
      const v = picked.value;
      aside.classList.add("is-done");
      options.forEach((opt) => {
        const key = opt.dataset.key;
        const flag = opt.querySelector(".opt__flag");
        opt.querySelector("input").disabled = true;
        if (key === CORRECT) { opt.classList.add("is-right"); flag.textContent = "poprawna"; }
        if (key === v && v !== CORRECT) { opt.classList.add("is-wrong"); flag.textContent = "wybrana"; }
      });
      [title.textContent, text.textContent] = feedback[v];
      explain.hidden = false;
      check.disabled = true;
      hintBtn.disabled = true;
      explain.focus({ preventScroll: true });
      // The explanation (and its diagnosis link) can end below the fold: bring all of it into view.
      const box = explain.getBoundingClientRect();
      if (box.bottom > window.innerHeight) {
        explain.scrollIntoView({ block: "nearest", behavior: reduceMotion ? "auto" : "smooth" });
      }
    });

    reset.addEventListener("click", () => {
      aside.classList.remove("is-done");
      options.forEach((opt) => {
        opt.classList.remove("is-right", "is-wrong");
        opt.querySelector(".opt__flag").textContent = "";
        const input = opt.querySelector("input");
        input.disabled = false;
        input.checked = false;
      });
      hints.forEach((li) => (li.hidden = true));
      shown = 0;
      hintLabel.textContent = "Pokaż podpowiedź";
      hintCount.textContent = "(1 z 3)";
      hintBtn.disabled = false;
      check.disabled = false;
      msg.textContent = "";
      explain.hidden = true;
      options[0].querySelector("input").focus();
    });
  }

  /* ---------- 02 · Readiness ring + area bars (replay on each enter) ---------- */

  function cubicBezierEase(x1, y1, x2, y2) {
    const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
    const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
    const sampleX = (t) => ((ax * t + bx) * t + cx) * t;
    const sampleY = (t) => ((ay * t + by) * t + cy) * t;
    const sampleDX = (t) => (3 * ax * t + 2 * bx) * t + cx;
    return (x) => {
      let t = x;
      for (let i = 0; i < 6; i++) {
        const xEst = sampleX(t) - x;
        const dx = sampleDX(t);
        if (Math.abs(xEst) < 1e-5 || Math.abs(dx) < 1e-5) break;
        t -= xEst / dx;
      }
      return sampleY(t);
    };
  }

  /** Replay `onEnter` every time `el` enters the viewport; `onLeave` when it exits. */
  function observeViewportReplay(el, { onEnter, onLeave, threshold = 0.2, rootMargin = "0px" } = {}) {
    let visible = false;
    const setVisible = (next) => {
      if (next === visible) return;
      visible = next;
      if (visible) onEnter();
      else onLeave();
    };

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        const en = entries.find((e) => e.target === el) || entries[0];
        if (!en) return;
        setVisible(en.isIntersecting);
      }, { threshold, rootMargin });
      io.observe(el);
    }

    // Initial state (covers load already in view / no IO).
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight || 0;
    if (vh > 0 && rect.top < vh && rect.bottom > 0) setVisible(true);
  }

  function initRing() {
    const result = document.querySelector("figure.result");
    const ring = result && result.querySelector(".ring");
    if (!result || !ring) return;

    const value = Number(ring.dataset.value) || 0;
    const duration = 1100;
    const barStaggerMs = 100;
    const ease = cubicBezierEase(0.3, 0.7, 0.2, 1);

    drawTicks(ring.querySelector(".ring__ticks"), {
      cx: 160, cy: 160, r: 142, count: 50, minor: 5, major: 12, majorEvery: 5
    });

    const areaRows = [...result.querySelectorAll(".result__areas .areas li")].map((li) => ({
      li,
      target: Number(li.style.getPropertyValue("--v")) || 0
    }));

    const setProgress = (ringT, barTFor) => {
      ring.style.setProperty("--ring-shown", String(Math.round(value * ringT)));
      areaRows.forEach(({ li, target }, i) => {
        const t = barTFor(i);
        li.style.setProperty("--shown", String(Math.round(target * t)));
      });
    };

    let runId = 0;
    let raf = 0;

    const reset = () => {
      runId += 1;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      result.classList.remove("is-drawn");
      setProgress(0, () => 0);
    };

    const play = () => {
      const id = ++runId;
      result.classList.add("is-drawn");
      const t0 = performance.now();
      const tick = (now) => {
        if (id !== runId) return;
        const elapsed = now - t0;
        const ringT = ease(Math.min(1, elapsed / duration));
        setProgress(ringT, (i) => {
          const local = Math.min(1, Math.max(0, (elapsed - i * barStaggerMs) / duration));
          return ease(local);
        });
        if (elapsed < duration + areaRows.length * barStaggerMs) {
          raf = requestAnimationFrame(tick);
        } else {
          setProgress(1, () => 1);
        }
      };
      raf = requestAnimationFrame(tick);
    };

    // Play once: replaying on every entry showed bars (and, before, values) back at zero.
    reset();
    const once = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      once.disconnect();
      play();
    }, { threshold: 0.25 });
    once.observe(result);
  }

  /* ---------- 03 · Skills map (illustrative data) ---------- */

  const STATE_LABEL = { good: "Dobrze poszło", mid: "Warto utrwalić", rep: "Warto powtórzyć" };
  const NODES = [
    { name: "Liczby i działania", state: "good" },
    { name: "Ułamki", state: "mid" },
    { name: "Procenty", state: "rep" },
    { name: "Potęgi i pierwiastki", state: "mid" },
    { name: "Wyrażenia algebraiczne", state: "good" },
    { name: "Równania", state: "mid" },
    { name: "Geometria płaska", state: "good" },
    { name: "Twierdzenie Pitagorasa", state: "rep" },
    { name: "Bryły", state: "rep" }
  ];
  // [foundation, builds-on-it]
  const EDGES = [[0, 1], [1, 2], [0, 3], [0, 4], [4, 5], [1, 5], [3, 7], [6, 7], [7, 8], [6, 8]];
  const RETURN = [2, 1]; // difficulty in Procenty → back to Ułamki → forward again

  let mapCleanup = null;

  function buildMap(container, vertical) {
    if (mapCleanup) {
      mapCleanup();
      mapCleanup = null;
    }
    container.textContent = "";
    const n = NODES.length;
    let W, H, pos, edgePath, returnPath, loopPath;

    if (!vertical) {
      W = 1440; H = 470;
      const y = 300, x0 = 110, step = (W - 2 * x0) / (n - 1);
      pos = NODES.map((_, i) => [x0 + i * step, y]);
      edgePath = (a, b) => {
        const [xa] = pos[a], [xb] = pos[b];
        const rx = (xb - xa) / 2, ry = Math.min(rx * 0.82, 268);
        return `M${xa} ${y} A${rx} ${ry} 0 0 1 ${xb} ${y}`;
      };
      const [xf, xt] = [pos[RETURN[0]][0], pos[RETURN[1]][0]];
      const rr = (xf - xt) / 2, inset = 20;
      returnPath = `M${xf - inset} ${y - 6} A${rr - inset} ${rr * 0.42} 0 0 0 ${xt + inset} ${y - 6}`;
      loopPath = `M${xf} ${y} A${rr} ${rr * 0.46} 0 0 0 ${xt} ${y} A${rr} ${rr * 0.82} 0 0 1 ${xf} ${y}`;
    } else {
      W = 360; const top = 70, step = 82, x = 140;
      H = top + (n - 1) * step + 80;
      pos = NODES.map((_, i) => [x, top + i * step]);
      edgePath = (a, b) => {
        const ya = pos[a][1], yb = pos[b][1];
        const ry = (yb - ya) / 2, rx = Math.min(ry * 0.62, 118);
        return `M${x} ${ya} A${rx} ${ry} 0 0 0 ${x} ${yb}`;
      };
      const [yf, yt] = [pos[RETURN[0]][1], pos[RETURN[1]][1]];
      const rr = (yf - yt) / 2, inset = 18;
      returnPath = `M${x - 6} ${yf - inset} A${rr * 0.34} ${rr - inset} 0 0 1 ${x - 6} ${yt + inset}`;
      loopPath = `M${x} ${yf} A${rr * 0.36} ${rr} 0 0 1 ${x} ${yt} A${Math.min(rr * 0.62, 118)} ${rr} 0 0 0 ${x} ${yf}`;
    }

    const svg = el("svg", {
      viewBox: `0 0 ${W} ${H}`, role: "group",
      "aria-label": "Przykładowa mapa umiejętności: od podstaw do bardziej złożonych zagadnień"
    }, container);

    const defs = el("defs", {}, svg);
    const marker = el("marker", { id: "sm-head", viewBox: "0 0 10 10", refX: "5", refY: "5", markerWidth: "7", markerHeight: "7", orient: "auto-start-reverse" }, defs);
    el("path", { d: "M1 1 L5 5 L1 9", class: "sm-arrow" }, marker);

    // axis: foundations → more complex topics
    if (!vertical) {
      const ay = H - 22;
      el("path", { d: `M${pos[0][0]} ${ay} H${pos[n - 1][0]}`, class: "sm-axis-line", "marker-end": "url(#sm-axis-head)" }, svg);
      el("text", { x: pos[0][0], y: ay - 10, class: "sm-axis" }, svg).textContent = "Podstawy";
      el("text", { x: pos[n - 1][0], y: ay - 10, class: "sm-axis", "text-anchor": "end" }, svg).textContent = "Bardziej złożone zagadnienia";
    } else {
      el("text", { x: pos[0][0] - 12, y: 30, class: "sm-axis" }, svg).textContent = "Podstawy";
      el("text", { x: pos[0][0] - 12, y: H - 18, class: "sm-axis" }, svg).textContent = "Bardziej złożone zagadnienia";
    }
    const ah = el("marker", { id: "sm-axis-head", viewBox: "0 0 10 10", refX: "9", refY: "5", markerWidth: "8", markerHeight: "8", orient: "auto" }, defs);
    el("path", { d: "M2 1 L9 5 L2 9", class: "sm-axis-line" }, ah);

    // baseline through all nodes
    const [fx, fy] = pos[0], [lx, ly] = pos[n - 1];
    el("line", { x1: fx, y1: fy, x2: lx, y2: ly, class: "sm-base" }, svg);

    const edgeEls = EDGES.map(([a, b]) => {
      const p = el("path", { d: edgePath(a, b), class: "sm-edge" }, svg);
      p.dataset.a = a; p.dataset.b = b;
      return p;
    });

    const returnEl = el("path", { d: returnPath, class: "sm-return", "marker-end": "url(#sm-head)" }, svg);

    if (!reduceMotion) {
      const runner = el("circle", { r: vertical ? 4.5 : 5.5, class: "sm-runner" }, svg);
      const anim = el("animateMotion", { dur: "7s", repeatCount: "indefinite", path: loopPath, keyPoints: "0;0;1;1", keyTimes: "0;0.12;0.88;1", calcMode: "linear" }, runner);
      anim.setAttribute("rotate", "0");
    }

    const nodeEls = [];
    const labelEls = [];

    const clearFocus = () => {
      svg.classList.remove("has-focus");
      nodeEls.forEach((g) => g.classList.remove("is-on"));
      labelEls.forEach((lab) => lab.classList.remove("is-on"));
      edgeEls.forEach((p) => p.classList.remove("is-on"));
      returnEl.classList.remove("is-on");
    };

    const setFocus = (i) => {
      clearFocus();
      svg.classList.add("has-focus");
      nodeEls[i].classList.add("is-on");
      labelEls[i].classList.add("is-on");
      edgeEls.forEach((p) => p.classList.toggle("is-on", +p.dataset.a === i || +p.dataset.b === i));
    };

    const setReturnBeat = () => {
      clearFocus();
      svg.classList.add("has-focus");
      const [from, to] = RETURN;
      nodeEls[from].classList.add("is-on");
      nodeEls[to].classList.add("is-on");
      labelEls[from].classList.add("is-on");
      labelEls[to].classList.add("is-on");
      edgeEls.forEach((p) => {
        const a = +p.dataset.a, b = +p.dataset.b;
        p.classList.toggle("is-on", (a === from && b === to) || (a === to && b === from));
      });
      returnEl.classList.add("is-on");
    };

    let pauseUser = () => {};
    let resumeUser = () => {};

    NODES.forEach((node, i) => {
      const [x, y] = pos[i];
      const g = el("g", {
        class: "sm-node", tabindex: "0", role: "img",
        "data-state": node.state, transform: `translate(${x} ${y})`,
        "aria-label": `${node.name} — ${STATE_LABEL[node.state]}`
      }, svg);
      el("circle", { r: 26, class: "hit" }, g);
      el("circle", { r: 19, class: "halo" }, g);
      el("circle", { r: 12, class: "disc" }, g);
      if (node.state === "mid") el("path", { d: "M-10.75 0 A10.75 10.75 0 0 0 10.75 0 Z", class: "half" }, g);

      let label;
      if (!vertical) {
        label = el("text", { x, y: y + 46, "text-anchor": "middle", class: "sm-label" }, svg);
        const words = node.name.split(" ");
        const lines = node.name.length > 12 && words.length > 1
          ? [words.slice(0, Math.ceil(words.length / 2)).join(" "), words.slice(Math.ceil(words.length / 2)).join(" ")]
          : [node.name];
        lines.forEach((line, li) => {
          el("tspan", { x, dy: li === 0 ? 0 : 21 }, label).textContent = line;
        });
      } else {
        label = el("text", { x: x + 28, y: y + 5, class: "sm-label" }, svg);
        label.textContent = node.name;
      }
      label.setAttribute("aria-hidden", "true");
      nodeEls.push(g);
      labelEls.push(label);

      g.addEventListener("mouseenter", () => { pauseUser(); setFocus(i); });
      g.addEventListener("mouseleave", () => { clearFocus(); resumeUser(); });
      g.addEventListener("focus", () => { pauseUser(); setFocus(i); });
      g.addEventListener("blur", () => { clearFocus(); resumeUser(); });
    });

    // Focus story autoplay runs even under prefers-reduced-motion: it is a discrete
    // highlight tour (not continuous motion). Only the runner ball respects reduceMotion.
    const autoplay = startFocusAutoplay({
      container,
      applyStep: (step) => {
        if (step.type === "return") setReturnBeat();
        else setFocus(step.i);
      },
      clearFocus,
      onPauseResume: (pause, resume) => {
        pauseUser = pause;
        resumeUser = resume;
      }
    });
    mapCleanup = () => autoplay.stop();
  }

  function initMap() {
    const container = document.getElementById("skill-map");
    if (!container) return;

    const list = document.getElementById("skill-map-list");
    NODES.forEach((node, i) => {
      const next = EDGES.filter(([a]) => a === i).map(([, b]) => NODES[b].name);
      const li = document.createElement("li");
      li.textContent = `${node.name} — ${STATE_LABEL[node.state]}.` + (next.length ? ` Prowadzi do: ${next.join(", ")}.` : "");
      list.appendChild(li);
    });

    const mq = window.matchMedia("(max-width: 1099px)");
    const render = () => buildMap(container, mq.matches);
    render();
    mq.addEventListener("change", render);
  }

  /* ---------- 08 · Final circle (replay on each enter) ---------- */
  // Tweak these to experiment with the final CTA dial animation.
  const FINAL = {
    targetPercent: 88,       // arc / number end value (0–100)
    drawMs: 3200,            // 0 → target draw duration
    bounceMs: 750,           // tip bounce at 0%
    startDelayMs: 1000,      // pause at 0% after bounce, before draw
    tickGrowMs: 280,         // tick line grow-in when tip reaches it
    tickCount: 50,
    tickRadius: 262,
    tickMinorLen: 7,
    tickMajorLen: 18,
    tickMajorEvery: 5,
    ringCx: 300,
    ringCy: 300,
    ringR: 250,
    ease: [0.3, 0.7, 0.2, 1]
  };

  function initFinal() {
    const section = document.querySelector(".final");
    const svg = document.querySelector(".final__circle");
    const arc = svg && svg.querySelector(".final__arc");
    const tip = svg && svg.querySelector(".final__tip");
    const valueLabel = svg && svg.querySelector(".final__value");
    if (!section || !svg || !arc || !tip || !valueLabel) return;

    const {
      targetPercent,
      drawMs,
      bounceMs,
      startDelayMs,
      tickGrowMs,
      tickCount,
      tickRadius,
      tickMinorLen,
      tickMajorLen,
      tickMajorEvery,
      ringCx: CX,
      ringCy: CY,
      ringR: R,
      ease: easePts
    } = FINAL;

    const ease = cubicBezierEase(...easePts);
    svg.style.setProperty("--final-bounce-ms", `${bounceMs}ms`);
    svg.style.setProperty("--final-tick-grow-ms", `${tickGrowMs}ms`);

    const tickGroup = svg.querySelector(".final__ticks");
    if (!tickGroup) return;

    // Same clock positions as drawTicks (i=0 at 12 o'clock, clockwise).
    for (let i = 0; i < tickCount; i++) {
      const isMajor = i % tickMajorEvery === 0;
      const a = (i / tickCount) * Math.PI * 2 - Math.PI / 2;
      const len = isMajor ? tickMajorLen : tickMinorLen;
      const line = el("line", {
        x1: CX + Math.cos(a) * tickRadius,
        y1: CY + Math.sin(a) * tickRadius,
        x2: CX + Math.cos(a) * (tickRadius + len),
        y2: CY + Math.sin(a) * (tickRadius + len),
        "data-i": String(i),
        class: isMajor ? "major" : ""
      }, tickGroup);
      line.style.setProperty("--tick-len", String(len));
    }
    const tickLines = [...tickGroup.querySelectorAll("line")];

    // pathLength=100: dashoffset 100 = hidden; 100-target = target% shown.
    arc.style.strokeDasharray = "100";
    arc.style.strokeDashoffset = "100";

    let runId = 0;
    let raf = 0;
    let timers = [];
    let lastLit = -1;

    const clearTimers = () => {
      for (const { id, resolve } of timers) {
        clearTimeout(id);
        resolve();
      }
      timers = [];
    };

    const wait = (ms) =>
      new Promise((resolve) => {
        const id = setTimeout(resolve, ms);
        timers.push({ id, resolve });
      });

    const setProgress = (t) => {
      const shown = targetPercent * Math.max(0, Math.min(1, t));
      const n = Math.round(shown);
      arc.style.strokeDashoffset = String(100 - shown);
      const a = -Math.PI / 2 + (shown / 100) * Math.PI * 2;
      tip.setAttribute(
        "transform",
        `translate(${CX + Math.cos(a) * R} ${CY + Math.sin(a) * R})`
      );
      valueLabel.textContent = String(n);

      // Light tick i when shown + 0.001 >= (i / tickCount) * 100.
      const litThrough = Math.min(
        tickCount - 1,
        Math.floor(((shown + 0.001) / 100) * tickCount)
      );
      if (litThrough > lastLit) {
        for (let i = lastLit + 1; i <= litThrough; i++) {
          tickLines[i].classList.add("is-on");
        }
      } else if (litThrough < lastLit) {
        for (let i = litThrough + 1; i <= lastLit; i++) {
          tickLines[i].classList.remove("is-on");
        }
      }
      lastLit = litThrough;
    };

    const reset = () => {
      runId += 1;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      clearTimers();
      tip.classList.remove("is-bounce");
      section.classList.remove("is-complete");
      setProgress(0);
    };

    const playBounce = (id) =>
      new Promise((resolve) => {
        if (id !== runId) return resolve();
        tip.classList.remove("is-bounce");
        void tip.getBoundingClientRect();
        tip.classList.add("is-bounce");
        const timerId = setTimeout(() => {
          if (id === runId) tip.classList.remove("is-bounce");
          resolve();
        }, bounceMs);
        timers.push({ id: timerId, resolve });
      });

    const play = async () => {
      const id = ++runId;
      section.classList.remove("is-complete");
      setProgress(0);
      await playBounce(id);
      if (id !== runId) return;
      await wait(startDelayMs);
      if (id !== runId) return;
      await new Promise((resolve) => {
        const t0 = performance.now();
        const tick = (now) => {
          if (id !== runId) return resolve();
          const t = ease(Math.min(1, (now - t0) / drawMs));
          setProgress(t);
          if (t < 1) {
            raf = requestAnimationFrame(tick);
            return;
          }
          setProgress(1);
          resolve();
        };
        raf = requestAnimationFrame(tick);
      });
      if (id !== runId) return;
      section.classList.add("is-complete");
    };

    observeViewportReplay(section, {
      threshold: 0.15,
      rootMargin: "40px 0px",
      onEnter: play,
      onLeave: reset
    });
  }

  /* ---------- Phone dock: the diagnosis CTA stays one tap away (from plansza-2) ----------
     Shown once the hero button has scrolled away; hidden while another diagnosis
     CTA or the footer is on screen. Without IntersectionObserver it stays hidden. */
  /* Section menu below 1280px: close after a jump, on Escape and on a click outside. */
  function initTopMenu() {
    const menu = document.querySelector(".top__menu");
    if (!menu) return;
    const close = () => { menu.open = false; };
    menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menu.open) { close(); menu.querySelector("summary").focus(); }
    });
    document.addEventListener("click", (e) => { if (menu.open && !menu.contains(e.target)) close(); });
  }

  function initDock() {
    const dock = document.getElementById("dock");
    if (!dock || !("IntersectionObserver" in window)) return;
    const link = dock.querySelector("a");
    const heroBtn = document.querySelector("[data-hero-cta]");
    const blockers = [
      ...document.querySelectorAll("main [data-cta]"),
      document.querySelector("footer")
    ].filter(Boolean);
    const visible = new Set();
    const update = () => {
      const pastHero = heroBtn ? heroBtn.getBoundingClientRect().bottom < 0 : true;
      const on = pastHero && visible.size === 0;
      dock.classList.toggle("is-on", on);
      dock.setAttribute("aria-hidden", String(!on));
      link.tabIndex = on ? 0 : -1;
    };
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      update();
    });
    blockers.forEach((b) => io.observe(b));
    update();
  }

  initTask();
  initRing();
  initMap();
  initFinal();
  initDock();
  initTopMenu();
})();
