"use client";

import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCallback, useRef, type PointerEvent } from "react";
import type { PortfolioContent } from "@/data/portfolio";
import { heroPointerNorm } from "@/components/hero/heroPointer";

const Hero3DField = dynamic(
  () =>
    import("@/components/hero/Hero3DField").then((mod) => mod.Hero3DField),
  { ssr: false }
);

gsap.registerPlugin(ScrollTrigger);

const lineVariants = {
  hidden: { opacity: 0, y: 36, filter: "blur(8px)" },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      delay: 0.07 * i,
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  }),
};

export function CoverSection({ data }: { data: PortfolioContent }) {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  const onPointerMove = useCallback(
    (e: PointerEvent<HTMLElement>) => {
      if (reduceMotion) return;
      const el = sectionRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      heroPointerNorm.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      heroPointerNorm.y = -(((e.clientY - r.top) / r.height) * 2 - 1);
    },
    [reduceMotion]
  );

  const onPointerLeave = useCallback(() => {
    heroPointerNorm.x = 0;
    heroPointerNorm.y = 0;
  }, []);

  useGSAP(
    () => {
      if (reduceMotion || !contentRef.current || !sectionRef.current) return;
      const el = contentRef.current;
      const trigger = sectionRef.current;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        gsap.to(el, {
          y: -72,
          ease: "none",
          scrollTrigger: {
            trigger,
            start: "top top",
            end: "bottom top",
            scrub: 1.15,
          },
        });
      });
      mm.add("(max-width: 767px)", () => {
        gsap.to(el, {
          y: -32,
          ease: "none",
          scrollTrigger: {
            trigger,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [reduceMotion] }
  );

  return (
    <section
      ref={sectionRef}
      id="cover"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="relative isolate min-h-[100dvh] overflow-hidden px-6 py-24 md:px-12"
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[var(--color-bg)]"
        aria-hidden
      />

      <div className="pointer-events-none absolute inset-0 -z-[5] overflow-hidden">
        <div
          className="animate-hero-blob absolute -left-[25%] top-[8%] h-[min(85vh,820px)] w-[min(95vw,900px)] rounded-[45%] bg-gradient-to-br from-fuchsia-400/45 via-violet-500/35 to-cyan-400/25 blur-[120px]"
          aria-hidden
        />
        <div
          className="animate-hero-blob-slow absolute -right-[15%] bottom-[-10%] h-[70vh] w-[80vw] rounded-[40%] bg-gradient-to-tl from-sky-400/30 via-indigo-400/25 to-rose-300/20 blur-[100px]"
          aria-hidden
        />
        <div
          className="absolute left-1/2 top-1/2 h-[120vh] w-[140vw] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(167,139,250,0.12)_0%,transparent_55%)]"
          aria-hidden
        />
      </div>

      {!reduceMotion ? (
        <div
          className="pointer-events-none absolute inset-[12%] z-0 md:inset-[8%_4%_12%]"
          aria-hidden
        >
          <Hero3DField className="h-full min-h-[320px] w-full" />
        </div>
      ) : null}

      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_75%_55%_at_50%_42%,transparent_0%,color-mix(in_srgb,var(--color-bg)_72%,transparent)_72%,var(--color-bg)_100%)]"
        aria-hidden
      />

      <div
        className="pointer-events-none absolute inset-0 z-[2] opacity-[0.35] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
        aria-hidden
      />

      <p className="font-display relative z-20 text-[0.65rem] font-bold tracking-[0.35em] text-[var(--color-muted-fg)] md:absolute md:left-8 md:top-1/2 md:z-20 md:-translate-y-1/2 md:-rotate-90 md:whitespace-nowrap">
        <motion.span
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {data.coverSideText.left}
        </motion.span>
      </p>
      <p className="font-display relative z-20 text-[0.65rem] font-bold tracking-[0.35em] text-[var(--color-muted-fg)] md:absolute md:right-8 md:top-1/2 md:z-20 md:-translate-y-1/2 md:rotate-90 md:whitespace-nowrap">
        <motion.span
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.45, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {data.coverSideText.right}
        </motion.span>
      </p>

      <div
        ref={contentRef}
        className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center gap-8 md:gap-12"
      >
        <motion.div
          className="flex flex-col items-center rounded-[2rem] border border-[var(--color-border)] bg-[color-mix(in_srgb,var(--color-surface)_78%,transparent)] px-8 py-10 shadow-[0_24px_80px_-24px_rgba(91,33,182,0.25),0_0_0_1px_rgba(255,255,255,0.5)_inset] backdrop-blur-2xl backdrop-saturate-150 md:px-14 md:py-12"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.95,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <div className="relative flex flex-col items-center text-center">
            {data.coverTitle.map((line, i) => (
              <motion.h1
                key={line}
                custom={i}
                variants={lineVariants}
                initial="hidden"
                animate="show"
                className="font-display text-[clamp(2.25rem,7.5vw,5.25rem)] font-extrabold leading-[0.95] tracking-tight text-[var(--color-fg)]"
              >
                {line}
              </motion.h1>
            ))}
            <motion.div
              className="absolute -right-2 top-1/2 hidden h-14 w-14 -translate-y-1/2 translate-x-full rounded-full border-2 border-[var(--color-fg)]/25 md:block"
              aria-hidden
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.85, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="animate-hero-ring absolute inset-0 rounded-full border border-dashed border-[var(--color-fg)]/20" />
            </motion.div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.65 }}
            className="mt-8 font-display text-sm font-semibold tracking-[0.28em] text-[var(--color-fg)]"
          >
            {data.designerName}
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.75 }}
            transition={{ delay: 0.65 }}
            className="mt-2 text-center text-xs tracking-[0.22em] text-[var(--color-muted-fg)]"
          >
            {data.tagline}
          </motion.p>
        </motion.div>

        {!reduceMotion ? (
          <motion.div
            className="pointer-events-none relative h-px w-[min(72vw,420px)] overflow-visible"
            aria-hidden
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ delay: 1, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-[var(--color-accent-soft)]/40 to-transparent" />
          </motion.div>
        ) : null}
      </div>
    </section>
  );
}
