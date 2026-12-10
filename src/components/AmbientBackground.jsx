import { motion, useReducedMotion } from 'framer-motion';

function IsometricVoxel({ type, size }) {
  // Real 3-face isometric Minecraft cubes (top, left, right) with crisp pixel shading
  const palettes = {
    grass: {
      top: '#4ADE80',
      topAccent: '#86EFAC',
      left: '#92400E',
      leftTop: '#22C55E',
      right: '#78350F',
      rightTop: '#16A34A',
    },
    diamond: {
      top: '#E2E8F0',
      topAccent: '#22D3EE',
      left: '#CBD5E1',
      right: '#94A3B8',
      ore: '#06B6D4',
    },
    emerald: {
      top: '#E2E8F0',
      topAccent: '#34D399',
      left: '#CBD5E1',
      right: '#94A3B8',
      ore: '#10B981',
    },
    gold: {
      top: '#E2E8F0',
      topAccent: '#FACC15',
      left: '#CBD5E1',
      right: '#94A3B8',
      ore: '#EAB308',
    },
    redstone: {
      top: '#E2E8F0',
      topAccent: '#FB7185',
      left: '#CBD5E1',
      right: '#94A3B8',
      ore: '#E11D48',
    },
    oak: {
      top: '#EAB308',
      topAccent: '#FDE047',
      left: '#B45309',
      right: '#92400E',
    },
    brick: {
      top: '#EA580C',
      topAccent: '#FDBA74',
      left: '#C2410C',
      right: '#9A3412',
    },
    stone: {
      top: '#F1F5F9',
      topAccent: '#FFFFFF',
      left: '#CBD5E1',
      right: '#94A3B8',
    },
  };

  const p = palettes[type] || palettes.stone;
  const isOre = type === 'diamond' || type === 'emerald' || type === 'gold' || type === 'redstone';

  return (
    <svg
      viewBox="0 0 32 36"
      width={size}
      height={size * 1.12}
      shapeRendering="crispEdges"
      className="drop-shadow-[0_8px_14px_rgba(15,23,42,0.08)]"
    >
      {/* Top face */}
      <polygon points="16,2 30,9 16,16 2,9" fill={p.top} />
      <polygon points="16,4 24,8 16,12 8,8" fill={p.topAccent} opacity="0.55" />

      {/* Left face */}
      <polygon points="2,9 16,16 16,33 2,26" fill={p.left} />
      {type === 'grass' && <polygon points="2,9 16,16 16,21 2,14" fill={p.leftTop} />}
      {isOre && (
        <>
          <rect x="6" y="16" width="3" height="3" fill={p.ore} />
          <rect x="10" y="21" width="3" height="3" fill={p.topAccent} />
        </>
      )}
      {type === 'brick' && (
        <>
          <line x1="2" y1="15" x2="16" y2="22" stroke="#F8FAFC" strokeWidth="1" opacity="0.55" />
          <line x1="2" y1="21" x2="16" y2="28" stroke="#F8FAFC" strokeWidth="1" opacity="0.55" />
        </>
      )}

      {/* Right face */}
      <polygon points="16,16 30,9 30,26 16,33" fill={p.right} />
      {type === 'grass' && <polygon points="16,16 30,9 30,14 16,21" fill={p.rightTop} />}
      {isOre && (
        <>
          <rect x="21" y="16" width="3" height="3" fill={p.topAccent} />
          <rect x="19" y="22" width="3" height="2" fill={p.ore} />
        </>
      )}
      {type === 'brick' && (
        <>
          <line x1="16" y1="22" x2="30" y2="15" stroke="#F8FAFC" strokeWidth="1" opacity="0.45" />
          <line x1="16" y1="28" x2="30" y2="21" stroke="#F8FAFC" strokeWidth="1" opacity="0.45" />
        </>
      )}
    </svg>
  );
}

const FLOATING_VOXELS = [
  { type: 'grass', size: 40, top: '12%', left: '5%', delay: 0, duration: 9 },
  { type: 'diamond', size: 34, top: '20%', right: '6%', delay: 1.2, duration: 11 },
  { type: 'emerald', size: 28, top: '34%', left: '9%', delay: 0.4, duration: 10 },
  { type: 'gold', size: 32, top: '42%', right: '8%', delay: 1.6, duration: 12 },
  { type: 'stone', size: 44, top: '53%', left: '4%', delay: 0.8, duration: 13 },
  { type: 'brick', size: 30, top: '61%', right: '4%', delay: 2.1, duration: 9.5 },
  { type: 'oak', size: 36, top: '72%', left: '7%', delay: 1.4, duration: 10.5 },
  { type: 'redstone', size: 28, top: '79%', right: '9%', delay: 0.3, duration: 11.5 },
  { type: 'diamond', size: 26, top: '89%', left: '14%', delay: 2.4, duration: 12 },
];

export default function AmbientBackground() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#f8f9fc]"
    >
      {/* 60% pale-white canvas with soft pastel wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 45% at 50% -5%, rgba(99, 102, 241, 0.08), transparent 70%), radial-gradient(ellipse 55% 40% at 85% 15%, rgba(34, 211, 238, 0.07), transparent 65%)',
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

      {/* Crisp minimal Minecraft-inspired pixel-block architectural grid */}
      <div
        className="absolute inset-0 opacity-55"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(148, 163, 184, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.14) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          maskImage:
            'radial-gradient(ellipse 80% 70% at 50% 35%, black 25%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 70% at 50% 35%, black 25%, transparent 100%)',
        }}
      />

      {/* Isometric 3D Minecraft Cubes floating gently in the margins */}
      {FLOATING_VOXELS.map((block, idx) => (
        <motion.div
          key={idx}
          style={{
            top: block.top,
            left: block.left,
            right: block.right,
          }}
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  y: [0, -14, 0],
                  rotate: [0, 4, -3, 0],
                }
          }
          transition={{
            duration: block.duration,
            delay: block.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute hidden opacity-65 md:block"
        >
          <IsometricVoxel type={block.type} size={block.size} />
        </motion.div>
      ))}
    </div>
  );
}
