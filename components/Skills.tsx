import { skills } from "@/data/content";

export default function Skills() {
  return (
    <section id="skills" className="border-t border-ash-dim/30 bg-void px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-signal">
          stack
        </p>
        <h2 className="font-display text-4xl font-bold text-bone sm:text-5xl">
          Habilidades
        </h2>

        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          {skills.map((group) => (
            <div key={group.group}>
              <h3 className="font-mono text-sm text-ember">{group.group}</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-sm border border-ash-dim/50 px-3 py-1.5 font-mono text-xs text-bone/90 transition-colors hover:border-signal/60 hover:text-signal"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}