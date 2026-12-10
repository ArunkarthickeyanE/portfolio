import { motion } from 'framer-motion';
import {
  Atom,
  Braces,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  Layers,
  MonitorSmartphone,
  Palette,
  Server,
  Sparkles,
  Terminal,
  Webhook,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { GitHubIcon } from './BrandIcons';
import SectionHeader from './SectionHeader';

const skillIcons = {
  HTML: FileCode2,
  CSS: Palette,
  JavaScript: Braces,
  'React.js': Atom,
  'Responsive Web Design': MonitorSmartphone,
  'Node.js': Terminal,
  'Express.js': Server,
  'REST APIs': Webhook,
  'Java (OOP)': Cpu,
  C: Terminal,
  'Python (Basics)': Braces,
  MySQL: Database,
  MongoDB: Layers,
  'Data Structures & Algorithms': Cpu,
  Git: GitBranch,
  GitHub: GitHubIcon,
  'UI/UX Design': Globe,
  'AI Tools': Sparkles,
};

export default function Skills() {
  const { skillCategories } = PORTFOLIO_DATA;

  return (
    <section id="skills" className="relative px-4 py-24 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Skills & Technologies"
          title="A focused toolkit for modern web engineering."
          description="Structured across frontend craft, server-side APIs, databases, and core computer science fundamentals."
          align="right"
          mood="laptop"
          mascotNote="Tech stack & tools"
        />

        {/* Asymmetric 12-col Bento Matrix */}
        <div className="grid gap-6 lg:grid-cols-12">
          {skillCategories.map((group, groupIdx) => {
            const spanClass =
              groupIdx === 0 || groupIdx === 3
                ? 'lg:col-span-7'
                : 'lg:col-span-5';
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: groupIdx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`minimal-card rounded-3xl p-6 sm:p-8 ${spanClass}`}
              >
                <div className="mb-5 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-900">
                      {group.category}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      {group.description}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-0.5 font-mono text-[11px] font-medium text-indigo-700">
                    {group.skills.length} tools
                  </span>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {group.skills.map((skill, idx) => {
                    const Icon = skillIcons[skill.name] || Braces;
                    return (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, scale: 0.94 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.04 }}
                        whileHover={{ y: -2 }}
                        className="minimal-card-interactive group flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5"
                      >
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-700 transition-colors group-hover:bg-indigo-600 group-hover:text-white">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-slate-900">
                            {skill.name}
                          </p>
                          <p className="font-mono text-[10px] text-slate-500">
                            {skill.tag}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
