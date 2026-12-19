import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { liveClips } from "./live-clips";

let notify: (entries: { target: Element; isIntersecting: boolean }[]) => void;

beforeEach(() => {
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(cb: typeof notify) {
        notify = cb;
      }
      observe() {}
      disconnect() {}
    },
  );
  HTMLMediaElement.prototype.play = vi.fn(() => Promise.resolve());
  HTMLMediaElement.prototype.pause = vi.fn();
  HTMLMediaElement.prototype.load = vi.fn();
});
afterEach(() => vi.unstubAllGlobals());

const wall = (n: number) =>
  Array.from({ length: n }, (_, i) => {
    const slot = document.createElement("div");
    slot.dataset.clip = `/reels/${i}.mp4`;
    slot.dataset.column = String(i % 3);
    return slot;
  });
const playing = (slots: HTMLElement[]) => slots.filter((s) => s.querySelector("video"));
const show = (slots: HTMLElement[], on: boolean) =>
  notify(slots.map((target) => ({ target, isIntersecting: on })));

describe("liveClips", () => {
  it("never goes over the limit, one per column first", () => {
    const slots = wall(15);
    liveClips(slots, 3);
    show(slots, true);
    expect(playing(slots).map((s) => s.dataset.column).sort()).toEqual(["0", "1", "2"]);
  });

  it("destroys the clips that leave and gives their place to others", () => {
    const slots = wall(6);
    liveClips(slots, 3);
    show(slots, true);
    show(slots.slice(0, 3), false);
    expect(playing(slots)).toEqual(slots.slice(3));
    show(slots, false);
    expect(playing(slots)).toEqual([]);
  });

  it("gives up on video when the phone refuses to autoplay (low power mode)", async () => {
    HTMLMediaElement.prototype.play = vi.fn(() => Promise.reject(new DOMException("no", "NotAllowedError")));
    const slots = wall(6);
    liveClips(slots, 3);
    show(slots, true);
    await Promise.resolve();
    await Promise.resolve();
    show(slots, true);
    expect(playing(slots)).toEqual([]);
  });
});
