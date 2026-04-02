"use client";

import { motion, useReducedMotion } from "framer-motion";
import { PortfolioImage } from "./PortfolioImage";
import type { ProjectImage } from "@/data/portfolio";

type Props = {
  image: ProjectImage;
  className?: string;
  priority?: boolean;
  sizes?: string;
  onLoad?: () => void;
};

export function PillImage({
  image,
  className = "",
  priority,
  sizes,
  onLoad,
}: Props) {
  const reduceMotion = useReducedMotion();
  const inner = (
    <PortfolioImage
      image={image}
      fill
      className="object-cover"
      priority={priority}
      sizes={sizes}
      onLoad={onLoad}
    />
  );

  if (reduceMotion) {
    return (
      <div
        className={`relative overflow-hidden rounded-[999px] ${className}`}
      >
        {inner}
      </div>
    );
  }

  return (
    <motion.div
      className={`relative overflow-hidden rounded-[999px] ${className}`}
      initial={{ opacity: 0, scale: 0.92 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{
        duration: 0.85,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      }}
    >
      {inner}
    </motion.div>
  );
}
