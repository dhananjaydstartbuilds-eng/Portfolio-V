"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  AnimatePresence,
} from "framer-motion";
import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

const spring = { damping: 28, stiffness: 380, mass: 0.45 };

export function CustomCursor() {
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, spring);
  const sy = useSpring(y, spring);

  useEffect(() => {
    if (reduceMotion) return;
    const isFinePointer =
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };
    const leave = () => setVisible(false);

    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      if (!t) return;
      const interactive = t.closest(
        "a, button, [data-cursor-hover], [role='button']"
      );
      setHovering(!!interactive);
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mousemove", onOver);
    document.body.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousemove", onOver);
      document.body.removeEventListener("mouseleave", leave);
    };
  }, [reduceMotion, x, y]);

  if (reduceMotion) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="pointer-events-none fixed left-0 top-0 z-[100] mix-blend-difference"
          aria-hidden
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          style={{ x: sx, y: sy }}
        >
          <motion.div
            className="-translate-x-1/2 -translate-y-1/2 rounded-full border border-white/90 bg-transparent"
            animate={{
              width: hovering ? 48 : 28,
              height: hovering ? 48 : 28,
            }}
            transition={{ type: "spring", ...spring }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
