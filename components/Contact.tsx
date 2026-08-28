import { RevealOnScroll } from "@/components/RevealOnScroll";
import { MagneticCard } from "@/components/MagneticCard";
import { contactLinks } from "@/lib/data/contact";

const AVAILABLE_FOR = ["Brand Design", "Web Design", "Creative Direction", "Freelance Projects"];

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-32 sm:py-40">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_45%_at_50%_35%,rgba(212,175,55,0.1),transparent_70%)]" />

      <div className="container-edge relative mx-auto max-w-3xl text-center">
        <RevealOnScroll>
          <span className="eyebrow">Contact</span>
          <h2 className="mt-4 font-editorial text-4xl leading-[1.1] text-ink sm:text-5xl lg:text-6xl">
            Let&apos;s build something exceptional.
          </h2>
        </RevealOnScroll>

        <RevealOnScroll delay={0.1}>
          <div className="mt-8 flex flex-col items-center gap-3">
            <span className="font-heading text-xs uppercase tracking-[0.2em] text-ink-faint">
              Available for
            </span>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {AVAILABLE_FOR.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-gold/30 bg-gold/5 px-4 py-1.5 font-heading text-xs font-medium text-gold"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </RevealOnScroll>
      </div>

      <div className="container-edge relative mx-auto mt-16 grid max-w-3xl gap-5 sm:grid-cols-3">
        {contactLinks.map((link, i) => (
          <RevealOnScroll key={link.label} delay={0.15 + i * 0.08}>
            <MagneticCard href={link.href} icon={link.icon} label={link.label} value={link.value} />
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}
