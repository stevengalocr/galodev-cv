/**
 * Flight routes drawn over the cobe globe, on a 2D canvas with the same camera.
 * cobe cuts its own arcs at full opacity when they reach the horizon; here every
 * point knows how far it is from being hidden, so a route sinks behind the Earth.
 * Units: the Earth has radius 1.
 */
export type Vec = [number, number, number];
export interface View {
  phi: number;
  theta: number;
}

const COSTA_RICA: [number, number] = [9.93, -84.08];
const CITIES: [number, number][] = [
  [40.71, -74.0], // New York
  [19.43, -99.13], // Mexico City
  [4.71, -74.07], // Bogotá
  [-23.55, -46.63], // São Paulo
  [40.42, -3.7], // Madrid
  [51.51, -0.13], // London
  [-33.92, 18.42], // Cape Town
  [35.68, 139.69], // Tokyo
  [-33.87, 151.21], // Sydney
];

const GOLD = [255, 194, 82];
const CYAN = [110, 222, 255];
const STEPS = 56;
/** Highest point of the longest route: stays clear of the phrase around the planet. */
const MAX_LIFT = 0.075;
/** Share of the route covered by the trail of light. */
const TAIL = 0.34;
const TAIL_PARTS = 9;
const RIPPLE_MS = 1500;
const REST_MS = 2600;

const smooth = (a: number, b: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** Same axes as cobe. */
export function toVec([lat, lng]: [number, number]): Vec {
  const r = (lat * Math.PI) / 180;
  const a = (lng * Math.PI) / 180 - Math.PI;
  return [-Math.cos(r) * Math.cos(a), Math.sin(r), Math.cos(r) * Math.sin(a)];
}

/** Great circle between two cities, lifted in the middle in proportion to its length. */
export function routePoints(from: Vec, to: Vec, steps = STEPS): Vec[] {
  const dot = from[0] * to[0] + from[1] * to[1] + from[2] * to[2];
  const angle = Math.acos(Math.min(1, Math.max(-1, dot)));
  const lift = MAX_LIFT * Math.min(1, 0.25 + angle / 2);
  return Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    const a = Math.sin((1 - t) * angle) / Math.sin(angle);
    const b = Math.sin(t * angle) / Math.sin(angle);
    const r = 1 + lift * Math.sin(Math.PI * t) ** 2; // leaves and lands flat: no kink
    return [0, 1, 2].map((k) => (from[k] * a + to[k] * b) * r) as Vec;
  });
}

/** Camera space: x right, y up, z towards the viewer. */
export function project([x, y, z]: Vec, { phi, theta }: View): Vec {
  const c = Math.cos(theta), d = Math.sin(theta), e = Math.cos(phi), f = Math.sin(phi);
  return [e * x + f * z, f * d * x + c * y - e * d * z, -f * c * x + d * y + e * c * z];
}

/**
 * 1 in front, easing to exactly 0 where the Earth starts to cover the point:
 * nothing is ever cut, whatever its height.
 */
export function presence(p: Vec): number {
  const horizon = horizonOf(p);
  return smooth(horizon, horizon + FADE, p[2]);
}
const FADE = 0.42;
/** Depth at which the Earth starts to cover a point: depends only on its height. */
function horizonOf(p: Vec) {
  return -Math.sqrt(Math.max(0, p[0] * p[0] + p[1] * p[1] + p[2] * p[2] - 1));
}

