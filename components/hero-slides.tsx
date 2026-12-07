"use client";

import { useEffect, useState, type PointerEvent } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";

export type HeroSlide = {
  src: string;
  alt: string;
  variant?: "photo" | "wordmark";
};

const SLIDE_INTERVAL_MS = 6000;
const PARALLAX_RANGE_PX = 18;
const SLIDE_EASE = [0.22, 1, 0.36, 1] as const;

export function HeroSlides({ slides }: { slides: HeroSlide[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const wordmarkX = useSpring(pointerX, { stiffness: 90, damping: 22 });
  const wordmarkY = useSpring(pointerY, { stiffness: 90, damping: 22 });

  const shouldAutoplay = slides.length > 1 && !prefersReducedMotion && !isHovered;

  useEffect(() => {
    if (!shouldAutoplay) return;

    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % slides.length);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [shouldAutoplay, slides.length]);

  const activeSlide = slides[activeIndex];

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (prefersReducedMotion || event.pointerType !== "mouse") return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const offsetX = (event.clientX - bounds.left) / bounds.width - 0.5;
    const offsetY = (event.clientY - bounds.top) / bounds.height - 0.5;

    pointerX.set(offsetX * 2 * PARALLAX_RANGE_PX);
    pointerY.set(offsetY * 2 * PARALLAX_RANGE_PX);
  }

  function handlePointerLeave() {
    pointerX.set(0);
    pointerY.set(0);
    setIsHovered(false);
  }

  return (
    <div
      className="reference-hero-photo"
      onPointerEnter={() => setIsHovered(true)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <AnimatePresence initial={false}>
        <motion.div
          key={activeSlide.src}
          className="hero-slide"
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.04, filter: "blur(12px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, scale: 0.98, filter: "blur(12px)" }}
          transition={{ duration: 1.1, ease: SLIDE_EASE }}
        >
          <motion.img
            src={activeSlide.src}
            alt={activeSlide.alt}
            loading="eager"
            fetchPriority="high"
            className={
              activeSlide.variant === "wordmark" ? "hero-slide-wordmark" : undefined
            }
            style={
              activeSlide.variant === "wordmark" && !prefersReducedMotion
                ? { x: wordmarkX, y: wordmarkY }
                : undefined
            }
          />
        </motion.div>
      </AnimatePresence>

      {slides.length > 1 ? (
        <div className="hero-slide-dots" role="group" aria-label="Hero slides">
          {slides.map((slide, index) => {
            const isActive = index === activeIndex;

            return (
              <button
                key={slide.src}
                type="button"
                className="hero-slide-dot"
                aria-label={`Show slide ${index + 1}`}
                aria-current={isActive ? "true" : undefined}
                onClick={() => setActiveIndex(index)}
              />
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
