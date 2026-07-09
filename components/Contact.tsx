import { profile } from "@/data/content";

export default function Contact() {
  return (
    <section
      id="contacto"
      className="relative border-t border-ash-dim/30 bg-void px-6 py-24"
    >
      <div className="mx-auto max-w-5xl">
        <p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-signal">
          contacto
        </p>
        <h2 className="text-balance font-display text-4xl font-bold leading-tight text-bone sm:text-5xl">
          ¿Un proyecto en mente? Hablemos.
        </h2>

        <div className="mt-10 flex flex-wrap gap-4">
          
            href={`mailto:${profile.email}`}
            className="rounded-sm bg-ember px-6 py-3 font-mono text-sm text-void transition-transform hover:-translate-y-0.5 hover:bg-ember/90"
          >
            {profile.email}
          </a>
          
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-sm border border-ash-dim px-6 py-3 font-mono text-sm text-bone transition-colors hover:border-ember hover:text-ember"
          >
            github ↗
          </a>
          
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-sm border border-ash-dim px-6 py-3 font-mono text-sm text-bone transition-colors hover:border-ember hover:text-ember"
          >
            linkedin ↗
          </a>
        </div>

        <p className="mt-16 font-mono text-xs text-ash-dim">
          © {new Date().getFullYear()} {profile.name}. Construido con Next.js.
        </p>
      </div>
    </section>
  );
}