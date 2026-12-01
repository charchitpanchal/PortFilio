import { useState, type MouseEvent } from 'react';
import { ExternalLink, Github, CheckCircle2 } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const reducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (reducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: Number((-y * 6).toFixed(2)),
      rotateY: Number((x * 6).toFixed(2)),
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <article
      data-interactive-card="true"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        reducedMotion
          ? undefined
          : {
              transform: `perspective(900px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
              transition: 'transform 180ms ease-out, box-shadow 180ms ease-out',
            }
      }
      className="group flex h-full flex-col justify-between rounded-3xl border border-slate-200/90 bg-white/90 p-6 shadow-sm backdrop-blur-sm hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5"
    >
      <div>
        {/* Title & Subtitle */}
        <div>
          <h3 className="font-display text-xl font-bold text-slate-900">
            {project.title}
          </h3>
          <p className="mt-1 text-xs font-semibold text-blue-600">
            {project.subtitle}
          </p>
        </div>

        {/* Description */}
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          {project.description}
        </p>

        {/* Key Features */}
        <div className="mt-4">
          <h4 className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
            Key Features
          </h4>
          <ul className="mt-2 space-y-1.5">
            {project.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2 text-xs leading-relaxed text-slate-700"
              >
                <CheckCircle2
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600"
                  aria-hidden="true"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech Stack */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-medium text-slate-700"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Links */}
      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-4">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
        >
          <Github className="h-4 w-4" aria-hidden="true" />
          View Repository
        </a>

        {project.liveDemoUrl && (
          <a
            href={project.liveDemoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:text-blue-700"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            Live Demo
          </a>
        )}
      </div>
    </article>
  );
}