/** A circle lying on the ground around a city. */
function ring(center: Vec, radius: number): Vec[] {
  const up: Vec = Math.abs(center[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
  const cross = (a: Vec, b: Vec): Vec => [
    a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0],
  ];
  const u = cross(up, center);
  const n = Math.hypot(...u);
  const side = u.map((v) => v / n) as Vec;
  const front = cross(center, side);
  const c = Math.cos(radius), s = Math.sin(radius);
  return Array.from({ length: 33 }, (_, i) => {
    const a = (i / 32) * Math.PI * 2;
    return [0, 1, 2].map(
      (k) => center[k] * c + (side[k] * Math.cos(a) + front[k] * Math.sin(a)) * s,
    ) as Vec;
  });
}

/** Gold when it leaves Costa Rica, cyan when it arrives. */
const tint = (t: number) =>
  GOLD.map((g, i) => Math.round(g + (CYAN[i] - g) * smooth(0.1, 0.9, t))).join(",");

const HOME = toVec(COSTA_RICA);
const ROUTES = CITIES.map((city, i) => {
  const to = toVec(city);
  const points = routePoints(HOME, to);
  const length = Math.acos(HOME[0] * to[0] + HOME[1] * to[1] + HOME[2] * to[2]);
  const horizon = Float32Array.from(points, horizonOf);
  return { to, points, horizon, travel: 1500 + length * 1300, delay: 300 + ((i * 4) % CITIES.length) * 620 };
});
/** Seven tones along the way: equal neighbours can share one stroke. */
const TINTS = Array.from({ length: STEPS + 1 }, (_, i) => tint(Math.round((i / STEPS) * 6) / 6));

/** One stroke style per tone and brightness level, so no string is built per frame. */
const LEVELS = 16;
const PATH_STYLES = TINTS.map((rgb) =>
  Array.from({ length: LEVELS + 1 }, (_, l) => (l ? `rgba(${rgb},${((l / LEVELS) * 0.52).toFixed(3)})` : "")),
);
for (let i = 1; i <= STEPS; i++) if (TINTS[i] === TINTS[i - 1]) PATH_STYLES[i] = PATH_STYLES[i - 1];
// screen position and presence of the route being drawn, reused frame after frame
const sx = new Float32Array(STEPS + 1);
const sy = new Float32Array(STEPS + 1);
const seen = new Float32Array(STEPS + 1);

/** Soft lights painted once and stamped after that: gradients are costly per frame. */
const sprites = new Map<string, HTMLCanvasElement>();
function sprite(rgb: string) {
  let c = sprites.get(rgb);
  if (!c) {
    c = document.createElement("canvas");
    c.width = c.height = 64;
    const x = c.getContext("2d");
    if (x) {
      const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
      g.addColorStop(0, `rgba(${rgb},1)`);
      g.addColorStop(0.35, `rgba(${rgb},0.35)`);
      g.addColorStop(1, `rgba(${rgb},0)`);
      x.fillStyle = g;
      x.fillRect(0, 0, 64, 64);
    }
    sprites.set(rgb, c);
  }
  return c;
}

/**
 * Draws one frame. `clock` is the ms the globe has been alive;
 * null draws the still version: routes and cities without moving light.
 */
export function drawRoutes(
  ctx: CanvasRenderingContext2D,
  size: number,
  earthRadius: number,
  view: View,
  clock: number | null,
) {
  const half = size / 2;
  const unit = size * earthRadius;
  const px = Math.max(0.8, size / 520); // strokes scale with the planet
  const X = (p: Vec) => half + p[0] * unit;
  const Y = (p: Vec) => half - p[1] * unit;

  const dot = (p: Vec, radius: number, rgb: string, alpha: number) => {
    if (alpha < 0.01) return;
    ctx.fillStyle = `rgba(${rgb},${alpha})`;
    ctx.beginPath();
    ctx.arc(X(p), Y(p), radius, 0, Math.PI * 2);
    ctx.fill();
  };
  const glow = (p: Vec, radius: number, rgb: string, alpha: number) => {
    if (alpha < 0.01) return;
    ctx.globalAlpha = alpha;
    ctx.drawImage(sprite(rgb), X(p) - radius, Y(p) - radius, radius * 2, radius * 2);
    ctx.globalAlpha = 1;
  };
  const ripple = (center: Vec, t: number, reach: number, rgb: string) => {
    const a = presence(project(center, view)) * (1 - t) * 0.85;
    if (a < 0.01) return;
    const pts = ring(center, 0.012 + reach * (1 - (1 - t) ** 3)).map((p) => project(p, view));
    ctx.strokeStyle = `rgba(${rgb},${a})`;
    ctx.lineWidth = 1.2 * px;
    ctx.beginPath();
    pts.forEach((p, i) => (i ? ctx.lineTo(X(p), Y(p)) : ctx.moveTo(X(p), Y(p))));
    ctx.stroke();
  };

  const c = Math.cos(view.theta), d = Math.sin(view.theta);
  const e = Math.cos(view.phi), f = Math.sin(view.phi);

  ctx.clearRect(0, 0, size, size);
  ctx.lineCap = "butt";

  for (const route of ROUTES) {
    for (let i = 0; i <= STEPS; i++) {
      // project(), inlined: this runs 500 times per frame
      const [x, y, z] = route.points[i];
      sx[i] = half + (e * x + f * z) * unit;
      sy[i] = half - (f * d * x + c * y - e * d * z) * unit;
      const h = route.horizon[i];
      seen[i] = smooth(h, h + FADE, -f * c * x + d * y + e * c * z);
    }
    const city = project(route.to, view);
    const cityAlpha = presence(city);

    // the path itself: quiet, always there
    ctx.lineWidth = 1.1 * px;
    let style = "";
    for (let i = 0; i < STEPS; i++) {
      const next = PATH_STYLES[i][Math.round(((seen[i] + seen[i + 1]) / 2) * LEVELS)];
      if (next !== style) {
        if (style) ctx.stroke();
        style = next;
        if (style) {
          ctx.strokeStyle = style;
          ctx.beginPath();
          ctx.moveTo(sx[i], sy[i]);
        }
      }
      if (style) ctx.lineTo(sx[i + 1], sy[i + 1]);
    }
    if (style) ctx.stroke();
    dot(city, 1.9 * px, CYAN.join(","), cityAlpha * 0.9);

    if (clock === null || clock < route.delay) continue;
    const t = (clock - route.delay) % (route.travel + REST_MS);

    // the light: the tail keeps arriving after the head has landed
    const head = (t / route.travel) * (1 + TAIL);
    if (head < 1 + TAIL) {
      const at = (s: number): [number, number] => {
        const i = Math.min(STEPS - 1, Math.floor(s * STEPS));
        const m = s * STEPS - i;
        return [sx[i] + (sx[i + 1] - sx[i]) * m, sy[i] + (sy[i + 1] - sy[i]) * m];
      };
      for (let n = 0; n < TAIL_PARTS; n++) {
        const from = Math.max(0, head - TAIL * (1 - n / TAIL_PARTS));
        const to = Math.min(1, head - TAIL * (1 - (n + 1) / TAIL_PARTS));
        if (from >= to) continue;
        const k = (n + 1) / TAIL_PARTS;
        const i = Math.round(((from + to) / 2) * STEPS);
        const a = seen[i] * k * k;
        if (a < 0.02) continue;
        ctx.strokeStyle = `rgba(${TINTS[i]},${a})`;
        ctx.lineWidth = (1.1 + 1.7 * k) * px;
        ctx.beginPath();
        ctx.moveTo(...at(from));
        for (let j = Math.floor(from * STEPS) + 1; j < to * STEPS; j++) ctx.lineTo(sx[j], sy[j]);
        ctx.lineTo(...at(to));
        ctx.stroke();
      }
      if (head <= 1) {
        const i = Math.min(STEPS - 1, Math.floor(head * STEPS));
        const m = head * STEPS - i;
        const p = project(
          route.points[i].map((v, k) => v + (route.points[i + 1][k] - v) * m) as Vec,
          view,
        );
        const a = (seen[i] + (seen[i + 1] - seen[i]) * m) * smooth(0, 0.06, head);
        glow(p, 11 * px, TINTS[i], a * 0.9);
        dot(p, 1.8 * px, "255,255,255", a);
      }
    }

    // touchdown: the city lights up
    const landed = t - route.travel / (1 + TAIL);
    if (landed > 0 && landed < RIPPLE_MS) {
      const k = landed / RIPPLE_MS;
      glow(city, 15 * px, CYAN.join(","), cityAlpha * (1 - k));
      ripple(route.to, k, 0.1, CYAN.join(","));
    }
  }

  // Costa Rica: where everything leaves from
  const home = project(HOME, view);
  const a = presence(home);
  const gold = GOLD.join(",");
  if (clock !== null) {
    for (const shift of [0, 0.5]) ripple(HOME, (clock / 3600 + shift) % 1, 0.15, gold);
  }
  glow(home, 20 * px, gold, a * 0.6);
  dot(home, 5 * px, gold, a);
  dot(home, 2 * px, "255,246,224", a);
}
