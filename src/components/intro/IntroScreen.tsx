import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface IntroScreenProps {
  onComplete: () => void;
}

const LETTERS = 'AETHER'.split('');

export function IntroScreen({ onComplete }: IntroScreenProps) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 200),
      setTimeout(() => setPhase(2), 1800),
      setTimeout(() => setPhase(3), 2800),
      setTimeout(() => setPhase(4), 3800),
      setTimeout(onComplete, 4600),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-0 z-[100] bg-ink-950 flex flex-col items-center justify-center overflow-hidden"
      >
        {/* Ambient glow */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: phase >= 1 ? 0.15 : 0, scale: phase >= 1 ? 1 : 0.5 }}
          transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
          className="absolute w-[600px] h-[600px] bg-copper/10 rounded-full blur-[150px]"
        />

        {/* Letters */}
        <div className="flex gap-2 md:gap-4 relative z-10">
          {LETTERS.map((letter, i) => (
            <motion.span
              key={i}
              initial={{ y: '100%', opacity: 0 }}
              animate={{
                y: phase >= 1 ? '0%' : '100%',
                opacity: phase >= 1 ? 1 : 0,
              }}
              transition={{
                duration: 0.8,
                delay: i * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="serif-display text-6xl md:text-8xl lg:text-9xl text-ink-50 inline-block overflow-hidden"
              style={{ lineHeight: 1 }}
            >
              {letter}
            </motion.span>
          ))}
        </div>

        {/* Divider line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: phase >= 2 ? 1 : 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="w-48 h-px bg-copper/50 mt-8 origin-center"
        />

        {/* Tagline */}
        <AnimatePresence>
          {phase >= 3 && (
            <motion.p
              initial={{ opacity: 0, y: 16, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="text-ink-500 text-xs md:text-sm tracking-[0.4em] uppercase mt-6"
            >
              a quieter kind of intelligence
            </motion.p>
          )}
        </AnimatePresence>

        {/* Exit overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: phase >= 4 ? 1 : 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 bg-ink-950 pointer-events-none"
        />
      </motion.div>
    </AnimatePresence>
  );
}
