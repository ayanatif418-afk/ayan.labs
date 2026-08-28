"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

export function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const word1Ref = useRef<HTMLDivElement>(null);
  const atifRef = useRef<HTMLDivElement>(null);
  const labsRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=250%",
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });

      tl.to(scrollCueRef.current, { opacity: 0, duration: 0.4 }, 0);

      tl.to(
        [word1Ref.current, atifRef.current],
        { letterSpacing: "0.06em", duration: 1, ease: "power2.inOut" },
        0
      );

      tl.to(word1Ref.current, { y: -10, duration: 1, ease: "power2.inOut" }, 1);
      tl.to(
        atifRef.current,
        { opacity: 0, filter: "blur(16px)", y: 26, duration: 1, ease: "power2.inOut" },
        1
      );
      tl.fromTo(
        labsRef.current,
        { opacity: 0, filter: "blur(16px)", y: -26 },
        { opacity: 1, filter: "blur(0px)", y: 0, duration: 1, ease: "power2.inOut" },
        1.1
      );

      tl.fromTo(
        ruleRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.6, ease: "power2.inOut" },
        2
      );
      tl.fromTo(
        eyebrowRef.current,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.6 },
        2.1
      );

      const subtitleLines = subtitleRef.current
        ? Array.from(subtitleRef.current.children)
        : [];
      tl.fromTo(
        subtitleLines,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.12, ease: "power2.out" },
        2.2
      );
    }, sectionRef);

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex h-screen w-full items-center justify-center overflow-hidden"
    >
      <h1 className="sr-only">
        Ayan Atif — Ayan Labs. Creative Developer, Graphic Designer, Brand Builder based in
        Karachi, Pakistan.
      </h1>

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_45%,rgba(212,175,55,0.09),transparent_70%)]" />

      <div aria-hidden="true" className="relative flex flex-col items-center text-center">
        <div
          ref={word1Ref}
          className="font-display text-[18vw] leading-[0.82] text-ink sm:text-[16vw] lg:text-[11rem]"
        >
          AYAN
        </div>

        <div className="relative">
          <div
            ref={atifRef}
            className="font-display text-[18vw] leading-[0.82] text-ink sm:text-[16vw] lg:text-[11rem]"
          >
            ATIF
          </div>
          <div
            ref={labsRef}
            className="text-gradient-gold absolute inset-0 font-display text-[18vw] leading-[0.82] opacity-0 sm:text-[16vw] lg:text-[11rem]"
          >
            LABS
          </div>
        </div>

        <div ref={ruleRef} className="mt-8 h-px w-24 origin-center scale-x-0 bg-gold" />

        <p ref={eyebrowRef} className="eyebrow mt-6 opacity-0">
          Ayan Labs
        </p>

        <div
          ref={subtitleRef}
          className="mt-4 flex flex-col gap-1 font-heading text-base text-ink-muted sm:text-lg"
        >
          <span className="opacity-0">Creative Developer</span>
          <span className="opacity-0">Graphic Designer</span>
          <span className="opacity-0">Brand Builder</span>
        </div>
      </div>

      <div
        ref={scrollCueRef}
        className="absolute bottom-10 flex flex-col items-center gap-2 text-ink-faint"
      >
        <span className="font-heading text-[11px] font-medium uppercase tracking-[0.2em]">
          Scroll
        </span>
        <span className="h-8 w-px bg-ink-faint/50" />
      </div>
    </section>
  );
}
