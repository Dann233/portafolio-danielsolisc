import SmokeBackground from "./SmokeBackground";
import { profile } from "@/data/content";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden bg-void"
    >
      <div className="absolute inset-0 bg-grain" />
      <SmokeBackground />

      <div className="relative z-10 mx-auto w-full max-w-5xl px-6">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-signal">
          $ status --check
        </p>
        <h1 className="text-balance font-display text-5xl font-bold leading-[1.05] text-bone sm:text-6xl md:text-7xl">
          {profile.name}
        </h1>
        <p className="mt-4 font-mono text-base text-ember sm:text-lg">
          {profile.role} · {profile.location}
        </p>
        <p className="mt-6 max-w-xl text-balance text-lg leading-relaxed text-ash sm:text-xl">
          {profile.tagline}
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          
            href="#proyectos"
            className="rounded-sm bg-ember px-6 py-3 font-mono text-sm text-void transition-transform hover:-translate-y-0.5 hover:bg-ember/90"
          >
            ver proyectos →
          </a>
          
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-sm border border-ash-dim px-6 py-3 font-mono text-sm text-bone transition-colors hover:border-ember hover:text-ember"
          >
            github
          </a>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-void to-transparent" />
    </section>
  );
}