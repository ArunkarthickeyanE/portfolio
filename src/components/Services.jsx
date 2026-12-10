import { motion } from 'framer-motion';
import { Layers, Layout, PenTool } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

const serviceIcons = {
  Layout,
  Layers,
  PenTool,
};

export default function Services() {
  const { services } = PORTFOLIO_DATA;

  return (
    <section id="services" className="relative px-4 py-24 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="What I Do"
          title="Capabilities tailored for modern digital products."
          description="From early wireframes and design systems to production full-stack applications."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {services.map((service, index) => {
            const Icon = serviceIcons[service.icon] || Layout;
            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="glass-panel-interactive group flex flex-col justify-between rounded-3xl p-7"
              >
                <div>
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-indigo-500/20 to-cyan-400/10 text-indigo-300 transition-transform duration-300 group-hover:scale-105 group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {service.description}
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap gap-2 border-t border-white/[0.07] pt-5">
                  {service.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
