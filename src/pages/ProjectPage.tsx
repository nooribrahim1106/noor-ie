import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink, FileDown, Lightbulb } from 'lucide-react';
import Layout from '@/components/Layout';
import { Figure, VideoEmbed } from '@/components/Media';
import { ProjectMeta } from '@/components/ProjectCard';
import type { ProjectContent } from '@/content/types';

function Section({
  number,
  title,
  children,
}: {
  number: number;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="section-rule py-12">
      <h2 className="flex items-baseline gap-3 text-2xl font-bold tracking-[-0.025em] sm:text-3xl">
        <span className="text-sm font-bold text-accent">{String(number).padStart(2, '0')}</span>
        {title}
      </h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export default function ProjectPage({ project, prev, next }: { project: ProjectContent; prev?: ProjectContent; next?: ProjectContent }) {
  return (
    <Layout>
      <header className="border-b border-ink-200 bg-[#F4F0E6]">
        <div className="container-page py-12 sm:py-16">
          <Link to="/projects" className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors hover:text-ink-950">
            <ArrowLeft className="h-4 w-4" /> All projects
          </Link>
          <p className="eyebrow mt-10">Project detail</p>
          <h1 className="mt-3 max-w-4xl text-[40px] font-extrabold leading-[1.08] tracking-[-0.04em] sm:text-[56px]">{project.title}</h1>
          <p className="mt-5 max-w-3xl text-[19px] leading-[1.6] text-ink-700">{project.tagline}</p>
          <div className="mt-5"><ProjectMeta project={project} /></div>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.technologies.map((technology: string) => <span key={technology} className="chip border-accent/40 bg-[#F4ECDD] text-ink-800">{technology}</span>)}
          </div>
        </div>
        <div className="container-page pb-12 sm:pb-16">
          <Figure item={{ type: 'image', label: `Cover image — ${project.title}`, caption: project.tagline, src: project.coverSrc }} wide />
        </div>
      </header>

      <div className="container-page pb-20">
        <Section number={1} title="Problem & Objective">
          <div className="max-w-3xl space-y-4 text-[15px] leading-[1.8] text-ink-600">
            {project.problem.map((paragraph: string, index: number) => <p key={index}>{paragraph}</p>)}
          </div>
        </Section>

        <Section number={2} title="Engineering Design & Development">
          <div className="max-w-3xl space-y-4 text-[15px] leading-[1.8] text-ink-600">
            {project.design.map((paragraph: string, index: number) => <p key={index}>{paragraph}</p>)}
          </div>
          <div className="mt-9 grid gap-7 sm:grid-cols-2">
            {project.designMedia.map((media, index: number) => media.type === 'video' ? <VideoEmbed key={index} item={media} /> : <Figure key={index} item={media} />)}
          </div>
        </Section>

        <Section number={3} title="My Contributions">
          <p className="max-w-3xl text-[15px] leading-[1.8] text-ink-600">{project.team.context}</p>
          <div className="mt-7 grid gap-6 lg:grid-cols-2">
            <div className="accent-panel p-6">
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-ink-800">Work I completed</h3>
              <ul className="mt-4 space-y-3">
                {project.team.mine.map((item: string) => <li key={item} className="flex gap-3 text-sm leading-[1.75] text-ink-700"><span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-accent" />{item}</li>)}
              </ul>
            </div>
            {project.team.team.length > 0 && (
              <div className="rounded-card border border-ink-200 bg-ink-50/70 p-6">
                <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-ink-600">Broader team work</h3>
                <ul className="mt-4 space-y-3">
                  {project.team.team.map((item: string) => <li key={item} className="flex gap-3 text-sm leading-[1.75] text-ink-600"><span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-ink-400" />{item}</li>)}
                </ul>
              </div>
            )}
          </div>
        </Section>

        <Section number={4} title="Results & Outcomes">
          <p className="max-w-3xl text-[15px] leading-[1.8] text-ink-600">{project.resultsSummary}</p>
          {project.metrics.length > 0 && (
            <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {project.metrics.map((metric) => <div key={metric.label} className="soft-card p-4 text-center"><p className="text-2xl font-bold tracking-[-0.03em] text-ink-800">{metric.value}</p><p className="mt-1 text-xs font-medium text-ink-500">{metric.label}</p></div>)}
            </div>
          )}
          <div className="mt-9 grid gap-7 sm:grid-cols-2">
            {project.resultsMedia.map((media, index: number) => media.type === 'video' ? <VideoEmbed key={index} item={media} /> : <Figure key={index} item={media} />)}
          </div>
          {project.discussion && (
            <div className="accent-panel mt-9 p-6 sm:p-8">
              <p className="eyebrow">Discussion</p>
              <h3 className="mt-2 text-2xl font-bold">Interesting observations</h3>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {project.discussion.observations.map((observation) => <div key={observation.label} className="rounded-sm2 border border-accent/30 bg-card p-4 text-center"><p className="text-3xl font-bold text-ink-800">{observation.value}</p><p className="mt-1 text-sm font-medium text-ink-700">{observation.label}</p></div>)}
              </div>
              <p className="mt-6 max-w-3xl text-[15px] leading-[1.8] text-ink-700">{project.discussion.explanation}</p>
              <p className="mt-5 max-w-3xl border-l-2 border-accent pl-4 text-[15px] font-medium leading-[1.8] text-ink-800"><span className="font-semibold text-ink-950">Question to investigate: </span>{project.discussion.question}</p>
            </div>
          )}
        </Section>

        <Section number={5} title="Technologies & Skills">
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {([
              ['Languages', project.techStack.languages],
              ['Hardware', project.techStack.hardware],
              ['Software', project.techStack.software],
              ['Techniques', project.techStack.techniques],
            ] as const).filter(([, items]) => items.length > 0).map(([label, items]) => (
              <div key={label}>
                <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-ink-600">{label}</h3>
                <ul className="mt-3 flex flex-wrap gap-2">{items.map((item: string) => <li key={item} className="chip">{item}</li>)}</ul>
              </div>
            ))}
          </div>
          {project.skills.length > 0 && <div className="mt-7 rounded-card border border-ink-200 bg-ink-50/70 p-6"><h3 className="text-xs font-bold uppercase tracking-[0.14em] text-ink-600">Skills demonstrated</h3><div className="mt-4 flex flex-wrap gap-2">{project.skills.map((skill: string) => <span key={skill} className="chip border-accent/40 bg-[#F4ECDD] text-ink-800">{skill}</span>)}</div></div>}
        </Section>

        <Section number={6} title="Project Gallery & Documentation">
          <div className="grid gap-7 sm:grid-cols-2">
            {project.gallery.map((media, index: number) => media.type === 'video' ? <VideoEmbed key={index} item={media} /> : <Figure key={index} item={media} />)}
          </div>
          {project.links.length > 0 && <div className="mt-7 flex flex-wrap gap-3">{project.links.map((link) => <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className="button-secondary">{link.label === 'GitHub' ? <ExternalLink className="h-4 w-4" /> : <FileDown className="h-4 w-4" />}{link.label}</a>)}</div>}
          {project.learning && <div className="accent-panel mt-9 flex gap-4 p-6"><Lightbulb className="h-5 w-5 flex-none text-accent" /><div><h3 className="text-xs font-bold uppercase tracking-[0.14em] text-ink-800">Key takeaway</h3><p className="mt-2 text-[15px] leading-[1.8] text-ink-700">{project.learning}</p></div></div>}
        </Section>

        <nav className="mt-4 flex flex-col gap-3 border-t border-ink-200 pt-8 sm:flex-row sm:justify-between">
          {prev ? <Link to={prev.path} className="button-secondary"><ArrowLeft className="h-4 w-4" /> {prev.title}</Link> : <span />}
          {next ? <Link to={next.path} className="button-secondary">{next.title} <ArrowRight className="h-4 w-4" /></Link> : <span />}
        </nav>
      </div>
    </Layout>
  );
}
