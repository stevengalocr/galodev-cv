import type { Locale } from "@/lib/i18n/config";

/** How long the ship takes to reach the planet. The hero waits for this. */
export const ARRIVAL_MS = 1700;

/**
 * The intro of the planet: a small ship comes in from deep space along a
 * curve, shrinking as it falls toward where the Earth will be, and touches
 * down with a pulse — while, behind it, the WebGL globe compiles and renders
 * its first frames out of sight.
 *
 * Pure CSS (keyframes in globals.css), rendered on the server: the flight
 * starts at first paint, not after JavaScript loads. Repeat visits in the same
 * session never see it (`html.gd-landed`), nor does reduced motion.
 */
export function ShipArrival({ locale }: { locale: Locale }) {
  return (
    <div aria-hidden className="ship-arrival pointer-events-none absolute inset-0 z-[6]">
      <div className="ship-flight absolute left-1/2 top-1/2">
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
      </div>

      {/* touchdown: a soft ring opens where the planet appears */}
      <span className="ship-touchdown absolute left-1/2 top-1/2 h-1/2 w-1/2 rounded-full border border-[#9fe3ee]/60" />

      <p className="ship-status absolute inset-x-0 top-1/2 mt-16 text-center font-mono text-[0.62rem] uppercase tracking-[0.3em] text-muted sm:mt-24 sm:text-[0.7rem]">
        {locale === "es" ? "Aterrizando · San José, CR" : "Landing · San José, CR"}
      </p>
    </div>
  );
}
