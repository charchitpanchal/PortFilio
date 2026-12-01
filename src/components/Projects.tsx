import { PROJECTS } from '../data/portfolioData';
import { ProjectCard } from './ProjectCard';

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <p className="text-xs font-semibold tracking-widest text-blue-600 uppercase">
          Selected Work
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Featured Engineering &amp; AI Projects
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
          Production-minded backend systems, supply-chain security intelligence, and ML-assisted code analysis tools.
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
