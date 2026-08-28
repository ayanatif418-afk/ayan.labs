import { RevealOnScroll } from "@/components/RevealOnScroll";

const FOCUS_AREAS = [
  "Branding",
  "Advertising",
  "UI Design",
  "Frontend Development",
  "Digital Experiences",
];

export function About() {
  return (
    <section id="about" className="py-32 sm:py-40">
      <div className="container-edge mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <RevealOnScroll>
          <div className="glass glass-edge relative mx-auto flex aspect-[4/5] w-full max-w-sm items-center justify-center overflow-hidden rounded-2xl">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_30%,rgba(212,175,55,0.14),transparent_70%)]" />
            <span className="font-editorial text-7xl italic text-gold/80">AA</span>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={0.1}>
          <span className="eyebrow">About</span>
          <h2 className="mt-4 font-editorial text-4xl text-ink sm:text-5xl">Ayan Atif</h2>
          <p className="mt-2 font-heading text-sm uppercase tracking-[0.15em] text-ink-faint">
            Creative Developer · Graphic Designer · Student Builder
          </p>
          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-ink-muted">
            Based in Karachi, Pakistan. Ayan Labs is a self-directed practice built at the
            intersection of design and code — concept campaigns for real brands, and full web
            products built end-to-end, from first sketch to shipped site.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {FOCUS_AREAS.map((area) => (
              <span
                key={area}
                className="rounded-full border border-ink/15 px-4 py-1.5 font-heading text-xs uppercase tracking-wide text-ink-muted"
              >
                {area}
              </span>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
