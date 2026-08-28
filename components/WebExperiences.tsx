import dynamic from "next/dynamic";
import { ExternalLink } from "lucide-react";
import { webProjects } from "@/lib/data/webProjects";
import { RevealOnScroll } from "@/components/RevealOnScroll";

const BrowserMockup = dynamic(() => import("@/components/BrowserMockup"));

export function WebExperiences() {
  return (
    <section id="web" className="py-32 sm:py-40">
      <div className="container-edge mx-auto max-w-3xl text-center">
        <RevealOnScroll>
          <span className="eyebrow">Web Experiences</span>
          <h2 className="mt-4 font-heading text-4xl font-semibold text-ink sm:text-5xl">
            Products, Shipped
          </h2>
        </RevealOnScroll>
      </div>

      <div className="container-edge mx-auto mt-20 grid max-w-6xl gap-x-10 gap-y-16 lg:grid-cols-2">
        {webProjects.map((project) => (
          <RevealOnScroll key={project.name}>
            <BrowserMockup project={project} />
            <div className="mt-6">
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-heading text-xl font-semibold text-ink">{project.name}</h3>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex shrink-0 items-center gap-1.5 rounded-full border border-gold/40 px-4 py-1.5 font-heading text-xs font-medium text-gold transition-colors duration-300 hover:bg-gold hover:text-void"
                >
                  Visit Site <ExternalLink size={12} aria-hidden="true" />
                </a>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{project.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-ink/15 px-3 py-1 font-heading text-[11px] uppercase tracking-wide text-ink-faint"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}
