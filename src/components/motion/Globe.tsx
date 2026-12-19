"use client";

import { useEffect, useRef } from "react";
import createGlobe from "cobe";
import { cn } from "@/lib/utils/cn";
import { drawRoutes } from "./globe-routes";

const GOLD: [number, number, number] = [1, 0.76, 0.32];

/** Resting view: Costa Rica facing front, the Americas around it. */
const REST = { phi: -0.1, theta: 0.22 };
const THETA_MIN = -0.5;
const THETA_MAX = 0.9;
/** Globe radius as a fraction of the canvas side (cobe draws it at 0.8 of the half). */
const RADIUS = 0.4;

/** Calm self-rotation, rad per ms: one turn every ~70 s. */
const CRUISE = 0.00009;

const GPU_PROBE = `
  let real = false;
  try {
    const gl = new OffscreenCanvas(1, 1).getContext("webgl", { failIfMajorPerformanceCaveat: true });
    const info = gl && gl.getExtension("WEBGL_debug_renderer_info");
    const name = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
    real = !!gl && !/swiftshader|llvmpipe|softpipe|basic render|software/i.test(name);
  } catch {}
  postMessage(real);
`;

/**
 * Without a graphics card the live globe would only stutter: the still is better.
 * Chromium emulates the card in software and still says yes, so ask its name, and
 * do it in a worker because that emulation takes a second to start. Safari and
 * Firefox go straight on.
 */
function hasRealGpu(): Promise<boolean> {
  if (!("userAgentData" in navigator) || typeof OffscreenCanvas === "undefined") return Promise.resolve(true);
  return new Promise((resolve) => {
    try {
      const url = URL.createObjectURL(new Blob([GPU_PROBE], { type: "text/javascript" }));
      const worker = new Worker(url);
      const done = (real: boolean) => {
        worker.terminate();
        URL.revokeObjectURL(url);
        resolve(real);
      };
      worker.onmessage = (e) => done(e.data === true);
      worker.onerror = () => done(true);
    } catch {
      resolve(true);
    }
  });
}

/**
 * Dotted 3D Earth (cobe v2, ~5 kB WebGL). Turns slowly on its own, follows the
 * finger 1:1 when dragged, and glides back into its own pace on release.
 * Motion runs on elapsed time, and nothing is drawn while it is off screen.
 */
