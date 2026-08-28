import { RevealOnScroll } from "@/components/RevealOnScroll";
import { ProjectRow } from "@/components/ProjectRow";
import { featuredWork } from "@/lib/data/work";

export function FeaturedWork() {
  return (
    <section id="work" className="py-32 sm:py-40">
      <div className="container-edge mx-auto max-w-3xl text-center">
        <RevealOnScroll>
          <span className="eyebrow">Featured Work</span>
          <h2 className="mt-4 font-heading text-4xl font-semibold text-ink sm:text-5xl">
            Selected Campaigns
          </h2>
        </RevealOnScroll>
      </div>

      <div className="mt-24 flex flex-col gap-28 sm:gap-36">
        {featuredWork.map((project, i) => (
          <ProjectRow key={project.slug} project={project} reverse={i % 2 === 1} index={i} />
        ))}
      </div>
    </section>
  );
}
