"use client";

import { useEffect, useRef } from "react";
import { EXTRA_BUILDS, type ExtraBuild } from "@/content/extras";
import { ExtraGlyph } from "@/components/ui/ExtraGlyph";
import type { Locale } from "@/lib/i18n/config";
import { resolveBilingual } from "@/lib/i18n/resolve";
import { usePrefersReducedMotion } from "@/lib/motion/reduced";

/** Auto-glide speed, in px per second. */
const SPEED = 28;

/**
 * Bots, agents and in-house apps as one row that glides sideways on its own
 * and can be grabbed: drag with the mouse or swipe with a finger, let go and
 * it coasts with inertia before picking its own pace back up. The row is two
 * copies of the list, wrapped seamlessly, so it never runs out.
 *
 * Driven by one rAF loop writing a single transform; it sleeps while the row
 * is off screen. Vertical swipes still scroll the page (touch-action: pan-y).
 */
export function ExtrasCarousel({ locale }: { locale: Locale }) {
  const reduced = usePrefersReducedMotion();
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    let x = 0; // current offset (px, negative = moved left)
    let velocity = 0; // px/s while coasting after a drag
    let dragging = false;
    let hovered = false;
    let lastPointerX = 0;
    let lastPointerT = 0;
    let startX = 0;
    let moved = 0;
    let onScreen = true;
    let raf = 0;
    let last = performance.now();

    const half = () => track.scrollWidth / 2;
    // keep the offset inside (-half, 0]: the second copy takes over seamlessly
    const wrap = (v: number) => {
      const h = half();
      if (!h) return v;
      let r = v % h;
      if (r > 0) r -= h;
      return r;
    };
    const paint = () => {
      track.style.transform = `translate3d(${x}px,0,0)`;
    };

    const loop = (now: number) => {
      const dt = Math.min(now - last, 64) / 1000;
      last = now;
      if (onScreen && !dragging) {
        if (Math.abs(velocity) > 4) {
          x += velocity * dt;
          velocity *= Math.pow(0.05, dt); // coast, then settle
        } else {
          velocity = 0;
          if (!reduced && !hovered) x -= SPEED * dt;
        }
        x = wrap(x);
        paint();
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onDown = (e: PointerEvent) => {
      dragging = true;
      velocity = 0;
      startX = lastPointerX = e.clientX;
      lastPointerT = performance.now();
      moved = 0;
      viewport.setPointerCapture(e.pointerId);
      viewport.style.cursor = "grabbing";
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const now = performance.now();
      const dx = e.clientX - lastPointerX;
      x = wrap(x + dx);
      paint();
      const dt = Math.max(now - lastPointerT, 1) / 1000;
      velocity = velocity * 0.6 + (dx / dt) * 0.4;
      lastPointerX = e.clientX;
      lastPointerT = now;
      moved = Math.abs(e.clientX - startX);
    };
    const onUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      if (performance.now() - lastPointerT > 90) velocity = 0; // held still before letting go
      velocity = Math.max(-2400, Math.min(2400, velocity));
      if (viewport.hasPointerCapture(e.pointerId)) viewport.releasePointerCapture(e.pointerId);
      viewport.style.cursor = "";
    };
    // a drag is not a click on whatever was under the finger
    const onClick = (e: MouseEvent) => {
      if (moved > 6) {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    const onEnter = () => (hovered = true);
    const onLeave = () => (hovered = false);

    viewport.addEventListener("pointerdown", onDown);
    viewport.addEventListener("pointermove", onMove);
    viewport.addEventListener("pointerup", onUp);
    viewport.addEventListener("pointercancel", onUp);
    viewport.addEventListener("click", onClick, true);
    viewport.addEventListener("mouseenter", onEnter);
    viewport.addEventListener("mouseleave", onLeave);

    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      last = performance.now();
    });
    io.observe(viewport);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      viewport.removeEventListener("pointerdown", onDown);
      viewport.removeEventListener("pointermove", onMove);
      viewport.removeEventListener("pointerup", onUp);
      viewport.removeEventListener("pointercancel", onUp);
      viewport.removeEventListener("click", onClick, true);
      viewport.removeEventListener("mouseenter", onEnter);
      viewport.removeEventListener("mouseleave", onLeave);
    };
  }, [reduced]);

  return (
    <div className="mt-8 sm:mt-12">
      <p className="mono-label flex items-center gap-2">
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#5ed3a6] shadow-[0_0_10px_#5ed3a6]" />
        {locale === "es"
          ? `Además: ${EXTRA_BUILDS.length} bots y apps`
          : `Plus: ${EXTRA_BUILDS.length} bots and apps`}
      </p>

      <div
        ref={viewportRef}
        className="relative -mx-5 mt-4 cursor-grab select-none overflow-hidden py-3 [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)] [touch-action:pan-y] sm:-mx-8"
      >
        <ul ref={trackRef} className="flex w-max will-change-transform">
          {[...EXTRA_BUILDS, ...EXTRA_BUILDS].map((b, i) => (
            <ExtraCard key={b.name + i} build={b} locale={locale} ghost={i >= EXTRA_BUILDS.length} />
          ))}
        </ul>
      </div>
    </div>
  );
}

function ExtraCard({ build: b, locale, ghost }: { build: ExtraBuild; locale: Locale; ghost: boolean }) {
  return (
    <li aria-hidden={ghost || undefined} className="flex w-[16.5rem] shrink-0 pl-4 sm:w-[18rem] sm:pl-5">
      <article
        style={{
          ["--tone" as string]: b.tone,
          // glow painted as a gradient, not a blurred layer: clips cleanly to the
          // rounded corners on every browser and costs nothing to composite
          backgroundImage: `radial-gradient(120% 90% at 100% 0%, color-mix(in srgb, ${b.tone} 16%, transparent), transparent 55%)`,
        }}
        className="relative flex w-full flex-col rounded-2xl border border-white/[0.08] bg-[#0b0c14] p-4 transition-colors duration-300 hover:border-white/20"
      >
        <div className="flex items-center gap-3" style={{ color: "var(--tone)" }}>
          <ExtraGlyph icon={b.icon} className="h-10 w-10 shrink-0" />
          <div className="min-w-0">
            <h3 className="text-pretty text-sm font-semibold leading-tight text-text">{b.name}</h3>
            <p className="mt-0.5 font-mono text-[0.6rem] uppercase tracking-wide" style={{ color: "var(--tone)" }}>
              {resolveBilingual(b.kind, locale)}
            </p>
          </div>
        </div>
        <p className="mt-3 flex-1 text-pretty text-[0.8rem] leading-snug text-muted">
          {resolveBilingual(b.what, locale)}
        </p>
        <p className="mt-3 font-mono text-[0.62rem] text-faint">{b.tech}</p>
      </article>
    </li>
  );
}
