"use client";

import { useEffect, useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Locale } from "@/lib/i18n/config";
import { EASE } from "@/lib/motion/easings";
import { usePrefersReducedMotion } from "@/lib/motion/reduced";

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
 * The hero line. "pensarlo" is drawn as an outline — an idea, still a sketch —
 * and the verb that answers it is solid and lit: the idea made real. The verb
 * rolls through what I do with an idea and always comes back to "crearlo".
 */
export function MindPhrase({ locale }: { locale: Locale }) {
  const c = COPY[locale];
  const reduced = usePrefersReducedMotion();
  const [i, setI] = useState(0);

  useEffect(() => {
    if (reduced) return;
    // "crearlo" stays longest; the others pass by
    const t = setTimeout(() => setI((v) => (v + 1) % c.verbs.length), i === 0 ? 3600 : 1700);
    return () => clearTimeout(t);
  }, [i, reduced, c.verbs.length]);

  const [first, ...rest] = c.think.split(" ");
  const last = rest.pop() ?? "";

  return (
    <p className="text-balance text-[1.35rem] font-medium leading-tight text-text sm:text-[2rem]">
      <span className="sr-only">
        {c.think} {c.lead} {c.verbs[0]}
      </span>
      <span aria-hidden>
        <span className="text-muted">
          {first} {rest.join(" ")}{" "}
        </span>
        <span
          className="text-transparent [-webkit-text-stroke:1px_rgba(236,237,242,0.75)]"
          style={{ fontWeight: 600 }}
        >
          {last}
        </span>
        <br />
        {c.lead}{" "}
        <span className="relative inline-grid overflow-hidden align-bottom">
          {/* invisible longest verb keeps the line from jumping */}
          <span className="invisible col-start-1 row-start-1 font-semibold">
            {c.verbs.reduce((a, b) => (b.length > a.length ? b : a))}
          </span>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={c.verbs[i]}
              initial={{ y: "100%", opacity: 0, filter: "blur(6px)" }}
              animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
              exit={{ y: "-100%", opacity: 0, filter: "blur(6px)" }}
              transition={{ duration: 0.55, ease: EASE.out }}
              className="col-start-1 row-start-1 bg-gradient-to-r from-[#9fe3ee] via-[#c9d1ff] to-[#f0b45a] bg-clip-text font-semibold text-transparent"
            >
              {c.verbs[i]}
            </motion.span>
          </AnimatePresence>
        </span>
      </span>
    </p>
  );
}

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
      className="pointer-events-none absolute inset-[1%] z-[1] overflow-visible motion-safe:[animation:orbit-spin_70s_linear_infinite_reverse]"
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
