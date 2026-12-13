"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { RefObject, useEffect, useState } from "react";
import { InteractivePortrait } from "@/components/interactive-portrait";
import { Magnetic } from "@/components/magnetic";
import { siteConfig } from "@/constants/site";

type Props = {
  onExplore: (event: React.MouseEvent<HTMLAnchorElement>, href?: string) => void;
  portraitSlotRef: RefObject<HTMLDivElement | null>;
  showStaticPortrait?: boolean;
};

export function HeroSection({ onExplore, portraitSlotRef, showStaticPortrait = false }: Props) {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % siteConfig.rotatingRoles.length);
    }, 3500);
    return () => window.clearInterval(interval);
  }, []);

  const currentRole = siteConfig.rotatingRoles[roleIndex];

  return (
    <section className="relative flex h-auto select-none flex-col items-center justify-center overflow-hidden bg-zinc-950 pb-12 pt-24 sm:pb-16 sm:pt-28 md:min-h-svh md:flex-row md:items-center md:justify-between md:py-20">
      {/* Subtle architectural ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 75% 45%, rgba(34, 211, 238, 0.08), transparent 70%), radial-gradient(ellipse 45% 40% at 20% 25%, rgba(59, 130, 246, 0.05), transparent 70%)",
        }}
      />

      {/* CREATIVE watermark — large desktop only, kept behind content */}
      <h2
        aria-hidden="true"
        style={{ WebkitTextStroke: "1.5px rgba(34,211,238,0.14)", fontSize: "min(9vw, 120px)" }}
        className="pointer-events-none absolute right-[6%] top-[10%] z-[1] hidden select-none font-black uppercase leading-none tracking-widest text-transparent xl:block"
      >
        CREATIVE
      </h2>

      {/* Social links sidebar — desktop only */}
      <div className="fixed bottom-12 left-6 z-40 hidden flex-col gap-6 lg:flex xl:left-10">
        <Magnetic>
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="block text-zinc-500 transition-colors duration-300 hover:text-zinc-100"
          >
            <Image src="/svgs/github.svg" alt="GitHub" width={24} height={24} className="opacity-50 invert transition-all duration-300 hover:opacity-100" />
          </a>
        </Magnetic>
        <Magnetic>
          <a
            href={siteConfig.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="block text-zinc-500 transition-colors duration-300 hover:text-zinc-100"
          >
            <Image src="/svgs/linkedin.svg" alt="LinkedIn" width={24} height={24} className="opacity-50 invert transition-all duration-300 hover:opacity-100" />
          </a>
        </Magnetic>
      </div>

      <div className="relative z-20 mx-auto flex w-full max-w-[86.25rem] flex-col-reverse items-center gap-8 px-4 sm:gap-10 sm:px-6 md:flex-row md:justify-between md:gap-8 md:px-8 md:pl-14 md:pr-8 lg:pl-28 lg:pr-16 xl:pl-32 xl:pr-20">
        {/* Text Content */}
        <div className="relative z-[35] flex w-full flex-col justify-center text-center md:w-[52%] md:text-left lg:w-[50%]">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="mb-3 flex flex-wrap items-center justify-center gap-3 md:justify-start"
          >
            <span className="font-mono text-sm font-bold uppercase tracking-wider text-cyan-400 sm:text-base">
              Hello! I&apos;m
            </span>
            <span className="inline-flex h-6 items-center overflow-hidden rounded-full border border-cyan-400/25 bg-cyan-950/30 px-3 font-mono text-[11px] font-semibold uppercase tracking-widest text-cyan-300">
              <AnimatePresence mode="wait">
                <motion.span
                  key={roleIndex}
                  initial={{ y: 12, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -12, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="inline-block whitespace-nowrap"
                >
                  {currentRole}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col font-sans text-[12vw] font-black uppercase leading-[0.92] tracking-tighter text-zinc-100 sm:text-[11vw] md:text-[clamp(42px,5.8vw,76px)] lg:text-[clamp(56px,6.8vw,92px)]"
          >
            <span
              className="block"
              style={{
                textShadow: "2px 2px 0px rgba(34,211,238,0.14), 6px 6px 20px rgba(0,0,0,0.85)",
              }}
            >
              {siteConfig.firstName}
            </span>
            <span
              className="block text-zinc-500"
              style={{
                textShadow: "2px 2px 0px rgba(255,255,255,0.03), 6px 6px 20px rgba(0,0,0,0.85)",
              }}
            >
              {siteConfig.lastName}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="mx-auto mt-5 max-w-lg border-l-2 border-cyan-500/40 pl-4 text-left text-sm font-medium leading-relaxed text-zinc-400 sm:mt-6 sm:text-base md:mx-0 lg:mt-8 lg:text-lg"
          >
            I engineer <strong className="text-zinc-100">scalable code</strong>,{" "}
            <strong className="text-zinc-100">AI-powered applications</strong>, and autonomous{" "}
            <strong className="text-cyan-400">AI agents</strong> built to solve real-world problems at
            production scale.
          </motion.p>

          {/* Mobile social links */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.25 }}
            className="mt-5 flex items-center justify-center gap-4 lg:hidden"
          >
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-800 transition-colors hover:border-zinc-600"
            >
              <Image src="/svgs/github.svg" alt="GitHub" width={18} height={18} className="opacity-60 invert" />
            </a>
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-800 transition-colors hover:border-zinc-600"
            >
              <Image src="/svgs/linkedin.svg" alt="LinkedIn" width={18} height={18} className="opacity-60 invert" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="mt-7 flex flex-wrap items-center justify-center gap-4 md:justify-start lg:mt-9"
          >
            <Magnetic>
              <a
                href="#projects"
                onClick={(event) => onExplore(event, "#projects")}
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-sm bg-white px-6 py-3 text-xs font-black uppercase tracking-wider text-black transition-all duration-300 hover:bg-cyan-300 active:scale-95 sm:px-7 sm:py-3.5 sm:text-sm"
              >
                <span className="relative z-10">Explore Work</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="#contact"
                onClick={(event) => onExplore(event, "#contact")}
                className="inline-flex items-center rounded-sm border border-zinc-700/80 bg-zinc-900/60 px-6 py-3 text-xs font-bold uppercase tracking-wider text-zinc-200 transition-colors duration-300 hover:border-cyan-400/60 hover:text-cyan-300 sm:px-7 sm:py-3.5 sm:text-sm"
              >
                Contact Me
              </a>
            </Magnetic>
          </motion.div>
        </div>

        {/* Profile Portrait Slot (traveling portrait anchors here at top of page) */}
        <div className="relative flex w-full items-center justify-center md:w-[44%] md:justify-end lg:w-[45%]">
          <div
            ref={portraitSlotRef}
            className="aspect-[4/5] w-full"
            style={{ maxWidth: "clamp(15rem, 34vw, 25.5rem)" }}
          >
            {showStaticPortrait && (
              <InteractivePortrait
                image={siteConfig.image}
                alt={siteConfig.name}
                variant="hero"
                badgeText={siteConfig.name}
                subBadgeText="Available for work"
                priority
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
