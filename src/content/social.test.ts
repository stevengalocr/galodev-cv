import { describe, expect, it } from "vitest";
import { TIKTOK, TOP_TIKTOKS, VIRAL_REELS, compactNumber } from "./social";

describe("compactNumber", () => {
  it("groups small numbers per locale", () => {
    expect(compactNumber(3095, "es")).toBe("3.095");
    expect(compactNumber(3095, "en")).toBe("3,095");
  });
  it("compacts thousands with one decimal", () => {
    expect(compactNumber(35800, "es")).toBe("35,8 mil");
    expect(compactNumber(491600, "es")).toBe("491,6 mil");
    expect(compactNumber(35800, "en")).toBe("35.8k");
    expect(compactNumber(5223062, "es")).toBe("5,2 M");
    expect(compactNumber(5223062, "en")).toBe("5.2M");
    expect(compactNumber(52000, "es")).toBe("52 mil");
  });
});

describe("social data", () => {
  it("lists reels most-watched first, each with a clip", () => {
    const views = VIRAL_REELS.map((r) => r.views ?? 0);
    expect([...views].sort((a, b) => b - a)).toEqual(views);
    expect(new Set(VIRAL_REELS.map((r) => r.slug)).size).toBe(VIRAL_REELS.length);
  });
  it("lists the top TikToks most-watched first, inside the account total", () => {
    const views = TOP_TIKTOKS.map((v) => v.views);
    expect([...views].sort((a, b) => b - a)).toEqual(views);
    expect(views.reduce((a, b) => a + b, 0)).toBeLessThan(TIKTOK.views);
  });
  it("has enough different reels for seven columns of five", () => {
    expect(new Set(VIRAL_REELS.map((r) => r.url)).size).toBe(35);
  });
});
