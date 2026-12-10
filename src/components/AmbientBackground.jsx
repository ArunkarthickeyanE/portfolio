import { motion, useReducedMotion } from 'framer-motion';

export default function AmbientBackground() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#f8f9fc]"
    >
      {/* 60% pale-white canvas with very soft pastel top wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 45% at 50% -5%, rgba(99, 102, 241, 0.08), transparent 70%), radial-gradient(ellipse 55% 40% at 85% 15%, rgba(56, 189, 248, 0.07), transparent 65%)',
        }}
      />

      {/* Subtle slow-drifting pastel orbs */}
      <motion.div
        className="absolute -top-36 left-[15%] h-[420px] w-[420px] rounded-full bg-indigo-200/35 blur-[110px]"
        animate={
          shouldReduceMotion
            ? undefined
            : { x: [0, 30, -15, 0], y: [0, 20, 32, 0] }
        }
        transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        className="absolute top-[42%] right-[10%] h-[380px] w-[380px] rounded-full bg-sky-200/35 blur-[115px]"
        animate={
          shouldReduceMotion
            ? undefined
            : { x: [0, -25, 18, 0], y: [0, -22, 16, 0] }
        }
        transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Crisp minimal developer dot grid */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'radial-gradient(rgba(148, 163, 184, 0.28) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage:
            'radial-gradient(ellipse 80% 70% at 50% 35%, black 25%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 70% at 50% 35%, black 25%, transparent 100%)',
        }}
      />
    </div>
  );
}
