"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dict } from "@/lib/i18n/dictionaries";
import { EASE } from "@/lib/motion/easings";
import { usePrefersReducedMotion } from "@/lib/motion/reduced";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/motion/Magnetic";
import { Globe } from "@/components/motion/Globe";
import { MindRing } from "./HeroMind";

const FIRST = "STEVEN GALO";
const LAST = "GALODEV";

/** The stack, on a circle around the planet. Phones show the first six. */
const STACK = [
  ".NET", "TypeScript", "Next.js", "Go", "Angular", "React",
  "Supabase", "PostgreSQL", "Azure", "Docker", "Node.js", "C#",
];

/** Even positions on a circle of radius `r` (% of the stage), from `from` degrees. */
function onCircle(i: number, n: number, r: number, from: number) {
  const a = ((from + (i * 360) / n) * Math.PI) / 180;
  return {
    left: `${(50 + r * Math.cos(a)).toFixed(2)}%`,
    top: `${(50 + r * Math.sin(a)).toFixed(2)}%`,
  };
}

/**
 * "Cosmos" hero: the Earth (marker on Costa Rica) inside two concentric
 * circles, the phrase and the stack. Everything stands still except the planet
 * when somebody drags it. It is on screen from the first paint as a still; the
 * live WebGL globe replaces it in place, with the same view.
 */
