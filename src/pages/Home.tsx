import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Box,
  Bot,
  Download,
  ExternalLink,
  GraduationCap,
  HeartPulse,
  Linkedin,
  Mail,
  MapPin,
  Microscope,
  Phone,
  Sigma,
  Stethoscope,
} from 'lucide-react';
import Layout from '@/components/Layout';
import ProjectCard from '@/components/ProjectCard';
import { Figure } from '@/components/Media';
import { projects, profile, researchSummary } from '@/content/portfolio';
import type { LucideIcon } from 'lucide-react';
import type { ProjectContent } from '@/content/types';

const researchPreviewImage = '/images/research/BLI.jpg';
const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`;
const marqueeItems: { label: string; icon: LucideIcon }[] = [
  { label: 'UC Irvine', icon: GraduationCap },
  { label: 'MATLAB', icon: Sigma },
  { label: 'BLS Certified', icon: HeartPulse },
  { label: 'AI Engineering', icon: Bot },
  { label: 'SolidWorks', icon: Box },
  { label: 'Medical Devices', icon: Stethoscope },
  { label: 'Biomedical Imaging', icon: Microscope },
];
const featuredProjectSlugs = ['heart-rate-monitor', 'cpr-mask', 'carepatch'];
const featuredProjects = featuredProjectSlugs
  .map((slug: string) => projects.find((project: ProjectContent) => project.slug === slug))
  .filter((project): project is ProjectContent => Boolean(project));

const experience = [
  {
    date: 'Jul 2026 – Sep 2026',
    place: 'Irvine, USA',
    role: 'Dental Office Assistant',
    organization: 'Stan Chien, DDS, Inc.',
    bullets: [
      'Gained exposure to dental technologies, medical devices, diagnostics and clinical procedure.',
      'Learned infection control, sterilization and clinical safety protocols.',
      'Assisted with insurance verification, patient communication and clinical workflow.',
    ],
  },
  {
    date: 'Feb 2026 – Jun 2026',
    place: 'Irvine, USA',
    role: 'AI Engineering Fellow',
    organization: 'MergeWorks',
    bullets: [
      'Worked in a team to design and deploy an AI-powered SDR agent for medical spas that handles inquiries, qualifies leads and schedules appointments.',
      'Built a Replit-based dashboard integrated with n8n workflows to streamline business operations and appointment management.',
      'Gathered requirements from medical spa owners and refined the product on their feedback.',
      'Contributed to workflow automation, API integrations, conversational AI and UI/UX design.',
    ],
  },
  {
    date: 'Sep 2024 – Dec 2024',
    place: 'Irvine, USA',
    role: 'Design Team Member',
    organization: 'University of California, Irvine',
    bullets: [
      'Carried out research-driven and conceptual design projects on current biomedical challenges.',
      'Developed a novel bandage concept for diabetic foot ulcers, with an emphasis on accessibility, ease of use for older adults and clinical relevance.',
      'Practiced turning a medical need into a biomedical concept, then into a practical, user-centered design.',
    ],
  },
  {
    date: 'Sep 2022 – May 2023',
    place: 'Dubai, UAE',
    role: 'Second Place, National Biology Olympics',
    organization: 'Lycée Français International Georges Pompidou',
    bullets: [
      'Ran scientific experiments to established protocols, with a focus on accuracy and reproducibility.',
      'Led the editing and presentation of a research video on hydrophobic interactions in plants.',
      'Collected, recorded and analyzed experimental data to validate the results.',
    ],
  },
];

const skills = {
  technical: ['SolidWorks', 'MATLAB', 'Engineering documentation and technical writing', 'Microsoft Office and Google Workspace'],
  certifications: [
    ['Certified SOLIDWORKS Associate (CSWA)', 'Dassault Systèmes'],
    ['MATLAB Onramp', 'MathWorks'],
    ['Basic Life Support (BLS)', 'American Heart Association'],
  ],
  languages: [
    ['French', 'Fluent'],
    ['Arabic', 'Fluent'],
    ['Spanish', 'Conversational'],
  ],
};

export default function Home() {
  return (
    <Layout>
      <section id="home" className="border-b border-ink-200">
        <div className="container-page grid items-center gap-12 pb-14 pt-12 sm:pb-16 sm:pt-16 lg:grid-cols-[minmax(0,1fr)_441px] lg:gap-[72px] lg:pb-[76px] lg:pt-[74px]">
          <div className="reveal">
            <p className="eyebrow">{profile.classYear} · Biomedical Engineering</p>
            <h1 className="mt-4 max-w-[700px] text-[42px] font-extrabold leading-[1.06] tracking-[-0.04em] sm:text-[58px]">
              {profile.name}
            </h1>
            <p className="mt-7 max-w-[620px] text-[21px] leading-[1.45] text-ink-700 sm:text-[23px]">
              Biomedical engineering student at UC Irvine.
              <br />
              <span className="text-ink-500">Turns clinical problems into devices people can use.</span>
            </p>
            <p className="mt-5 max-w-[570px] text-[16px] leading-[1.7] text-ink-500">
              Hands-on work across medical device design, ECG signal processing, optical sensing, and user-centered biomedical concepts.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/projects" className="button-primary">
                See the projects <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/about" className="button-secondary">
                About Noor
              </Link>
            </div>
          </div>

          <figure className="soft-card w-full max-w-[441px] p-5 shadow-card">
            <img
              className="aspect-square w-full rounded-sm2 object-cover"
              src="/images/profile.jpg"
              alt="Portrait of Noor Ibrahim Elfar"
              width="800"
              height="800"
            />
            <figcaption className="mt-4 flex items-center justify-between border-t border-ink-200 pt-3 text-[11px] font-medium uppercase leading-none tracking-[0.06em] text-ink-500">
              <span className="font-bold text-ink-950">Noor Ibrahim Elfar</span>
              <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" /> Irvine, California</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="marquee-mask overflow-hidden border-b border-ink-200" aria-label="Education, tools, certifications, and biomedical focus areas">
        <div className="marquee-track flex h-14 w-max items-center whitespace-nowrap text-[12px] font-semibold uppercase leading-none tracking-[0.12em] text-ink-600">
          {[...marqueeItems, ...marqueeItems].map((item: { label: string; icon: LucideIcon }, index: number) => {
            const Icon = item.icon;
            return (
              <span key={`${item.label}-${index}`} className="mr-10 inline-flex items-center gap-10">
                <span className="inline-flex items-center gap-2.5">
                  <Icon className="h-4 w-4 text-accent" strokeWidth={1.8} aria-hidden="true" />
                  <span>{item.label}</span>
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              </span>
            );
          })}
        </div>
      </section>

      <section id="projects" className="container-page pb-24 pt-28">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <div>
            <p className="eyebrow">Engineering Projects</p>
            <h2 className="section-heading mt-2">Selected work</h2>
          </div>
          <Link to="/projects" className="inline-flex items-center gap-1.5 pb-1 text-sm font-semibold text-accent transition-colors hover:text-ink-950">
            All projects <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <p className="mt-5 max-w-2xl text-[16px] leading-[1.7] text-ink-500">
          Projects that move from a medical need to a design, a prototype, or a measurable signal-processing result.
        </p>
        <div className="mt-9 grid gap-7 md:grid-cols-3">
          {featuredProjects.map((project: ProjectContent, index: number) => (
            <ProjectCard key={project.slug} project={project} index={index + 1} />
          ))}
        </div>
      </section>

      <section className="border-y border-ink-200 bg-[#F4F0E6]">
        <div className="container-page py-14 sm:py-16">
          <div className="grid items-center gap-10 rounded-card border border-ink-200 bg-card p-6 shadow-card sm:p-9 lg:grid-cols-[minmax(0,1fr)_minmax(320px,0.88fr)]">
            <div>
              <p className="eyebrow">Research Experience</p>
              <h2 className="mt-3 max-w-xl text-2xl font-bold tracking-[-0.025em] sm:text-3xl">A supporting role in a biomedical imaging lab.</h2>
              <p className="mt-4 text-sm font-semibold text-ink-950">
                {researchSummary.institution}
                <span className="font-normal text-ink-500"> · {researchSummary.university}</span>
              </p>
              <p className="text-sm text-ink-500">Research under {researchSummary.supervisor}</p>
              <p className="mt-5 max-w-xl text-[15px] leading-[1.7] text-ink-600">
                I assist Dr. Wangcun Jia’s lab with experimental testing related to cutaneous neurofibroma imaging. This page gives brief context on the laboratory’s work and my supporting role.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to={researchSummary.path} className="button-primary">
                  View research experience <ArrowRight className="h-4 w-4" />
                </Link>
                <a href={researchSummary.website} target="_blank" rel="noopener noreferrer" className="button-secondary">
                  Institute website <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>
            <Figure
              item={{
                type: 'image',
                label: 'Research photograph at Beckman Laser Institute',
                caption: 'Beckman Laser Institute & Medical Clinic at the University of California, Irvine.',
                src: researchPreviewImage,
              }}
            />
          </div>
        </div>
      </section>

      <section id="education" className="section-rule">
        <div className="container-page py-24">
          <p className="eyebrow">Education</p>
          <h2 className="section-heading mt-2">The foundation behind the work.</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div className="soft-card px-6 py-5">
              <p className="text-[13px] font-medium text-ink-500">Sep 2024 – Present · Irvine, USA</p>
              <h3 className="mt-1 text-[18px] font-bold">University of California, Irvine</h3>
              <p className="mt-1 text-[15px] text-ink-500">Bachelor of Science, Biomedical Engineering</p>
              <p className="mt-3 border-t border-ink-200 pt-3 text-[15px] text-ink-500">Cumulative GPA <span className="font-bold text-ink-950">3.854</span></p>
            </div>
            <div className="soft-card px-6 py-5">
              <p className="text-[13px] font-medium text-ink-500">Sep 2017 – Jun 2024 · Dubai, UAE</p>
              <h3 className="mt-1 text-[18px] font-bold">Lycée Français International Georges Pompidou</h3>
              <p className="mt-1 text-[15px] text-ink-500">Baccalauréat Français International (BFI), awarded with High Honors</p>
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="section-rule">
        <div className="container-page py-24">
          <p className="eyebrow">Experience</p>
          <h2 className="section-heading mt-2">Where I have learned by doing.</h2>
          <div className="mt-10 border-t border-ink-200">
            {experience.map((item) => (
              <article key={`${item.role}-${item.organization}`} className="grid gap-x-10 gap-y-4 border-b border-ink-200 py-8 md:grid-cols-[230px_minmax(0,1fr)]">
                <div className="text-[14px] leading-[1.7] text-ink-500">
                  <div className="font-semibold text-ink-700">{item.date}</div>
                  <div>{item.place}</div>
                </div>
                <div>
                  <h3 className="text-[19px] font-bold">{item.role}</h3>
                  <div className="text-[15px] font-medium text-ink-700">{item.organization}</div>
                  <ul className="bullets mt-3 max-w-3xl space-y-1.5 text-[15px] leading-[1.7] text-ink-500">
                    {item.bullets.map((bullet: string) => <li key={bullet}>{bullet}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="section-rule">
        <div className="container-page py-24">
          <p className="eyebrow">Skills</p>
          <h2 className="section-heading mt-2">Tools, methods, and languages.</h2>
          <div className="mt-10 grid gap-7 md:grid-cols-3">
            <div className="soft-card px-6 pb-6 pt-5">
              <p className="eyebrow">Technical</p>
              <ul className="mt-3 divide-y divide-ink-200 text-[15px] leading-[1.7] text-ink-800">
                {skills.technical.map((skill: string, index: number) => <li key={skill} className={index === skills.technical.length - 1 ? 'pt-3' : 'py-3'}>{skill}</li>)}
              </ul>
            </div>
            <div className="soft-card px-6 pb-6 pt-5">
              <p className="eyebrow">Certifications</p>
              <ul className="mt-3 divide-y divide-ink-200 text-[15px] leading-[1.7] text-ink-800">
                {skills.certifications.map(([name, issuer], index: number) => <li key={name} className={index === skills.certifications.length - 1 ? 'pt-3' : 'py-3'}>{name}<span className="block text-[13px] text-ink-500">{issuer}</span></li>)}
              </ul>
            </div>
            <div className="soft-card px-6 pb-6 pt-5">
              <p className="eyebrow">Languages</p>
              <ul className="mt-3 divide-y divide-ink-200 text-[15px] leading-[1.7] text-ink-800">
                {skills.languages.map(([language, level], index: number) => <li key={language} className={`flex justify-between gap-4 ${index === skills.languages.length - 1 ? 'pt-3' : 'py-3'}`}><span>{language}</span><span className="text-ink-500">{level}</span></li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="section-rule">
        <div className="container-page py-24">
          <p className="eyebrow">Contact</p>
          <h2 className="section-heading mt-2">Let’s build something useful.</h2>
          <p className="mt-5 max-w-xl text-[16px] leading-[1.7] text-ink-500">
            I am open to R&amp;D internships and research roles in medical devices and biomedical engineering.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={gmailComposeUrl} target="_blank" rel="noopener noreferrer" className="button-primary"><Mail className="h-4 w-4" /> Email Noor in Gmail</a>
            <a href={`tel:${profile.phone.replace(/[^0-9+]/g, '')}`} className="button-secondary"><Phone className="h-4 w-4 text-accent" /> {profile.phone}</a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="button-secondary"><Linkedin className="h-4 w-4" /> LinkedIn</a>
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="button-secondary"><Download className="h-4 w-4" /> Resume PDF</a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
