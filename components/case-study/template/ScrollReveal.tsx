"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "section" | "div";
};

export function ScrollReveal({
  children,
  className,
  delay = 0,
  as = "section",
}: ScrollRevealProps) {
  const reduce = useReducedMotion();
  const Component = as === "section" ? motion.section : motion.div;

  if (reduce) {
    const Static = as === "section" ? "section" : "div";
    return <Static className={className}>{children}</Static>;
  }

  return (
    <Component
      className={className}
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.4, ease, delay }}
    >
      {children}
    </Component>
  );
}
