// Shared behaviour for the conversion variants (plakat/, plansza/).
// Each page supplies its own markup and styles; this file only wires
// the sample task, the in-view reveal of demo charts and the phone CTA dock.
(() => {
  "use strict";

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Sample task: pick, hints, check, explanation ---------- */

  function initTask() {
    const form = document.getElementById("task");
    if (!form) return;
    const box = form.closest("[data-task]") || form;
    const check = document.getElementById("task-check");
    const hintBtn = document.getElementById("task-hint");
    const hintCount = document.getElementById("hint-count");
    const hints = [...form.querySelectorAll(".hints li")];
    const explain = document.getElementById("explain");
    const title = document.getElementById("explain-title");
    const text = document.getElementById("explain-text");
    const reset = document.getElementById("task-reset");
    const msg = document.getElementById("task-msg");
    const options = [...form.querySelectorAll(".opt")];

    const CORRECT = "B";
    const feedback = {
      A: ["Prawie. To nie 20%", "Wzrost podzielono przez nową cenę. Podwyżkę liczymy względem ceny sprzed zmiany: 200 zł z 800 zł to 25%."],
      B: ["Dobrze, 25%", "Cena wzrosła o 200 zł. Podwyżkę liczymy względem ceny sprzed zmiany: 200 zł z 800 zł to 25%."],
      C: ["Prawie. To nie 80%", "80% to stosunek starej ceny do nowej (800 zł : 1000 zł), a nie wzrost. Cena wzrosła o 200 zł, a 200 zł z 800 zł to 25%."],
      D: ["Prawie. To nie 200%", "200 to wzrost w złotych, a nie w procentach. Podwyżkę liczymy względem ceny sprzed zmiany: 200 zł z 800 zł to 25%."]
    };

    let shown = 0;
    const total = hints.length;

    form.addEventListener("change", () => {
      box.classList.add("is-touched");
      msg.textContent = "";
    });

    hintBtn.addEventListener("click", () => {
      if (shown >= total) return;
      hints[shown].hidden = false;
      shown++;
      hintCount.textContent = shown >= total ? `${total}/${total}` : `${shown + 1}/${total}`;
      if (shown >= total) hintBtn.disabled = true;
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const picked = form.querySelector("input:checked");
      if (!picked) {
        msg.textContent = "Najpierw wybierz odpowiedź.";
        box.classList.remove("is-shake");
        void box.offsetWidth;
        box.classList.add("is-shake");
        return;
      }
      const v = picked.value;
      box.classList.add("is-done", v === CORRECT ? "is-right" : "is-wrong");
      options.forEach((opt) => {
        const key = opt.dataset.key;
        const flag = opt.querySelector(".opt__flag");
        opt.querySelector("input").disabled = true;
        if (key === CORRECT) { opt.classList.add("opt--right"); flag.textContent = "poprawna"; }
        if (key === v && v !== CORRECT) { opt.classList.add("opt--wrong"); flag.textContent = "Twój wybór"; }
      });
      [title.textContent, text.textContent] = feedback[v];
      explain.hidden = false;
      check.disabled = true;
      hintBtn.disabled = true;
      explain.focus({ preventScroll: true });
      const r = explain.getBoundingClientRect();
      if (r.bottom > window.innerHeight) {
        explain.scrollIntoView({ block: "nearest", behavior: reduce ? "auto" : "smooth" });
      }
    });

    reset.addEventListener("click", () => {
      box.classList.remove("is-done", "is-right", "is-wrong");
      options.forEach((opt) => {
        opt.classList.remove("opt--right", "opt--wrong");
        opt.querySelector(".opt__flag").textContent = "";
        const input = opt.querySelector("input");
        input.disabled = false;
        input.checked = false;
      });
      hints.forEach((li) => (li.hidden = true));
      shown = 0;
      hintCount.textContent = `1/${total}`;
      hintBtn.disabled = false;
      check.disabled = false;
      msg.textContent = "";
      explain.hidden = true;
      options[0].querySelector("input").focus();
    });
  }

  /* ---------- Demo charts: draw once when they come into view ---------- */

  function initReveal() {
    const items = [...document.querySelectorAll("[data-reveal]")];
    if (!items.length) return;
    if (reduce || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-in"));
      return;
    }
    document.documentElement.classList.add("js-reveal");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("is-in");
        io.unobserve(e.target);
      });
    }, { threshold: 0.35 });
    items.forEach((el) => io.observe(el));
  }

  /* ---------- Phone dock: the diagnosis CTA is always one tap away ---------- */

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
  initReveal();
  initDock();
})();
