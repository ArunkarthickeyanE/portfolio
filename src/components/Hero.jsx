import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, Mail, Terminal } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { MiniBoyAvatar } from './LittleBoyMascot';
import MagneticButton from './MagneticButton';
import TypingText from './TypingText';

const TYPING_ROLES = [
  'Full Stack Developer',
  'MERN Stack Builder',
  'UI/UX Design Enthusiast',
  'CS Engineering Student',
];

export default function Hero() {
  const { hero, identity } = PORTFOLIO_DATA;
  const shouldReduceMotion = useReducedMotion();

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.08 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 120, damping: 18 },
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
      className="relative flex min-h-screen flex-col justify-center px-4 pt-28 pb-16 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left: Expressive Developer Intro */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-col items-start text-left lg:col-span-7"
        >
          {/* Cute Boy Mascot + Terminal Greeting */}
          <motion.div
            variants={item}
            className="mb-6 inline-flex items-center gap-3 rounded-full border border-slate-200 bg-white py-1.5 pr-4 pl-2 shadow-xs"
          >
            <MiniBoyAvatar mood="wave" size={34} />
            <div className="flex items-center gap-2 font-mono text-xs text-slate-600">
              <Terminal className="h-3.5 w-3.5 text-indigo-600" />
              <span>~/arun-karthickeyan</span>
              <span className="text-slate-300">·</span>
              <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span>available</span>
              </span>
            </div>
          </motion.div>

          {/* Greeting + Name */}
          <motion.p
            variants={item}
            className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-indigo-600"
          >
            {hero.label}
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-2 font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl lg:text-[4.15rem] lg:leading-[1.06]"
          >
            {hero.heading}
          </motion.h1>

          {/* Typing Animation Pill */}
          <motion.div
            variants={item}
            className="mt-5 inline-flex max-w-full flex-wrap items-center gap-1.5 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 font-mono text-sm shadow-xs sm:text-base"
          >
            <span className="text-slate-400">const</span>
            <span className="font-semibold text-indigo-600">role</span>
            <span className="text-slate-400">=</span>
            <span className="text-slate-700">&quot;</span>
            <TypingText
              words={TYPING_ROLES}
              className="font-semibold text-slate-900"
            />
            <span className="text-slate-700">&quot;;</span>
          </motion.div>

          {/* Supporting Text */}
          <motion.p
            variants={item}
            className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg"
          >
            {hero.supportingText}
          </motion.p>

          {/* Actions */}
          <motion.div
            variants={item}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <MagneticButton
              as="a"
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-indigo-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              <span>View My Work</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>

            <MagneticButton
              as="a"
              href="#contact"
              className="minimal-card-interactive inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              <span>Let&apos;s Connect</span>
            </MagneticButton>

            <MagneticButton
              as="a"
              href="/Arun-Karthickeyan-E-Resume.pdf"
              download="Arun-Karthickeyan-E-Resume.pdf"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50/60 hover:text-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              <Download className="h-4 w-4 text-indigo-600" />
              <span>Resume PDF</span>
            </MagneticButton>
          </motion.div>

          {/* Social Pills */}
          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-2.5">
            {socialItems.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={label}
                className="minimal-card-interactive inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium text-slate-600 hover:text-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                <Icon className="h-4 w-4" />
                <span>{label}</span>
              </a>
            ))}
          </motion.div>
        </motion.div>

        {/* Right: Asymmetric Portrait Bento Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none"
        >
          <div className="minimal-card relative overflow-hidden rounded-[2rem] p-3">
            <div className="relative aspect-[4/4.3] overflow-hidden rounded-[1.5rem] bg-slate-100">
              <img
                src="/me.jpeg"
                alt="Arun Karthickeyan E portrait"
                className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/55 via-transparent to-transparent" />

              <div className="absolute right-4 bottom-4 left-4 rounded-2xl border border-white/60 bg-white/92 px-4 py-2.5 backdrop-blur-md">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-indigo-600">
                      B.E. CSE · 2024–2028
                    </p>
                    <p className="text-xs font-semibold text-slate-900">
                      MERN Stack &amp; UI/UX
                    </p>
                  </div>
                  <span className="rounded-lg bg-emerald-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-700">
                    CGPA 8.54
                  </span>
                </div>
                {/* Segmented Minecraft-style XP Progress Bar */}
                <div className="mt-2 flex items-center gap-1" aria-hidden="true">
                  {Array.from({ length: 10 }).map((_, idx) => (
                    <span
                      key={idx}
                      className={`h-1.5 flex-1 rounded-[2px] ${
                        idx < 8
                          ? 'bg-emerald-500'
                          : idx === 8
                            ? 'bg-emerald-300'
                            : 'bg-slate-200'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Floating Cute Boy Showcase Badge + Interactive Voxel Stack */}
          <motion.div
            animate={shouldReduceMotion ? undefined : { y: [0, -7, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="minimal-card absolute -top-4 -right-2 hidden items-center gap-2.5 rounded-2xl px-3.5 py-2 sm:flex"
          >
            <MiniBoyAvatar mood="laptop" size={32} />
            <div className="text-left">
              <p className="font-mono text-[10px] font-semibold text-indigo-600">
                &lt;builder /&gt;
              </p>
              <p className="text-[11px] font-medium text-slate-700">
                Block by block
              </p>
            </div>
            {/* Mini assembling voxel cubes */}
            <div className="ml-1 flex items-end gap-1" aria-hidden="true">
              {[
                { color: 'bg-indigo-500', h: 'h-2.5', delay: 0.2 },
                { color: 'bg-sky-400', h: 'h-3.5', delay: 0.35 },
                { color: 'bg-emerald-400', h: 'h-2', delay: 0.5 },
              ].map((cube, idx) => (
                <motion.span
                  key={idx}
                  initial={shouldReduceMotion ? undefined : { y: -12, opacity: 0 }}
                  animate={
                    shouldReduceMotion
                      ? undefined
                      : { y: [0, -3, 0], opacity: 1 }
                  }
                  transition={{
                    y: {
                      duration: 2.2,
                      delay: cube.delay,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    },
                    opacity: { duration: 0.4, delay: cube.delay },
                  }}
                  className={`w-2.5 rounded-[3px] shadow-2xs ${cube.h} ${cube.color}`}
                />
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.5 }}
        className="mx-auto mt-10 hidden flex-col items-center gap-2 text-slate-400 transition hover:text-indigo-600 sm:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.22em]">scroll</span>
        <motion.span
          animate={shouldReduceMotion ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="flex h-8 w-5 items-start justify-center rounded-full border border-slate-300 bg-white p-1"
        >
          <ArrowDown className="h-3 w-3 text-indigo-600" />
        </motion.span>
      </motion.a>
    </section>
  );
}