export function HeroCosmos({ locale, dict }: { locale: Locale; dict: Dict }) {
  const reduced = usePrefersReducedMotion();
  const [globeLive, setGlobeLive] = useState(false);

  return (
    <section className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden px-5 pb-8 pt-20 sm:px-8 sm:pb-0 sm:pt-16">
      <div className="mx-auto grid w-full max-w-page items-center gap-7 sm:gap-10 lg:grid-cols-[1fr_1fr] xl:gap-4">
        {/* ── copy ─────────────────────────────────────────────── */}
        <div className="relative z-10 order-2 lg:order-1">
          <motion.p
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE.out }}
            className="mono-label mb-4 flex items-center gap-2 sm:mb-6"
          >
            <span className="inline-block h-px w-8 bg-accent" />
            {dict.home.role} · Costa Rica
          </motion.p>

          <h1 className="select-none font-semibold leading-none">
            <span className="sr-only">Steven Galo · GaloDev</span>
            {/* STEVEN GALO — discreto, arriba */}
            <span
              aria-hidden
              className="flex flex-wrap font-mono text-[clamp(1rem,2.8vw,1.7rem)] font-medium uppercase tracking-[0.42em] text-muted"
            >
              {FIRST.split("").map((ch, i) => (
                <motion.span
                  key={i}
                  initial={reduced ? false : { opacity: 0, y: "0.4em" }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: EASE.out, delay: 0.08 + i * 0.04 }}
                  className="inline-block"
                >
                  {ch === " " ? " " : ch}
                </motion.span>
              ))}
            </span>
            {/* GALODEV — el que sobresale */}
            <span
              aria-hidden
              className="mt-1 flex flex-wrap text-[clamp(2.75rem,8.2vw,7.5rem)] tracking-tighter"
            >
              {LAST.split("").map((ch, i) => (
                <motion.span
                  key={i}
                  initial={reduced ? false : { opacity: 0, y: "0.4em" }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: EASE.out, delay: 0.5 + i * 0.07 }}
                  className="inline-block"
                >
                  {ch}
                </motion.span>
              ))}
            </span>
          </h1>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE.out, delay: 0.55 }}
            className="mt-4 flex max-w-xl flex-col gap-4 sm:mt-7 sm:gap-8"
          >
            <p className="text-pretty text-base text-muted sm:text-xl">{dict.home.heroLead}</p>
            <div className="flex flex-wrap items-center gap-3">
              <Magnetic>
                <Button href={`/${locale}#work`} variant="solid">
                  {dict.cta.viewWork}
                  <ArrowDown className="h-4 w-4" />
                </Button>
              </Magnetic>
              <Magnetic>
                <Button href={`/${locale}/contact`} variant="ghost">
                  {dict.cta.getInTouch}
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
              </Magnetic>
            </div>
          </motion.div>
        </div>

        {/* ── the Earth, the phrase and the stack ──────────────── */}
        <div className="order-1 pt-3 lg:order-2 lg:pt-0">
          <div className="relative mx-auto aspect-square w-[min(60vw,34svh)] sm:w-[min(62vw,440px)] lg:w-[min(38vw,56svh,560px)]">
            {/* atmosphere: a wide brand-coloured halo behind the planet */}
            <div
              aria-hidden
              className="absolute inset-[-24%] rounded-full"
              style={{
                background:
                  "radial-gradient(circle at 50% 50%, rgba(79,93,255,0.38) 0%, rgba(34,184,207,0.16) 34%, rgba(139,92,246,0.08) 52%, transparent 68%)",
              }}
            />

            {/* the circle the stack sits on */}
            <div
              aria-hidden
              className="absolute inset-[-14%] rounded-full border border-[#7c8cff]/20 md:inset-[-10%]"
            />

            <MindRing locale={locale} />

            <div className="absolute inset-[1%] z-[2]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/globe-still.webp"
                alt=""
                aria-hidden
                fetchPriority="high"
                decoding="async"
                className={`pointer-events-none absolute inset-0 h-full w-full ${globeLive ? "invisible" : ""}`}
              />
              <Globe onLive={setGlobeLive} />
              {/* rim light on the lit side + soft shade on the far side: gives the sphere volume */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-[10%] rounded-full"
                style={{
                  background:
                    "radial-gradient(circle at 30% 26%, rgba(159,227,238,0.16), transparent 42%), radial-gradient(circle at 78% 82%, rgba(5,6,14,0.55), transparent 58%)",
                  boxShadow:
                    "inset 0 0 0 1px rgba(124,140,255,0.22), 0 0 60px -6px rgba(79,93,255,0.55)",
                }}
              />
            </div>

            <StackCircle labels={STACK.slice(0, 6)} r={64} from={0} className="md:hidden" />
            <StackCircle labels={STACK} r={60} from={15} className="hidden md:block" />
          </div>

          {/* where it all ships from, and the one thing to do here */}
          <p className="relative z-[4] mx-auto mt-12 flex w-fit items-center gap-2 whitespace-nowrap font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted sm:mt-20 sm:text-[0.68rem]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#f0b45a]" />
            San José, CR
            <svg aria-hidden viewBox="0 0 28 10" className="ml-2 h-2.5 w-7 text-accent" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 1.5 1.5 5 5 8.5M23 1.5 26.5 5 23 8.5M2 5q12 4 24 0" />
            </svg>
            {locale === "es" ? "Gira el mundo" : "Spin the world"}
          </p>
        </div>
      </div>

      {/* scroll hint */}
      {!reduced && (
        <motion.div
          aria-hidden
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 sm:block"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-faint"
          >
            scroll
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}

function StackCircle({
  labels,
  r,
  from,
  className,
}: {
  labels: string[];
  r: number;
  from: number;
  className: string;
}) {
  return (
    <div className={`pointer-events-none absolute inset-0 z-[3] ${className}`}>
      {labels.map((label, i) => (
        <span
          key={label}
          style={onCircle(i, labels.length, r, from)}
          className="absolute inline-flex -translate-x-1/2 -translate-y-1/2 items-center whitespace-nowrap rounded-full border border-white/10 bg-[#0c0e1c] px-2.5 py-1 font-mono text-[0.62rem] text-text/80 sm:px-3 sm:text-xs"
        >
          <span
            className={`mr-1.5 h-1 w-1 rounded-full ${i % 2 ? "bg-[#f0b45a]" : "bg-[#9fe3ee]"}`}
          />
          {label}
        </span>
      ))}
    </div>
  );
}
