"use client";

import { Component, useEffect, useRef, useState, type ReactNode } from "react";

/** Background art must never take the page down: if it fails, it just isn't there. */
export class Decorative extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/**
 * Decorative background built only after the page has loaded and the visitor is
 * a screen or two away, so it never competes with the content. It fills its
 * positioned parent: mounting it moves nothing.
 */
export function LateBackdrop({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || near) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), {
      rootMargin: "1200px 0px",
    });
    const start = () => io.observe(el);
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      io.disconnect();
    };
  }, [near]);

  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0 -z-20">
      {near && <Decorative>{children}</Decorative>}
    </div>
  );
}
