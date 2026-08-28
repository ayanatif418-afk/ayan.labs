import { Mail, MessageCircle, ArrowUpRight } from "lucide-react";
import { contactLinks } from "@/lib/data/contact";
import { RevealOnScroll } from "@/components/RevealOnScroll";

function InstagramIcon({ size = 20, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

const ICONS = {
  instagram: InstagramIcon,
  whatsapp: MessageCircle,
  mail: Mail,
};

export function Contact() {
  return (
    <section id="contact" className="py-32 sm:py-40">
      <div className="container-edge mx-auto max-w-3xl text-center">
        <RevealOnScroll>
          <span className="eyebrow">Contact</span>
          <h2 className="mt-4 font-editorial text-4xl text-ink sm:text-5xl">
            Let&apos;s build something worth remembering.
          </h2>
        </RevealOnScroll>
      </div>

      <div className="container-edge mx-auto mt-16 grid max-w-3xl gap-5 sm:grid-cols-3">
        {contactLinks.map((link, i) => {
          const Icon = ICONS[link.icon];
          return (
            <RevealOnScroll key={link.label} delay={i * 0.08}>
              <a
                href={link.href}
                target={link.icon === "mail" ? undefined : "_blank"}
                rel={link.icon === "mail" ? undefined : "noopener noreferrer"}
                className="glass glass-edge group flex flex-col gap-4 rounded-2xl p-6 transition-transform duration-500 hover:-translate-y-1"
              >
                <div className="flex items-center justify-between">
                  <Icon size={20} className="text-gold" aria-hidden="true" />
                  <ArrowUpRight
                    size={16}
                    className="text-ink-faint transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <div className="font-heading text-xs uppercase tracking-[0.15em] text-ink-faint">
                    {link.label}
                  </div>
                  <div className="mt-1 font-heading text-sm font-medium text-ink">
                    {link.value}
                  </div>
                </div>
              </a>
            </RevealOnScroll>
          );
        })}
      </div>
    </section>
  );
}
