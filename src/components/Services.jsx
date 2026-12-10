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
          description="From early wireframes and UI/UX design to full-stack MERN and Node.js/MySQL web applications."
          align="center"
          mood="sparkle"
          mascotNote="How I can help"
        />

        <div className="grid gap-6 md:grid-cols-3 md:items-start">
          {services.map((service, index) => {
            const Icon = serviceIcons[service.icon] || Layout;
            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`minimal-card-interactive group flex flex-col justify-between rounded-3xl p-7 ${
                  index === 1 ? 'md:mt-5' : ''
                }`}
              >
                <div>
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-indigo-100 bg-indigo-50 text-indigo-600 transition-colors duration-300 group-hover:bg-indigo-600 group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-slate-900">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5 border-t border-slate-200/80 pt-5">
                  {service.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] text-slate-700"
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
