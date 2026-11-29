/** Annotated causal vignette map — experiment only. */

const STATE_LABEL = {
  good: "Dobrze poszło",
  mid: "Warto utrwalić",
  rep: "Warto powtórzyć"
};

const NODES = [
  { name: "Liczby i działania", state: "good", role: null },
  { name: "Ułamki", state: "mid", role: "ulamki" },
  { name: "Procenty", state: "rep", role: "procenty" },
  { name: "Potęgi i pierwiastki", state: "mid", role: null },
  { name: "Wyrażenia algebraiczne", state: "good", role: null },
  { name: "Równania", state: "mid", role: null },
  { name: "Geometria płaska", state: "good", role: null },
  { name: "Twierdzenie Pitagorasa", state: "rep", role: null },
  { name: "Bryły", state: "rep", role: null }
];

// [foundation, builds-on-it]
const EDGES = [
  [0, 1], [1, 2], [0, 3], [0, 4], [4, 5], [1, 5], [3, 7], [6, 7], [7, 8], [6, 8]
];
const RETURN = [2, 1]; // Procenty → Ułamki
const STORY_NODES = new Set([1, 2]);
const FORWARD_EDGE = [1, 2]; // after foundation, build forward again

function el(tag, attrs = {}, parent) {
  const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    node.setAttribute(k, String(v));
  }
  if (parent) parent.appendChild(node);
  return node;
}

