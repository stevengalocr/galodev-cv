"use client";

import { useEffect, useRef } from "react";
import { VIRAL_REELS, compactNumber, type ViralReel } from "@/content/social";
import type { Locale } from "@/lib/i18n/config";
import { usePrefersReducedMotion } from "@/lib/motion/reduced";
import { liveClips } from "./live-clips";
import { cn } from "@/lib/utils/cn";

const COLUMNS = 7;
/** Videos decoding at the same time. Phones drop the whole tab well before 15. */
const MAX_CLIPS = { touch: 3, desktop: 12 };

/**
 * A living wall of my real reels: tilted columns of looping clips drifting up
 * and down, each with its real view count. Pure background — decorative, so it
 * is hidden from assistive tech and never takes a tap.
 *
 * The wall is made of posters; a few of them come alive as video (see
 * live-clips.ts), and the whole thing is let go once it is off screen.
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
    let stop: (() => void) | undefined;
    const io = new IntersectionObserver(
      ([e]) => root.setAttribute("data-offscreen", e.isIntersecting ? "false" : "true"),
      { rootMargin: "400px 0px" },
    );
    io.observe(root);
    const start = () => {
      const touch = window.matchMedia("(pointer: coarse)").matches;
      const slots = Array.from(root.querySelectorAll<HTMLElement>("[data-clip]"));
      stop = liveClips(slots, touch ? MAX_CLIPS.touch : MAX_CLIPS.desktop);
    };
    // never before the page itself finished loading
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      io.disconnect();
      stop?.();
    };
  }, [reduced]);

  // Deal the reels like cards: each one lives in a single column, so the same
  // video is never on screen twice. The most watched land first on every column.
  const columns = Array.from({ length: COLUMNS }, (_, ci) =>
    VIRAL_REELS.filter((_, i) => i % COLUMNS === ci),
  );

  return (
    <div
      ref={wallRef}
      aria-hidden
      data-wall
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      style={{ opacity: intensity }}
    >
      <div className="absolute -inset-x-[20%] -inset-y-[10%] flex justify-center gap-3 [transform:rotate(-9deg)_scale(1.08)] sm:gap-5">
        {columns.map((reels, ci) => (
          <div
            key={ci}
            className={cn(
              // vw fills the width with 3/5/7 columns; 14lvh keeps five cards taller
              // than the screen, so a loop never shows the same reel twice
              "w-[max(30vw,14lvh)] shrink-0 md:w-[max(19vw,14lvh)] xl:w-[max(14.5vw,14lvh)]",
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
                  <ReelCard reel={r} locale={locale} column={ci} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ReelCard({ reel, locale, column }: { reel: ViralReel; locale: Locale; column: number }) {
  return (
    <figure className="relative aspect-[9/16] overflow-hidden rounded-2xl border border-white/10 bg-[#0b0c14] shadow-[0_20px_60px_-20px_rgba(0,0,0,0.9)]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/reels/${reel.slug}.jpg`}
        alt=""
        width={240}
        height={426}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover"
      />
      {/* live-clips puts the video here, over its own poster */}
      <div data-clip={`/reels/${reel.slug}.mp4`} data-column={column} className="absolute inset-0" />
      <span className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/85 to-transparent" />
      <figcaption className="absolute inset-x-2 bottom-2">
        {reel.views !== undefined && (
          <span className="mb-1 inline-flex items-center gap-1 rounded-full bg-black/55 px-2 py-0.5 font-mono text-[0.62rem] font-semibold text-white ring-1 ring-white/15 sm:text-[0.7rem]">
            <svg viewBox="0 0 8 10" className="h-2 w-2 text-[#25f4ee]" aria-hidden><path d="M1 1l6 4-6 4z" fill="currentColor" /></svg>
            {compactNumber(reel.views, locale)}
          </span>
        )}
        <span className="block truncate font-mono text-[0.55rem] text-white/60 sm:text-[0.62rem]">
          @galodev
        </span>
      </figcaption>
    </figure>
  );
}
