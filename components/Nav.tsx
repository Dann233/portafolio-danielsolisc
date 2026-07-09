const links = [
  { href: "#proyectos", label: "proyectos" },
  { href: "#educacion", label: "educacion" },
  { href: "#skills", label: "skills" },
  { href: "#contacto", label: "contacto" },
];

export default function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-ash-dim/30 bg-void/70 backdrop-blur-sm">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        
          href="#top"
          className="font-mono text-sm tracking-tight text-bone hover:text-ember transition-colors"
        >
          daniel<span className="text-ember">.</span>solis
        </a>
        <div className="hidden gap-6 font-mono text-xs text-ash sm:flex">
          {links.map((l) => (
            
              key={l.href}
              href={l.href}
              className="hover:text-ember transition-colors"
            >
              /{l.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}