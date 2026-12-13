// Header menu, current section and phone dock, shared by the homepage (via main.js) and the subpages.

/* Section menu (.top__menu): close after a jump, on Escape and on a click outside. */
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

/* ---------- Phone dock: the diagnosis CTA stays one tap away (from plansza-2) ----------
   Shown once the hero button has scrolled away; hidden while another diagnosis
   CTA, the demo task (it would cover its controls) or the footer is on screen. Without IntersectionObserver it stays hidden. */
function initDock() {
  const dock = document.getElementById("dock");
  if (!dock || !("IntersectionObserver" in window)) return;
  const link = dock.querySelector("a");
  const heroBtn = document.querySelector("[data-hero-cta]");
  const blockers = [
    ...document.querySelectorAll("main [data-cta], main .task__card"),
    document.querySelector("footer")
  ].filter(Boolean);
  const visible = new Set();
  let shown = false;
  const update = () => {
    const pastHero = heroBtn ? heroBtn.getBoundingClientRect().bottom < 0 : true;
    const on = pastHero && visible.size === 0;
    if (on === shown) return;
    shown = on;
    dock.classList.toggle("is-on", on);
    dock.setAttribute("aria-hidden", String(!on));
    link.tabIndex = on ? 0 : -1;
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
    update();
  });
  blockers.forEach((b) => io.observe(b));
  // A jump can skip past the hero button without it ever intersecting, so check on scroll too.
  window.addEventListener("scroll", update, { passive: true });
  update();
}

/* Mark the section on screen in the header nav and the menu. Between listed sections nothing is marked. */
function initCurrentSection() {
  const links = [...document.querySelectorAll('.top__nav a[href^="#"], .top__menu-list a[href^="#"]')];
  const items = links.map((a) => [a, document.getElementById(a.hash.slice(1))]).filter(([, section]) => section);
  if (!items.length) return;
  let queued = false;
  const update = () => {
    queued = false;
    const line = window.innerHeight * .35;
    items.forEach(([a, section]) => {
      const { top, bottom } = section.getBoundingClientRect();
      if (top <= line && bottom > line) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    });
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", queue);
  update();
}

initDock();
initTopMenu();
initCurrentSection();
