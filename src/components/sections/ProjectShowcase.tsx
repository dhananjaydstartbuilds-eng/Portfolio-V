"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { useReducedMotion } from "framer-motion";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Project } from "@/data/portfolio";
import { PortfolioImage } from "@/components/ui/PortfolioImage";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  project: Project;
};

export function ProjectShowcase({ project }: Props) {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const heroRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      if (reduceMotion || !heroRef.current || !sectionRef.current) return;
      const hero = heroRef.current;
      const trigger = sectionRef.current;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        gsap.fromTo(
          hero,
          { y: 48 },
          {
            y: -36,
            ease: "none",
            scrollTrigger: {
              trigger,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.4,
            },
          }
        );
      });
      mm.add("(max-width: 767px)", () => {
        gsap.fromTo(
          hero,
          { y: 24 },
          {
            y: -16,
            ease: "none",
            scrollTrigger: {
              trigger,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.9,
            },
          }
        );
      });
      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [reduceMotion, project.id] }
  );

  return (
    <section
      ref={sectionRef}
      id={project.id}
      className="scroll-mt-6 bg-[var(--color-bg)] px-6 py-20 md:px-12 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--color-accent)]">
            {project.subtitle}
          </p>
          <h3 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[var(--color-fg)] md:text-5xl">
            {project.title}
          </h3>
          <p className="mt-6 text-sm leading-relaxed text-[var(--color-muted-fg)] md:text-base">
            {project.description}
          </p>
        </motion.header>

        <div
          ref={heroRef}
          className="relative mt-12 aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[var(--color-surface)] shadow-[0_50px_100px_-40px_rgba(0,0,0,0.35)] will-change-transform md:mt-16 md:rounded-3xl"
        >
          <PortfolioImage
            image={project.hero}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 1152px"
          />
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 md:gap-8">
          {project.details.map((img, i) => (
            <motion.div
              key={img.src + i}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-5%" }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              className="relative aspect-[4/3] overflow-hidden rounded-2xl"
              data-cursor-hover
            >
              <PortfolioImage
                image={img}
                fill
                className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
