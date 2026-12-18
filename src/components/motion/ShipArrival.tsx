"use client";

import { motion } from "framer-motion";
import type { Locale } from "@/lib/i18n/config";

/** How long the ship takes to reach the planet. The hero waits for this. */
export const ARRIVAL_MS = 1700;

/**
 * The intro of the planet: a small ship comes in from deep space along a
 * curve, shrinking as it falls toward where the Earth will be, and touches
 * down with a pulse — while, behind it, the WebGL globe compiles and renders
 * its first frames out of sight. Only transform and opacity animate.
 */
export function ShipArrival({ locale }: { locale: Locale }) {
  const t = ARRIVAL_MS / 1000;
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-[6]">
      {/* the ship + its light trail, heading down-right toward the center */}
      <motion.div
        className="absolute left-1/2 top-1/2 will-change-transform"
        initial={{ x: "-62vw", y: "-46vw", scale: 1.25, opacity: 0 }}
        animate={{
          x: ["-62vw", "-20vw", "0vw"],
          y: ["-46vw", "-22vw", "0vw"],
          scale: [1.25, 0.85, 0.12],
          opacity: [0, 1, 1, 0],
        }}
        transition={{
          duration: t,
          times: [0, 0.55, 1],
          ease: [0.33, 0, 0.2, 1],
          opacity: { duration: t, times: [0, 0.12, 0.88, 1] },
        }}
      >
        <div className="relative -translate-x-1/2 -translate-y-1/2 rotate-[38deg]">
          <span className="absolute right-[70%] top-1/2 h-[2px] w-28 -translate-y-1/2 rounded-full bg-gradient-to-r from-transparent via-[#45c4d6]/40 to-[#9fe3ee] sm:w-40" />
          <svg viewBox="0 0 48 20" className="relative h-5 w-12 sm:h-6 sm:w-14">
            <defs>
              <linearGradient id="ship-hull" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#7c8cff" />
                <stop offset="1" stopColor="#ecedf2" />
              </linearGradient>
            </defs>
            {/* engine glow */}
            <ellipse cx="6" cy="10" rx="6" ry="3.2" fill="#9fe3ee" opacity=".55" />
            {/* hull: a dart with swept wings */}
            <path d="M8 10 L18 4 L30 6.5 L46 10 L30 13.5 L18 16 Z" fill="url(#ship-hull)" />
            <path d="M18 4 L22 0.5 L26 5.6 Z M18 16 L22 19.5 L26 14.4 Z" fill="#5fa8ff" />
            <path d="M33 8.6 L40 10 L33 11.4 Z" fill="#08090f" opacity=".75" />
          </svg>
        </div>
      </motion.div>

      {/* touchdown: a soft ring opens where the planet appears */}
      <motion.span
        className="absolute left-1/2 top-1/2 h-1/2 w-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#9fe3ee]/60 will-change-transform"
        initial={{ scale: 0.1, opacity: 0 }}
        animate={{ scale: [0.1, 1.5], opacity: [0, 0.9, 0] }}
        transition={{ duration: 0.9, delay: t - 0.15, ease: [0.23, 1, 0.32, 1] }}
      />

      {/* status line, quiet */}
      <motion.p
        className="absolute inset-x-0 top-1/2 mt-16 text-center font-mono text-[0.62rem] uppercase tracking-[0.3em] text-muted sm:mt-24 sm:text-[0.7rem]"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 1, 0] }}
        transition={{ duration: t + 0.2, times: [0, 0.2, 0.75, 1] }}
      >
        {locale === "es" ? "Aterrizando · San José, CR" : "Landing · San José, CR"}
      </motion.p>
    </div>
  );
}