export function Globe({
  className,
  onLive,
}: {
  className?: string;
  /** true once the live canvas can replace the still; false if WebGL is lost. */
  onLive?: (live: boolean) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const routesRef = useRef<HTMLCanvasElement>(null);
  const onLiveRef = useRef(onLive);
  onLiveRef.current = onLive;

  useEffect(() => {
    const canvas = canvasRef.current;
    const routes = routesRef.current;
    if (!canvas || !routes) return;
    let cancelled = false;
    let teardown: (() => void) | undefined;

    const start = async () => {
      if (!(await hasRealGpu()) || cancelled) return; // the still stays
      const view = { ...REST };
      const vel = { phi: 0, theta: 0 }; // rad per ms
      let width = canvas.offsetWidth;
      let raf = 0;
      let last = 0;
      let drag: { id: number; x: number; y: number; t: number } | null = null;

      const globe = createGlobe(canvas, {
        // cobe multiplies width/height by this itself: pass CSS pixels below.
        // Small planets get up to 3x; 1x monitors get 1.5x so the dots stay clean.
        devicePixelRatio: Math.min(Math.max(window.devicePixelRatio || 1, 1.5), width < 320 ? 3 : 2),
        width,
        height: width,
        ...view,
        dark: 1,
        diffuse: 1.5,
        mapSamples: 16000,
        mapBrightness: 7,
        // brand sky: indigo oceans, lit continents, a blue atmosphere
        baseColor: [0.36, 0.5, 1],
        markerColor: GOLD,
        glowColor: [0.16, 0.24, 0.72],
      });

      // Costa Rica and its routes go on their own layer (see globe-routes.ts)
      const ctx = routes.getContext("2d");
      const fitRoutes = () => {
        const dpr = Math.min(Math.max(window.devicePixelRatio || 1, 1), width < 320 ? 2 : 1.5);
        routes.width = routes.height = Math.round(width * dpr);
        ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
      };
      fitRoutes();
      let clock = 0;

      // The still stays on until the first turn: the swap happens inside the
      // movement, with the same view, so nobody sees it.
      let live = false;
      const goLive = () => {
        if (live) return;
        live = true;
        canvas.style.opacity = routes.style.opacity = "1";
        onLiveRef.current?.(true);
      };

      const cruise = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : CRUISE;
      let onScreen = true;

      const turn = (dPhi: number, dTheta: number) => {
        view.phi += dPhi;
        view.theta = Math.min(THETA_MAX, Math.max(THETA_MIN, view.theta + dTheta));
      };

      const frame = (now: number) => {
        raf = 0;
        const dt = last ? Math.min(now - last, 64) : 16;
        last = now;
        if (!drag) {
          turn(vel.phi * dt, vel.theta * dt);
          // any speed eases into the cruise speed: no jolt at the start nor after a drag
          const decay = Math.exp(-dt / 420);
          vel.phi = cruise + (vel.phi - cruise) * decay;
          vel.theta *= decay;
        }
        clock += dt;
        globe.update(view);
        if (ctx) drawRoutes(ctx, width, RADIUS, view, cruise ? clock : null);
        goLive();
        // with motion on, the lights keep travelling even while the globe is held
        if (onScreen && (cruise || (!drag && Math.hypot(vel.phi, vel.theta) > 0.00002))) draw();
        else last = 0;
      };
      const draw = () => {
        if (!raf) raf = requestAnimationFrame(frame);
      };

      const onDown = (e: PointerEvent) => {
        if (drag || e.button !== 0) return;
        drag = { id: e.pointerId, x: e.clientX, y: e.clientY, t: e.timeStamp };
        vel.phi = vel.theta = 0;
        canvas.setPointerCapture(e.pointerId);
        canvas.style.cursor = "grabbing";
      };
      const onMove = (e: PointerEvent) => {
        if (!drag || e.pointerId !== drag.id) return;
        const perPx = 1 / (width * RADIUS); // the surface stays under the finger
        const dPhi = (e.clientX - drag.x) * perPx;
        const dTheta = (e.clientY - drag.y) * perPx;
        const dt = Math.max(e.timeStamp - drag.t, 1);
        vel.phi += (dPhi / dt - vel.phi) * 0.4;
        vel.theta += (dTheta / dt - vel.theta) * 0.4;
        drag.x = e.clientX;
        drag.y = e.clientY;
        drag.t = e.timeStamp;
        turn(dPhi, dTheta);
        draw();
      };
      const onEnd = (e: PointerEvent) => {
        if (!drag || e.pointerId !== drag.id) return;
        // held still before letting go, or the browser took over to scroll: no glide
        const still = e.type === "pointercancel" || e.timeStamp - drag.t > 80;
        if (still || !cruise) vel.phi = vel.theta = 0;
        drag = null;
        canvas.style.cursor = "grab";
        draw();
      };

      const ro = new ResizeObserver(() => {
        if (!canvas.offsetWidth || canvas.offsetWidth === width) return;
        width = canvas.offsetWidth;
        globe.update({ width, height: width });
        fitRoutes();
        if (live) draw();
      });
      ro.observe(canvas);

      const io = new IntersectionObserver(([e]) => {
        onScreen = e.isIntersecting;
        if (onScreen && live) draw();
      });
      io.observe(canvas);

      // The map texture decodes asynchronously: give it a moment, then set off.
      const setOff = window.setTimeout(() => {
        if (!cruise) return;
        vel.phi = 0.00003;
        draw();
      }, 400);

      const onVisible = () => {
        if (live && !document.hidden) draw();
      };
      const onLost = () => {
        live = false;
        canvas.style.opacity = routes.style.opacity = "0";
        onLiveRef.current?.(false);
      };

      canvas.addEventListener("pointerdown", onDown);
      canvas.addEventListener("pointermove", onMove);
      canvas.addEventListener("pointerup", onEnd);
      canvas.addEventListener("pointercancel", onEnd);
      canvas.addEventListener("webglcontextlost", onLost);
      document.addEventListener("visibilitychange", onVisible);

      teardown = () => {
        clearTimeout(setOff);
        cancelAnimationFrame(raf);
        io.disconnect();
        ro.disconnect();
        canvas.removeEventListener("pointerdown", onDown);
        canvas.removeEventListener("pointermove", onMove);
        canvas.removeEventListener("pointerup", onEnd);
        canvas.removeEventListener("pointercancel", onEnd);
        canvas.removeEventListener("webglcontextlost", onLost);
        document.removeEventListener("visibilitychange", onVisible);
        globe.destroy();
      };
    };

    // WebGL setup is the heaviest thing on the page: wait until it is idle.
    const hasIdle = "requestIdleCallback" in window;
    const idle = hasIdle
      ? window.requestIdleCallback(start, { timeout: 900 })
      : setTimeout(start, 300);
    return () => {
      cancelled = true;
      if (hasIdle) window.cancelIdleCallback(idle as number);
      else clearTimeout(idle);
      teardown?.();
    };
  }, []);

  return (
    <div className={cn("relative h-full w-full", className)}>
      <canvas
        ref={canvasRef}
        aria-label="Planeta Tierra 3D interactivo con rutas desde Costa Rica"
        style={{
          width: "100%",
          height: "100%",
          cursor: "grab",
          contain: "layout paint size",
          opacity: 0,
          touchAction: "pan-y",
        }}
      />
      <canvas
        ref={routesRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full"
        style={{ opacity: 0 }}
      />
    </div>
  );
}
