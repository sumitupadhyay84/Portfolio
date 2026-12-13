"use client";

import { motion, MotionValue, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { cn } from "@/lib/utils";

type Props = {
  image: string;
  alt: string;
  variant?: "hero" | "about";
  badgeText?: string;
  subBadgeText?: string;
  badgeOpacity?: MotionValue<number>;
  priority?: boolean;
  className?: string;
};

export function InteractivePortrait({
  image,
  alt,
  variant = "hero",
  badgeText,
  subBadgeText,
  badgeOpacity,
  priority = false,
  className = "",
}: Props) {
  const cardRef = useRef<HTMLDivElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(35);

  const springX = useSpring(rawX, { stiffness: 180, damping: 24, mass: 0.6 });
  const springY = useSpring(rawY, { stiffness: 180, damping: 24, mass: 0.6 });

  const rotateX = useTransform(springY, [-0.5, 0.5], [7, -7]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-7, 7]);
  const spotlight = useMotionTemplate`radial-gradient(280px circle at ${spotX}% ${spotY}%, rgba(34, 211, 238, 0.16), transparent 72%)`;

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const node = cardRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width;
    const ny = (event.clientY - rect.top) / rect.height;
    rawX.set(nx - 0.5);
    rawY.set(ny - 0.5);
    spotX.set(nx * 100);
    spotY.set(ny * 100);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
    spotX.set(50);
    spotY.set(35);
  };

  const isHero = variant === "hero";

  return (
    <div style={{ perspective: 1000 }} className={cn("relative w-full select-none", className)}>
      {/* Lightweight ambient studio glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 -z-10 rounded-full opacity-80"
        style={{
          background: isHero
            ? "radial-gradient(circle at 50% 42%, rgba(34, 211, 238, 0.20) 0%, rgba(59, 130, 246, 0.08) 42%, transparent 72%)"
            : "radial-gradient(circle at 50% 45%, rgba(34, 211, 238, 0.16) 0%, rgba(14, 165, 233, 0.06) 45%, transparent 72%)",
        }}
      />

      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className={cn(
          "group relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/80 shadow-[0_24px_70px_-15px_rgba(0,0,0,0.85)] transition-colors duration-300 hover:border-cyan-400/35",
          isHero && "sm:rounded-3xl"
        )}
      >
        {/* Studio backdrop gradient */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-0"
          style={{
            background:
              "radial-gradient(circle at 50% 34%, rgba(39, 39, 42, 0.85) 0%, rgba(15, 23, 42, 0.55) 48%, rgba(9, 9, 11, 0.98) 100%)",
          }}
        />

        {/* Subtle architectural grid inside the portrait studio */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-25"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
            maskImage: "radial-gradient(circle at 50% 40%, black 25%, transparent 80%)",
            WebkitMaskImage: "radial-gradient(circle at 50% 40%, black 25%, transparent 80%)",
          }}
        />

        {/* Interactive cursor spotlight */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: spotlight }}
        />

        {/* Corner framing accents */}
        <span className="pointer-events-none absolute left-3 top-3 z-20 h-4 w-4 border-l-2 border-t-2 border-cyan-400/50 transition-colors duration-300 group-hover:border-cyan-300" />
        <span className="pointer-events-none absolute right-3 top-3 z-20 h-4 w-4 border-r-2 border-t-2 border-cyan-400/50 transition-colors duration-300 group-hover:border-cyan-300" />

        {/* Profile Portrait */}
        <div className="relative z-10 h-full w-full pt-3 transition-transform duration-500 ease-out group-hover:scale-[1.02]">
          <Image
            src={image}
            alt={alt}
            fill
            priority={priority}
            sizes={isHero ? "(max-width: 768px) 80vw, 440px" : "(max-width: 768px) 75vw, 352px"}
            className="object-cover object-top drop-shadow-[0_14px_28px_rgba(0,0,0,0.75)] contrast-[1.03] saturate-[1.04]"
          />
        </div>

        {/* Seamless bottom vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-2/5 bg-gradient-to-t from-zinc-950 via-zinc-950/65 to-transparent"
        />

        {/* Subtle inner top edge highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] ring-1 ring-inset ring-white/[0.08]"
        />

        {/* Editorial bottom overlay badge */}
        {(badgeText || subBadgeText) && (
          <motion.div
            style={badgeOpacity ? { opacity: badgeOpacity } : undefined}
            className="absolute inset-x-3 bottom-3 z-30 flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-zinc-950/85 px-3.5 py-2.5 shadow-lg"
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              <div className="min-w-0">
                {badgeText && (
                  <p className="truncate font-sans text-xs font-bold tracking-wide text-zinc-100 sm:text-sm">
                    {badgeText}
                  </p>
                )}
                {subBadgeText && (
                  <p className="truncate font-mono text-[10px] uppercase tracking-widest text-cyan-400">
                    {subBadgeText}
                  </p>
                )}
              </div>
            </div>
            <span className="hidden shrink-0 rounded-md border border-cyan-400/25 bg-cyan-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-cyan-300 sm:inline-block">
              Full Stack
            </span>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
