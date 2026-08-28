import Image from "next/image";
import { clsx } from "clsx";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import type { FeaturedProject } from "@/lib/data/work";

interface ProjectRowProps {
  project: FeaturedProject;
  reverse: boolean;
  index: number;
}

export function ProjectRow({ project, reverse, index }: ProjectRowProps) {
  return (
    <div className="container-edge">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <RevealOnScroll className={clsx(reverse ? "lg:order-2" : "lg:order-1")}>
          <div className="group relative overflow-hidden rounded-2xl border border-ink/10 bg-elevated">
            <Image
              src={project.image}
              alt={`${project.title} — ${project.category} campaign artwork`}
              width={project.width}
              height={project.height}
              className="h-auto w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform group-hover:scale-[1.03]"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void/30 via-transparent to-transparent" />
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={0.1} className={clsx(reverse ? "lg:order-1" : "lg:order-2")}>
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
        </RevealOnScroll>
      </div>
    </div>
  );
}
