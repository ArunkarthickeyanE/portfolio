import { motion } from 'framer-motion';
import { Briefcase, CheckCircle2 } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

export default function Experience() {
  const { experiences } = PORTFOLIO_DATA;

  return (
    <section id="experience" className="relative px-4 py-24 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Experience & Internships"
          title="Hands-on engineering & full-stack training."
          description="Applying MERN stack architecture, REST APIs, and authentication in structured project-based environments."
          align="right"
          mood="laptop"
          mascotNote="Internship journey"
        />

        <div className="relative pl-6 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2.5 w-px bg-gradient-to-b from-indigo-400 via-slate-300 to-transparent sm:left-4"
          />

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.article
                key={`${exp.organization}-${exp.duration}`}
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-7 -left-[22px] flex h-4 w-4 items-center justify-center rounded-full border-2 border-indigo-500 bg-white shadow-sm sm:-left-[31px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-indigo-600" />
                </span>

                <div className="minimal-card-interactive rounded-3xl p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="inline-flex items-center gap-2 text-indigo-600">
                        <Briefcase className="h-4 w-4" />
                        <span className="text-sm font-semibold">
                          {exp.organization}
                        </span>
                      </div>
                      <h3 className="mt-1.5 font-display text-xl font-bold text-slate-900 sm:text-2xl">
                        {exp.position}
                      </h3>
                    </div>

                    <div className="flex flex-col items-start gap-1 sm:items-end">
                      <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs text-slate-700">
                        {exp.duration}
                      </span>
                      <span className="font-mono text-[11px] text-slate-500">
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 grid gap-6 lg:grid-cols-12">
                    <div className="lg:col-span-7">
                      <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500">
                        Responsibilities
                      </h4>
                      <ul className="mt-3 space-y-2">
                        {exp.responsibilities.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-600" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="lg:col-span-5">
                      <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500">
                        Key Achievements
                      </h4>
                      <ul className="mt-3 space-y-2">
                        {exp.achievements.map((ach) => (
                          <li
                            key={ach}
                            className="flex items-start gap-2 text-sm leading-relaxed font-medium text-slate-700"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                            <span>{ach}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-200/80 pt-5">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] text-slate-700"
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
