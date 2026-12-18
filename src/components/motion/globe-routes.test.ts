import { describe, expect, it } from "vitest";
import { presence, project, routePoints, toVec, type Vec } from "./globe-routes";

const home = toVec([9.93, -84.08]);

describe("globe routes", () => {
  it("faces Costa Rica in the resting view", () => {
    const [x, y, z] = project(home, { phi: -0.1, theta: 0.22 });
    expect(z).toBeGreaterThan(0.95);
    expect(Math.hypot(x, y)).toBeLessThan(0.25);
  });

  it("starts and ends on the ground and stays clear of the phrase", () => {
    const pts = routePoints(home, toVec([35.68, 139.69]));
    const r = pts.map((p) => Math.hypot(...p));
    expect(r[0]).toBeCloseTo(1);
    expect(r.at(-1)).toBeCloseTo(1);
    expect(Math.max(...r)).toBeLessThanOrEqual(1.0751);
  });

  it("is already invisible wherever the Earth covers it, from any angle", () => {
    const pts = routePoints(home, toVec([51.51, -0.13]));
    for (let phi = 0; phi < 6.28; phi += 0.02) {
      let prev: number | null = null;
      for (const p of pts) {
        const v: Vec = project(p, { phi, theta: 0.22 });
        const a = presence(v);
        if (v[2] < 0 && Math.hypot(v[0], v[1]) < 1) expect(a).toBeLessThan(1e-6);
        if (prev !== null) expect(Math.abs(a - prev)).toBeLessThan(0.2); // a cut would be 1
        prev = a;
      }
    }
  });
});
