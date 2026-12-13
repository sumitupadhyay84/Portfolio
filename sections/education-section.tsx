"use client";

import { motion } from "framer-motion";
import { GraduationCap, School, Sparkles } from "lucide-react";
import { Section } from "@/components/section";
import { TiltCard } from "@/components/tilt-card";
import { education } from "@/constants/site";

function EducationIcon({ type }: { type: string }) {
  if (type === "College") {
    return <GraduationCap className="h-5 w-5 text-cyan-400" />;
  }
  return <School className="h-5 w-5 text-cyan-400" />;
}

export function EducationSection() {
  return (
    <Section title="Education" subtitle="Academic Neural Timeline">
      <div className="relative mx-auto mt-6 flex w-full flex-col gap-10 pl-6 sm:mt-8 sm:pl-9 md:mt-10 md:gap-14 md:pl-10 lg:gap-16">
        {/* Glowing vertical timeline spine */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-4 left-[7px] top-2 w-px bg-gradient-to-b from-cyan-400/70 via-blue-500/35 to-transparent sm:left-[11px]"
        />

        {education.map((item, index) => {
          const [degreeTitle, degreeMajor] = item.degree.split(" | ");
          const nodeLabel = `EDU_${String(index + 1).padStart(2, "0")}`;

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: index * 0.08 }}
              className="relative flex w-full flex-col items-start justify-between gap-6 border-b border-zinc-800/40 pb-10 last:border-0 last:pb-0 sm:gap-8 md:pb-12 lg:flex-row lg:items-center lg:gap-12"
            >
              {/* Glowing Timeline Node */}
              <span
                aria-hidden="true"
                className="absolute -left-6 top-2 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-cyan-300/80 bg-zinc-950 shadow-[0_0_14px_rgba(34,211,238,0.75)] sm:-left-[32px] md:-left-[36px]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              </span>

              {/* Left: Academic Metadata */}
              <div className="relative flex min-w-0 w-full flex-col lg:w-[48%]">
                <div className="mb-3 flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-950/35 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-cyan-300 sm:text-xs">
                    <EducationIcon type={item.type} />
                    {nodeLabel} {"//"} {item.type}
                  </span>
                  <span className="rounded-full border border-white/10 bg-zinc-900/80 px-3 py-1 font-mono text-[11px] font-semibold text-zinc-300 sm:text-xs">
                    {item.period}
                  </span>
                </div>

                <h3 className="text-xl font-black leading-tight tracking-tight text-zinc-100 sm:text-2xl md:text-3xl">
                  {degreeTitle}
                </h3>

                {degreeMajor && (
                  <span className="mt-1.5 inline-block bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 bg-clip-text text-base font-bold text-transparent sm:text-lg">
                    {degreeMajor.trim()}
                  </span>
                )}

                <h4 className="mt-2.5 text-sm font-medium leading-relaxed text-zinc-400 sm:text-base md:text-lg">
                  {item.institution}
                </h4>
              </div>

              {/* Right: HUD Academic Card */}
              <div className="w-full min-w-0 lg:w-[52%]">
                <TiltCard className="w-full">
                  <div
                    className="group relative w-full overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/60 p-5 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.85)] transition-colors duration-300 hover:border-cyan-400/35 sm:p-6 md:p-7"
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    {/* Lightweight radial glow + cyber grid */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.16)_0%,transparent_70%)]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-15"
                      style={{
                        backgroundImage:
                          "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
                        backgroundSize: "24px 24px",
                      }}
                    />

                    {/* Corner accents */}
                    <span className="pointer-events-none absolute left-3 top-3 h-3 w-3 border-l border-t border-cyan-400/50" />
                    <span className="pointer-events-none absolute right-3 top-3 h-3 w-3 border-r border-t border-cyan-400/50" />

                    {/* Card Telemetry Header */}
                    <div className="relative z-10 mb-4 flex items-center justify-between border-b border-white/[0.06] pb-3 font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                      <span className="inline-flex items-center gap-1.5 text-cyan-300">
                        <Sparkles className="h-3 w-3" />
                        Key Focus &amp; Outcomes
                      </span>
                      <span className="text-emerald-400">Verified</span>
                    </div>

                    <ul
                      className="relative z-10 space-y-3 sm:space-y-4"
                      style={{ transform: "translateZ(18px)" }}
                    >
                      {item.description.map((line) => (
                        <li
                          key={line}
                          className="flex items-start text-xs leading-relaxed text-zinc-300/90 transition-colors duration-300 group-hover:text-zinc-100 sm:text-sm md:text-base"
                        >
                          <span className="mr-2.5 mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)] sm:mr-3" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </TiltCard>
              </div>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
