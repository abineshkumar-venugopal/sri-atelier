"use client";

import { useEffect, useState, type RefObject } from "react";

import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

import { cn } from "@/lib/utils";

export function useRevealVisible(ref: RefObject<HTMLElement | null>) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, prefersReducedMotion]);

  // Nothing animates in for visitors who would rather it did not — the
  // content is simply already there.
  return prefersReducedMotion || visible;
}

/** One step of the reveal stagger. Anything timed to a reveal reads this. */
export const REVEAL_STEP_MS = 150;

/** Staggers a group of revealing elements; each step is REVEAL_STEP_MS. */
const DELAY_CLASSNAMES = {
  1: "delay-150",
  2: "delay-300",
  3: "delay-450",
  4: "delay-600",
} as const;

export type RevealDirection = "up" | "left" | "right";
export type RevealEffect = "fade" | "slide";

/**
 * Reveals an element once when it enters the viewport. Fade is the site-wide
 * default; selected sections can opt into a directional slide.
 */
export function revealClassName(
  visible: boolean,
  delay?: 1 | 2 | 3 | 4,
  direction: RevealDirection = "up",
  effect: RevealEffect = "fade",
) {
  const startPosition =
    direction === "up"
      ? "translate-y-[30px]"
      : direction === "left"
        ? "-translate-x-8"
        : "translate-x-8";
  const visiblePosition =
    direction === "up" ? "translate-y-0" : "translate-x-0";

  return cn(
    effect === "slide"
      ? "transition-[opacity,transform,translate] duration-1500 ease-forma"
      : "transition-opacity duration-2000 ease-forma",
    effect === "slide"
      ? visible
        ? cn(visiblePosition, "opacity-100")
        : cn(startPosition, "opacity-0")
      : visible
        ? "opacity-100"
        : "opacity-0",
    delay && DELAY_CLASSNAMES[delay],
  );
}
