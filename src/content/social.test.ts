import { describe, expect, it } from "vitest";
import { AUTOMATED_VIEWS, SERIES_VIEWS, VIRAL_REELS, compactNumber } from "./social";

describe("compactNumber", () => {
  it("groups small numbers per locale", () => {
    expect(compactNumber(3095, "es")).toBe("3.095");
    expect(compactNumber(3095, "en")).toBe("3,095");
  });
  it("compacts thousands with one decimal", () => {
    expect(compactNumber(35800, "es")).toBe("35,8 mil");
    expect(compactNumber(491600, "es")).toBe("491,6 mil");
    expect(compactNumber(35800, "en")).toBe("35.8k");
    expect(compactNumber(52000, "es")).toBe("52 mil");
  });
});

describe("social data", () => {
  it("lists reels most-watched first, each with a clip", () => {
    const views = VIRAL_REELS.map((r) => r.views);
    expect([...views].sort((a, b) => b - a)).toEqual(views);
    expect(new Set(VIRAL_REELS.map((r) => r.slug)).size).toBe(VIRAL_REELS.length);
  });
  it("sums the series on the wall", () => {
    expect(SERIES_VIEWS).toBe(693892);
  });
  it("has enough different reels for seven columns of five", () => {
    expect(new Set(VIRAL_REELS.map((r) => r.url)).size).toBe(35);
  });
  it("sums the automated channels", () => {
    expect(AUTOMATED_VIEWS.value).toBe(51997);
  });
});
