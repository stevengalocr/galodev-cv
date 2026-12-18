"use client";

import { useId } from "react";
import type { Locale } from "@/lib/i18n/config";

const COPY = {
  es: {
    think: "Si puedes pensarlo,",
    lead: "podemos",
    verbs: ["crearlo.", "diseñarlo.", "construirlo.", "lanzarlo."],
    mind: "TODO ESTÁ EN LA MENTE",
  },
  en: {
    think: "If you can think it,",
    lead: "we can",
    verbs: ["create it.", "design it.", "build it.", "ship it."],
    mind: "IT'S ALL IN THE MIND",
  },
} as const;

/**
 * "Todo está en la mente" set on a ring around the planet, turning slowly like
 * one more orbit. The text is fitted to the circle, so it closes on itself.
 */
export function MindRing({ locale }: { locale: Locale }) {
  const id = useId().replace(/:/g, "");
  const r = 47;
  const circumference = 2 * Math.PI * r;
  const phrase = `${COPY[locale].mind}  ·  `;
  return (
    <svg
      aria-hidden
      viewBox="0 0 100 100"
      className="pointer-events-none absolute inset-[1%] z-[1] overflow-visible will-change-transform motion-safe:[animation:orbit-spin_70s_linear_infinite_reverse]"
    >
      <defs>
        <path id={`mind-${id}`} d={`M 50 ${50 - r} a ${r} ${r} 0 1 1 0 ${2 * r} a ${r} ${r} 0 1 1 0 ${-2 * r}`} />
        <linearGradient id={`mind-g-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#9fe3ee" stopOpacity="0.7" />
          <stop offset="0.5" stopColor="#c9d1ff" stopOpacity="0.35" />
          <stop offset="1" stopColor="#f0b45a" stopOpacity="0.7" />
        </linearGradient>
      </defs>
      <text
        fill={`url(#mind-g-${id})`}
        style={{ fontFamily: "var(--font-mono)", fontSize: 3.3 }}
      >
        <textPath href={`#mind-${id}`} textLength={circumference - 1} lengthAdjust="spacing">
          {phrase + phrase + phrase}
        </textPath>
      </text>
    </svg>
  );
}
