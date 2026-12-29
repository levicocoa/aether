import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface IntroScreenProps {
  onComplete: () => void;
}

export function IntroScreen({ onComplete }: IntroScreenProps) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 400),   // line draws
      setTimeout(() => setPhase(2), 1400),  // wordmark appears
      setTimeout(() => setPhase(3), 2200),  // tagline appears
      setTimeout(() => setPhase(4), 3200),  // fade out
      setTimeout(onComplete, 4000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-0 z-[100] bg-ink-950 flex flex-col items-center justify-center grain"
      >
        {/* Draw line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: phase >= 1 ? 1 : 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-px bg-copper/40 origin-center"
        />

        {/* Wordmark */}
        <AnimatePresence>
          {phase >= 2 && (
            <motion.h1
              initial={{ opacity: 0, filter: 'blur(16px)', y: 20 }}
              animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="serif-display text-6xl md:text-8xl text-ink-50 relative z-10"
              style={{ marginTop: '-80px' }}
            >
              Aether
            </motion.h1>
          )}
        </AnimatePresence>

        {/* Tagline */}
        <AnimatePresence>
          {phase >= 3 && (
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 mt-16 text-ink-500 text-sm tracking-[0.3em] uppercase"
            >
              a quieter kind of intelligence
            </motion.p>
          )}
        </AnimatePresence>

        {/* Exit fade */}
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: phase >= 4 ? 0 : 1 }}
          transition={{ duration: 0.6 }}
          className="absolute inset-0 bg-ink-950 pointer-events-none"
        />
      </motion.div>
    </AnimatePresence>
  );
}
