import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Eye, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { GitHubIcon } from './BrandIcons';
import ProjectPreview from './ProjectPreview';
import SectionHeader from './SectionHeader';

export default function Projects() {
  const { projects } = PORTFOLIO_DATA;
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    if (activeProject) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeProject]);

  return (
    <section id="projects" className="relative px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Featured Projects"
          title="Selected work built with precision."
          description="Full-stack web applications built with the MERN stack, Node.js, Express.js, and MySQL."
        />

        {/* Alternating Project Cards */}
        <div className="space-y-8">
          {projects.map((project, index) => {
            const isReversed = index % 2 === 1;
            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="glass-panel-interactive group grid overflow-hidden rounded-3xl lg:grid-cols-12"
              >
                {/* Preview Image / Mockup */}
                <div
                  className={`min-h-[260px] sm:min-h-[320px] lg:col-span-6 ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <ProjectPreview
                    type={project.mockupType}
                    title={project.title}
                    screenshots={project.screenshots}
                  />
                </div>

                {/* Information Panel */}
                <div
                  className={`flex flex-col justify-between p-7 sm:p-9 lg:col-span-6 ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3 py-1 font-mono text-[11px] font-medium text-indigo-300">
                        {project.category}
                      </span>
                      <span className="font-mono text-xs text-slate-500">
                        {project.year} · {project.demoStatus}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-bold text-white sm:text-[1.65rem]">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
                      {project.shortDescription}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/[0.07] pt-6">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-[#05060b] transition hover:bg-indigo-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>View Project</span>
                    </button>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-xs font-medium text-slate-200 transition hover:border-white/25 hover:bg-white/[0.08] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Project Case-Study Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-project-title"
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
            >
              <button
                type="button"
                aria-label="Close project details"
                onClick={() => setActiveProject(null)}
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-slate-300 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-block rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3 py-1 font-mono text-[11px] font-medium text-indigo-300">
                {activeProject.category} · {activeProject.year}
              </span>

              <h3
                id="modal-project-title"
                className="mt-4 pr-10 font-display text-2xl font-bold text-white sm:text-3xl"
              >
                {activeProject.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                {activeProject.fullDescription}
              </p>

              <div className="mt-6 h-64 overflow-hidden rounded-2xl border border-white/10">
                <ProjectPreview
                  type={activeProject.mockupType}
                  title={activeProject.title}
                  screenshots={activeProject.screenshots}
                />
              </div>

              <div className="mt-6">
                <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-slate-400">
                  Key Highlights
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {activeProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {activeProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
                <span className="font-mono text-xs text-slate-400">
                  Status: {activeProject.demoStatus} (not publicly deployed)
                </span>
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-[#05060b] transition hover:bg-indigo-50"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>View Repository</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
