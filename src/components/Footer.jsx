import { ArrowUp, Mail } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const { identity, navLinks } = PORTFOLIO_DATA;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socials = [
    { label: 'GitHub', href: identity.socials.github, icon: GitHubIcon },
    { label: 'LinkedIn', href: identity.socials.linkedin, icon: LinkedInIcon },
    { label: 'Email', href: `mailto:${identity.email}`, icon: Mail },
  ];

  return (
    <footer className="relative border-t border-slate-200 bg-white/80 px-4 py-12 text-center backdrop-blur-md sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-6">
        {/* Brand + Tagline */}
        <div className="flex flex-col items-center">
          <div className="flex items-center gap-2.5">
            <img
              src="/logo.png"
              alt="Arun logo"
              className="h-8 w-8 rounded-xl border border-slate-200 object-cover"
            />
            <span className="font-display text-base font-bold text-slate-900">
              {identity.name}
            </span>
          </div>
          <p className="mt-2.5 max-w-md text-sm text-slate-600">
            {identity.tagline}
          </p>
        </div>

        {/* Navigation Links */}
        <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="text-sm font-medium text-slate-600 transition hover:text-indigo-600"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Socials + Back to top */}
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {socials.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
              aria-label={label}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="ml-1 inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-medium text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>Top</span>
          </button>
        </div>

        <div className="w-full border-t border-slate-200/80 pt-6 text-xs text-slate-500">
          <p>
            © {CURRENT_YEAR} {identity.name} · Built with React, Tailwind CSS &amp; Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
