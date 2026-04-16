import { projects } from "../data/portfolio.js";
import ProjectCard from "./ProjectCard.jsx";

export default function Projects({ techMode }) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-28 md:px-12" id="projects">
      <div className="mb-16 text-center">
        <h2 className="mb-4 font-headline text-5xl font-bold md:text-6xl">Industrial Grade</h2>
        <p className="font-label text-sm uppercase tracking-widest text-neutral-500">Curriculum & Projects</p>
      </div>
      <div className="grid gap-8 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} techMode={techMode} />
        ))}
      </div>
    </section>
  );
}