function buildMap(container, vertical) {
  container.textContent = "";
  const n = NODES.length;
  let W, H, pos, edgePath, returnPath, loopPath;

  if (!vertical) {
    W = 1440;
    H = 520;
    const y = 320;
    const x0 = 110;
    const step = (W - 2 * x0) / (n - 1);
    pos = NODES.map((_, i) => [x0 + i * step, y]);
    edgePath = (a, b) => {
      const [xa] = pos[a];
      const [xb] = pos[b];
      const rx = (xb - xa) / 2;
      const ry = Math.min(rx * 0.82, 268);
      return `M${xa} ${y} A${rx} ${ry} 0 0 1 ${xb} ${y}`;
    };
    const [xf, xt] = [pos[RETURN[0]][0], pos[RETURN[1]][0]];
    const rr = (xf - xt) / 2;
    const inset = 20;
    returnPath = `M${xf - inset} ${y - 6} A${rr - inset} ${rr * 0.42} 0 0 0 ${xt + inset} ${y - 6}`;
    loopPath = `M${xf} ${y} A${rr} ${rr * 0.46} 0 0 0 ${xt} ${y} A${rr} ${rr * 0.82} 0 0 1 ${xf} ${y}`;
  } else {
    W = 360;
    const top = 70;
    const step = 82;
    const x = 140;
    H = top + (n - 1) * step + 80;
    pos = NODES.map((_, i) => [x, top + i * step]);
    edgePath = (a, b) => {
      const ya = pos[a][1];
      const yb = pos[b][1];
      const ry = (yb - ya) / 2;
      const rx = Math.min(ry * 0.62, 118);
      return `M${x} ${ya} A${rx} ${ry} 0 0 0 ${x} ${yb}`;
    };
    const [yf, yt] = [pos[RETURN[0]][1], pos[RETURN[1]][1]];
    const rr = (yf - yt) / 2;
    const inset = 18;
    returnPath = `M${x - 6} ${yf - inset} A${rr * 0.34} ${rr - inset} 0 0 1 ${x - 6} ${yt + inset}`;
    loopPath = `M${x} ${yf} A${rr * 0.36} ${rr} 0 0 1 ${x} ${yt} A${Math.min(rr * 0.62, 118)} ${rr} 0 0 0 ${x} ${yf}`;
  }

  const svg = el(
    "svg",
    {
      viewBox: `0 0 ${W} ${H}`,
      class: "vignette",
      role: "group",
      "aria-label":
        "Przykładowa mapa: trudność z procentami prowadzi z powrotem do ułamków, potem nauka idzie dalej",
      "data-active-beat": "0"
    },
    container
  );

  const defs = el("defs", {}, svg);
  const marker = el(
    "marker",
    {
      id: "sm-head",
      viewBox: "0 0 10 10",
      refX: "5",
      refY: "5",
      markerWidth: "7",
      markerHeight: "7",
      orient: "auto-start-reverse"
    },
    defs
  );
  el("path", { d: "M1 1 L5 5 L1 9", class: "sm-arrow" }, marker);
  const ah = el(
    "marker",
    {
      id: "sm-axis-head",
      viewBox: "0 0 10 10",
      refX: "9",
      refY: "5",
      markerWidth: "8",
      markerHeight: "8",
      orient: "auto"
    },
    defs
  );
  el("path", { d: "M2 1 L9 5 L2 9", class: "sm-axis-line" }, ah);

  if (!vertical) {
    const ay = H - 22;
    el(
      "path",
      {
        d: `M${pos[0][0]} ${ay} H${pos[n - 1][0]}`,
        class: "sm-axis-line",
        "marker-end": "url(#sm-axis-head)"
      },
      svg
    );
    el("text", { x: pos[0][0], y: ay - 10, class: "sm-axis" }, svg).textContent =
      "Podstawy";
    el(
      "text",
      {
        x: pos[n - 1][0],
        y: ay - 10,
        class: "sm-axis",
        "text-anchor": "end"
      },
      svg
    ).textContent = "Bardziej złożone zagadnienia";
  } else {
    el("text", { x: pos[0][0] - 12, y: 30, class: "sm-axis" }, svg).textContent =
      "Podstawy";
    el("text", { x: pos[0][0] - 12, y: H - 18, class: "sm-axis" }, svg).textContent =
      "Bardziej złożone zagadnienia";
  }

  const [fx, fy] = pos[0];
  const [lx, ly] = pos[n - 1];
  el("line", { x1: fx, y1: fy, x2: lx, y2: ly, class: "sm-base" }, svg);

  EDGES.forEach(([a, b]) => {
    const isStory = (a === 1 && b === 2) || (a === FORWARD_EDGE[0] && b === FORWARD_EDGE[1]);
    const isForward = a === FORWARD_EDGE[0] && b === FORWARD_EDGE[1];
    const p = el(
      "path",
      {
        d: edgePath(a, b),
        class: `sm-edge${isStory ? " is-story" : ""}${isForward ? " is-forward" : ""}`
      },
      svg
    );
    p.dataset.a = a;
    p.dataset.b = b;
  });

  el(
    "path",
    {
      d: returnPath,
      class: "sm-return is-story",
      "marker-end": "url(#sm-head)"
    },
    svg
  );

  const reduceMotion =
    typeof matchMedia !== "undefined" &&
    matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion) {
    const runner = el("circle", { r: vertical ? 4.5 : 5.5, class: "sm-runner" }, svg);
    const anim = el(
      "animateMotion",
      {
        dur: "7s",
        repeatCount: "indefinite",
        path: loopPath,
        keyPoints: "0;0;1;1",
        keyTimes: "0;0.12;0.88;1",
        calcMode: "linear"
      },
      runner
    );
    anim.setAttribute("rotate", "0");
  }

  // Permanent callout near Procenty (readable without hover)
  if (!vertical) {
    const [px, py] = pos[2];
    const callX = px + 8;
    const callY = py - 118;
    el(
      "path",
      {
        d: `M${px} ${py - 22} L${callX} ${callY + 28}`,
        class: "sm-callout-line",
        "aria-hidden": "true"
      },
      svg
    );
    el(
      "rect",
      {
        x: callX - 8,
        y: callY - 6,
        width: 168,
        height: 34,
        rx: 0,
        class: "sm-callout-bg",
        "aria-hidden": "true"
      },
      svg
    );
    el(
      "text",
      { x: callX + 8, y: callY + 16, class: "sm-callout", "aria-hidden": "true" },
      svg
    ).textContent = "Tu widać lukę →";
  }

  NODES.forEach((node, i) => {
    const [x, y] = pos[i];
    const isStory = STORY_NODES.has(i);
    const g = el(
      "g",
      {
        class: `sm-node${isStory ? " is-story is-on" : ""}`,
        role: "img",
        "data-state": node.state,
        "data-role": node.role || undefined,
        transform: `translate(${x} ${y})`,
        "aria-label": `${node.name} — ${STATE_LABEL[node.state]}`
      },
      svg
    );
    el("circle", { r: 26, class: "hit" }, g);
    el("circle", { r: 19, class: "halo" }, g);
    el("circle", { r: 12, class: "disc" }, g);
    if (node.state === "mid") {
      el("path", { d: "M-10.75 0 A10.75 10.75 0 0 0 10.75 0 Z", class: "half" }, g);
    }

    let label;
    if (!vertical) {
      label = el(
        "text",
        {
          x,
          y: y + 46,
          "text-anchor": "middle",
          class: `sm-label${isStory ? " is-story" : ""}`,
          "data-role": node.role || undefined,
          "aria-hidden": "true"
        },
        svg
      );
      const words = node.name.split(" ");
      const lines =
        node.name.length > 12 && words.length > 1
          ? [
              words.slice(0, Math.ceil(words.length / 2)).join(" "),
              words.slice(Math.ceil(words.length / 2)).join(" ")
            ]
          : [node.name];
      lines.forEach((line, li) => {
        el("tspan", { x, dy: li === 0 ? 0 : 21 }, label).textContent = line;
      });
    } else {
      label = el(
        "text",
        {
          x: x + 28,
          y: y + 5,
          class: `sm-label${isStory ? " is-story" : ""}`,
          "data-role": node.role || undefined,
          "aria-hidden": "true"
        },
        svg
      );
      label.textContent = node.name;
    }
  });

  return svg;
}

