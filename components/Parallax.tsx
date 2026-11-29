"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import Image from "next/image";

import { cn } from "@/lib/utils";

interface ParallaxProps {
  /** Still image used by non-slideshow parallax instances. */
  src: string;
  alt: string;
  mode: "scroll" | "center";
  /**
   * In "center" mode this is the share of the section's height the image
   * travels each way. Give the element the same share as vertical overhang
   * (e.g. factor 0.35 with -inset-y-[35%]) and an edge can never come in.
   */
  factor: number;
  className: string;
  preload?: boolean;
  imgClassName?: string;
  slides?: readonly string[];
}

export default function Parallax({
  src,
  alt,
  mode,
  factor,
  className,
  preload,
  imgClassName,
  slides,
}: ParallaxProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const slideCount = slides?.length ?? 0;

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const handleScroll = () => {
      if (mode === "scroll") {
        el.style.transform = `translateY(${window.scrollY * factor}px)`;
      } else {
        const rect = el.parentElement?.getBoundingClientRect();
        if (rect) {
          // Normalised: -1 as the section enters from below, 0 when centred,
          // +1 as it leaves the top. Travel is then a fixed share of the
          // section's height rather than a raw pixel distance, so the movement
          // is strongest while the section is on screen instead of petering
          // out to nothing exactly when it is most visible.
          const span = (window.innerHeight + rect.height) / 2;
          const middle = rect.top + rect.height / 2;
          const progress = Math.max(
            -1,
            Math.min(1, (window.innerHeight / 2 - middle) / span),
          );
          el.style.transform = `translateY(${progress * rect.height * factor}px)`;
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [mode, factor]);

  useEffect(() => {
    if (
      slideCount < 2 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let dwellTimeout: number | undefined;
    let transitionTimeout: number | undefined;

    const scheduleNextTransition = () => {
      dwellTimeout = window.setTimeout(() => {
        setIsTransitioning(true);
        transitionTimeout = window.setTimeout(() => {
          setActiveSlideIndex((index) => (index + 1) % slideCount);
          setIsTransitioning(false);
          scheduleNextTransition();
        }, 1500);
      }, 3000);
    };

    scheduleNextTransition();

    return () => {
      if (dwellTimeout !== undefined) {
        window.clearTimeout(dwellTimeout);
      }
      if (transitionTimeout !== undefined) {
        window.clearTimeout(transitionTimeout);
      }
    };
  }, [slideCount]);

  return (
    <div ref={wrapRef} className={className}>
      {slides && slideCount > 1 ? (
        <Fragment key={activeSlideIndex}>
          <Image
            src={slides[activeSlideIndex] ?? src}
            alt={alt}
            fill
            className={cn("object-cover", imgClassName)}
            preload={preload && activeSlideIndex === 0}
            sizes="100vw"
          />
          <Image
            src={slides[(activeSlideIndex + 1) % slideCount]}
            alt=""
            fill
            className={cn(
              "object-cover transition-opacity duration-[1500ms] ease-forma",
              imgClassName,
              isTransitioning ? "opacity-100" : "opacity-0",
            )}
            sizes="100vw"
          />
        </Fragment>
      ) : (
        <Image
          src={src}
          alt={alt}
          fill
          className={cn("object-cover", imgClassName)}
          preload={preload}
          sizes="100vw"
        />
      )}
    </div>
  );
}
