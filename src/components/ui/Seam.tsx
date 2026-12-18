"use client";

import { motion } from "framer-motion";
import type { Locale } from "@/lib/i18n/config";
import { CONTACT, whatsappLink } from "@/lib/site";
import { usePrefersReducedMotion } from "@/lib/motion/reduced";
import { cn } from "@/lib/utils/cn";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

/**
 * The cut between two sections, made into a moment: a thin line of light that
 * draws outward from the center as it scrolls in, with a bright node where it
 * starts. Optional `label` sits in the middle of the line ("02 · Bitácora").
 */
export function Seam({ label, className }: { label?: string; className?: string }) {
  const reduced = usePrefersReducedMotion();
  return (
    <div aria-hidden className={cn("relative mx-auto flex h-6 max-w-page items-center px-5 sm:px-8", className)}>
      <Line side="left" reduced={reduced} />
      {label ? (
        <motion.span
          initial={reduced ? false : { opacity: 0, y: 4 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.25 }}
          className="shrink-0 px-3 font-mono text-[0.6rem] uppercase tracking-[0.28em] text-faint sm:text-[0.65rem]"
        >
          {label}
        </motion.span>
      ) : (
        <motion.span
          initial={reduced ? false : { scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
          className="h-1.5 w-1.5 shrink-0 rounded-full bg-white shadow-[0_0_14px_3px_rgba(159,227,238,0.65)]"
        />
      )}
      <Line side="right" reduced={reduced} />
    </div>
  );
}

function Line({ side, reduced }: { side: "left" | "right"; reduced: boolean }) {
  return (
    <motion.span
      initial={reduced ? false : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 1.2, ease: EASE_OUT }}
      style={{ originX: side === "left" ? 1 : 0 }}
      className={cn(
        "h-px flex-1",
        side === "left"
          ? "bg-gradient-to-r from-transparent via-white/10 to-white/45"
          : "bg-gradient-to-l from-transparent via-white/10 to-white/45",
      )}
    />
  );
}

/**
 * A seam that opens into a quiet invitation: not a sales pitch, just the door
 * left open — WhatsApp with a first message already written, or email.
 */
export function TalkSeam({ locale, className }: { locale: Locale; className?: string }) {
  const reduced = usePrefersReducedMotion();
  const es = locale === "es";
  return (
    <div className={cn("relative mx-auto max-w-page px-5 sm:px-8", className)}>
      <div aria-hidden className="absolute inset-x-5 top-1/2 flex -translate-y-1/2 sm:inset-x-8">
        <Line side="left" reduced={reduced} />
        <span className="w-[min(36rem,70%)] shrink-0" />
        <Line side="right" reduced={reduced} />
      </div>
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.2 }}
        className="relative mx-auto flex max-w-xl flex-col items-center gap-3 rounded-2xl border border-white/[0.08] bg-[#0b0c14] px-5 py-4 text-center sm:flex-row sm:justify-between sm:gap-6 sm:rounded-full sm:py-3 sm:pl-6 sm:pr-2 sm:text-left"
      >
        <p className="text-pretty text-sm text-muted">
          <span className="text-text">{es ? "¿Tienes un negocio en mente?" : "Got a business idea?"}</span>{" "}
          {es ? "Hablemos sin compromiso." : "Let's talk, no strings."}
        </p>
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={whatsappLink(locale)}
            target="_blank"
            rel="noopener noreferrer"
            className="press inline-flex items-center gap-2 rounded-full bg-[#25d366]/10 px-4 py-2 text-sm font-medium text-[#7ff0a9] ring-1 ring-[#25d366]/30 transition-colors duration-200 hover:bg-[#25d366]/20"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#25d366] shadow-[0_0_10px_#25d366]" />
            WhatsApp
          </a>
          <a
            href={`mailto:${CONTACT.email}`}
            className="press rounded-full px-4 py-2 text-sm text-muted ring-1 ring-white/10 transition-colors duration-200 hover:text-text hover:ring-white/25"
          >
            {es ? "Correo" : "Email"}
          </a>
        </div>
      </motion.div>
    </div>
  );
}
