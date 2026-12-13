"use client";

import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import { RefObject, useCallback, useEffect, useRef, useState } from "react";
import { InteractivePortrait } from "@/components/interactive-portrait";
import { siteConfig } from "@/constants/site";

type Rect = {
  left: number;
  top: number;
  width: number;
  height: number;
};

type Geometry = {
  hero: Rect;
  about: Rect;
  startScroll: number;
  endScroll: number;
};

type Props = {
  heroSlotRef: RefObject<HTMLDivElement | null>;
  aboutColumnRef: RefObject<HTMLDivElement | null>;
  aboutSlotRef: RefObject<HTMLDivElement | null>;
  ready: boolean;
  docked: boolean;
  onDockedChange: (docked: boolean) => void;
  onReducedMotionChange: (reduced: boolean) => void;
};

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function ScrollPortraitBridge({
  heroSlotRef,
  aboutColumnRef,
  aboutSlotRef,
  ready,
  docked,
  onDockedChange,
  onReducedMotionChange,
}: Props) {
  const [geo, setGeo] = useState<Geometry | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const dockedRef = useRef(docked);
  dockedRef.current = docked;

  const setDockedSafe = useCallback(
    (next: boolean) => {
      if (dockedRef.current !== next) {
        dockedRef.current = next;
        onDockedChange(next);
      }
    },
    [onDockedChange]
  );

  const measure = useCallback(() => {
    const heroEl = heroSlotRef.current;
    const colEl = aboutColumnRef.current;
    const aboutEl = aboutSlotRef.current;
    if (!heroEl || !colEl || !aboutEl) return;

    const heroRect = heroEl.getBoundingClientRect();
    const colRect = colEl.getBoundingClientRect();
    const aboutRect = aboutEl.getBoundingClientRect();

    if (heroRect.width === 0 || aboutRect.width === 0) return;

    const scrollX = window.scrollX;
    const scrollY = window.scrollY;

    const hero: Rect = {
      left: heroRect.left + scrollX,
      top: heroRect.top + scrollY,
      width: heroRect.width,
      height: heroRect.height,
    };

    // Measure non-sticky column top + centered horizontal slot offset so measurement is immune to sticky state
    const about: Rect = {
      left: colRect.left + scrollX + (colRect.width - aboutRect.width) / 2,
      top: colRect.top + scrollY,
      width: aboutRect.width,
      height: aboutRect.height,
    };

    const stickyTop = window.innerWidth >= 1024 ? 128 : window.innerWidth >= 768 ? 112 : 80;
    const arriveOffset = Math.max(stickyTop + 24, Math.min(200, window.innerHeight * 0.24));
    const startScroll = 12;
    const endScroll = Math.max(startScroll + 180, about.top - arriveOffset);

    setGeo({ hero, about, startScroll, endScroll });
    setDockedSafe(scrollY >= endScroll);
  }, [heroSlotRef, aboutColumnRef, aboutSlotRef, setDockedSafe]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateReduced = () => {
      setReducedMotion(mq.matches);
      onReducedMotionChange(mq.matches);
    };
    updateReduced();
    mq.addEventListener("change", updateReduced);
    return () => mq.removeEventListener("change", updateReduced);
  }, [onReducedMotionChange]);

  useEffect(() => {
    if (reducedMotion) {
      setDockedSafe(true);
      return;
    }

    measure();
    const ro = new ResizeObserver(() => measure());
    if (heroSlotRef.current) ro.observe(heroSlotRef.current);
    if (aboutColumnRef.current) ro.observe(aboutColumnRef.current);
    if (aboutSlotRef.current) ro.observe(aboutSlotRef.current);
    window.addEventListener("resize", measure, { passive: true });

    const rafId = requestAnimationFrame(measure);
    const tId = window.setTimeout(measure, 350);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(tId);
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure, ready, reducedMotion, heroSlotRef, aboutColumnRef, aboutSlotRef, setDockedSafe]);

  const { scrollY } = useScroll();

  const startScroll = geo?.startScroll ?? 12;
  const endScroll = geo?.endScroll ?? 700;

  const rawProgress = useTransform(scrollY, [startScroll, endScroll], [0, 1], { clamp: true });
  const smoothProgress = useSpring(rawProgress, { stiffness: 210, damping: 28, mass: 0.45 });

  useMotionValueEvent(scrollY, "change", (sy) => {
    if (!geo || reducedMotion) return;
    if (sy < geo.endScroll && dockedRef.current) {
      setDockedSafe(false);
    }
  });

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    if (!geo || reducedMotion) return;
    const isAtEnd = latest >= 0.996 && window.scrollY >= geo.endScroll;
    setDockedSafe(isAtEnd);
  });

  const x = useTransform(smoothProgress, (p) => {
    if (!geo) return 0;
    const t = easeInOutCubic(p);
    return geo.hero.left + (geo.about.left - geo.hero.left) * t;
  });

  const y = useTransform([smoothProgress, scrollY], ([p, sy]) => {
    if (!geo) return 0;
    const t = easeInOutCubic(p as number);
    const docY = geo.hero.top + (geo.about.top - geo.hero.top) * t;
    return docY - (sy as number);
  });

  const scale = useTransform(smoothProgress, (p) => {
    if (!geo) return 1;
    const t = easeInOutCubic(p);
    const targetScale = geo.about.width / geo.hero.width;
    return 1 + (targetScale - 1) * t;
  });

  // Subtle choreographed 3D arc mid-flight while gliding from Hero upper-right to About lower-left
  const rotateY = useTransform(smoothProgress, (p) => -10 * Math.sin(Math.PI * p));
  const rotateZ = useTransform(smoothProgress, (p) => -2 * Math.sin(Math.PI * p));
  const badgeOpacity = useTransform(smoothProgress, [0, 0.28], [1, 0], { clamp: true });

  if (reducedMotion || !geo) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden" style={{ perspective: 1200 }}>
      <motion.div
        style={{
          x,
          y,
          scale,
          rotateY,
          rotateZ,
          width: geo.hero.width,
          transformOrigin: "top left",
          opacity: docked ? 0 : 1,
          willChange: "transform",
        }}
        className={docked ? "pointer-events-none" : "pointer-events-auto"}
      >
        <InteractivePortrait
          image={siteConfig.image}
          alt={siteConfig.name}
          variant="hero"
          badgeText={siteConfig.name}
          subBadgeText="Available for work"
          badgeOpacity={badgeOpacity}
          priority
        />
      </motion.div>
    </div>
  );
}
