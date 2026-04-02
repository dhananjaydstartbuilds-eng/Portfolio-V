"use client";

import { motion } from "framer-motion";
import type { PortfolioContent } from "@/data/portfolio";

const row = {
  hidden: { opacity: 0, x: -18 },
  show: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: 0.06 * i,
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  }),
};

export function IndexSection({ data }: { data: PortfolioContent }) {
  return (
    <section
      id="index"
      className="bg-[var(--color-inverse-bg)] px-6 py-24 text-[var(--color-inverse-fg)] md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-5xl">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-xs font-bold tracking-[0.4em] text-white/50"
        >
          INDEX
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="mt-4 font-display text-3xl font-extrabold tracking-tight md:text-4xl"
        >
          Table of contents
        </motion.h2>

        <ol className="mt-16 space-y-1 border-t border-white/15 pt-8">
          {data.toc.map((entry, i) => (
            <motion.li
              key={entry.id}
              custom={i}
              variants={row}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-8%" }}
            >
              <a
                href={`#${entry.id}`}
                data-cursor-hover
                className="group flex items-baseline justify-between gap-6 border-b border-white/10 py-5 transition-colors hover:border-white/40"
              >
                <span className="font-display text-[0.7rem] font-bold tracking-[0.35em] text-white/40">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex-1 font-display text-lg font-bold tracking-tight md:text-2xl">
                  {entry.label}
                </span>
                <span className="font-display text-xs tracking-[0.2em] text-white/50">
                  {entry.hint}
                </span>
              </a>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
