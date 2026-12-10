import { motion } from 'framer-motion';
import { Briefcase, CheckCircle2 } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

export default function Experience() {
  const { experiences } = PORTFOLIO_DATA;

  return (
    <section id="experience" className="relative px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Experience & Internships"
          title="Hands-on engineering & design collaboration."
          description="Building production components, RESTful APIs, and accessible interfaces across product teams."
        />

        <div className="relative pl-6 sm:pl-10">
          {/* Vertical Timeline Spine */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2.5 w-px bg-gradient-to-b from-indigo-400/50 via-white/15 to-transparent sm:left-4"
          />

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.article
                key={`${exp.organization}-${exp.duration}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative"
              >
                {/* Timeline Node */}
                <span
                  aria-hidden="true"
                  className="absolute top-7 -left-[22px] flex h-4 w-4 items-center justify-center rounded-full border border-indigo-400/60 bg-[#05060b] shadow-[0_0_16px_rgba(99,102,241,0.45)] sm:-left-[31px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
                </span>

                <div className="glass-panel-interactive rounded-3xl p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 text-indigo-300">
                        <Briefcase className="h-4 w-4" />
                        <span className="text-sm font-semibold">
                          {exp.organization}
                        </span>
                      </div>
                      <h3 className="mt-1.5 font-display text-xl font-bold text-white sm:text-2xl">
                        {exp.position}
                      </h3>
                    </div>

                    <div className="flex flex-col items-start gap-1 sm:items-end">
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-slate-200">
                        {exp.duration}
                      </span>
                      <span className="font-mono text-[11px] text-slate-500">
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 grid gap-6 lg:grid-cols-12">
                    <div className="lg:col-span-7">
                      <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
                        Responsibilities
                      </h4>
                      <ul className="mt-3 space-y-2">
                        {exp.responsibilities.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400/80" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="lg:col-span-5">
                      <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
                        Key Achievements
                      </h4>
                      <ul className="mt-3 space-y-2">
                        {exp.achievements.map((ach) => (
                          <li
                            key={ach}
                            className="flex items-start gap-2 text-sm leading-relaxed text-slate-300"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                            <span>{ach}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.07] pt-5">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
