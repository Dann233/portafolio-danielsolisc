import { education } from "@/data/content";

export default function Education() {
  return (
    <section
      id="educacion"
      className="border-t border-ash-dim/30 bg-void px-6 py-24"
    >
      <div className="mx-auto max-w-5xl">
        <p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-signal">
          formación
        </p>
        <h2 className="font-display text-4xl font-bold text-bone sm:text-5xl">
          Educación
        </h2>

        <div className="mt-12 space-y-10 border-l border-ash-dim/40 pl-8">
          {education.map((item) => (
            <div key={item.title} className="relative">
              <span className="absolute -left-[2.35rem] top-1.5 h-2.5 w-2.5 rounded-full bg-ember" />
              <p className="font-mono text-xs text-ash">{item.period}</p>
              <h3 className="mt-1 font-display text-xl font-bold text-bone">
                {item.title}
              </h3>
              <p className="text-sm text-signal">{item.place}</p>
              <p className="mt-2 max-w-2xl text-ash">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}