"use client";

import dynamic from "next/dynamic";
import { Section } from "@/components/section";

const SkillsScene = dynamic(() => import("@/components/skills-scene").then((mod) => mod.SkillsScene), {
  ssr: false,
  loading: () => (
    <div className="h-[52rem] w-full rounded-2xl border border-white/[0.08] bg-zinc-950 sm:rounded-3xl md:h-[46rem] lg:h-[50rem]" />
  ),
});

export function SkillsSection() {
  return (
    <Section title="Skills" subtitle="Interactive AI Neural Stack">
      <SkillsScene />
    </Section>
  );
}
