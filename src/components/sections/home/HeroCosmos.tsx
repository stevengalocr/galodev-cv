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
import { PauseOffscreen } from "@/lib/motion/offscreen";
import { MindRing } from "./HeroMind";

const FIRST = "STEVEN GALO";
const LAST = "GALODEV";

/**
 * The stack, scattered through the sky like stars, clear of the planet and the
 * copy. [name, x%, y%] of the hero; phones and tablets have their own sky.
 */
const SKY_WIDE: [string, number, number][] = [
  ["TypeScript", 7, 17], ["React", 25, 23], ["Supabase", 41, 13], ["Docker", 50, 27],
  [".NET", 94, 18], ["Angular", 5, 85], ["Go", 21, 91], ["PostgreSQL", 35, 82],
  ["Node.js", 47, 74], ["Azure", 58, 89], ["C#", 80, 94], ["Next.js", 93, 83],
];
const SKY_TALL: [string, number, number][] = [
  ["TypeScript", 5, 12], [".NET", 85, 13], ["Go", 4, 43], ["React", 84, 44], ["Next.js", 80, 64],
];

/**
 * "Cosmos" hero: the Earth (marker on Costa Rica) and the phrase around it,
 * with the stack as faint stars in the background. The planet is on screen
 * from the first paint as a still; the live WebGL globe takes over in place,
 * from the same view.
 */
export function HeroCosmos({ locale, dict }: { locale: Locale; dict: Dict }) {
  const reduced = usePrefersReducedMotion();
  const [globeLive, setGlobeLive] = useState(false);

  return (
    <section className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden px-5 pb-8 pt-20 sm:px-8 sm:pb-0 sm:pt-16">
      <Sky words={SKY_TALL} className="lg:hidden" />
      <Sky words={SKY_WIDE} className="hidden lg:block" />
      <div className="relative mx-auto grid w-full max-w-page items-center gap-7 sm:gap-10 lg:grid-cols-[1fr_1fr] xl:gap-4">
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

        {/* ── the Earth and the phrase ──────────────── */}
        <div className="order-1 select-none lg:order-2">
          <div className="relative mx-auto aspect-square w-[min(74vw,40svh)] sm:w-[min(66vw,500px)] lg:w-[min(43vw,70svh,620px)]">
            {/* atmosphere: a wide brand-coloured halo behind the planet */}
            <div
              aria-hidden
              className="absolute inset-[-24%] rounded-full"
              style={{
                background:
                  "radial-gradient(circle at 50% 50%, rgba(79,93,255,0.38) 0%, rgba(34,184,207,0.16) 34%, rgba(139,92,246,0.08) 52%, transparent 68%)",
              }}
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
          </div>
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

function Sky({ words, className }: { words: [string, number, number][]; className: string }) {
  return (
    <PauseOffscreen className={`pointer-events-none absolute inset-0 select-none ${className}`}>
      {words.map(([name, x, y], i) => (
        <span
          key={name}
          className="absolute flex items-center gap-1.5 whitespace-nowrap font-mono text-[0.62rem] text-text opacity-30 motion-safe:[animation:star-word_9s_ease-in-out_infinite] sm:text-xs"
          style={{
            left: `${x}%`,
            top: `${y}%`,
            animationDuration: `${8 + (i % 4) * 1.7}s`,
            animationDelay: `${-((i * 2.3) % 9).toFixed(1)}s`,
          }}
        >
          <span className={`h-[3px] w-[3px] rounded-full ${i % 3 ? "bg-[#9fe3ee]" : "bg-[#f0b45a]"}`} />
          {name}
        </span>
      ))}
    </PauseOffscreen>
  );
}
