"use client";

import { useEffect, useRef } from "react";
import { VIRAL_REELS, compactNumber, type ViralReel } from "@/content/social";
import type { Locale } from "@/lib/i18n/config";
import { usePrefersReducedMotion } from "@/lib/motion/reduced";
import { cn } from "@/lib/utils/cn";

/**
 * A living wall of my real reels: tilted columns of looping clips drifting up
 * and down, each with its real view count. Pure background — decorative, so it
 * is hidden from assistive tech and never takes a tap.
 *
 * Only the clips on screen decode: each video plays while it intersects the
 * viewport and pauses (keeping its poster) when it leaves.
 */
export function ViralWall({
  locale,
  className,
  intensity = 0.5,
}: {
  locale: Locale;
  className?: string;
  /** Opacity of the wall (0–1). The section adds its own legibility veil. */
  intensity?: number;
}) {
  const reduced = usePrefersReducedMotion();
  const wallRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = wallRef.current;
    if (!root || reduced) return;
    const videos = Array.from(root.querySelectorAll("video"));
    // Clips carry no src/poster in the HTML: nothing downloads until the wall
    // is about to be seen, and never before the page itself finished loading.
    const arm = (v: HTMLVideoElement) => {
      if (v.dataset.armed) return;
      v.dataset.armed = "1";
      v.poster = v.dataset.poster ?? "";
      v.src = v.dataset.src ?? "";
    };
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const v = e.target as HTMLVideoElement;
          if (e.target === root) {
            root.setAttribute("data-offscreen", e.isIntersecting ? "false" : "true");
            continue;
          }
          if (e.isIntersecting) {
            arm(v);
            v.play().catch(() => {});
          } else {
            v.pause();
          }
        }
      },
      { rootMargin: "200px 0px" },
    );
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      videos.forEach((v) => io.observe(v));
      io.observe(root);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      io.disconnect();
    };
  }, [reduced]);

  // five columns, each starting at a different reel so neighbours never match
  const columns = [0, 3, 6, 1, 4, 7, 2].map((offset) =>
    Array.from({ length: 4 }, (_, i) => VIRAL_REELS[(offset + i * 2) % VIRAL_REELS.length]),
  );

  return (
    <div
      ref={wallRef}
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      style={{ opacity: intensity }}
    >
      <div className="absolute -inset-x-[20%] -inset-y-[10%] flex justify-center gap-3 [transform:rotate(-9deg)_scale(1.08)] sm:gap-5">
        {columns.map((reels, ci) => (
          <div
            key={ci}
            className={cn(
              "w-[30vw] max-w-[11rem] shrink-0 sm:w-[11rem]",
              ci >= 3 && ci < 5 && "hidden md:block",
              ci >= 5 && "hidden xl:block",
            )}
            style={{ marginTop: `${(ci % 2) * -6}rem` }}
          >
            <div
              className="flex flex-col will-change-transform"
              style={
                reduced
                  ? undefined
                  : {
                      animation: `wall-scroll ${46 + ci * 7}s linear infinite`,
                      animationDirection: ci % 2 ? "reverse" : "normal",
                    }
              }
            >
              {/* two copies: the track loops seamlessly at -50% */}
              {[...reels, ...reels].map((r, i) => (
                <div key={`${ci}-${i}`} className="pb-3 sm:pb-5">
                  <ReelCard reel={r} locale={locale} still={reduced} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ReelCard({ reel, locale, still }: { reel: ViralReel; locale: Locale; still: boolean }) {
  return (
    <figure className="relative aspect-[9/16] overflow-hidden rounded-2xl border border-white/10 bg-[#0b0c14] shadow-[0_20px_60px_-20px_rgba(0,0,0,0.9)]">
      {still ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={`/reels/${reel.slug}.jpg`} alt="" loading="lazy" className="h-full w-full object-cover" />
      ) : (
        <video
          className="h-full w-full object-cover"
          data-src={`/reels/${reel.slug}.mp4`}
          data-poster={`/reels/${reel.slug}.jpg`}
          muted
          loop
          playsInline
          preload="none"
        />
      )}
      <span className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/85 to-transparent" />
      <figcaption className="absolute inset-x-2 bottom-2">
        <span className="inline-flex items-center gap-1 rounded-full bg-black/55 px-2 py-0.5 font-mono text-[0.62rem] font-semibold text-white ring-1 ring-white/15 sm:text-[0.7rem]">
          <svg viewBox="0 0 8 10" className="h-2 w-2" aria-hidden><path d="M1 1l6 4-6 4z" fill="currentColor" /></svg>
          {compactNumber(reel.views, locale)}
        </span>
        <span className="mt-1 block truncate font-mono text-[0.55rem] text-white/60 sm:text-[0.62rem]">
          {reel.account}
        </span>
      </figcaption>
    </figure>
  );
}
