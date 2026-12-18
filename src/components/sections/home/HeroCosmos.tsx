"use client";

import { useEffect, useRef, useState } from "react";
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
import { ARRIVAL_MS, ShipArrival } from "@/components/motion/ShipArrival";

/** Whether this page load is the first of the session; decided once per load. */
let firstVisit: boolean | null = null;

const FIRST = "STEVEN GALO";
const LAST = "GALODEV";

/** Languages/stack orbiting the Earth as satellites. belt 0 = outer, 1 = inner. */
const SATELLITES: { label: string; belt: 0 | 1 }[] = [
  { label: "TypeScript", belt: 0 },
  { label: "Next.js", belt: 0 },
  { label: "Angular", belt: 0 },
  { label: "Go", belt: 0 },
  { label: "C#", belt: 0 },
  { label: ".NET", belt: 0 },
  { label: "React", belt: 0 },
  { label: "Supabase", belt: 1 },
  { label: "PostgreSQL", belt: 1 },
  { label: "Azure", belt: 1 },
  { label: "Docker", belt: 1 },
  { label: "Node.js", belt: 1 },
];

const BELT = {
  0: { rx: 0.62, ry: 0.2, speed: 0.00016, tilt: -0.16 }, // outer, slow
  1: { rx: 0.5, ry: 0.3, speed: -0.00023, tilt: 0.35 }, // inner, counter-spin
} as const;

/**
 * "Cosmos" hero: interactive 3D Earth (marker on Costa Rica) with the stack
 * orbiting it as satellites on two fake-3D elliptical belts — chips scale,
 * dim and slip *behind* the globe on the far side of the orbit. One rAF loop
 * drives all transforms (GPU-only). Mobile shows fewer satellites; under
 * reduced-motion the belts are static.
 */
