import { ArrowUp, Mail } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const { identity, navLinks } = PORTFOLIO_DATA;
  const year = CURRENT_YEAR;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socials = [
    { label: 'GitHub', href: identity.socials.github, icon: GitHubIcon },
    { label: 'LinkedIn', href: identity.socials.linkedin, icon: LinkedInIcon },
    { label: 'Email', href: `mailto:${identity.email}`, icon: Mail },
  ];

  return (
    <footer className="relative border-t border-white/[0.08] bg-[#04050a]/80 px-4 py-12 backdrop-blur-xl sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          {/* Brand + Tagline */}
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-gradient-to-br from-indigo-500/20 via-white/5 to-cyan-400/15 font-display text-sm font-bold text-white">
                {identity.monogram}
              </span>
              <span className="font-display text-base font-bold text-white">
                {identity.name}
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              {identity.tagline}
            </p>
          </div>

          {/* Navigation Links */}
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="text-sm text-slate-400 transition hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Socials + Back to top */}
          <div className="flex items-center gap-2.5">
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-400 transition hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="ml-2 inline-flex h-9 items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.05] px-3 text-xs font-medium text-slate-200 transition hover:border-white/25 hover:bg-white/10 hover:text-white"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>Top</span>
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-white/[0.06] pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {year} {identity.name}. Crafted with React, Tailwind CSS &amp; Framer Motion.
          </p>
          <p className="font-mono text-[11px] text-slate-600">
            Dark Glass Design System
          </p>
        </div>
      </div>
    </footer>
  );
}
