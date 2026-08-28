"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { designArchive } from "@/lib/data/archive";
import { RevealOnScroll } from "@/components/RevealOnScroll";

export function DesignArchive() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  const scrollByAmount = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: el.clientWidth * 0.8 * dir, behavior: "smooth" });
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

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      scrollByAmount(1);
    }
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      scrollByAmount(-1);
    }
  };

  return (
    <section id="archive" className="py-32 sm:py-40">
      <div className="container-edge">
        <div className="mx-auto flex max-w-6xl items-end justify-between gap-6">
          <RevealOnScroll>
            <span className="eyebrow">Design Archive</span>
            <h2 className="mt-4 font-heading text-4xl font-semibold text-ink sm:text-5xl">
              More From the Studio
            </h2>
          </RevealOnScroll>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => scrollByAmount(-1)}
              aria-label="Scroll archive left"
              className="glass flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors duration-300 hover:text-gold sm:h-11 sm:w-11"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount(1)}
              aria-label="Scroll archive right"
              className="glass flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors duration-300 hover:text-gold sm:h-11 sm:w-11"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={trackRef}
        role="region"
        aria-label="Design archive carousel — use arrow keys or swipe to browse"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onScroll={onScroll}
        className="no-scrollbar container-edge mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 focus-visible:outline-none"
      >
        {designArchive.map((item) => (
          <div
            key={item.title}
            className="group relative w-[68vw] shrink-0 snap-start overflow-hidden rounded-xl border border-ink/10 bg-elevated sm:w-[38vw] lg:w-[26vw]"
          >
            <Image
              src={item.image}
              alt={item.title}
              width={item.width}
              height={item.height}
              loading="lazy"
              className="h-[420px] w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
              sizes="(min-width: 1024px) 26vw, (min-width: 640px) 38vw, 68vw"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-void/85 to-transparent p-4 pt-10">
              <span className="font-heading text-sm text-ink">{item.title}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="container-edge mx-auto mt-6 flex max-w-6xl items-center gap-3">
        <div className="flex flex-1 gap-1.5">
          {designArchive.map((item, i) => (
            <div
              key={item.title}
              className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
                i === current ? "bg-gold" : "bg-ink/15"
              }`}
            />
          ))}
        </div>
        <span className="font-heading text-xs text-ink-faint">
          {String(current + 1).padStart(2, "0")} / {String(designArchive.length).padStart(2, "0")}
        </span>
      </div>
    </section>
  );
}
