"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { clsx } from "clsx";
import { Expand } from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { Lightbox } from "@/components/Lightbox";
import type { FeaturedProject } from "@/lib/data/work";

interface ProjectRowProps {
  project: FeaturedProject;
  reverse: boolean;
  index: number;
}

export function ProjectRow({ project, reverse, index }: ProjectRowProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const imgWrapRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgWrapRef.current,
        { scale: 0.88, opacity: 0.45 },
        {
          scale: 1,
          opacity: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: rowRef.current,
            start: "top 82%",
            end: "top 38%",
            scrub: 1,
          },
        }
      );

      const textChildren = textRef.current ? Array.from(textRef.current.children) : [];
      gsap.fromTo(
        textChildren,
        { y: 28, opacity: 0, filter: "blur(6px)" },
        {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: rowRef.current,
            start: "top 78%",
            end: "top 42%",
            scrub: 1,
          },
        }
      );
    }, rowRef);

    return () => {
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    if (lightboxOpen) return;
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [lightboxOpen]);

  return (
    <div ref={rowRef} className="container-edge">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div ref={imgWrapRef} className={clsx(reverse ? "lg:order-2" : "lg:order-1")}>
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={`View larger image of ${project.title}`}
            className="group relative block w-full overflow-hidden rounded-2xl border border-ink/10 bg-elevated text-left"
          >
            <Image
              src={project.image}
              alt={`${project.title} — ${project.category} campaign artwork`}
              width={project.width}
              height={project.height}
              className="h-auto w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform group-hover:scale-[1.05]"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void/85 via-void/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-4 p-6 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
              <span className="font-heading text-xs uppercase tracking-[0.2em] text-gold">
                {project.category}
              </span>
              <h4 className="mt-1 font-editorial text-2xl text-ink">{project.title}</h4>
            </div>
            <span className="glass absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <Expand size={15} aria-hidden="true" />
            </span>
          </button>
        </div>

        <div ref={textRef} className={clsx(reverse ? "lg:order-1" : "lg:order-2")}>
          <span className="font-heading text-xs font-medium uppercase tracking-[0.2em] text-gold">
            {String(index + 1).padStart(2, "0")} — {project.category}
          </span>
          <h3 className="mt-3 font-editorial text-4xl text-ink sm:text-5xl">{project.title}</h3>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-ink-muted">
            {project.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
            <div>
              <div className="font-heading text-[11px] uppercase tracking-[0.15em] text-ink-faint">
                Software
              </div>
              <div className="mt-1 text-sm text-ink">{project.software.join(", ")}</div>
            </div>
            <div>
              <div className="font-heading text-[11px] uppercase tracking-[0.15em] text-ink-faint">
                Year
              </div>
              <div className="mt-1 text-sm text-ink">{project.year}</div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-ink/15 px-3 py-1 font-heading text-[11px] uppercase tracking-wide text-ink-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {lightboxOpen && (
        <Lightbox
          src={project.image}
          alt={`${project.title} — full campaign artwork`}
          width={project.width}
          height={project.height}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </div>
  );
}
