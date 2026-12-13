"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  children: ReactNode;
  id?: string;
  title?: string;
  subtitle?: string;
  className?: string;
};

export function Section({ children, id, className = "", title, subtitle }: Props) {
  return (
    <section
      id={id}
      className={cn(
        "relative mx-auto w-full max-w-[86.25rem] px-4 py-10 sm:px-6 md:py-16 md:pl-10 md:pr-8 lg:py-20 lg:pl-28 lg:pr-16 xl:pl-32 xl:pr-20",
        className
      )}
    >
      {title && (
        <div className="relative mb-8 w-full text-left md:mb-12">
          <div className="relative z-10 flex flex-col items-start overflow-visible">
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center overflow-visible font-sans text-4xl font-black uppercase leading-none tracking-tighter text-zinc-100 sm:text-5xl md:text-5xl lg:text-6xl xl:text-7xl"
              style={{
                textShadow: "2px 2px 0px rgba(34,211,238,0.08), 6px 6px 20px rgba(0,0,0,0.85)",
              }}
            >
              {title}
            </motion.h2>
            {subtitle && (
              <motion.p
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: 0.1 }}
                className="mt-2.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-zinc-500 sm:text-xs"
              >
                {subtitle}
              </motion.p>
            )}
          </div>
        </div>
      )}
      <div className="relative z-10">{children}</div>
    </section>
  );
}
