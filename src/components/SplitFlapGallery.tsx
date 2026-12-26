import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GALLERY_MOMENTS } from '../data/institute';
import { typewriterAudio } from '../utils/sound';

const COLS = 5;
const ROWS = 3;

export function SplitFlapGallery() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIdx((prev) => (prev + 1) % GALLERY_MOMENTS.length);
    }, 4500);
    return () => clearInterval(id);
  }, []);

  const moment = GALLERY_MOMENTS[idx];

  return (
    <section className="relative py-20 sm:py-28 bg-[#0E4A66] text-[#F5EFE1] overflow-hidden paper-grain">
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left headline + thumbnails */}
          <div className="lg:col-span-5">
            <span className="font-mono text-xs uppercase tracking-[0.26em] text-[#F2B705]">
              Inside The Hall
            </span>
            <AnimatePresence mode="popLayout">
              <motion.div
                key={moment.id}
                initial={{ y: 14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -12, opacity: 0 }}
                transition={{ duration: 0.26 }}
              >
                <h2 className="poster-type text-6xl sm:text-7xl leading-[0.88] whitespace-pre-line mt-3">
                  {moment.title}
                </h2>
                <p className="text-base mt-4 max-w-sm opacity-90 leading-relaxed">
                  {moment.caption}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Thumbnail strip matching video */}
            <div className="flex items-center gap-3 mt-8">
              {GALLERY_MOMENTS.map((m, i) => (
                <button
                  key={m.id}
                  onClick={() => {
                    typewriterAudio.keyClack(0.95 + i * 0.08);
                    setIdx(i);
                  }}
                  className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                    i === idx
                      ? 'border-[#F2B705] scale-110 brutal-shadow-sm'
                      : 'border-[#F5EFE1]/30 opacity-65 hover:opacity-100'
                  }`}
                >
                  <img src={m.image} alt={m.title} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right split-flap 5x3 grid reveal */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border-4 border-[#141210] brutal-shadow-lg bg-[#141210]">
              <div
                className="w-full h-full grid gap-[2px] bg-[#141210]"
                style={{
                  gridTemplateColumns: `repeat(${COLS}, 1fr)`,
                  gridTemplateRows: `repeat(${ROWS}, 1fr)`,
                }}
              >
                {Array.from({ length: COLS * ROWS }).map((_, cell) => {
                  const col = cell % COLS;
                  const row = Math.floor(cell / COLS);
                  const posX = (col / (COLS - 1)) * 100;
                  const posY = (row / (ROWS - 1)) * 100;
                  const delay = (col + row) * 0.045;
                  return (
                    <div key={cell} className="relative overflow-hidden bg-[#1D1A17]">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={`${moment.id}-${cell}`}
                          initial={{ rotateX: -90, opacity: 0.25 }}
                          animate={{ rotateX: 0, opacity: 1 }}
                          exit={{ rotateX: 90, opacity: 0.2 }}
                          transition={{
                            duration: 0.36,
                            delay,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="w-full h-full"
                          style={{
                            backgroundImage: `url(${moment.image})`,
                            backgroundSize: `${COLS * 100}% ${ROWS * 100}%`,
                            backgroundPosition: `${posX}% ${posY}%`,
                          }}
                        />
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
