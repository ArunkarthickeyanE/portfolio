import { motion } from 'framer-motion';
import { Code2, GraduationCap, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { MiniBoyAvatar } from './LittleBoyMascot';
import SectionHeader from './SectionHeader';

const iconMap = {
  GraduationCap,
  Code2,
  Sparkles,
};

export default function About() {
  const { about, identity } = PORTFOLIO_DATA;

  return (
    <section id="about" className="relative px-4 py-24 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="About Me"
          title="Designing with intention, engineering for clarity."
          description={about.intro}
          align="left"
          mood="smile"
          mascotNote="Who I am & how I build"
        />

        {/* Asymmetric 12-col Bento Grid */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Narrative Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="minimal-card flex flex-col justify-between rounded-3xl p-7 sm:p-9 lg:col-span-7"
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-indigo-600">
                Philosophy &amp; Approach
              </p>
              <p className="mt-3 text-lg font-medium leading-relaxed text-slate-900">
                {about.philosophy}
              </p>

              <div className="my-6 grid gap-5 border-y border-slate-200/80 py-6 sm:grid-cols-2">
                <div>
                  <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-slate-500">
                    Areas of Interest
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {about.interests}
                  </p>
                </div>
                <div>
                  <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-slate-500">
                    Career Goals
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {about.goals}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-slate-500">
              <span>{identity.location}</span>
              <span className="text-indigo-600">{identity.role}</span>
            </div>
          </motion.div>

          {/* Right Strengths & Mascot Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="minimal-card flex flex-col justify-between rounded-3xl p-7 sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="mb-5 flex items-center gap-3">
                <MiniBoyAvatar mood="sparkle" size={48} />
                <div>
                  <p className="font-display text-base font-bold text-slate-900">
                    Core Strengths
                  </p>
                  <p className="font-mono text-xs text-slate-500">
                    What drives my workflow
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {about.strengths.map((strength, idx) => (
                  <motion.span
                    key={strength}
                    initial={{ opacity: 0, scale: 0.92 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.06 }}
                    whileHover={{ y: -2 }}
                    className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs font-medium text-slate-700"
                  >
                    {strength}
                  </motion.span>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-indigo-100 bg-indigo-50/70 p-4 font-mono text-xs text-indigo-900">
              <span className="text-indigo-500">&gt;</span> Always curious, always shipping clean code.
            </div>
          </motion.div>
        </div>

        {/* Staggered 3 Info Cards */}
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
                  duration: 0.5,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`minimal-card-interactive group rounded-2xl p-6 ${
                  index === 1 ? 'md:translate-y-2' : ''
                }`}
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-100 bg-indigo-50 text-indigo-600 transition-colors duration-300 group-hover:bg-indigo-600 group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500">
                  {card.title}
                </p>
                <h3 className="mt-1.5 font-display text-lg font-semibold text-slate-900">
                  {card.subtitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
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
