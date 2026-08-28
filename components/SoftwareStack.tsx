"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { software } from "@/lib/data/software";
import { RevealOnScroll } from "@/components/RevealOnScroll";

export function SoftwareStack() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="tools" className="py-32 sm:py-40">
      <div className="container-edge mx-auto max-w-3xl text-center">
        <RevealOnScroll>
          <span className="eyebrow">Tools &amp; Software</span>
          <h2 className="mt-4 font-heading text-4xl font-semibold text-ink sm:text-5xl">
            The Working Kit
          </h2>
        </RevealOnScroll>
      </div>

      <div className="container-edge mx-auto mt-16 grid max-w-4xl grid-cols-3 gap-5 sm:grid-cols-4 lg:grid-cols-5">
        {software.map((item, i) => (
          <motion.div
            key={item.name}
            className="glass glass-edge flex flex-col items-center gap-3 rounded-2xl px-4 py-8"
            animate={shouldReduceMotion ? undefined : { y: [0, -8, 0] }}
            transition={{
              duration: 4 + (i % 3),
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.15,
            }}
            whileHover={{ scale: 1.06, y: -12 }}
          >
            <div className="relative h-10 w-10">
              <Image
                src={item.image}
                alt={item.name}
                fill
                sizes="40px"
                className="object-contain"
              />
            </div>
            <span className="text-center font-heading text-xs font-medium text-ink-muted">
              {item.name}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
