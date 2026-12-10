import { motion } from 'framer-motion';
import { Code2, GraduationCap, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

const iconMap = {
  GraduationCap,
  Code2,
  Sparkles,
};

export default function About() {
  const { about, identity } = PORTFOLIO_DATA;

  return (
    <section id="about" className="relative px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="About Me"
          title="Designing with intention, engineering for clarity."
          description={about.intro}
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left Editorial Narrative Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel flex flex-col justify-between rounded-3xl p-7 sm:p-9 lg:col-span-7"
          >
            <div className="space-y-6">
              <div>
                <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-indigo-300">
                  Personal Philosophy
                </h3>
                <p className="mt-2.5 text-lg font-medium leading-relaxed text-white/95">
                  {about.philosophy}
                </p>
              </div>

              <div className="h-px w-full bg-white/[0.07]" />

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-slate-400">
                    Areas of Interest
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {about.interests}
                  </p>
                </div>
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-slate-400">
                    Career Goals
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {about.goals}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.07] pt-5 text-xs text-slate-400">
              <span>Based in {identity.location}</span>
              <span className="font-mono text-indigo-300">{identity.role}</span>
            </div>
          </motion.div>

          {/* Right Creative Visual Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel relative flex flex-col justify-between overflow-hidden rounded-3xl p-6 sm:p-8 lg:col-span-5"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-indigo-500/20 blur-3xl"
            />
            <div className="relative flex items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-gradient-to-br from-indigo-500/25 via-white/5 to-cyan-400/20 font-display text-xl font-bold text-white">
                {identity.monogram}
              </div>
              <div>
                <p className="font-display text-lg font-bold text-white">
                  {identity.name}
                </p>
                <p className="text-sm text-slate-400">{identity.role}</p>
              </div>
            </div>

            {/* Core Strengths */}
            <div className="my-6 flex flex-wrap gap-2">
              {about.strengths.map((strength) => (
                <span
                  key={strength}
                  className="rounded-xl border border-white/[0.09] bg-white/[0.035] px-3 py-1.5 text-xs font-medium text-slate-200"
                >
                  {strength}
                </span>
              ))}
            </div>

            <p className="text-xs leading-relaxed text-slate-400">
              Combining a software engineering mindset with UI/UX design sensibility to build functional, intuitive applications.
            </p>
          </motion.div>
        </div>

        {/* Three Info Cards */}
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {about.cards.map((card, index) => {
            const Icon = iconMap[card.icon] || Sparkles;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="glass-panel-interactive group rounded-2xl p-6"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-indigo-300 transition-colors duration-300 group-hover:border-indigo-400/30 group-hover:bg-indigo-500/15 group-hover:text-indigo-200">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
                  {card.title}
                </p>
                <h3 className="mt-1.5 font-display text-lg font-semibold text-white">
                  {card.subtitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {card.detail}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
