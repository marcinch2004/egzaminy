/** Skills-map focus story autoplay (discrete highlight cycle, not continuous motion). */

export const FOCUS_STORY = [
  { type: "node", i: 1 }, // Ułamki
  { type: "node", i: 2 }, // Procenty
  { type: "return" },
  { type: "node", i: 1 }, // Ułamki again
  { type: "node", i: 6 }, // Kąty i pola figur
  { type: "node", i: 7 } // Twierdzenie Pitagorasa
];

export const FOCUS_STEP_MS = 2400;
export const RETURN_STEP_MS = 1600;
/** The story plays this many times, then the map rests. */
export const MAX_CYCLES = 2;

/**
 * Plays FOCUS_STORY while the container is on screen. Ends for good after MAX_CYCLES
 * or on end() (the reader's first interaction), whichever comes first.
 *
 * @param {object} opts
 * @param {Element} opts.container
 * @param {(step: {type: string, i?: number}) => void} opts.applyStep
 * @param {() => void} opts.clearFocus
 * @param {() => void} [opts.onEnd] called once when the story ends
 * @param {typeof setTimeout} [opts.setTimeoutFn]
 * @param {typeof clearTimeout} [opts.clearTimeoutFn]
 * @param {typeof IntersectionObserver} [opts.IntersectionObserverFn]
 * @param {number} [opts.threshold]
 */
export function startFocusAutoplay({
  container,
  applyStep,
  clearFocus,
  onEnd = () => {},
  // Wrapped: native timers throw when called detached from window.
  setTimeoutFn = (fn, ms) => setTimeout(fn, ms),
  clearTimeoutFn = (id) => clearTimeout(id),
  IntersectionObserverFn = typeof IntersectionObserver !== "undefined" ? IntersectionObserver : null,
  threshold = 0.25
}) {
  const lastStep = FOCUS_STORY.length * MAX_CYCLES;
  let step = 0; // counts through all cycles
  let timer = null;
  // Wait for IntersectionObserver before treating as visible (avoids off-screen flash).
  let visible = !IntersectionObserverFn;
  let stopped = false;
  let io = null;

  const cancelStep = () => {
    if (timer == null) return;
    clearTimeoutFn(timer);
    timer = null;
  };

  /** Teardown without the onEnd callback (the map is being rebuilt). */
  const stop = () => {
    stopped = true;
    cancelStep();
    if (io) io.disconnect();
  };

  const end = () => {
    if (stopped) return;
    stop();
    clearFocus();
    onEnd();
  };

  const play = () => {
    if (stopped || !visible) return;
    const current = FOCUS_STORY[step % FOCUS_STORY.length];
    applyStep(current);
    timer = setTimeoutFn(() => {
      step += 1;
      if (step >= lastStep) end();
      else play();
    }, current.type === "return" ? RETURN_STEP_MS : FOCUS_STEP_MS);
  };

  if (IntersectionObserverFn) {
    io = new IntersectionObserverFn((entries) => {
      const show = entries.some((en) => en.isIntersecting);
      if (stopped || show === visible) return;
      visible = show;
      if (visible) {
        play();
      } else {
        cancelStep();
        clearFocus();
      }
    }, { threshold });
    io.observe(container);
  } else {
    play();
  }

  return { stop, end };
}
