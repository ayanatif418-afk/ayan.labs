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
          <p className="mt-3 text-sm text-ink-faint">Hover a tool to see how it&apos;s used.</p>
        </RevealOnScroll>
      </div>

      <div className="container-edge mx-auto mt-16 grid max-w-4xl grid-cols-3 gap-5 sm:grid-cols-4 lg:grid-cols-5">
        {software.map((item, i) => (
          <motion.div
            key={item.name}
            className="glass glass-edge group relative flex aspect-square flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl px-3"
            animate={shouldReduceMotion ? undefined : { y: [0, -8, 0] }}
            transition={{
              duration: 4 + (i % 3),
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.15,
            }}
            whileHover={{ scale: 1.05 }}
          >
            <div className="relative h-10 w-10 shrink-0 transition-opacity duration-300 group-hover:opacity-0">
              <Image
                src={item.image}
                alt={item.name}
                fill
                sizes="40px"
                className="object-contain"
              />
            </div>
            <span className="text-center font-heading text-xs font-medium text-ink-muted transition-opacity duration-300 group-hover:opacity-0">
              {item.name}
            </span>

            <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 bg-void/92 px-3 text-center opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
              <span className="font-heading text-xs font-semibold text-gold">{item.name}</span>
              <div className="flex flex-col gap-0.5">
                {item.tags.map((tag) => (
                  <span key={tag} className="font-heading text-[10px] leading-tight text-ink-muted">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
