import { describe, it, mock } from "node:test";
import assert from "node:assert/strict";
import {
  FOCUS_STORY,
  FOCUS_STEP_MS,
  RETURN_STEP_MS,
  MAX_CYCLES,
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

function createController() {
  const applied = [];
  const clearFocus = mock.fn();
  const onEnd = mock.fn();
  const timers = createFakeTimers();

  const ctrl = startFocusAutoplay({
    container: { /* stub */ },
    applyStep: (step) => applied.push({ ...step, at: timers.now }),
    clearFocus,
    onEnd,
    setTimeoutFn: timers.setTimeoutFn,
    clearTimeoutFn: timers.clearTimeoutFn,
    IntersectionObserverFn: null
  });

  return { ctrl, applied, clearFocus, onEnd, timers };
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

  it("plays two cycles, then clears the focus and rests", () => {
    const { applied, timers, clearFocus, onEnd } = createController();
    for (let i = 0; i < FOCUS_STORY.length * MAX_CYCLES + 5; i++) timers.advance(FOCUS_STEP_MS);

    assert.equal(MAX_CYCLES, 2);
    assert.equal(applied.length, FOCUS_STORY.length * MAX_CYCLES);
    assert.equal(clearFocus.mock.callCount(), 1);
    assert.equal(onEnd.mock.callCount(), 1);
  });

  it("ends for good on the first interaction", () => {
    const { ctrl, applied, timers, onEnd } = createController();
    ctrl.end();
    ctrl.end();
    timers.advance(FOCUS_STEP_MS * 5);
    assert.equal(applied.length, 1);
    assert.equal(onEnd.mock.callCount(), 1, "onEnd runs once");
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

    observers[0].cb([{ isIntersecting: true }]);
    assert.equal(applied.length, 2, "plays on when the map is back on screen");

    ctrl.stop();
  });
});
