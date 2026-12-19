"use client";

import { motion } from "framer-motion";
import { EASE, DURATION } from "@/lib/motion/easings";
import { usePrefersReducedMotion } from "@/lib/motion/reduced";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
}

/** Slides into place as it scrolls in. Never through opacity: if the phone stalls, the text is still there. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 24,
  once = true,
}: RevealProps) {
  const reduced = usePrefersReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ y }}
      whileInView={{ y: 0 }}
      viewport={{ once, margin: "0px 0px -4% 0px" }}
      transition={{ duration: DURATION.base, ease: EASE.out, delay }}
    >
      {children}
    </motion.div>
  );
}
