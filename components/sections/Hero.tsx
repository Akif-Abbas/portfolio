"use client";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { AmbientField } from "@/components/ui/AmbientField";
import { Container } from "@/components/layout/Container";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useSyncExternalStore, type RefObject } from "react";

const kicker = "Portfolio";

const headlineBefore = "UX/UI designer for software that stays clear under ";

const headlineAccent = "daily use";

const subtext =
  "Research, interface design, and systems. I keep work legible when shipping gets busy.";

const easeOut = [0.22, 1, 0.36, 1] as const;

const textContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06, delayChildren: 0.05 },
  },
};

const textItem = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.38, ease: easeOut },
  },
};

const GLOW_LERP = 0.065;

function subscribeFinePointer(cb: () => void) {
  const mq = window.matchMedia("(pointer: fine)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getFinePointerSnapshot() {
  return window.matchMedia("(pointer: fine)").matches;
}

function getFinePointerServerSnapshot() {
  return false;
}

function HeroBackdrop() {
  return (
    <div className="relative z-0">
      <div className="hero-mesh" aria-hidden />
      <div className="hero-blob hero-blob--a" aria-hidden />
      <div className="hero-blob hero-blob--b" aria-hidden />
      <AmbientField intensity="low" tone="hero" className="z-0" />
      <div className="hero-shape hero-shape--1" aria-hidden />
      <div className="hero-shape hero-shape--2" aria-hidden />
      <div className="hero-shape hero-shape--3" aria-hidden />
    </div>
  );
}

function useHeroCursorGlow(
  sectionRef: RefObject<HTMLElement | null>,
  glowRef: RefObject<HTMLDivElement | null>,
  enabled: boolean,
) {
  const rafRef = useRef<number | null>(null);
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!enabled) return;
    const section = sectionRef.current;
    const glow = glowRef.current;
    if (!section || !glow) return;

    const setCenter = () => {
      const w = section.clientWidth;
      const h = section.clientHeight;
      const cx = w / 2;
      const cy = h / 2;
      targetRef.current = { x: cx, y: cy };
      currentRef.current = { x: cx, y: cy };
      glow.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
    };

    setCenter();
    const ro = new ResizeObserver(setCenter);
    ro.observe(section);

    const applyTransform = () => {
      const { x: cx, y: cy } = currentRef.current;
      glow.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
    };

    const tick = () => {
      const cur = currentRef.current;
      const tgt = targetRef.current;
      const nx = cur.x + (tgt.x - cur.x) * GLOW_LERP;
      const ny = cur.y + (tgt.y - cur.y) * GLOW_LERP;
      currentRef.current = { x: nx, y: ny };
      applyTransform();

      const settling =
        Math.abs(tgt.x - nx) < 0.45 && Math.abs(tgt.y - ny) < 0.45;
      if (!settling) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };

    const schedule = () => {
      if (rafRef.current == null) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: MouseEvent) => {
      const r = section.getBoundingClientRect();
      const inside =
        e.clientX >= r.left &&
        e.clientX <= r.right &&
        e.clientY >= r.top &&
        e.clientY <= r.bottom;

      glow.style.opacity = inside ? "0.34" : "0";

      if (inside) {
        targetRef.current = {
          x: e.clientX - r.left,
          y: e.clientY - r.top,
        };
        schedule();
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });

    return () => {
      ro.disconnect();
      window.removeEventListener("mousemove", onMove);
      if (rafRef.current != null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [enabled, sectionRef, glowRef]);
}

function HeroTextBlock({ reduceMotion }: { reduceMotion: boolean | null }) {
  if (reduceMotion) {
    return (
      <div className="flex max-w-[40rem] flex-col gap-ds-10 lg:max-w-[44rem]">
        <div className="flex flex-col gap-ds-4">
          <p className="type-eyebrow">{kicker}</p>
          <h1 className="type-hero-display text-balance">
            {headlineBefore}
            <span className="text-accent">{headlineAccent}</span>
          </h1>
        </div>
        <p className="type-lead max-w-lg text-pretty">{subtext}</p>
        <div>
          <ButtonLink href="/#projects" variant="primary" size="lg">
            View work
          </ButtonLink>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      className="flex max-w-[40rem] flex-col gap-ds-10 lg:max-w-[44rem]"
      variants={textContainer}
      initial="hidden"
      animate="visible"
    >
      <motion.div className="flex flex-col gap-ds-4" variants={textItem}>
        <p className="type-eyebrow">{kicker}</p>
        <h1 className="type-hero-display text-balance">
          {headlineBefore}
          <span className="text-accent">{headlineAccent}</span>
        </h1>
      </motion.div>
      <motion.p className="type-lead max-w-lg text-pretty" variants={textItem}>
        {subtext}
      </motion.p>
      <motion.div variants={textItem}>
        <ButtonLink href="/#projects" variant="primary" size="lg">
          View work
        </ButtonLink>
      </motion.div>
    </motion.div>
  );
}

export function Hero() {
  const reduceMotion = useReducedMotion();
  const finePointer = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    getFinePointerServerSnapshot,
  );
  const sectionRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  const glowEnabled = Boolean(!reduceMotion && finePointer);

  useHeroCursorGlow(sectionRef, glowRef, glowEnabled);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100dvh] flex-col justify-center overflow-hidden py-28 sm:py-32"
    >
      <div className="absolute inset-0 z-0 bg-background" aria-hidden />
      <HeroBackdrop />

      {glowEnabled ? (
        <div
          ref={glowRef}
          aria-hidden
          style={{ opacity: 0 }}
          className="pointer-events-none absolute left-0 top-0 z-[1] h-[min(20rem,48vw)] w-[min(20rem,48vw)] rounded-full bg-[radial-gradient(circle_at_center,color-mix(in_srgb,var(--accent)_40%,transparent)_0%,transparent_72%)] blur-[52px] mix-blend-multiply transition-opacity duration-500 ease-out will-change-transform dark:mix-blend-plus-lighter dark:bg-[radial-gradient(circle_at_center,color-mix(in_srgb,var(--accent)_26%,transparent)_0%,transparent_72%)]"
        />
      ) : null}

      <Container className="relative z-10">
        <HeroTextBlock reduceMotion={reduceMotion} />
      </Container>
    </section>
  );
}
