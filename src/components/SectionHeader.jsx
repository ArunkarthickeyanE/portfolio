import { motion } from 'framer-motion';
import { MiniBoyAvatar } from './LittleBoyMascot';

export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  mood = 'wave',
  mascotNote,
}) {
  const alignClasses =
    align === 'center'
      ? 'mx-auto items-center text-center'
      : align === 'right'
        ? 'ml-auto items-end text-right'
        : 'items-start text-left';

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-12 flex max-w-2xl flex-col gap-3 sm:mb-14 ${alignClasses}`}
    >
      <div className="flex flex-wrap items-center gap-3">
        <MiniBoyAvatar mood={mood} size={42} />
        <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50/90 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-indigo-700">
          <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
          <span>{eyebrow}</span>
        </span>
        {mascotNote && (
          <span className="rounded-full border border-slate-200 bg-white px-3 py-1 font-mono text-[11px] text-slate-600 shadow-2xs">
            {mascotNote}
          </span>
        )}
      </div>

      <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.5rem] lg:leading-[1.15]">
        {title}
      </h2>
      {description && (
        <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  );
}
