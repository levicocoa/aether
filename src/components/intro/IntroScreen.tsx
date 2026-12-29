import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface IntroScreenProps {
  onComplete: () => void;
}

interface AsciiParticle {
  x: number;
  y: number;
  char: string;
  targetAngle: number;
  targetRadius: number;
  speed: number;
  opacity: number;
}

const ASCII_CHARS = ['*', '+', '/', '\\', '|', '-', '.', 'o', 'O', '0', '·', '•', '×', '+=', '::'];

export function IntroScreen({ onComplete }: IntroScreenProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState(0);
  const [progress, setProgress] = useState(0);
  const particlesRef = useRef<AsciiParticle[]>([]);
  const animationRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const ringRadius = 100;
    const particleCount = 80;

    particlesRef.current = Array.from({ length: particleCount }, (_, i) => {
      const angle = Math.random() * Math.PI * 2;
      const dist = 300 + Math.random() * 500;
      return {
        x: centerX + Math.cos(angle) * dist,
        y: centerY + Math.sin(angle) * dist,
        char: ASCII_CHARS[Math.floor(Math.random() * ASCII_CHARS.length)],
        targetAngle: (i / particleCount) * Math.PI * 2,
        targetRadius: ringRadius + (Math.random() - 0.5) * 20,
        speed: 0.01 + Math.random() * 0.02,
        opacity: 0.4 + Math.random() * 0.6,
      };
    });

    let frame = 0;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      frame++;

      const convergence = Math.min(frame / 150, 1);
      const ease = 1 - Math.pow(1 - convergence, 3);

      ctx.font = '14px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      particlesRef.current.forEach((p, i) => {
        const targetX = centerX + Math.cos(p.targetAngle + frame * 0.005) * p.targetRadius;
        const targetY = centerY + Math.sin(p.targetAngle + frame * 0.005) * p.targetRadius;

        p.x += (targetX - p.x) * p.speed * ease;
        p.y += (targetY - p.y) * p.speed * ease;

        const alpha = p.opacity * (0.6 + 0.4 * Math.sin(frame * 0.05 + i));
        ctx.fillStyle = `rgba(255, 176, 0, ${alpha})`;
        ctx.fillText(p.char, p.x, p.y);
      });

      // Draw the ring
      if (convergence > 0.7) {
        const ringAlpha = (convergence - 0.7) / 0.3 * 0.3;
        ctx.beginPath();
        ctx.arc(centerX, centerY, ringRadius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 176, 0, ${ringAlpha})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      animationRef.current = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationRef.current);
    };
  }, []);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 2500),  // circle formed
      setTimeout(() => setPhase(2), 3000),  // loading starts
      setTimeout(() => setPhase(3), 5000),  // loading done
      setTimeout(onComplete, 5800),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  useEffect(() => {
    if (phase >= 2 && phase < 3) {
      const interval = setInterval(() => {
        setProgress(p => {
          if (p >= 100) {
            clearInterval(interval);
            return 100;
          }
          return p + 2;
        });
      }, 40);
      return () => clearInterval(interval);
    }
  }, [phase]);

  return (
    <AnimatePresence>
      <motion.div
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-0 z-[100] bg-black overflow-hidden"
      >
        <canvas ref={canvasRef} className="absolute inset-0" />

        {/* Loading section */}
        <AnimatePresence>
          {phase >= 2 && phase < 3 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center"
            >
              <div className="font-mono text-amber-500 text-sm tracking-widest mb-6">
                initializing aether...
              </div>
              <div className="w-64 h-px bg-neutral-800 relative overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.1 }}
                  className="h-full bg-amber-500"
                />
              </div>
              <div className="font-mono text-amber-500/50 text-xs mt-3">
                {progress}%
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Done text */}
        <AnimatePresence>
          {phase >= 3 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <div className="font-mono text-amber-500 text-sm tracking-widest">
                ready.
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Exit fade */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: phase >= 3 ? 1 : 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 bg-black pointer-events-none"
        />
      </motion.div>
    </AnimatePresence>
  );
}
