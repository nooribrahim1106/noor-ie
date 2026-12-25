import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { profile } from '@/content/portfolio';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'Research', to: '/research/beckman-laser-institute' },
];

const sectionLinks = [
  { label: 'About', href: '/about' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Contact', href: '/#contact' },
];

export default function Layout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
    if (!location.hash) window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);

  return (
    <div className="flex min-h-screen flex-col">
      <header className="site-header sticky top-0 z-40 border-b border-ink-200">
        <div className="container-page flex min-h-[72px] flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3 lg:h-[74px] lg:flex-nowrap lg:py-0">
          <Link to="/" className="flex items-baseline gap-2 whitespace-nowrap">
            <span className="text-[18px] font-bold leading-none tracking-[-0.02em] text-ink-950">
              Noor Elfar
            </span>
            <span className="hidden text-[11px] font-medium uppercase leading-none tracking-[0.05em] text-ink-500 sm:inline">
              / Biomedical Engineering Portfolio
            </span>
          </Link>

          <nav className="hidden items-center gap-x-1 text-[14px] font-medium leading-none lg:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative px-3.5 py-3 text-ink-700 transition-colors hover:text-ink-950 ${
                    isActive ? 'font-semibold text-ink-950 after:absolute after:bottom-0 after:left-3.5 after:right-3.5 after:h-0.5 after:bg-accent' : ''
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            {sectionLinks.map((item) => (
              <a key={item.href} href={item.href} className="px-3.5 py-3 text-ink-700 transition-colors hover:text-ink-950">
                {item.label}
              </a>
            ))}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-3 text-ink-700 transition-colors hover:text-ink-950"
            >
              Resume
            </a>
          </nav>

          <button
            className="rounded-btn p-2 text-ink-950 transition-colors hover:bg-card lg:hidden"
            onClick={() => setOpen((current) => !current)}
            aria-label="Toggle navigation menu"
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open && (
          <nav className="border-t border-ink-200 bg-card lg:hidden">
            <div className="container-page flex flex-col py-2">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `rounded-btn px-3 py-3 text-sm font-semibold ${isActive ? 'bg-ink-50 text-ink-950' : 'text-ink-700'}`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              {sectionLinks.map((item) => (
                <a key={item.href} href={item.href} className="rounded-btn px-3 py-3 text-sm font-semibold text-ink-700">
                  {item.label}
                </a>
              ))}
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="rounded-btn px-3 py-3 text-sm font-semibold text-ink-700">
                Resume
              </a>
            </div>
          </nav>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-ink-200">
        <div className="container-page flex flex-col gap-6 pb-7 pt-10 md:flex-row md:justify-between">
          <div>
            <p className="text-base font-bold text-ink-950">{profile.name}</p>
            <p className="text-sm text-ink-500">Biomedical Engineering · {profile.school}</p>
          </div>
          <div className="flex flex-col gap-1 text-sm text-ink-600 md:items-end">
            <a href={`mailto:${profile.email}`} className="transition-colors hover:text-ink-950">{profile.email}</a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-ink-950">LinkedIn</a>
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-ink-950">Resume (PDF)</a>
          </div>
        </div>
        <div className="container-page border-t border-ink-200 pb-6 pt-5 text-[13px] text-ink-500">
          © 2026 Noor Ibrahim Elfar
        </div>
      </footer>
    </div>
  );
}
