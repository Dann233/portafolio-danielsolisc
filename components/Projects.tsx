import { projects } from "@/data/content";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <section id="proyectos" className="bg-void px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-signal">
          build log
        </p>
        <h2 className="font-display text-4xl font-bold text-bone sm:text-5xl">
          Proyectos
        </h2>
        <div className="mt-4 hairline" />

        <div className="mt-12 space-y-6">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}