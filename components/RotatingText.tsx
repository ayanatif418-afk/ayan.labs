"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

interface RotatingTextProps {
  items: string[];
  className?: string;
  interval?: number;
}

export function RotatingText({ items, className, interval = 2600 }: RotatingTextProps) {
  const [index, setIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % items.length), interval);
    return () => clearInterval(id);
  }, [items.length, interval, shouldReduceMotion]);

  return (
    <span className={`relative inline-grid place-items-center ${className ?? ""}`}>
      <AnimatePresence initial={false}>
        <motion.span
          key={items[index]}
          initial={{ opacity: 0, filter: "blur(6px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, filter: "blur(6px)" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="whitespace-nowrap [grid-area:1/1]"
        >
          {items[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
