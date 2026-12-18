"use client";

import { useEffect, useRef } from "react";

/**
 * Marks an element `data-offscreen="true"` while it is out of view, so the
 * CSS loops inside it (marquees, walls, sweeps) stop costing frames during
 * scroll. See the matching rule in globals.css.
 */
export function useOffscreenPause<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => el.setAttribute("data-offscreen", e.isIntersecting ? "false" : "true"),
      { rootMargin: "80px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

/** Wrapper form, for server components that host CSS-only animation. */
export function PauseOffscreen({ className, children }: { className?: string; children: React.ReactNode }) {
  const ref = useOffscreenPause<HTMLDivElement>();
  return (
    <div ref={ref} aria-hidden className={className}>
      {children}
    </div>
  );
}
