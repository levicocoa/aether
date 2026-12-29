import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface IntroScreenProps {
  onComplete: () => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetX: number;
  targetY: number;
  size: number;
  opacity: number;
  hue: number;
}

export function IntroScreen({ onComplete }: IntroScreenProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState(0);
  const particlesRef = useRef<Particle[]>([]);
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
    const orbRadius = 80;
    const particleCount = 120;

    // Initialize particles scattered around
    particlesRef.current = Array.from({ length: particleCount }, () => {
      const angle = Math.random() * Math.PI * 2;
      const dist = 200 + Math.random() * 400;
      const targetAngle = (Math.random() * Math.PI * 2);
      const targetDist = Math.random() * orbRadius;
      return {
        x: centerX + Math.cos(angle) * dist,
        y: centerY + Math.sin(angle) * dist,
        vx: 0,
        vy: 0,
        targetX: centerX + Math.cos(targetAngle) * targetDist,
        targetY: centerY + Math.sin(targetAngle) * targetDist,
        size: 1 + Math.random() * 2,
        opacity: 0.3 + Math.random() * 0.7,
        hue: 20 + Math.random() * 15, // copper/orange range
      };
    });

    let frame = 0;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      frame++;

      const convergence = Math.min(frame / 120, 1); // converge over 2 seconds
      const easeConvergence = 1 - Math.pow(1 - convergence, 3);

      particlesRef.current.forEach(p => {
        // Ease toward target
        const targetProgress = easeConvergence;
        const currentTargetX = p.x + (p.targetX - p.x) * 0.02 * targetProgress;
        const currentTargetY = p.y + (p.targetY - p.y) * 0.02 * targetProgress;

        p.x += (currentTargetX - p.x) * 0.05;
        p.y += (currentTargetY - p.y) * 0.05;

        // Add slight floating motion
        p.x += Math.sin(frame * 0.02 + p.hue) * 0.3;
        p.y += Math.cos(frame * 0.02 + p.hue) * 0.3;

        // Draw particle
        const alpha = p.opacity * (0.5 + 0.5 * Math.sin(frame * 0.05 + p.hue));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 80%, 60%, ${alpha})`;
        ctx.fill();

        // Glow
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 80%, 50%, ${alpha * 0.1})`;
        ctx.fill();
      });

      // Orbital rings
      if (convergence > 0.5) {
        const ringAlpha = (convergence - 0.5) * 2 * 0.3;
        ctx.beginPath();
        ctx.arc(centerX, centerY, orbRadius + 20, 0, Math.PI * 2);
        ctx.strokeStyle = `hsla(20, 80%, 50%, ${ringAlpha})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(centerX, centerY, orbRadius + 40, 0, Math.PI * 2);
        ctx.strokeStyle = `hsla(20, 80%, 50%, ${ringAlpha * 0.5})`;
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
      setTimeout(() => setPhase(1), 2000),   // particles converged, show text
      setTimeout(() => setPhase(2), 3200),   // tagline
      setTimeout(() => setPhase(3), 4200),   // fade out
      setTimeout(onComplete, 5000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        exit={{ opacity: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-0 z-[100] bg-ink-950 overflow-hidden"
      >
        <canvas ref={canvasRef} className="absolute inset-0" />

        {/* Ambient glow behind orb */}
        <motion.div
          initial={{ opacity: 0, scale: 0.3 }}
          animate={{ opacity: phase >= 1 ? 0.2 : 0, scale: phase >= 1 ? 1 : 0.3 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-copper/20 rounded-full blur-[120px]"
        />

        {/* Wordmark */}
        <AnimatePresence>
          {phase >= 1 && (
            <motion.h1
              initial={{ opacity: 0, y: 30, filter: 'blur(12px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 serif-display text-6xl md:text-8xl text-ink-50 z-10"
              style={{ marginTop: '-60px' }}
            >
              Aether
            </motion.h1>
          )}
        </AnimatePresence>

        {/* Tagline */}
        <AnimatePresence>
          {phase >= 2 && (
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 mt-24 text-ink-500 text-xs md:text-sm tracking-[0.4em] uppercase z-10"
            >
              a quieter kind of intelligence
            </motion.p>
          )}
        </AnimatePresence>

        {/* Exit fade */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: phase >= 3 ? 1 : 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 bg-ink-950 pointer-events-none"
        />
      </motion.div>
    </AnimatePresence>
  );
}
