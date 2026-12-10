import { motion, useReducedMotion } from 'framer-motion';

export default function AmbientBackground() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#05060b]"
    >
      {/* Top radial ambient wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(99, 102, 241, 0.14), transparent 70%), radial-gradient(ellipse 60% 45% at 85% 20%, rgba(34, 211, 238, 0.06), transparent 65%)',
        }}
      />

      {/* Slow-moving subtle light orbs */}
      <motion.div
        className="absolute -top-36 -left-32 h-[480px] w-[480px] rounded-full bg-indigo-500/[0.08] blur-[120px]"
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: [0, 36, -18, 0],
                y: [0, 24, 42, 0],
              }
        }
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        className="absolute top-[38%] -right-40 h-[440px] w-[440px] rounded-full bg-violet-500/[0.07] blur-[130px]"
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: [0, -30, 15, 0],
                y: [0, -28, 20, 0],
              }
        }
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        className="absolute -bottom-44 left-[25%] h-[420px] w-[420px] rounded-full bg-cyan-400/[0.05] blur-[130px]"
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: [0, 28, -24, 0],
                y: [0, -20, 14, 0],
              }
        }
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Subtle architectural dot/line grid with radial fade */}
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255, 255, 255, 0.14) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          maskImage:
            'radial-gradient(ellipse 75% 65% at 50% 35%, black 20%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 75% 65% at 50% 35%, black 20%, transparent 100%)',
        }}
      />

      {/* Fine film grain */}
      <div className="bg-grain absolute inset-0" />
    </div>
  );
}
