import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

interface PreloaderProps {
  onComplete: () => void;
}

const KEYS = ['R', 'A', 'V', 'I', 'N', 'D', 'R', 'A'];

export function Preloader({ onComplete }: PreloaderProps) {
  const [phase, setPhase] = useState<'typing' | 'exit'>('typing');
  const [typedCount, setTypedCount] = useState(0);

  useEffect(() => {
    const timers: number[] = [];
    KEYS.forEach((_, idx) => {
      timers.push(
        window.setTimeout(() => {
          setTypedCount(idx + 1);
        }, 280 + idx * 210)
      );
    });
    // Hold the full wordmark briefly (~900ms) so visitors can comfortably read it
    timers.push(
      window.setTimeout(() => {
        setPhase('exit');
      }, 2750)
    );
    timers.push(
      window.setTimeout(() => {
        onComplete();
      }, 3550)
    );
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase !== 'exit' ? null : null}
      <motion.div
        initial={{ y: 0 }}
        animate={phase === 'exit' ? { y: '-100%' } : { y: 0 }}
        transition={{ duration: 0.78, ease: [0.76, 0, 0.24, 1] }}
        className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#F5EFE1] text-[#141210] paper-grain"
      >
        <div className="relative flex flex-col items-center gap-6 z-10">
          {/* Floating decorative keycaps */}
          <motion.div
            initial={{ x: -120, y: -60, rotate: -22, opacity: 0 }}
            animate={{ x: -155, y: -35, rotate: -14, opacity: 1 }}
            transition={{ duration: 0.95, ease: 'easeOut' }}
            className="hidden sm:flex absolute left-0 top-0 w-12 h-12 rounded-full bg-[#141210] border-4 border-[#9a9488] text-[#F5EFE1] font-mono font-bold items-center justify-center shadow-lg"
          >
            A
          </motion.div>
          <motion.div
            initial={{ x: 120, y: 50, rotate: 24, opacity: 0 }}
            animate={{ x: 165, y: 20, rotate: 16, opacity: 1 }}
            transition={{ duration: 0.95, ease: 'easeOut' }}
            className="hidden sm:flex absolute right-0 bottom-0 w-12 h-12 rounded-full bg-[#D92B1E] border-4 border-[#141210] text-[#F5EFE1] font-mono font-bold items-center justify-center shadow-lg"
          >
            ⏎
          </motion.div>

          {/* Wordmark typing in */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            {KEYS.map((letter, idx) => (
              <motion.span
                key={idx}
                initial={{ y: 24, opacity: 0, scale: 0.8 }}
                animate={
                  idx < typedCount
                    ? { y: 0, opacity: 1, scale: 1 }
                    : { y: 24, opacity: 0, scale: 0.8 }
                }
                transition={{ type: 'spring', stiffness: 520, damping: 24 }}
                className="poster-type text-6xl sm:text-8xl inline-block"
              >
                {letter}
              </motion.span>
            ))}
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.6, repeat: Infinity }}
              className="w-2 sm:w-3 h-14 sm:h-20 bg-[#D92B1E] inline-block ml-1"
            />
          </div>

          <div className="w-56 sm:w-72 h-1.5 bg-[#141210]/15 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: `${(typedCount / KEYS.length) * 100}%` }}
              transition={{ duration: 0.24 }}
              className="h-full bg-[#D92B1E]"
            />
          </div>

          <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#141210]/70">
            Setting margin stops • 45 WPM
          </p>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
