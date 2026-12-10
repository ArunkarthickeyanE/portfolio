import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';

const SECTION_MESSAGES = {
  home: { mood: 'wave', bubble: 'Hi! Welcome to my space!' },
  about: { mood: 'smile', bubble: '3rd-year CSE student & builder!' },
  skills: { mood: 'focused', bubble: 'MERN, Java, MySQL & UI/UX' },
  services: { mood: 'excited', bubble: 'Clean code + playful design' },
  projects: { mood: 'wink', bubble: 'Click screenshots to explore!' },
  experience: { mood: 'focused', bubble: 'SmartBridge MERN Internship!' },
  education: { mood: 'joy', bubble: '2nd Prize @ Hackathons!' },
  contact: { mood: 'smile', bubble: 'Say hello — let’s collaborate!' },
};

function getHandMotion(mood, side, shouldReduceMotion) {
  if (shouldReduceMotion) return undefined;

  if (mood === 'wave') {
    return side === 'left'
      ? { rotate: [-22, 26, -22], y: [0, -4, 0] }
      : { rotate: [0, 8, 0] };
  }
  if (mood === 'focused') {
    return side === 'left'
      ? { y: [0, -4, 0, -2, 0], rotate: [-8, 6, -8] }
      : { y: [-2, 0, -4, 0, -2], rotate: [8, -6, 8] };
  }
  if (mood === 'wink') {
    return side === 'left'
      ? { x: [0, -5, 0], rotate: [-16, 6, -16] }
      : { rotate: [0, 10, 0] };
  }
  if (mood === 'joy' || mood === 'excited') {
    return side === 'left'
      ? { y: [0, -7, 0], rotate: [-24, 10, -24] }
      : { y: [0, -7, 0], rotate: [24, -10, 24] };
  }
  return side === 'left'
    ? { rotate: [-12, 14, -12], y: [0, -3, 0] }
    : { rotate: [12, -14, 12], y: [0, -3, 0] };
}

function getBodyExpression(mood, shouldReduceMotion) {
  if (shouldReduceMotion) return undefined;

  if (mood === 'joy' || mood === 'excited') {
    return {
      y: [0, -6, 0, -3, 0],
      scale: [1, 1.07, 0.97, 1.04, 1],
      rotate: [-3, 3, -2, 0],
    };
  }
  if (mood === 'focused') {
    return {
      y: [0, -1.5, 0],
      rotate: [-2, 2, -2],
      scale: [1, 1.02, 1],
    };
  }
  if (mood === 'wink') {
    return {
      y: [0, -3, 0],
      rotate: [0, -5, 4, 0],
      scale: [1, 1.04, 1],
    };
  }
  return {
    y: [0, -3, 0],
    rotate: [-3, 3, -3],
  };
}

export function MiniBoyAvatar({ mood = 'wave', size = 48, className = '' }) {
  const shouldReduceMotion = useReducedMotion();
  const isFocused = mood === 'focused';

  return (
    <div
      style={{ width: size, height: size }}
      className={`relative shrink-0 ${className}`}
    >
      {/* Left moving 3D hand */}
      <motion.svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        animate={getHandMotion(mood, 'left', shouldReduceMotion)}
        transition={{
          duration: isFocused ? 0.55 : 1.3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{ originX: '18px', originY: '18px' }}
        className="pointer-events-none absolute -bottom-0.5 -left-2.5 z-10 h-[40%] w-[40%] drop-shadow-xs"
      >
        <defs>
          <radialGradient id="hand3dL" cx="35%" cy="35%" r="70%">
            <stop offset="0%" stopColor="#F8C79B" />
            <stop offset="100%" stopColor="#C98755" />
          </radialGradient>
        </defs>
        <circle cx="12" cy="12" r="6.5" fill="url(#hand3dL)" stroke="#FFF" strokeWidth="1.2" />
        <circle cx="8" cy="7.5" r="2.2" fill="url(#hand3dL)" />
        <circle cx="12" cy="6.2" r="2.2" fill="url(#hand3dL)" />
        <circle cx="16" cy="7.8" r="2.1" fill="url(#hand3dL)" />
      </motion.svg>

      {/* Right moving 3D hand */}
      <motion.svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        animate={getHandMotion(mood, 'right', shouldReduceMotion)}
        transition={{
          duration: isFocused ? 0.55 : 1.3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{ originX: '6px', originY: '18px' }}
        className="pointer-events-none absolute -right-2.5 -bottom-0.5 z-10 h-[40%] w-[40%] drop-shadow-xs"
      >
        <defs>
          <radialGradient id="hand3dR" cx="35%" cy="35%" r="70%">
            <stop offset="0%" stopColor="#F8C79B" />
            <stop offset="100%" stopColor="#C98755" />
          </radialGradient>
        </defs>
        <circle cx="12" cy="12" r="6.5" fill="url(#hand3dR)" stroke="#FFF" strokeWidth="1.2" />
        <circle cx="8" cy="7.8" r="2.1" fill="url(#hand3dR)" />
        <circle cx="12" cy="6.2" r="2.2" fill="url(#hand3dR)" />
        <circle cx="16" cy="7.5" r="2.2" fill="url(#hand3dR)" />
      </motion.svg>

      {/* Subtle floating voxel cube when building/showcasing */}
      {(mood === 'focused' || mood === 'excited' || mood === 'wink') && (
        <motion.div
          aria-hidden="true"
          animate={
            shouldReduceMotion
              ? undefined
              : { y: [0, -5, 0], rotate: [0, 8, -6, 0] }
          }
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-1.5 -right-1.5 z-20 h-3.5 w-3.5 rounded-[4px] border border-indigo-300 bg-gradient-to-br from-indigo-400 to-sky-400 shadow-xs"
        />
      )}

      {/* 3D Cartoon Image Avatar */}
      <motion.div
        key={mood}
        className="h-full w-full"
        animate={getBodyExpression(mood, shouldReduceMotion)}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <img
          src="/mascot-3d.jpg"
          alt="Mini 3D Arun developer mascot"
          className="h-full w-full rounded-full border border-indigo-200 bg-white object-cover object-top shadow-xs"
        />
      </motion.div>
    </div>
  );
}

export default function FloatingMascot() {
  const [activeSection, setActiveSection] = useState('home');
  const [showBubble, setShowBubble] = useState(true);
  const [hopCount, setHopCount] = useState(0);

  useEffect(() => {
    const ids = Object.keys(SECTION_MESSAGES);
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.3] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const current = SECTION_MESSAGES[activeSection] || SECTION_MESSAGES.home;

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2 sm:right-6 sm:bottom-6">
      <AnimatePresence mode="wait">
        {showBubble && (
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 8, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.92 }}
            transition={{ duration: 0.25 }}
            className="max-w-[220px] rounded-2xl rounded-br-sm border border-indigo-200 bg-white/95 px-3.5 py-2 text-xs font-medium text-slate-700 shadow-lg backdrop-blur-md"
          >
            {current.bubble}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => {
          setShowBubble((prev) => !prev);
          setHopCount((c) => c + 1);
        }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        animate={{ y: hopCount % 2 === 1 ? [0, -8, 0] : 0 }}
        aria-label="Toggle 3D developer mascot message"
        title="Click to toggle mini Arun's message!"
        className="rounded-full border border-indigo-200 bg-white p-1.5 shadow-[0_10px_28px_-8px_rgba(79,70,229,0.28)] focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
      >
        <MiniBoyAvatar mood={current.mood} size={58} />
      </motion.button>
    </div>
  );
}
