"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Download, X } from "lucide-react";
import { certificates } from "@/lib/data/certificates";
import { RevealOnScroll } from "@/components/RevealOnScroll";

export function Achievements() {
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <section id="achievements" className="py-32 sm:py-40">
      <div className="container-edge mx-auto max-w-3xl text-center">
        <RevealOnScroll>
          <span className="eyebrow">Achievements &amp; Recognition</span>
          <h2 className="mt-4 font-heading text-4xl font-semibold text-ink sm:text-5xl">
            Proof of Work
          </h2>
        </RevealOnScroll>
      </div>

      <div className="no-scrollbar container-edge mx-auto mt-16 flex max-w-6xl snap-x snap-mandatory gap-6 overflow-x-auto pb-4">
        {certificates.map((cert, i) => (
          <button
            key={cert.title}
            type="button"
            onClick={() => setActive(i)}
            className="glass glass-edge group w-[80vw] shrink-0 snap-start overflow-hidden rounded-2xl text-left transition-transform duration-500 hover:-translate-y-1 sm:w-[420px]"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-elevated">
              <Image
                src={cert.image}
                alt={`${cert.title} certificate preview`}
                width={cert.width}
                height={cert.height}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                sizes="(min-width: 640px) 420px, 80vw"
              />
            </div>
            <div className="p-6">
              <span className="font-heading text-xs uppercase tracking-[0.15em] text-gold">
                {cert.issuer}
              </span>
              <h3 className="mt-2 font-heading text-lg font-semibold text-ink">{cert.title}</h3>
              <p className="mt-1 font-heading text-xs text-ink-faint">{cert.date}</p>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">{cert.description}</p>
              <span className="mt-4 inline-block font-heading text-xs font-medium text-gold underline-offset-4 group-hover:underline">
                View Full Certificate
              </span>
            </div>
          </button>
        ))}
      </div>

      {active !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${certificates[active].title} — full certificate`}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-void/90 p-6 backdrop-blur-md"
          onClick={() => setActive(null)}
        >
          <div className="absolute right-6 top-6 flex gap-3">
            <a
              href={certificates[active].image}
              download
              onClick={(e) => e.stopPropagation()}
              aria-label={`Download ${certificates[active].title} certificate`}
              className="glass flex h-11 w-11 items-center justify-center rounded-full text-ink transition-colors duration-300 hover:text-gold"
            >
              <Download size={18} />
            </a>
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Close certificate view"
              className="glass flex h-11 w-11 items-center justify-center rounded-full text-ink transition-colors duration-300 hover:text-gold"
            >
              <X size={20} />
            </button>
          </div>
          <div className="relative max-h-[85vh] max-w-3xl" onClick={(e) => e.stopPropagation()}>
            <Image
              src={certificates[active].image}
              alt={`${certificates[active].title} — full certificate`}
              width={certificates[active].width}
              height={certificates[active].height}
              className="h-auto max-h-[85vh] w-auto rounded-lg object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
