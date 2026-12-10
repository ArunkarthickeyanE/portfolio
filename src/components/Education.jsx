import { motion } from 'framer-motion';
import { Award, GraduationCap, Trophy } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

function getCredentialIcon(type) {
  if (type.toLowerCase().includes('award')) return Trophy;
  return Award;
}

export default function Education() {
  const { education } = PORTFOLIO_DATA;

  return (
    <section id="education" className="relative px-4 py-24 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Education & Achievements"
          title="Academic foundation & continuous learning."
          description="Formal computer science studies complemented by hackathons, workshops, and technical community leadership."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Primary Degree Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel flex flex-col justify-between rounded-3xl p-7 sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-indigo-400/25 bg-indigo-500/10 text-indigo-300">
                <GraduationCap className="h-6 w-6" />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-slate-300">
                  {education.duration}
                </span>
                {education.cgpa && (
                  <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 font-mono text-xs font-medium text-emerald-300">
                    {education.cgpa}
                  </span>
                )}
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold text-white">
                {education.degree}
              </h3>
              <p className="mt-2 text-sm font-medium text-indigo-300">
                {education.institution}
              </p>

              <div className="mt-6 space-y-3 border-t border-white/[0.07] pt-5">
                {education.highlights.map((item) => (
                  <p key={item} className="text-sm leading-relaxed text-slate-400">
                    {item}
                  </p>
                ))}
                {education.school && (
                  <p className="rounded-xl border border-white/[0.07] bg-white/[0.025] px-3.5 py-2.5 text-xs text-slate-300">
                    {education.school}
                  </p>
                )}
              </div>
            </div>
          </motion.div>

          {/* Compact Editorial Credentials Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {education.credentials.map((cred, index) => {
              const Icon = getCredentialIcon(cred.type);
              return (
                <motion.article
                  key={cred.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="glass-panel-interactive flex flex-col justify-between rounded-2xl p-5 sm:p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-cyan-300">
                        <Icon className="h-3.5 w-3.5" />
                        {cred.type}
                      </span>
                      <span className="font-mono text-xs text-slate-500">
                        {cred.year}
                      </span>
                    </div>
                    <h4 className="mt-3 font-display text-base font-bold text-white sm:text-lg">
                      {cred.title}
                    </h4>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-slate-400 sm:text-sm">
                    {cred.issuer}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
