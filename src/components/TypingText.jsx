import { useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function TypingText({
  words = [],
  typingSpeed = 68,
  deletingSpeed = 38,
  pauseDuration = 1600,
  className = '',
}) {
  const shouldReduceMotion = useReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState(words[0] || '');
  const [isDeleting, setIsDeleting] = useState(false);

  const isStatic = shouldReduceMotion || words.length <= 1;

  useEffect(() => {
    if (isStatic) return;

    const currentWord = words[wordIndex % words.length];

    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          const next = currentWord.slice(0, text.length + 1);
          setText(next);
          if (next === currentWord) {
            setTimeout(() => setIsDeleting(true), pauseDuration);
          }
        } else {
          const next = currentWord.slice(0, Math.max(0, text.length - 1));
          setText(next);
          if (next === '') {
            setIsDeleting(false);
            setWordIndex((prev) => (prev + 1) % words.length);
          }
        }
      },
      isDeleting ? deletingSpeed : typingSpeed
    );

    return () => clearTimeout(timeout);
  }, [
    isStatic,
    text,
    isDeleting,
    wordIndex,
    words,
    typingSpeed,
    deletingSpeed,
    pauseDuration,
  ]);

  const displayedText = isStatic ? words[0] || '' : text;

  return (
    <span className={`inline-flex items-center ${className}`}>
      <span>{displayedText}</span>
      <span
        aria-hidden="true"
        className="ml-1 inline-block h-[1.1em] w-[2px] animate-pulse rounded-full bg-indigo-600"
      />
    </span>
  );
}
