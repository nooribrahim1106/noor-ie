import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, GraduationCap } from 'lucide-react';
import type { ProjectContent } from '@/content/portfolio';

type ProjectCardProps = {
  project: ProjectContent;
  index?: number;
};

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <Link
      to={project.path}
      className="group soft-card flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
    >
      <div className="project-cover">
        {project.coverSrc ? (
          <img src={project.coverSrc} alt={project.title} />
        ) : (
          <span className="max-w-[80%] text-center text-xs font-medium text-ink-500">
            Cover image placeholder — {project.title}
          </span>
        )}
        <span className="absolute left-5 top-5 rounded-full bg-card/95 px-3 py-1 text-xs font-semibold text-ink-800 shadow-sm">
          {project.date}
        </span>
      </div>
      <div className="flex flex-1 flex-col px-6 pb-7 pt-6">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold leading-none text-accent">{index ? String(index).padStart(2, '0') : 'PROJECT'}</span>
          {project.course && <span className="text-xs font-medium text-ink-500">{project.course}</span>}
        </div>
        <h3 className="mt-4 text-[19px] font-bold leading-[1.35] tracking-[-0.015em] text-ink-950 transition-colors group-hover:text-ink-700">
          {project.title}
        </h3>
        <p className="mt-2 line-clamp-3 text-[15px] leading-[1.7] text-ink-500">{project.tagline}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map((technology: string) => (
            <span key={technology} className="chip">{technology}</span>
          ))}
        </div>
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors group-hover:text-ink-950">
          View project
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

export function ProjectMeta({ project }: { project: ProjectContent }) {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-500">
      <span className="inline-flex items-center gap-1.5">
        <CalendarDays className="h-4 w-4 text-accent" /> {project.date}
      </span>
      {project.course && (
        <span className="inline-flex items-center gap-1.5">
          <GraduationCap className="h-4 w-4 text-accent" /> {project.course}
        </span>
      )}
    </div>
  );
}
