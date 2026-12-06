import { describe, it, mock } from "node:test";
import assert from "node:assert/strict";
import {
  FOCUS_STORY,
  FOCUS_STEP_MS,
  RETURN_STEP_MS,
  RESUME_DELAY_MS,
  startFocusAutoplay
} from "./map-focus-autoplay.js";

function createFakeTimers() {
  let now = 0;
  const timers = new Map();
  let nextId = 1;

  const setTimeoutFn = (fn, ms) => {
    const id = nextId++;
    timers.set(id, { fn, due: now + ms });
    return id;
  };

  const clearTimeoutFn = (id) => {
    timers.delete(id);
  };

  const advance = (ms) => {
    now += ms;
    const due = [...timers.entries()]
      .filter(([, t]) => t.due <= now)
      .sort((a, b) => a[1].due - b[1].due);
    for (const [id, t] of due) {
      if (!timers.has(id)) continue;
      timers.delete(id);
      t.fn();
    }
  };

  return { setTimeoutFn, clearTimeoutFn, advance, get now() { return now; } };
}

function createController(overrides = {}) {
  const applied = [];
  let cleared = 0;
  let pauseFn = null;
  let resumeFn = null;
  const timers = createFakeTimers();

  const ctrl = startFocusAutoplay({
    container: { /* stub */ },
    applyStep: (step) => applied.push({ ...step, at: timers.now }),
    clearFocus: () => { cleared += 1; },
    onPauseResume: (pause, resume) => {
      pauseFn = pause;
      resumeFn = resume;
    },
    setTimeoutFn: timers.setTimeoutFn,
    clearTimeoutFn: timers.clearTimeoutFn,
    IntersectionObserverFn: null,
    ...overrides
  });

  return { ctrl, applied, get cleared() { return cleared; }, pauseFn, resumeFn, timers };
}

describe("FOCUS_STORY", () => {
  it("follows the return-path narrative", () => {
    assert.deepEqual(FOCUS_STORY.map((s) => s.type === "return" ? "return" : s.i), [1, 2, "return", 1, 6, 7]);
  });
});

describe("startFocusAutoplay", () => {
  it("applies the first step immediately when visible (no IO)", () => {
    const { applied } = createController();
    assert.equal(applied.length, 1);
    assert.deepEqual(applied[0], { type: "node", i: 1, at: 0 });
  });

  it("advances through the full loop with correct dwell times", () => {
    const { applied, timers } = createController();

    timers.advance(FOCUS_STEP_MS); // → Procenty
    timers.advance(FOCUS_STEP_MS); // → return
    timers.advance(RETURN_STEP_MS); // → Ułamki
    timers.advance(FOCUS_STEP_MS); // → Geometria
    timers.advance(FOCUS_STEP_MS); // → Pitagoras
    timers.advance(FOCUS_STEP_MS); // → loop Ułamki

    assert.deepEqual(
      applied.map((s) => (s.type === "return" ? "return" : s.i)),
      [1, 2, "return", 1, 6, 7, 1]
    );
  });

  it("pauses on user interact and resumes after leave from the next step", () => {
    const { applied, timers, pauseFn, resumeFn } = createController();
    assert.equal(applied.length, 1);

    pauseFn();
    timers.advance(FOCUS_STEP_MS * 3);
    assert.equal(applied.length, 1, "no advance while paused");

    resumeFn();
    timers.advance(RESUME_DELAY_MS - 1);
    assert.equal(applied.length, 1, "still waiting resume delay");

    timers.advance(1);
    assert.equal(applied.length, 2);
    assert.equal(applied[1].i, 2, "resumes on next story step");
  });

  it("stops timers on stop()", () => {
    const { applied, timers, ctrl } = createController();
    ctrl.stop();
    timers.advance(FOCUS_STEP_MS * 5);
    assert.equal(applied.length, 1);
  });

  it("waits for IntersectionObserver before first apply", () => {
    const observers = [];
    class FakeIO {
      constructor(cb) {
        this.cb = cb;
        observers.push(this);
      }
      observe() {}
      disconnect() {}
    }

    const applied = [];
    const timers = createFakeTimers();
    const ctrl = startFocusAutoplay({
      container: {},
      applyStep: (step) => applied.push(step),
      clearFocus: mock.fn(),
      onPauseResume: () => {},
      setTimeoutFn: timers.setTimeoutFn,
      clearTimeoutFn: timers.clearTimeoutFn,
      IntersectionObserverFn: FakeIO
    });

    assert.equal(applied.length, 0);
    assert.equal(observers.length, 1);

    observers[0].cb([{ isIntersecting: true }]);
    assert.equal(applied.length, 1);
    assert.equal(applied[0].i, 1);

    observers[0].cb([{ isIntersecting: false }]);
    timers.advance(FOCUS_STEP_MS * 2);
    assert.equal(applied.length, 1, "paused off-screen");

    ctrl.stop();
  });
});
