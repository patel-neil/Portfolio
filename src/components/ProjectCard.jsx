export default function ProjectCard({ project, techMode }) {
  return (
    <article className="glass-card group flex h-full flex-col rounded-lg p-6 transition-all hover:-translate-y-2 hover:border-primary/40 md:p-8">
      <div className="mb-7 overflow-hidden rounded-lg border border-white/5 bg-black">
        <img
          alt={`${project.title} project preview`}
          className="h-56 w-full object-cover opacity-80 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100"
          src={project.image}
        />
      </div>
      <h3 className="mb-4 font-headline text-3xl font-bold">{project.title}</h3>
      <div className="mb-6 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span className="glass-card rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-widest" key={tag}>
            {tag}
          </span>
        ))}
      </div>
      <p className={`flex-grow leading-relaxed ${techMode ? "font-mono text-sm text-tertiary" : "text-lg text-muted"}`}>
        {techMode ? project.tech : project.eli5}
      </p>
      <a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 flex items-center gap-3 font-bold text-primary transition-all group-hover:gap-5"
      >
        Deep Dive
        <span className="material-symbols-outlined text-sm">arrow_forward</span>
      </a>
    </article>
  );
}
