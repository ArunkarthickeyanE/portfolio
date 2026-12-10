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

const accentStyles = {
  indigo: 'text-indigo-300 border-indigo-400/20 bg-indigo-500/10',
  cyan: 'text-cyan-300 border-cyan-400/20 bg-cyan-500/10',
  violet: 'text-violet-300 border-violet-400/20 bg-violet-500/10',
};

export default function Skills() {
  const { skillCategories } = PORTFOLIO_DATA;

  return (
    <section id="skills" className="relative px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Skills & Technologies"
          title="A focused toolkit for modern web engineering."
          description="Structured across frontend craft, server-side APIs, data persistence, and collaborative design tooling."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {skillCategories.map((group, groupIdx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: groupIdx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="glass-panel rounded-3xl p-6 sm:p-8"
            >
              <div className="mb-6 flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    {group.category}
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">
                    {group.description}
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                    accentStyles[group.accent] || accentStyles.indigo
                  }`}
                >
                  {group.skills.length} tools
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {group.skills.map((skill) => {
                  const Icon = skillIcons[skill.name] || Braces;
                  return (
                    <div
                      key={skill.name}
                      className="glass-panel-interactive group flex items-center gap-3.5 rounded-2xl p-3.5"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-200 transition-colors duration-300 group-hover:border-indigo-400/30 group-hover:bg-indigo-500/15 group-hover:text-white">
                        <Icon className="h-4.5 w-4.5" />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-white">
                          {skill.name}
                        </p>
                        <p className="truncate text-xs text-slate-400">
                          {skill.tag}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
