"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { ArrowUpRight, Instagram, Zap } from "lucide-react";
import { AUTOMATED_VIEWS, SOCIAL_ACCOUNTS, SOCIAL_ASOF, compactNumber } from "@/content/social";
import type { Locale } from "@/lib/i18n/config";
import { resolveBilingual } from "@/lib/i18n/resolve";
import { usePrefersReducedMotion } from "@/lib/motion/reduced";

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5" />
      <path d="M14 3c.4 2.6 2.3 4.5 5 4.8" />
    </svg>
  );
}

/** Counts up to `to` once in view, printing it compact ("35,8 mil"). */
function Counter({ to, locale }: { to: number; locale: Locale }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduced = usePrefersReducedMotion();
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduced) return setN(to);
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 1600);
      setN(to * (1 - Math.pow(1 - p, 4)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduced, to]);

  // keep the final text width stable while counting
  return (
    <span ref={ref} className="tabular-nums">
      {compactNumber(n >= to ? to : to >= 10000 ? Math.round(n / 100) * 100 : Math.round(n), locale)}
    </span>
  );
}

/** The audience, in real numbers, right under the bio. */
export function SocialStats({ locale }: { locale: Locale }) {
  const cards = [
    ...SOCIAL_ACCOUNTS.map((a) => ({
      key: a.handle,
      href: a.url,
      icon: a.platform === "TikTok" ? <TikTokIcon className="h-4 w-4" /> : <Instagram className="h-4 w-4" strokeWidth={1.75} />,
      tone: a.platform === "TikTok" ? "#25f4ee" : "#ff5d8f",
      title: `${a.platform} ${a.handle}`,
      value: a.value,
      unit: resolveBilingual(a.unit, locale),
      extra: a.extra ? { value: a.extra.value, unit: resolveBilingual(a.extra.unit, locale) } : undefined,
    })),
    {
      key: "auto",
      href: undefined,
      icon: <Zap className="h-4 w-4" strokeWidth={1.75} />,
      tone: "#f0b45a",
      title: locale === "es" ? "Canales automáticos" : "Automated channels",
      value: AUTOMATED_VIEWS.value,
      unit: locale === "es" ? "vistas" : "views",
      extra: { value: AUTOMATED_VIEWS.reels, unit: locale === "es" ? "reels publicados solos" : "reels posted on their own" },
    },
  ];

  const [y, m, d] = SOCIAL_ASOF.split("-");
  return (
    <div className="mt-7">
      <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
        {cards.map((c) => {
          const body = (
            <>
              <span className="flex items-center justify-between gap-2">
                <span className="flex min-w-0 items-center gap-2 text-[0.7rem] text-muted">
                  <span style={{ color: c.tone }}>{c.icon}</span>
                  <span className="truncate">
                    <span className="sm:hidden">{c.key === "auto" ? c.title : c.title.split(" ")[0]}</span>
                    <span className="hidden sm:inline">{c.title}</span>
                  </span>
                </span>
                {c.href && (
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-faint transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                )}
              </span>
              <span className="mt-2 flex flex-wrap items-baseline gap-x-1.5">
                <span className="whitespace-nowrap text-xl font-semibold tracking-tight text-text sm:text-3xl">
                  <Counter to={c.value} locale={locale} />
                </span>
                <span className="text-xs text-muted">{c.unit}</span>
              </span>
              {c.extra && (
                <span className="mt-0.5 block font-mono text-[0.65rem] text-faint">
                  {compactNumber(c.extra.value, locale)} {c.extra.unit}
                </span>
              )}
              <span
                aria-hidden
                className="pointer-events-none absolute -bottom-8 -right-8 h-20 w-20 rounded-full opacity-20 blur-2xl"
                style={{ background: c.tone }}
              />
            </>
          );
          const cls =
            "group relative block overflow-hidden rounded-2xl border border-white/[0.08] bg-black/45 p-3.5 backdrop-blur-md transition-colors duration-200 sm:p-4";
          return (
            <li key={c.key} className={c.key === "auto" ? "col-span-2 sm:col-span-1" : undefined}>
              {c.href ? (
                <a href={c.href} target="_blank" rel="noopener noreferrer" className={`${cls} hover:border-white/20`}>
                  {body}
                </a>
              ) : (
                <div className={cls}>{body}</div>
              )}
            </li>
          );
        })}
      </ul>
      <p className="mt-2 font-mono text-[0.6rem] text-faint">
        {locale === "es" ? `Cifras reales al ${d}/${m}/${y}` : `Real figures as of ${y}-${m}-${d}`}
      </p>
    </div>
  );
}