export function HeroCosmos({ locale, dict }: { locale: Locale; dict: Dict }) {
  const reduced = usePrefersReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const chipRefs = useRef<(HTMLSpanElement | null)[]>([]);

  // Intro: on the first visit of a session a ship flies in while the globe
  // warms up out of sight; the planet shows when both the flight is over and
  // the globe has real frames on screen (capped, so nobody waits on a slow GPU).
  const [intro, setIntro] = useState(false);
  const [flown, setFlown] = useState(false);
  const [globeReady, setGlobeReady] = useState(false);
  const landed = flown && globeReady;

  useEffect(() => {
    // decided once per mount (effects may run twice in development)
    if (firstVisit === null) {
      try {
        firstVisit = !sessionStorage.getItem("gd-landed");
        sessionStorage.setItem("gd-landed", "1");
      } catch {
        firstVisit = false;
      }
    }
    const first = firstVisit && !reduced;
    if (!first) {
      setFlown(true);
      const cap = setTimeout(() => setGlobeReady(true), 1500);
      return () => clearTimeout(cap);
    }
    setIntro(true);
    const a = setTimeout(() => setFlown(true), ARRIVAL_MS);
    const cap = setTimeout(() => setGlobeReady(true), ARRIVAL_MS + 1600);
    return () => {
      clearTimeout(a);
      clearTimeout(cap);
    };
  }, [reduced]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const isMobile = window.innerWidth < 768;
    const visible = isMobile ? SATELLITES.slice(0, 6) : SATELLITES;

    const place = (t: number) => {
      const w = stage.offsetWidth;
      const cx = w / 2;
      const cy = w / 2;
      visible.forEach((sat, i) => {
        const el = chipRefs.current[i];
        if (!el) return;
        const cfg = BELT[sat.belt];
        const beltMates = visible.filter((s) => s.belt === sat.belt);
        const idxInBelt = beltMates.indexOf(sat);
        const base = (idxInBelt / beltMates.length) * Math.PI * 2;
        const angle = base + t * cfg.speed;
        // ellipse point, then tilt the ellipse axes
        const ex = Math.cos(angle) * cfg.rx * w;
        const ey = Math.sin(angle) * cfg.ry * w;
        const x = ex * Math.cos(cfg.tilt) - ey * Math.sin(cfg.tilt);
        const y = ex * Math.sin(cfg.tilt) + ey * Math.cos(cfg.tilt);
        const depth = Math.sin(angle); // >0 front, <0 behind the globe
        const scale = 0.82 + 0.18 * depth;
        el.style.transform = `translate(-50%,-50%) translate(${cx + x}px, ${cy + y}px) scale(${scale})`;
        el.style.zIndex = depth > 0 ? "3" : "1";
        el.style.opacity = String(0.35 + 0.65 * ((depth + 1) / 2));
      });
    };

    if (reduced) {
      place(0); // static belts
      const onResize = () => place(0);
      window.addEventListener("resize", onResize);
      return () => window.removeEventListener("resize", onResize);
    }

    let onScreen = true;
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
    });
    io.observe(stage);

    let raf = 0;
    const loop = (t: number) => {
      if (!document.hidden && onScreen) place(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [reduced]);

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
                  initial={reduced ? false : { opacity: 0, y: "0.4em", filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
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
                  initial={reduced ? false : { opacity: 0, y: "0.4em", filter: "blur(14px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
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

        {/* ── the Earth + orbiting stack ───────────────────────── */}
        <motion.div
          initial={reduced ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: EASE.out, delay: 0.25 }}
          className="order-1 lg:order-2"
        >
          <div
            ref={stageRef}
            className="relative mx-auto aspect-square w-[min(76vw,36svh)] sm:w-full sm:max-w-[460px] lg:max-w-[600px] xl:max-w-[660px]"
          >
            {intro && !landed && <ShipArrival locale={locale} />}
            <div
              className={`absolute inset-0 transition-[opacity,transform] duration-[1100ms] ease-[cubic-bezier(0.23,1,0.32,1)] ${
                landed ? "scale-100 opacity-100" : "scale-[0.9] opacity-0"
              }`}
            >
            {/* atmosphere: a wide brand-coloured halo behind the planet */}
            <div
              aria-hidden
              className="absolute inset-[-18%] rounded-full will-change-transform motion-safe:[animation:halo-breathe_9s_ease-in-out_infinite]"
              style={{
                background:
                  "radial-gradient(circle at 50% 50%, rgba(79,93,255,0.38) 0%, rgba(34,184,207,0.16) 34%, rgba(139,92,246,0.08) 52%, transparent 68%)",
              }}
            />

            {/* orbit lines, each with a small light travelling along it */}
            <div
              aria-hidden
              className="absolute left-1/2 top-1/2 h-[46%] w-[124%]"
              style={{ transform: "translate(-50%,-50%) rotate(-9deg)" }}
            >
              <div className="absolute inset-0 rounded-[50%] border border-[#7c8cff]/30" />
              <div className="absolute inset-0 will-change-transform motion-safe:[animation:orbit-spin_26s_linear_infinite]">
                <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#9fe3ee] shadow-[0_0_12px_3px_rgba(69,196,214,0.8)]" />
              </div>
            </div>
            <div
              aria-hidden
              className="absolute left-1/2 top-1/2 h-[62%] w-[102%]"
              style={{ transform: "translate(-50%,-50%) rotate(20deg)" }}
            >
              <div className="absolute inset-0 rounded-[50%] border border-[#45c4d6]/20" />
              <div className="absolute inset-0 will-change-transform motion-safe:[animation:orbit-spin_38s_linear_infinite_reverse]">
                <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ffd9a0] shadow-[0_0_12px_3px_rgba(240,180,90,0.8)]" />
              </div>
            </div>

            {/* "todo está en la mente": one more orbit, written */}
            <MindRing locale={locale} />

            {/* globe (z-2), satellites swap z 1↔3 around it */}
            <div className="absolute inset-[5%] z-[2]">
              <Globe onReady={() => setGlobeReady(true)} />
              {/* rim light on the lit side + soft shade on the far side: gives the sphere volume */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-[9%] rounded-full"
                style={{
                  background:
                    "radial-gradient(circle at 30% 26%, rgba(159,227,238,0.16), transparent 42%), radial-gradient(circle at 78% 82%, rgba(5,6,14,0.55), transparent 58%)",
                  boxShadow:
                    "inset 0 0 0 1px rgba(124,140,255,0.22), 0 0 60px -6px rgba(79,93,255,0.55)",
                }}
              />
            </div>

            {SATELLITES.map((sat, i) => (
              <span
                key={sat.label}
                ref={(el) => {
                  chipRefs.current[i] = el;
                }}
                className={`absolute left-0 top-0 whitespace-nowrap rounded-full border border-white/10 bg-[#0c0e1c]/95 px-3 py-1 font-mono text-[0.65rem] text-text/80 will-change-transform sm:text-xs ${i >= 6 ? "hidden md:inline-flex" : "inline-flex"}`}
              >
                <span
                  className={`mr-1.5 inline-block h-1 w-1 self-center rounded-full ${sat.belt === 0 ? "bg-[#9fe3ee]" : "bg-[#f0b45a]"}`}
                />
                {sat.label}
              </span>
            ))}

            {/* where it all ships from */}
            <p className="absolute -bottom-2 left-1/2 z-[4] flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-[#0c0e1c]/90 px-3 py-1 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted sm:bottom-2 sm:text-[0.68rem]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#f0b45a] shadow-[0_0_10px_2px_rgba(240,180,90,0.8)]" />
              San José, CR · 9.93°N 84.08°W
            </p>
            </div>
          </div>
        </motion.div>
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
