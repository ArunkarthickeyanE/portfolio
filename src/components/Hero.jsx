import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, Mail } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import MagneticButton from './MagneticButton';

export default function Hero() {
  const { hero, identity } = PORTFOLIO_DATA;
  const shouldReduceMotion = useReducedMotion();

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.09, delayChildren: 0.1 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 22 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const socialItems = [
    { label: 'GitHub', href: identity.socials.github, icon: GitHubIcon },
    { label: 'LinkedIn', href: identity.socials.linkedin, icon: LinkedInIcon },
    { label: 'Email', href: `mailto:${identity.email}`, icon: Mail },
  ];

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center px-4 pt-28 pb-16 sm:px-6 lg:px-8 lg:pt-32"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left: Introduction */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-col items-start lg:col-span-7"
        >
          {/* Availability Pill + Label */}
          <motion.div variants={item} className="mb-6 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.08] px-3.5 py-1.5 text-xs font-medium text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {identity.availability}
            </span>
            <span className="font-mono text-xs font-medium tracking-[0.22em] text-indigo-300/90 uppercase">
              {hero.label}
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            variants={item}
            className="font-display text-5xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl lg:leading-[1.04]"
          >
            <span className="bg-gradient-to-b from-white via-white to-slate-400 bg-clip-text text-transparent">
              {hero.heading}
            </span>
          </motion.h1>

          {/* Professional Headline */}
          <motion.p
            variants={item}
            className="mt-5 max-w-2xl font-display text-xl font-semibold leading-snug text-slate-200 sm:text-2xl lg:text-[1.7rem]"
          >
            {hero.headline}
          </motion.p>

          {/* Supporting Text */}
          <motion.p
            variants={item}
            className="mt-4 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg"
          >
            {hero.supportingText}
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            variants={item}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <MagneticButton
              as="a"
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#05060b] shadow-[0_0_30px_-6px_rgba(255,255,255,0.45)] transition hover:bg-indigo-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            >
              <span>View My Work</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>

            <MagneticButton
              as="a"
              href="#contact"
              className="glass-panel-interactive inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            >
              <span>Let&apos;s Connect</span>
            </MagneticButton>

            <MagneticButton
              as="a"
              href="/Arun-Karthickeyan-E-Resume.pdf"
              download="Arun-Karthickeyan-E-Resume.pdf"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.025] px-4 py-3 text-sm font-medium text-slate-300 transition hover:border-white/20 hover:bg-white/[0.06] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            >
              <Download className="h-4 w-4 text-indigo-300" />
              <span>Download Resume</span>
            </MagneticButton>
          </motion.div>

          {/* Social Icons */}
          <motion.div
            variants={item}
            className="mt-9 flex items-center gap-3"
          >
            <span className="mr-1 font-mono text-xs uppercase tracking-widest text-slate-500">
              Connect
            </span>
            {socialItems.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={label}
                className="glass-panel-interactive flex h-10 w-10 items-center justify-center rounded-xl text-slate-300 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </motion.div>
        </motion.div>

        {/* Right: Abstract Glass Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
        >
          {/* Ambient glow behind vessel */}
          <div
            aria-hidden="true"
            className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-tr from-indigo-500/20 via-violet-500/10 to-cyan-400/15 opacity-70 blur-3xl"
          />

          <div className="glass-panel relative overflow-hidden rounded-[2rem] p-3">
            <div className="relative aspect-[4/4.4] overflow-hidden rounded-[1.5rem] bg-[#070912]">
              <img
                src="/me.jpeg"
                alt="Arun Karthickeyan E portrait"
                className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
              />
              {/* Subtle vignette overlay */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05060b]/85 via-transparent to-transparent" />

              {/* Bottom caption inside glass frame */}
              <div className="glass-panel absolute right-4 bottom-4 left-4 flex items-center justify-between rounded-2xl px-4 py-3">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-indigo-300">
                    Focus
                  </p>
                  <p className="text-xs font-medium text-white/95">
                    MERN Stack &amp; UI/UX Design
                  </p>
                </div>
                <span className="rounded-lg border border-white/10 bg-white/[0.06] px-2.5 py-1 font-mono text-[11px] text-slate-300">
                  2024–2028
                </span>
              </div>
            </div>
          </div>

          {/* Floating glass badge (restrained, single accent) */}
          <motion.div
            animate={shouldReduceMotion ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="glass-panel absolute -top-4 -right-2 hidden rounded-2xl px-4 py-2.5 sm:block"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-cyan-300">
              Stack
            </p>
            <p className="text-xs font-semibold text-white">
              React · Node · MongoDB
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-slate-500 transition hover:text-slate-300 sm:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.22em]">
          Scroll
        </span>
        <motion.span
          animate={shouldReduceMotion ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="flex h-8 w-5 items-start justify-center rounded-full border border-white/15 p-1"
        >
          <ArrowDown className="h-3 w-3 text-indigo-300" />
        </motion.span>
      </motion.a>
    </section>
  );
}
