import { expect, it, vi } from "vitest";
import Range from "./Range";
import { Direction } from "./types";

it("removes the active touchcancel listener on unmount", () => {
  const document = new EventTarget();
  const requestAnimationFrame = vi.fn(() => 1);
  vi.stubGlobal("document", document);
  vi.stubGlobal("requestAnimationFrame", requestAnimationFrame);

  const range = new Range({
    label: "Test range",
    labelledBy: "",
    min: 0,
    max: 100,
    step: 1,
    values: [20],
    direction: Direction.Right,
    rtl: false,
    allowOverlap: false,
    draggableTrack: false,
    disabled: false,
    onChange: () => {},
    renderTrack: () => null,
    renderThumb: () => null,
  });
  range.resizeObserver = { unobserve: vi.fn() };

  try {
    range.addTouchEvents(new Event("touchstart") as TouchEvent);
    range.componentWillUnmount();

    document.dispatchEvent(new Event("touchcancel", { cancelable: true }));
    expect(requestAnimationFrame).not.toHaveBeenCalled();
  } finally {
    vi.unstubAllGlobals();
  }
});
