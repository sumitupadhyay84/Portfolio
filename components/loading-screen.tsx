"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { siteConfig } from "@/constants/site";

type Props = {
  onComplete: () => void;
};

const RING_RADIUS = 118;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

const BOOT_PHASES = [
  { threshold: 0, label: "BOOTING NEURAL INTERFACE..." },
  { threshold: 25, label: "LOADING AI AGENT PIPELINES..." },
  { threshold: 58, label: "CALIBRATING 3D SKILL MATRIX..." },
  { threshold: 85, label: "SYNCING FULL-STACK MODULES..." },
  { threshold: 100, label: "SYSTEM ONLINE — WELCOME" },
];

export function LoadingScreen({ onComplete }: Props) {
  const numRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const phaseRef = useRef<HTMLSpanElement>(null);
  const statusRef = useRef<HTMLSpanElement>(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduced ? 220 : 1150;
    const start = performance.now();
    let frameId = 0;
    let doneTimeout = 0;
    let lastPhase = -1;

    const tick = (now: number) => {
      const ratio = Math.min((now - start) / duration, 1);
      // Smooth easeInOutQuart curve so early & late frames feel intentional
      const eased =
        ratio < 0.5 ? 8 * Math.pow(ratio, 4) : 1 - Math.pow(-2 * ratio + 2, 4) / 2;
      const pct = Math.min(100, Math.round(eased * 100));

      if (numRef.current) {
        numRef.current.textContent = String(pct).padStart(3, "0");
      }
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${eased})`;
      }
      if (ringRef.current) {
        ringRef.current.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - eased));
      }

      if (phaseRef.current) {
        let phaseIndex = 0;
        for (let i = BOOT_PHASES.length - 1; i >= 0; i--) {
          if (pct >= BOOT_PHASES[i].threshold) {
            phaseIndex = i;
            break;
          }
        }
        if (phaseIndex !== lastPhase) {
          lastPhase = phaseIndex;
          phaseRef.current.textContent = BOOT_PHASES[phaseIndex].label;
        }
      }

      if (statusRef.current && pct >= 100) {
        statusRef.current.textContent = "READY";
      }

      if (ratio < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        doneTimeout = window.setTimeout(() => onCompleteRef.current(), reduced ? 40 : 180);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frameId);
      window.clearTimeout(doneTimeout);
    };
  }, []);

  return (
    <motion.div
      initial={{ y: 0 }}
      exit={{ y: "-100%", transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] } }}
      className="fixed inset-0 z-[9999] flex select-none flex-col justify-between overflow-hidden bg-zinc-950 p-6 text-zinc-100 sm:p-10 md:p-14"
    >
      {/* Subtle AI grid & radial glow backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(circle at 50% 48%, rgba(34, 211, 238, 0.14) 0%, rgba(59, 130, 246, 0.05) 38%, transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-25"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(34,211,238,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(34,211,238,0.08) 1px, transparent 1px)",
          backgroundSize: "42px 42px",
          maskImage: "radial-gradient(circle at 50% 50%, black 18%, transparent 72%)",
          WebkitMaskImage: "radial-gradient(circle at 50% 50%, black 18%, transparent 72%)",
        }}
      />

      {/* Ambient horizontal scanner beam */}
      <motion.div
        aria-hidden="true"
        initial={{ y: "-10vh" }}
        animate={{ y: "110vh" }}
        transition={{ duration: 2.2, ease: "linear", repeat: Infinity }}
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent shadow-[0_0_20px_rgba(34,211,238,0.45)]"
      />

      {/* Top AI Telemetry Header */}
      <div className="relative z-10 flex w-full items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="font-sans text-sm font-black tracking-widest text-zinc-100 sm:text-base">
            {siteConfig.initials}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-950/35 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-cyan-300">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            AI.CORE
          </span>
        </div>
        <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-zinc-500 sm:text-xs">
          AI-FULL STACK ©{new Date().getFullYear()}
        </span>
      </div>

      {/* Center Neural Orbital Core + Counter */}
      <div className="relative z-10 flex w-full flex-1 flex-col items-center justify-center text-center">
        <div className="relative flex h-64 w-64 items-center justify-center sm:h-80 sm:w-80 md:h-96 md:w-96">
          {/* Outer rotating dashed telemetry ring */}
          <motion.div
            aria-hidden="true"
            animate={{ rotate: 360 }}
            transition={{ duration: 18, ease: "linear", repeat: Infinity }}
            className="pointer-events-none absolute inset-2 rounded-full border border-dashed border-cyan-400/20"
          >
            <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
            <span className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-blue-400/70" />
          </motion.div>

          {/* Inner counter-rotating orbital ring */}
          <motion.div
            aria-hidden="true"
            animate={{ rotate: -360 }}
            transition={{ duration: 12, ease: "linear", repeat: Infinity }}
            className="pointer-events-none absolute inset-7 rounded-full border border-white/[0.06]"
          >
            <span className="absolute left-0 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-400/90 shadow-[0_0_8px_#34d399]" />
          </motion.div>

          {/* SVG Progress Arc synced directly to RAF */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
            viewBox="0 0 260 260"
          >
            <defs>
              <linearGradient id="aiLoaderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#22d3ee" />
                <stop offset="55%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#34d399" />
              </linearGradient>
            </defs>
            <circle
              cx="130"
              cy="130"
              r={RING_RADIUS}
              fill="none"
              stroke="rgba(255,255,255,0.05)"
              strokeWidth="2"
            />
            <circle
              ref={ringRef}
              cx="130"
              cy="130"
              r={RING_RADIUS}
              fill="none"
              stroke="url(#aiLoaderGrad)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={RING_CIRCUMFERENCE}
              strokeDashoffset={RING_CIRCUMFERENCE}
            />
          </svg>

          {/* Numeric Readout */}
          <motion.div
            role="status"
            aria-label="Loading portfolio"
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex flex-col items-center"
          >
            <span className="mb-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.28em] text-cyan-400/80">
              NEURAL SYNC
            </span>
            <div className="flex items-baseline justify-center font-mono text-6xl font-black leading-none tracking-tight tabular-nums sm:text-7xl md:text-8xl">
              <span
                ref={numRef}
                className="inline-block min-w-[3.1ch] bg-gradient-to-b from-white via-zinc-100 to-zinc-400 bg-clip-text text-right text-transparent tabular-nums"
              >
                000
              </span>
              <span className="ml-1.5 inline-block text-2xl font-extrabold leading-none text-cyan-400 sm:text-3xl md:text-4xl">
                %
              </span>
            </div>
          </motion.div>
        </div>

        {/* Live AI Boot Console Line */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-zinc-900/70 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-300"
        >
          <span className="text-cyan-400">&gt;</span>
          <span ref={phaseRef}>BOOTING NEURAL INTERFACE...</span>
        </motion.div>
      </div>

      {/* Bottom Telemetry Progress Bar */}
      <div className="relative z-10 flex w-full flex-col gap-3">
        <div className="h-[3px] w-full overflow-hidden rounded-full bg-zinc-900">
          <div
            ref={barRef}
            className="h-full origin-left rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-emerald-400 shadow-[0_0_14px_rgba(34,211,238,0.6)] will-change-transform"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
        <div className="flex items-center justify-between font-mono text-[10px] font-semibold uppercase tracking-widest text-zinc-500 sm:text-xs">
          <span>AI AGENTS // FULL STACK</span>
          <span ref={statusRef} className="text-cyan-400">
            INITIALIZING
          </span>
        </div>
      </div>
    </motion.div>
  );
}