function fillList() {
  const list = document.getElementById("skill-map-list");
  if (!list) return;
  list.textContent = "";
  NODES.forEach((node, i) => {
    const next = EDGES.filter(([a]) => a === i).map(([, b]) => NODES[b].name);
    const li = document.createElement("li");
    let text = `${node.name} — ${STATE_LABEL[node.state]}.`;
    if (next.length) text += ` Prowadzi do: ${next.join(", ")}.`;
    if (i === RETURN[0]) {
      text += ` Przy trudnościach mapa kieruje z powrotem do: ${NODES[RETURN[1]].name}.`;
    }
    li.textContent = text;
    list.appendChild(li);
  });
}

function wireBeats(getSvg) {
  const items = [...document.querySelectorAll(".beat")];
  const buttons = [...document.querySelectorAll(".beat__btn")];

  const setBeat = (index) => {
    items.forEach((li) => {
      const on = Number(li.dataset.beat) === index;
      li.classList.toggle("is-on", on);
    });
    buttons.forEach((btn) => {
      const on = Number(btn.dataset.beat) === index;
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    const svg = getSvg();
    if (svg) svg.dataset.activeBeat = String(index);
  };

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => setBeat(Number(btn.dataset.beat)));
  });

  // Soft autoplay through beats when section is visible (discrete, not continuous motion)
  const reduceMotion =
    typeof matchMedia !== "undefined" &&
    matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) return;

  let beat = 0;
  let timer = null;
  let paused = false;
  const section = document.getElementById("mapa");

  const schedule = () => {
    if (paused) return;
    timer = setTimeout(() => {
      beat = (beat + 1) % 3;
      setBeat(beat);
      schedule();
    }, 3200);
  };

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      paused = true;
      if (timer) clearTimeout(timer);
    });
  });

  if (typeof IntersectionObserver !== "undefined" && section) {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          paused = false;
          schedule();
        } else if (timer) {
          clearTimeout(timer);
          timer = null;
        }
      },
      { threshold: 0.35 }
    );
    io.observe(section);
  } else {
    schedule();
  }
}

function init() {
  const container = document.getElementById("skill-map");
  if (!container) return;

  fillList();

  let svg = null;
  const mq = window.matchMedia("(max-width: 1099px)");
  const render = () => {
    svg = buildMap(container, mq.matches);
  };
  render();
  mq.addEventListener("change", render);

  wireBeats(() => svg);
}

init();
