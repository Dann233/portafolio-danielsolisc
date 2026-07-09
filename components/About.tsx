export default function About() {
  return (
    <section id="sobre-mi" className="border-t border-ash-dim/30 bg-void px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-signal">
          sobre mí
        </p>
        <div className="mt-4 grid gap-8 md:grid-cols-[1fr_1.4fr]">
          <h2 className="font-display text-3xl font-bold leading-tight text-bone sm:text-4xl">
            No entrego pantallas bonitas sin lo que las sostiene detrás.
          </h2>
          <div className="space-y-4 text-lg leading-relaxed text-ash">
            <p>
              Estudio Informática Empresarial en la UCR, Sede Guanacaste, y la
              mayoría de lo que sé lo aprendí liderando proyectos que tenían
              que funcionar de verdad: con base de datos real, pruebas
              automatizadas y un pipeline que corría en cada push.
            </p>
            <p>
              Me interesa particularmente el punto donde el backend, el
              frontend y la infraestructura se encuentran — por eso disfruto
              tanto armar el CI/CD de un proyecto como diseñar el componente
              visual que lo representa.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}