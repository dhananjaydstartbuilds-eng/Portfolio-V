"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import type { PortfolioContent } from "@/data/portfolio";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  },
};

export function WelcomeSection({ data }: { data: PortfolioContent }) {
  return (
    <section
      id="welcome"
      className="relative border-t border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-24 md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-12%" }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="font-display max-w-5xl text-[clamp(1.75rem,5vw,3.25rem)] font-extrabold leading-[1.05] tracking-tight text-transparent"
          style={{
            WebkitTextStroke: "1.5px var(--color-fg)",
            paintOrder: "stroke fill",
          }}
        >
          {data.welcome.headline}
        </motion.h2>

        <div className="mt-16 grid gap-12 md:grid-cols-[auto_1fr] md:gap-16">
          <motion.div
            className="flex gap-4"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-8%" }}
            variants={container}
          >
            {data.welcome.portraits.map((p, i) => (
              <motion.div
                key={p.src + i}
                variants={item}
                className="relative h-24 w-24 overflow-hidden rounded-full border-[3px] border-[var(--color-accent)] shadow-lg"
              >
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  className="object-cover"
                  sizes="96px"
                />
              </motion.div>
            ))}
          </motion.div>

          <div className="grid gap-10 md:grid-cols-2">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65 }}
              className="text-sm leading-relaxed text-[var(--color-muted-fg)] md:text-base"
            >
              {data.welcome.bio}
            </motion.p>
            <motion.ul
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="space-y-3 text-sm font-medium uppercase tracking-[0.08em] text-[var(--color-fg)]"
            >
              {data.welcome.skills.map((s) => (
                <li key={s} className="border-b border-[var(--color-border)] pb-3">
                  {s}
                </li>
              ))}
            </motion.ul>
          </div>
        </div>
      </div>
    </section>
  );
}
