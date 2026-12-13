"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Copyright, Globe, Mail, MessageSquare, Phone, Sparkles } from "lucide-react";
import { useState } from "react";
import { Magnetic } from "@/components/magnetic";
import { Section } from "@/components/section";
import { siteConfig } from "@/constants/site";
import { scrollToTarget } from "@/hooks/use-lenis";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be blocked in restricted contexts
    }
  };

  return (
    <Section title="Contact" subtitle="Initiate AI & Full-Stack Collaboration" className="pb-24 sm:pb-20">
      <div className="flex w-full flex-col gap-6 sm:gap-8">
        {/* AI Direct-Connect Callout Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/60 p-5 sm:rounded-3xl sm:p-7 md:p-8"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0"
            style={{
              background:
                "radial-gradient(circle at 18% 25%, rgba(34, 211, 238, 0.14), transparent 55%), radial-gradient(circle at 85% 75%, rgba(16, 185, 129, 0.08), transparent 55%)",
            }}
          />

          <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="min-w-0 max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-emerald-300 sm:text-xs">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                System Online {"//"} Open for Remote Roles &amp; AI Projects
              </div>
              <h3 className="text-xl font-black tracking-tight text-zinc-100 sm:text-2xl md:text-3xl">
                Let&apos;s engineer something{" "}
                <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                  intelligent
                </span>{" "}
                together.
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-zinc-400 sm:text-sm md:text-base">
                Have an AI agent workflow, full-stack SaaS product, or remote engineering role in
                mind? Reach out directly and let&apos;s build production-ready impact.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Magnetic>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-xs font-black uppercase tracking-wider text-zinc-950 transition-all hover:bg-cyan-300 active:scale-95 sm:text-sm"
                >
                  <Mail className="h-4 w-4" />
                  <span>Send Email</span>
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href={siteConfig.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-emerald-400/35 bg-emerald-500/10 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-emerald-300 transition-colors hover:bg-emerald-500/20 sm:text-sm"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
              </Magnetic>
            </div>
          </div>
        </motion.div>

        {/* Interactive Contact Nodes Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {/* Email Node */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="flex min-w-0 flex-col justify-between gap-4 rounded-2xl border border-white/[0.08] bg-zinc-900/45 p-5 transition-colors hover:border-cyan-400/35"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-widest text-zinc-400 sm:text-xs">
                <Mail className="h-3.5 w-3.5 text-cyan-400" />
                Direct Email
              </span>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-white/10 bg-zinc-950/80 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
              >
                {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>
            <a
              href={`mailto:${siteConfig.email}`}
              className="break-all text-sm font-bold text-zinc-100 transition-colors hover:text-cyan-400 sm:text-base"
            >
              {siteConfig.email}
            </a>
          </motion.div>

          {/* Phone Node */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="flex min-w-0 flex-col justify-between gap-4 rounded-2xl border border-white/[0.08] bg-zinc-900/45 p-5 transition-colors hover:border-cyan-400/35"
          >
            <span className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-widest text-zinc-400 sm:text-xs">
              <Phone className="h-3.5 w-3.5 text-cyan-400" />
              Phone &amp; Call
            </span>
            <a
              href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
              className="text-sm font-bold text-zinc-100 transition-colors hover:text-cyan-400 sm:text-base"
            >
              {siteConfig.phone}
            </a>
          </motion.div>

          {/* Location & Remote Node */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: 0.15 }}
            className="flex min-w-0 flex-col justify-between gap-4 rounded-2xl border border-white/[0.08] bg-zinc-900/45 p-5 transition-colors hover:border-cyan-400/35 sm:col-span-2 lg:col-span-1"
          >
            <span className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-widest text-zinc-400 sm:text-xs">
              <Globe className="h-3.5 w-3.5 text-cyan-400" />
              Location &amp; Mode
            </span>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-bold text-zinc-100 sm:text-base">{siteConfig.location}</span>
              <span className="rounded-full border border-cyan-400/25 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-cyan-300">
                Remote Worldwide
              </span>
            </div>
          </motion.div>
        </div>

        {/* Bottom Social & Credits Bar */}
        <div className="flex flex-col justify-between gap-6 border-t border-zinc-800/80 pt-6 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            {[
              { label: "Back to Top", href: "#top" },
              { label: "LinkedIn", href: siteConfig.linkedin },
              { label: "GitHub", href: siteConfig.github },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={
                  item.href === "#top"
                    ? (event) => {
                        event.preventDefault();
                        scrollToTarget(0);
                      }
                    : undefined
                }
                target={item.label === "Back to Top" ? undefined : "_blank"}
                rel={item.label === "Back to Top" ? undefined : "noopener noreferrer"}
                className="group inline-flex min-h-10 items-center gap-1 rounded-full border border-white/10 bg-zinc-900/60 px-4 py-1.5 text-xs font-semibold text-zinc-200 transition-all hover:border-cyan-400/50 hover:text-cyan-300 sm:text-sm"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
            <p className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 sm:text-sm">
              <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
              Engineered by{" "}
              <span className="font-bold text-cyan-400">{siteConfig.name}</span>
            </p>
            <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold tracking-wider text-zinc-500">
              <Copyright size={12} /> {new Date().getFullYear()}
            </span>
          </div>
        </div>
      </div>
    </Section>
  );
}
