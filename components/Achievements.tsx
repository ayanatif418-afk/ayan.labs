"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { certificates } from "@/lib/data/certificates";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { Lightbox } from "@/components/Lightbox";

export function Achievements() {
  const [active, setActive] = useState<number | null>(null);
  const [current, setCurrent] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollToIndex = (i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[i] as HTMLElement | undefined;
    if (!card) return;
    track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: "smooth" });
    setCurrent(i);
  };

  const onScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const cards = Array.from(track.children) as HTMLElement[];
    let closest = 0;
    let closestDist = Infinity;
    cards.forEach((card, i) => {
      const dist = Math.abs(card.offsetLeft - track.offsetLeft - track.scrollLeft);
      if (dist < closestDist) {
        closestDist = dist;
        closest = i;
      }
    });
    setCurrent(closest);
  };

  return (
    <section id="achievements" className="py-32 sm:py-40">
      <div className="container-edge">
        <div className="mx-auto flex max-w-6xl items-end justify-between gap-6">
          <RevealOnScroll>
            <span className="eyebrow">Achievements &amp; Recognition</span>
            <h2 className="mt-4 font-heading text-4xl font-semibold text-ink sm:text-5xl">
              Proof of Work
            </h2>
          </RevealOnScroll>
          <div className="hidden gap-3 sm:flex">
            <button
              type="button"
              onClick={() => scrollToIndex(Math.max(0, current - 1))}
              aria-label="Previous certificate"
              className="glass flex h-11 w-11 items-center justify-center rounded-full text-ink transition-colors duration-300 hover:text-gold disabled:opacity-30"
              disabled={current === 0}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => scrollToIndex(Math.min(certificates.length - 1, current + 1))}
              aria-label="Next certificate"
              className="glass flex h-11 w-11 items-center justify-center rounded-full text-ink transition-colors duration-300 hover:text-gold disabled:opacity-30"
              disabled={current === certificates.length - 1}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={trackRef}
        onScroll={onScroll}
        role="region"
        aria-label="Certificates carousel — use arrow keys or swipe to browse"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") scrollToIndex(Math.min(certificates.length - 1, current + 1));
          if (e.key === "ArrowLeft") scrollToIndex(Math.max(0, current - 1));
        }}
        className="no-scrollbar container-edge mx-auto mt-16 flex max-w-6xl snap-x snap-mandatory gap-6 overflow-x-auto pb-4 focus-visible:outline-none"
      >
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

      <div className="mt-8 flex items-center justify-center gap-2">
        {certificates.map((cert, i) => (
          <button
            key={cert.title}
            type="button"
            onClick={() => scrollToIndex(i)}
            aria-label={`Go to certificate ${i + 1}: ${cert.title}`}
            aria-current={current === i}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              current === i ? "w-6 bg-gold" : "w-1.5 bg-ink/20 hover:bg-ink/40"
            }`}
          />
        ))}
      </div>

      {active !== null && (
        <Lightbox
          src={certificates[active].image}
          alt={`${certificates[active].title} — full certificate`}
          width={certificates[active].width}
          height={certificates[active].height}
          onClose={() => setActive(null)}
          downloadable
        />
      )}
    </section>
  );
}
