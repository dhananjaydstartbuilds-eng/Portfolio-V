"use client";

import { useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { motion } from "framer-motion";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import type { Project } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  project: Project;
};

export function ChapterDivider({ project }: Props) {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);
  const numRef = useRef<HTMLDivElement | null>(null);

  const bg =
    project.accent === "purple"
      ? "linear-gradient(145deg, #1e0a3a 0%, #0a0a0a 55%, #2e1065 100%)"
      : "linear-gradient(135deg, #0c0c0c 0%, #3b0764 40%, #9f1239 75%, #0c4a6e 100%)";

  useGSAP(
    () => {
      if (reduceMotion || !sectionRef.current) return;
      const trigger = sectionRef.current;
      const bg = bgRef.current;
      const num = numRef.current;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        if (bg) {
          gsap.fromTo(
            bg,
            { scale: 1.08, opacity: 0.85 },
            {
              scale: 1,
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger,
                start: "top bottom",
                end: "center center",
                scrub: 1.2,
              },
            }
          );
        }
        if (num) {
          gsap.fromTo(
            num,
            { y: 60, opacity: 0.4 },
            {
              y: 0,
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger,
                start: "top 85%",
                end: "center 55%",
                scrub: 1.2,
              },
            }
          );
        }
      });
      mm.add("(max-width: 767px)", () => {
        if (bg) {
          gsap.fromTo(
            bg,
            { scale: 1.04, opacity: 0.9 },
            {
              scale: 1,
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger,
                start: "top bottom",
                end: "center center",
                scrub: 0.7,
              },
            }
          );
        }
        if (num) {
          gsap.fromTo(
            num,
            { y: 28, opacity: 0.55 },
            {
              y: 0,
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger,
                start: "top 90%",
                end: "center 60%",
                scrub: 0.7,
              },
            }
          );
        }
      });
      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [reduceMotion, project.id] }
  );

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[72vh] overflow-hidden md:min-h-[85vh]"
      aria-label={`Chapter ${project.chapterNumber}`}
    >
      <div
        ref={bgRef}
        className="absolute inset-0 will-change-transform"
        style={{ background: bg }}
      />
      <div className="absolute inset-0 opacity-40 mix-blend-screen">
        <Image
          src={project.hero.src}
          alt=""
          fill
          className="object-cover opacity-50"
          sizes="100vw"
          aria-hidden
        />
      </div>

      <div className="relative z-10 flex h-full min-h-[72vh] flex-col justify-end px-6 pb-16 pt-32 md:min-h-[85vh] md:px-12 md:pb-24">
        <div
          ref={numRef}
          className="font-display text-[clamp(5rem,22vw,14rem)] font-extrabold leading-none tracking-tighter text-white/95 will-change-transform"
        >
          {project.chapterNumber}
        </div>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
          className="mt-4 max-w-3xl font-display text-2xl font-bold uppercase tracking-[0.2em] text-white/90 md:text-4xl"
        >
          {project.chapterTitle}
        </motion.p>
      </div>
    </section>
  );
}
