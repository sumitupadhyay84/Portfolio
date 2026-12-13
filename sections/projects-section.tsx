"use client";

import { motion } from "framer-motion";
import { Cpu, ExternalLink, Lock, Terminal } from "lucide-react";
import Image from "next/image";
import { ScrambleText } from "@/components/scramble-text";
import { Section } from "@/components/section";
import { TiltCard } from "@/components/tilt-card";
import { projects } from "@/constants/site";

function getProjectCategory(title: string, tech: string[]): string {
  const lower = `${title} ${tech.join(" ")}`.toLowerCase();
  if (lower.includes("voice") || lower.includes("telnyx")) return "AI Voice Agent";
  if (lower.includes("chatbot") || lower.includes("openai")) return "AI Application";
  if (lower.includes("experience")) return "Production SaaS";
  if (lower.includes("internship")) return "Full-Stack Internship";
  return "Engineering Build";
}

export function ProjectsSection() {
  return (
    <Section title="My Work" subtitle="Production Systems & AI Builds">
      <div className="relative mx-auto mt-6 flex w-full flex-col gap-12 sm:mt-8 md:mt-10 md:gap-16 lg:gap-20">
        {projects.map((project, index) => {
          const [primaryTitle, roleDuration] = project.title.split(" | ");
          const hasLive = Boolean(project.live && project.live !== "#");
          const hasGithub = Boolean(project.github && project.github !== "#");
          const category = getProjectCategory(project.title, project.tech);
          const moduleCode = `MOD_${String(index + 1).padStart(2, "0")}`;

          return (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-70px" }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="group/item relative flex w-full flex-col items-start justify-between gap-8 border-b border-zinc-800/50 pb-12 last:border-0 last:pb-0 md:gap-10 md:pb-14 lg:flex-row lg:items-center lg:gap-12 lg:pb-16"
            >
              {/* Left: System Architecture & Impact */}
              <div className="flex min-w-0 w-full flex-col lg:w-1/2">
                {/* Module Telemetry Pill Row */}
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-950/35 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-cyan-300 sm:text-xs">
                    <Cpu className="h-3 w-3" />
                    {moduleCode} {"//"} {category}
                  </span>
                  {roleDuration && (
                    <span className="rounded-full border border-white/10 bg-zinc-900/80 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-400 sm:text-xs">
                      {roleDuration.trim()}
                    </span>
                  )}
                </div>

                <h3 className="cursor-default text-xl font-black leading-tight tracking-tight text-zinc-100 sm:text-2xl md:text-3xl">
                  <ScrambleText text={primaryTitle ?? project.title} />
                </h3>

                <p className="mt-2 text-xs font-medium leading-relaxed text-zinc-400 sm:text-sm md:text-base">
                  {project.subtitle}
                </p>

                <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-zinc-500 sm:text-xs">
                  <Terminal className="h-3.5 w-3.5 text-cyan-400" />
                  Architecture &amp; Key Impact
                </span>

                {Array.isArray(project.description) ? (
                  <ul className="mt-3 space-y-2 text-xs text-zinc-400 sm:text-sm">
                    {project.description.map((bullet, i) => (
                      <li key={i} className="flex items-start">
                        <span className="mr-2.5 mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400/80" />
                        <span className="leading-relaxed">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                    {project.description}
                  </p>
                )}

                {/* Tech Stack Chips */}
                <div className="mt-4 flex flex-wrap gap-1.5 sm:mt-5">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/[0.08] bg-zinc-900/75 px-2.5 py-1 font-mono text-[10px] font-semibold text-zinc-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-300 sm:text-[11px]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Smart Action Row */}
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  {hasLive && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-zinc-950 transition-all hover:bg-cyan-300 active:scale-95"
                    >
                      <span>Live Project</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {hasGithub && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-zinc-900/80 px-4 py-2 text-xs font-bold uppercase tracking-wider text-zinc-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
                    >
                      <Image
                        src="/svgs/github.svg"
                        alt="GitHub"
                        width={16}
                        height={16}
                        className="h-4 w-4 opacity-80 invert"
                      />
                      <span>Source Code</span>
                    </a>
                  )}
                  {!hasLive && !hasGithub && (
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-zinc-900/60 px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                      <Lock className="h-3.5 w-3.5 text-cyan-400" />
                      Enterprise Production System
                    </span>
                  )}
                </div>
              </div>

              {/* Right: HUD Showcase Frame */}
              <div className="w-full min-w-0 lg:w-1/2">
                <TiltCard className="w-full">
                  <div
                    className="group relative w-full overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/70 shadow-[0_24px_70px_-15px_rgba(0,0,0,0.85)] transition-colors duration-300 hover:border-cyan-400/35"
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    {/* Browser / AI Module Top Chrome */}
                    <div className="flex items-center justify-between border-b border-white/[0.06] bg-zinc-950/90 px-3.5 py-2.5 sm:px-4">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                        <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                        <span className="h-2.5 w-2.5 rounded-full bg-cyan-400/80" />
                      </div>
                      <span className="max-w-[60%] truncate font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                        {moduleCode.toLowerCase()}.system
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-400">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                        Active
                      </span>
                    </div>

                    {/* Preview Viewport */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-950/80">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-0 opacity-60"
                        style={{
                          background:
                            "radial-gradient(circle at 50% 45%, rgba(34, 211, 238, 0.08), transparent 70%)",
                        }}
                      />
                      <div
                        className="relative z-10 h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        style={{ transform: "translateZ(24px)" }}
                      >
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-contain p-2.5 sm:p-3.5"
                          priority={index === 0}
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = "none";
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </div>
            </motion.article>
          );
        })}
      </div>
    </Section>
  );
}
