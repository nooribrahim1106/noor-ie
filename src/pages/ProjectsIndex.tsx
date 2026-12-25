import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Layout from '@/components/Layout';
import ProjectCard from '@/components/ProjectCard';
import { projects } from '@/content/portfolio';

export default function ProjectsIndex() {
  return (
    <Layout>
      <header className="border-b border-ink-200 bg-[#F4F0E6]">
        <div className="container-page py-14 sm:py-20">
          <Link to="/" className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors hover:text-ink-950">
            Back to home <ArrowRight className="h-4 w-4" />
          </Link>
          <p className="eyebrow mt-10">Portfolio</p>
          <h1 className="mt-3 max-w-3xl text-[40px] font-extrabold leading-[1.08] tracking-[-0.04em] sm:text-[56px]">Engineering Projects</h1>
          <p className="mt-5 max-w-2xl text-[16px] leading-[1.75] text-ink-500">
            Biomedical device design, signal processing, and prototyping projects from my coursework at UC Irvine. Each project covers the problem, the engineering process, my individual contributions, and the limits of the result.
          </p>
        </div>
      </header>
      <div className="container-page py-16 sm:py-20">
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => <ProjectCard key={project.slug} project={project} />)}
        </div>
      </div>
    </Layout>
  );
}
