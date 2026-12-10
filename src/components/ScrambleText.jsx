import { useInView, useReducedMotion } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_/<>{}[]';

export default function ScrambleText({
  text,
  className = '',
  triggerOnHover = true,
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const shouldReduceMotion = useReducedMotion();
  const [displayText, setDisplayText] = useState(text);
  const frameRef = useRef(null);

  const startScramble = useCallback(() => {
    if (shouldReduceMotion) return;

    if (frameRef.current) {
      cancelAnimationFrame(frameRef.current);
    }

    let iteration = 0;
    const totalLength = text.length;
    const step = Math.max(0.35, totalLength / 24);

    const animate = () => {
      const next = text
        .split('')
        .map((char, idx) => {
          if (char === ' ') return ' ';
          if (idx < iteration) return text[idx];
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        })
        .join('');

      setDisplayText(next);
      iteration += step;

      if (iteration <= totalLength) {
        frameRef.current = requestAnimationFrame(animate);
      } else {
        setDisplayText(text);
      }
    };

    frameRef.current = requestAnimationFrame(animate);
  }, [text, shouldReduceMotion]);

  useEffect(() => {
    if (!isInView || shouldReduceMotion) return;
    const id = requestAnimationFrame(() => startScramble());
    return () => {
      cancelAnimationFrame(id);
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [isInView, shouldReduceMotion, startScramble]);

  return (
    <span
      ref={ref}
      onMouseEnter={triggerOnHover ? startScramble : undefined}
      className={className}
    >
      {shouldReduceMotion ? text : displayText}
    </span>
  );
}
