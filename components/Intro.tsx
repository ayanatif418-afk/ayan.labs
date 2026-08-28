import { RevealOnScroll } from "@/components/RevealOnScroll";

export function Intro() {
  return (
    <section className="container-edge py-32 sm:py-40">
      <div className="mx-auto max-w-4xl">
        <RevealOnScroll>
          <span className="eyebrow">Introduction</span>
        </RevealOnScroll>
        <RevealOnScroll delay={0.1}>
          <p className="mt-6 font-editorial text-3xl leading-[1.25] text-ink sm:text-4xl lg:text-[2.75rem]">
            Ayan Labs is the practice of a creative developer and graphic designer working across
            branding, advertising, and web experiences — built on{" "}
            <span className="italic text-ink-muted">less, but better.</span> Every project starts
            as a design problem and ends as a working product.
          </p>
        </RevealOnScroll>
        <RevealOnScroll delay={0.2}>
          <div className="mt-14 grid grid-cols-2 gap-8 border-t border-ink/10 pt-10 sm:grid-cols-4">
            {[
              { value: "6+", label: "Featured Campaigns" },
              { value: "8", label: "Web Experiences" },
              { value: "20+", label: "Design Works" },
              { value: "PK", label: "Based in Karachi" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-4xl text-gold sm:text-5xl">{stat.value}</div>
                <div className="mt-1 font-heading text-xs uppercase tracking-[0.15em] text-ink-faint">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
