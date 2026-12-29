import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface IntroScreenProps {
  onComplete: () => void;
}

export function IntroScreen({ onComplete }: IntroScreenProps) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 300),   // lines appear
      setTimeout(() => setPhase(2), 1200),  // lines rotate/assemble
      setTimeout(() => setPhase(3), 2200),  // collapse to center
      setTimeout(() => setPhase(4), 2800),  // wordmark appears
      setTimeout(() => setPhase(5), 3800),  // tagline
      setTimeout(() => setPhase(6), 4800),  // fade out
      setTimeout(onComplete, 5600),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        exit={{ opacity: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-0 z-[100] bg-ink-950 flex items-center justify-center overflow-hidden"
      >
        {/* Geometric lines SVG */}
        <motion.svg
          width="400"
          height="400"
          viewBox="-200 -200 400 400"
          className="absolute"
          initial={{ opacity: 0 }}
          animate={{ opacity: phase >= 1 && phase < 4 ? 1 : 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Horizontal line */}
          <motion.line
            x1="-150" y1="0" x2="150" y2="0"
            stroke="#c2410c"
            strokeWidth="2"
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{
              opacity: phase >= 1 ? 1 : 0,
              scaleX: phase >= 1 ? 1 : 0,
              rotate: phase >= 2 ? 60 : 0,
            }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ originX: '0px', originY: '0px' }}
          />
          {/* Vertical line */}
          <motion.line
            x1="0" y1="-150" x2="0" y2="150"
            stroke="#ea580c"
            strokeWidth="2"
            initial={{ opacity: 0, scaleY: 0 }}
            animate={{
              opacity: phase >= 1 ? 1 : 0,
              scaleY: phase >= 1 ? 1 : 0,
              rotate: phase >= 2 ? -30 : 0,
            }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            style={{ originX: '0px', originY: '0px' }}
          />
          {/* Diagonal lines */}
          <motion.line
            x1="-106" y1="-106" x2="106" y2="106"
            stroke="#9a3412"
            strokeWidth="1.5"
            initial={{ opacity: 0 }}
            animate={{
              opacity: phase >= 1 ? 0.6 : 0,
              rotate: phase >= 2 ? 90 : 0,
            }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={{ originX: '0px', originY: '0px' }}
          />
          <motion.line
            x1="-106" y1="106" x2="106" y2="-106"
            stroke="#9a3412"
            strokeWidth="1.5"
            initial={{ opacity: 0 }}
            animate={{
              opacity: phase >= 1 ? 0.6 : 0,
              rotate: phase >= 2 ? -90 : 0,
            }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{ originX: '0px', originY: '0px' }}
          />
          {/* Outer circle */}
          <motion.circle
            cx="0" cy="0" r="120"
            fill="none"
            stroke="#c2410c"
            strokeWidth="1"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{
              opacity: phase >= 2 ? (phase >= 3 ? 0 : 0.4) : 0,
              scale: phase >= 3 ? 0 : phase >= 2 ? 1 : 0.5,
            }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            style={{ originX: '0px', originY: '0px' }}
          />
          {/* Inner circle */}
          <motion.circle
            cx="0" cy="0" r="60"
            fill="none"
            stroke="#ea580c"
            strokeWidth="1"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{
              opacity: phase >= 2 ? (phase >= 3 ? 0 : 0.6) : 0,
              scale: phase >= 3 ? 0 : phase >= 2 ? 1 : 0.5,
            }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={{ originX: '0px', originY: '0px' }}
          />
          {/* Center dot */}
          <motion.circle
            cx="0" cy="0" r="4"
            fill="#ea580c"
            initial={{ scale: 0, opacity: 0 }}
            animate={{
              scale: phase >= 2 ? 1 : 0,
              opacity: phase >= 2 ? 1 : 0,
            }}
            transition={{ duration: 0.4, delay: 0.5 }}
          />
        </motion.svg>

        {/* Ambient glow */}
        <motion.div
          initial={{ opacity: 0, scale: 0.3 }}
          animate={{
            opacity: phase >= 2 && phase < 4 ? 0.3 : phase >= 4 ? 0.15 : 0,
            scale: phase >= 2 ? 1 : 0.3,
          }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="absolute w-[500px] h-[500px] bg-copper/15 rounded-full blur-[120px]"
        />

        {/* Wordmark */}
        <AnimatePresence>
          {phase >= 4 && (
            <motion.h1
              initial={{ opacity: 0, scale: 0.5, filter: 'blur(20px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="serif-display text-6xl md:text-8xl lg:text-9xl text-ink-50 relative z-10"
            >
              Aether
            </motion.h1>
          )}
        </AnimatePresence>

        {/* Tagline */}
        <AnimatePresence>
          {phase >= 5 && (
            <motion.p
              initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="absolute bottom-1/3 text-ink-500 text-xs md:text-sm tracking-[0.4em] uppercase"
            >
              a quieter kind of intelligence
            </motion.p>
          )}
        </AnimatePresence>

        {/* Exit fade */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: phase >= 6 ? 1 : 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 bg-ink-950 pointer-events-none"
        />
      </motion.div>
    </AnimatePresence>
  );
}
