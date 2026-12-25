import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, ExternalLink, FlaskConical } from 'lucide-react';
import Layout from '@/components/Layout';
import { Figure } from '@/components/Media';
import { research } from '@/content/portfolio';

export default function ResearchPage() {
  return (
    <Layout>
      <header className="border-b border-ink-200 bg-[#F4F0E6]">
        <div className="container-page grid gap-10 py-12 sm:py-16 lg:grid-cols-[minmax(0,1.35fr)_minmax(280px,0.65fr)] lg:items-end">
          <div>
            <Link to="/" className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors hover:text-ink-950">
              <ArrowLeft className="h-4 w-4" /> Home
            </Link>
            <p className="eyebrow mt-10">Research Experience</p>
            <h1 className="mt-3 max-w-3xl text-[40px] font-extrabold leading-[1.08] tracking-[-0.04em] sm:text-[54px]">{research.title}</h1>
            <div className="mt-6 space-y-1 text-[15px]">
              <p className="font-semibold text-ink-950">{research.institution} <span className="font-normal text-ink-500">· {research.university}</span></p>
              <p className="text-ink-600">PI: <span className="font-medium">{research.supervisor}</span><span className="text-ink-400"> · {research.date}</span></p>
            </div>
            <a href={research.website} target="_blank" rel="noopener noreferrer" className="button-secondary mt-7">Lab website <ExternalLink className="h-4 w-4" /></a>
          </div>
          <figure className="rounded-card border border-ink-200 bg-card p-2 shadow-card">
            <img src="/images/research/BLI.jpg" alt="Beckman Laser Institute & Medical Clinic building at UC Irvine" className="block h-auto w-full rounded-sm2 object-contain" />
            <figcaption className="px-2 pb-1 pt-3 text-xs text-ink-500">Beckman Laser Institute &amp; Medical Clinic · UC Irvine</figcaption>
          </figure>
        </div>
      </header>

      <div className="container-page pb-20">
        <section className="section-rule py-12">
          <div className="grid gap-10 lg:grid-cols-5">
            <div className="space-y-5 lg:col-span-3">
              <p className="eyebrow">Laboratory context</p>
              <h2 className="text-2xl font-bold tracking-[-0.025em] sm:text-3xl">About the Lab</h2>
              <p className="text-[15px] leading-[1.8] text-ink-600">The Jia Lab at the Beckman Laser Institute studies cutaneous neurofibromas (cNFs) — benign skin tumors common in patients with Neurofibromatosis Type 1. The lab uses high-frequency ultrasound (HFUS) and spatial frequency domain imaging (SFDI) to characterize lesion geometry beneath the skin, with the long-term goal of enabling more precise laser-based removal.</p>
              <p className="text-[15px] leading-[1.8] text-ink-600">Related work includes cryogen spray cooling research — evaluating low-global-warming-potential alternatives to the standard epidermal coolant used during laser skin procedures — and intravital window-chamber microscopy of skin microvasculature.</p>
              <div className="flex flex-wrap gap-2">{research.areas.map((area: string) => <span key={area} className="chip border-accent/40 bg-[#F4ECDD] text-ink-800">{area}</span>)}</div>
            </div>
            <div className="lg:col-span-2">
              <div className="rounded-card border border-ink-200 bg-ink-50/70 p-6">
                <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-ink-500">Key terms</h3>
                <dl className="mt-5 space-y-4 text-sm leading-[1.7]">
                  {[
                    ['cNF / NF1', 'Cutaneous neurofibroma — a benign skin tumor. NF1 is the genetic condition causing multiple cNFs.'],
                    ['HFUS', 'High-frequency ultrasound — resolves lesion width, depth, and thickness beneath the skin.'],
                    ['SFDI', 'Spatial frequency domain imaging — maps tissue optical scattering using structured light.'],
                    ['Cryogen spray cooling', 'A brief cold spray applied before laser irradiation to protect the skin surface.'],
                    ['Window chamber', 'A surgically prepared viewing window in an animal model for real-time tissue imaging.'],
                  ].map(([term, definition]) => <div key={term}><dt className="font-semibold text-ink-950">{term}</dt><dd className="text-ink-600">{definition}</dd></div>)}
                </dl>
              </div>
            </div>
          </div>
        </section>

        <section className="section-rule space-y-11 py-12">
          <div>
            <p className="eyebrow">Selected figures</p>
            <h2 className="mt-2 text-2xl font-bold tracking-[-0.025em] sm:text-3xl">Lab Research</h2>
          </div>
          <div>
            <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.14em] text-ink-700">HFUS + SFDI Neurofibroma Imaging</h3>
            <div className="grid gap-7 sm:grid-cols-2">{research.media.ultrasound.map((media, index: number) => <Figure key={index} item={media} />)}</div>
          </div>
          <div>
            <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.14em] text-ink-700">Intravital Window-Chamber Microscopy</h3>
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">{research.media.setup.map((media, index: number) => <Figure key={index} item={media} />)}</div>
          </div>
          <div>
            <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.14em] text-ink-700">Cryogen Spray Cooling</h3>
            <div className="grid gap-7 sm:grid-cols-2">{research.media.cryogen.map((media, index: number) => <Figure key={index} item={media} />)}</div>
          </div>
        </section>

        <section className="section-rule py-12">
          <p className="eyebrow">Supporting role</p>
          <h2 className="mt-2 text-2xl font-bold tracking-[-0.025em] sm:text-3xl">My Role</h2>
          <div className="accent-panel mt-7 p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <FlaskConical className="mt-0.5 h-5 w-5 flex-none text-accent" />
              <div>
                <p className="text-[15px] leading-[1.8] text-ink-700">{research.myContribution}</p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">{research.contributionList.map((contribution: string) => <li key={contribution} className="flex gap-3 text-sm leading-[1.75] text-ink-800"><span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-accent" />{contribution}</li>)}</ul>
              </div>
            </div>
          </div>
          <p className="mt-5 max-w-3xl text-sm leading-[1.8] text-ink-500">{research.labDisclaimer}</p>
          <div className="mt-9">
            <p className="text-sm font-semibold text-ink-700">Skills &amp; Exposure</p>
            <div className="mt-3 flex flex-wrap gap-2">{research.exposure.map((exposure) => <span key={exposure.label} className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${exposure.mine ? 'border border-accent/40 bg-[#F4ECDD] text-ink-800' : 'border border-ink-200 bg-ink-50 text-ink-500'}`}>{exposure.label}{!exposure.mine && <span className="ml-1 opacity-60">(lab exposure)</span>}</span>)}</div>
          </div>
        </section>

        <section className="section-rule py-12">
          <p className="eyebrow">Published lab work</p>
          <h2 className="mt-2 text-2xl font-bold tracking-[-0.025em] sm:text-3xl">Lab Publications</h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-[1.8] text-ink-500">These are the laboratory&apos;s publications — <span className="font-medium text-ink-700">I am not an author</span> on any of them.</p>
          <div className="mt-7 space-y-4">{research.publications.map((publication) => <article key={publication.title} className="rounded-card border border-ink-200 bg-card p-6 shadow-card"><div className="flex items-start gap-4"><BookOpen className="mt-1 h-5 w-5 flex-none text-accent" /><div><h3 className="text-[17px] font-bold leading-[1.45]">{publication.title}</h3><p className="mt-1 text-sm text-ink-600"><span className="font-medium text-ink-800">{publication.journal}</span> · {publication.year}{publication.firstAuthor && <> · {publication.firstAuthor} et al.</>}</p><p className="mt-2 text-sm leading-[1.7] text-ink-500">{publication.note}</p><div className="mt-4">{publication.url ? <a href={publication.url} target="_blank" rel="noopener noreferrer" className="button-primary h-10 px-4 text-xs">View publication <ExternalLink className="h-3.5 w-3.5" /></a> : <span className="text-xs text-ink-400">Link to be added</span>}</div></div></div></article>)}</div>
        </section>

        <nav className="mt-4 flex flex-col gap-3 border-t border-ink-200 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <Link to="/" className="button-secondary"><ArrowLeft className="h-4 w-4" /> Back to home</Link>
          <Link to="/projects" className="button-primary">View my engineering projects <ArrowRight className="h-4 w-4" /></Link>
        </nav>
      </div>
    </Layout>
  );
}
