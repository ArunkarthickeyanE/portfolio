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
          description="B.E. Computer Science and Engineering complemented by hackathon prizes and technical certifications."
          align="left"
          mood="trophy"
          mascotNote="Awards & certs"
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Degree Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="minimal-card flex flex-col justify-between rounded-3xl p-7 sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-indigo-100 bg-indigo-50 text-indigo-600">
                <GraduationCap className="h-6 w-6" />
              </div>

              <div className="flex flex-wrap gap-2">
                <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs text-slate-700">
                  {education.duration}
                </span>
                {education.cgpa && (
                  <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-xs font-semibold text-emerald-700">
                    {education.cgpa}
                  </span>
                )}
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold text-slate-900">
                {education.degree}
              </h3>
              <p className="mt-1.5 text-sm font-semibold text-indigo-600">
                {education.institution}
              </p>

              <div className="mt-5 space-y-3 border-t border-slate-200/80 pt-5">
                {education.highlights.map((item) => (
                  <p key={item} className="text-sm leading-relaxed text-slate-600">
                    {item}
                  </p>
                ))}
                {education.school && (
                  <p className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-xs text-slate-700">
                    {education.school}
                  </p>
                )}
              </div>
            </div>
          </motion.div>

          {/* Right 2-Col Editorial Credentials Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {education.credentials.map((cred, index) => {
              const Icon = getCredentialIcon(cred.type);
              return (
                <motion.article
                  key={cred.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="minimal-card-interactive flex flex-col justify-between rounded-2xl p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-100 bg-indigo-50/70 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-indigo-700">
                        <Icon className="h-3 w-3" />
                        {cred.type}
                      </span>
                      <span className="font-mono text-[11px] text-slate-400">
                        {cred.year}
                      </span>
                    </div>
                    <h4 className="mt-3 font-display text-base font-bold text-slate-900">
                      {cred.title}
                    </h4>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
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
