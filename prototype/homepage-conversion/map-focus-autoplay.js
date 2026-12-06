/** Skills-map focus story autoplay (discrete highlight cycle, not continuous motion). */

export const FOCUS_STORY = [
  { type: "node", i: 1 }, // Ułamki
  { type: "node", i: 2 }, // Procenty
  { type: "return" },
  { type: "node", i: 1 }, // Ułamki again
  { type: "node", i: 6 }, // Geometria płaska
  { type: "node", i: 7 } // Twierdzenie Pitagorasa
];

export const FOCUS_STEP_MS = 2400;
export const RETURN_STEP_MS = 1600;
export const RESUME_DELAY_MS = 300;

/**
 * @param {object} opts
 * @param {Element} opts.container
 * @param {(step: {type: string, i?: number}) => void} opts.applyStep
 * @param {() => void} opts.clearFocus
 * @param {(pause: () => void, resume: () => void) => void} opts.onPauseResume
 * @param {typeof setTimeout} [opts.setTimeoutFn]
 * @param {typeof clearTimeout} [opts.clearTimeoutFn]
 * @param {typeof IntersectionObserver} [opts.IntersectionObserverFn]
 * @param {number} [opts.threshold]
 */
export function startFocusAutoplay({
  container,
  applyStep,
  clearFocus,
  onPauseResume,
  setTimeoutFn = setTimeout,
  clearTimeoutFn = clearTimeout,
  IntersectionObserverFn = typeof IntersectionObserver !== "undefined" ? IntersectionObserver : null,
  threshold = 0.25
}) {
  let step = 0;
  let timer = null;
  let resumeTimer = null;
  let userPaused = false;
  // Wait for IntersectionObserver before treating as visible (avoids off-screen flash).
  let visible = !IntersectionObserverFn;
  let stopped = false;

  const cancelStep = () => {
    if (timer != null) {
      clearTimeoutFn(timer);
      timer = null;
    }
  };

  const cancelResume = () => {
    if (resumeTimer != null) {
      clearTimeoutFn(resumeTimer);
      resumeTimer = null;
    }
  };

  const schedule = () => {
    if (stopped || userPaused || !visible) return;
    const current = FOCUS_STORY[step];
    applyStep(current);
    const ms = current.type === "return" ? RETURN_STEP_MS : FOCUS_STEP_MS;
    timer = setTimeoutFn(() => {
      step = (step + 1) % FOCUS_STORY.length;
      schedule();
    }, ms);
  };

  const pause = () => {
    userPaused = true;
    cancelStep();
    cancelResume();
  };

  const resume = () => {
    cancelResume();
    resumeTimer = setTimeoutFn(() => {
      if (stopped) return;
      userPaused = false;
      step = (step + 1) % FOCUS_STORY.length;
      schedule();
    }, RESUME_DELAY_MS);
  };

  onPauseResume(pause, resume);

  let io = null;
  if (IntersectionObserverFn) {
    io = new IntersectionObserverFn((entries) => {
      const show = entries.some((en) => en.isIntersecting);
      if (show === visible) return;
      visible = show;
      if (!visible) {
        cancelStep();
        if (!userPaused) clearFocus();
      } else if (!userPaused) {
        schedule();
      }
    }, { threshold });
    io.observe(container);
  } else {
    schedule();
  }

  return {
    stop() {
      stopped = true;
      cancelStep();
      cancelResume();
      if (io) io.disconnect();
    },
    /** Test/debug helpers */
    getState() {
      return { step, userPaused, visible, stopped, timerPending: timer != null };
    },
    /** Force visibility when IO is mocked or absent */
    setVisible(show) {
      if (show === visible) return;
      visible = show;
      if (!visible) {
        cancelStep();
        if (!userPaused) clearFocus();
      } else if (!userPaused) {
        schedule();
      }
    }
  };
}
