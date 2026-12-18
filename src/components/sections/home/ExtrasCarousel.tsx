"use client";

import { EXTRA_BUILDS, type ExtraBuild } from "@/content/extras";
import { ExtraGlyph } from "@/components/ui/ExtraGlyph";
import { useOffscreenPause } from "@/lib/motion/offscreen";
import type { Locale } from "@/lib/i18n/config";
import { resolveBilingual } from "@/lib/i18n/resolve";

/**
 * Bots, agents and in-house apps as one row that glides sideways on its own —
 * a glance, not a list. Hover (or a press on touch) holds it still; edges fade
 * into the page. Under reduced motion it becomes a plain swipeable row.
 */
export function ExtrasCarousel({ locale }: { locale: Locale }) {
  const trackRef = useOffscreenPause<HTMLDivElement>();
  return (
    <div className="mt-8 sm:mt-12">
      <p className="mono-label flex items-center gap-2">
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#5ed3a6] shadow-[0_0_10px_#5ed3a6]" />
        {locale === "es"
          ? `Además: ${EXTRA_BUILDS.length} bots y apps`
          : `Plus: ${EXTRA_BUILDS.length} bots and apps`}
      </p>

      <div ref={trackRef} className="group relative -mx-5 mt-4 overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] sm:-mx-8 motion-reduce:overflow-x-auto">
        <ul className="flex w-max motion-safe:[animation:extras-marquee_55s_linear_infinite] group-hover:[animation-play-state:paused] group-active:[animation-play-state:paused]">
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
    <li aria-hidden={ghost || undefined} className="w-[15.5rem] shrink-0 pl-4 sm:w-[17.5rem] sm:pl-5">
      <article
        style={{ ["--tone" as string]: b.tone }}
        className="relative h-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0b0c14]/90 p-4 transition-colors duration-300 hover:border-white/20"
      >
        {/* soft brand glow in the corner */}
        <span
          aria-hidden
          className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full opacity-25 blur-2xl"
          style={{ background: "var(--tone)" }}
        />
        <div className="relative flex items-center gap-3" style={{ color: "var(--tone)" }}>
          <ExtraGlyph icon={b.icon} className="h-10 w-10 shrink-0" />
          <div className="min-w-0">
            <h3 className="truncate text-sm font-semibold text-text">{b.name}</h3>
            <p className="font-mono text-[0.6rem] uppercase tracking-wide" style={{ color: "var(--tone)" }}>
              {resolveBilingual(b.kind, locale)}
            </p>
          </div>
        </div>
        <p className="relative mt-3 line-clamp-2 text-pretty text-[0.8rem] leading-snug text-muted">
          {resolveBilingual(b.what, locale)}
        </p>
        <p className="relative mt-3 font-mono text-[0.62rem] text-faint">{b.tech}</p>
      </article>
    </li>
  );
}
