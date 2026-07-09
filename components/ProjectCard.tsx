import type { Project } from "@/data/content";

const statusColor: Record<Project["status"], string> = {
  "En producción": "text-signal",
  Completado: "text-ash",
  Académico: "text-ember",
};

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative rounded-sm border border-ash-dim/40 bg-elevated p-6 transition-colors hover:border-ember/50 sm:p-8">
      <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs">
        <span className={statusColor[project.status]}>
          STATUS: {project.status}
        </span>
        <span className="text-ash-dim">·</span>
        <span className="text-ash">ROL: {project.role}</span>
      </div>

      <h3 className="font-display text-2xl font-bold text-bone sm:text-3xl">
        {project.name}
      </h3>

      <p className="mt-3 max-w-2xl text-ash">{project.description}</p>

      <ul className="mt-4 space-y-1.5">
        {project.highlights.map((h) => (
          <li key={h} className="flex gap-2 text-sm text-bone/80">
            <span className="mt-1 text-ember">›</span>
            <span>{h}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap gap-2 font-mono text-xs">
        {project.stack.map((s) => (
          <span
            key={s}
            className="rounded-sm border border-ash-dim/50 px-2 py-1 text-ash group-hover:border-ember/30"
          >
            {s}
          </span>
        ))}
      </div>

      {project.links && (
        <div className="mt-5 flex gap-4 font-mono text-xs">
          {project.links.map((l) => (
            
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-signal hover:text-ember transition-colors"
            >
              {l.label} ↗
            </a>
          ))}
        </div>
      )}