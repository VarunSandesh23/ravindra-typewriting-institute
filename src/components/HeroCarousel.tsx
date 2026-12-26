import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import { HERO_SLIDES } from '../data/institute';
import { typewriterAudio } from '../utils/sound';

interface HeroCarouselProps {
  onAction: (id: string) => void;
}

const SLIDE_IMAGES: Record<string, { src: string; alt: string; className: string }> = {
  typewriter: {
    src: '/images/typewriter.png',
    alt: 'Imperial vintage mechanical typewriter',
    className: 'w-[280px] sm:w-[400px] lg:w-[500px] xl:w-[540px] max-h-[54vh] object-contain cutout-shadow',
  },
  ribbon: {
    src: '/images/ribbon.png',
    alt: 'Red and black typewriter ink ribbon spools with brass S keycap',
    className: 'w-[280px] sm:w-[410px] lg:w-[520px] max-h-[50vh] object-contain cutout-shadow',
  },
  stopwatch: {
    src: '/images/stopwatch.png',
    alt: 'Chrome mechanical analog typing test stopwatch',
    className: 'w-[230px] sm:w-[320px] lg:w-[380px] max-h-[52vh] object-contain cutout-shadow',
  },
  stamp: {
    src: '/images/stamp.png',
    alt: 'Vintage wooden rubber certification stamp',
    className: 'w-[220px] sm:w-[300px] lg:w-[355px] max-h-[52vh] object-contain cutout-shadow',
  },
};

export function HeroCarousel({ onAction }: HeroCarouselProps) {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);

  const goTo = useCallback(
    (next: number, direction?: number) => {
      const wrapped = (next + HERO_SLIDES.length) % HERO_SLIDES.length;
      setDir(direction ?? (wrapped > index ? 1 : -1));
      setIndex(wrapped);
    },
    [index]
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setDir(1);
      setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5200);
    return () => clearInterval(id);
  }, []);

  const slide = HERO_SLIDES[index];
  const img = SLIDE_IMAGES[slide.imageType];

  return (
    <section
      id="top"
      className="relative min-h-[100svh] w-full overflow-hidden flex flex-col justify-between transition-colors duration-700 paper-grain"
      style={{ backgroundColor: slide.bg, color: slide.textColor }}
    >
      {/* Subtle diagonal stripe texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(-45deg, #141210 0px, #141210 2px, transparent 2px, transparent 18px)',
        }}
      />

      {/* Giant background display word */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden z-[2] pt-6">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.h1
            key={slide.id}
            custom={dir}
            initial={{ x: dir > 0 ? 180 : -180, opacity: 0, scale: 0.94 }}
            animate={{ x: 0, opacity: 1, scale: 1 }}
            exit={{ x: dir > 0 ? -180 : 180, opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="poster-type select-none text-center whitespace-nowrap"
            style={{
              fontSize:
                slide.word.length > 6
                  ? 'clamp(4.4rem, 17vw, 17rem)'
                  : 'clamp(7.2rem, 25vw, 24rem)',
              color: slide.textColor,
              opacity: 0.94,
            }}
          >
            {slide.word}
          </motion.h1>
        </AnimatePresence>
      </div>

      {/* Top spacer for floating navbar */}
      <div className="h-20 relative z-10 flex items-center justify-center pt-10 px-4">
        <motion.div
          key={`tag-${slide.id}`}
          initial={{ y: -12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border-2 border-[#141210] font-mono text-xs font-bold uppercase tracking-widest brutal-shadow-sm"
          style={{ backgroundColor: slide.accentBg, color: slide.accentText }}
        >
          <span className="w-2 h-2 rounded-full bg-[#141210] animate-pulse" />
          {slide.tag}
        </motion.div>
      </div>

      {/* Center floating cutout object overlapping giant typography */}
      <div className="relative z-[5] flex-1 flex items-center justify-center px-4">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={`img-${slide.id}`}
            custom={dir}
            initial={{ x: dir > 0 ? 280 : -280, y: 24, rotate: dir > 0 ? 8 : -8, opacity: 0, scale: 0.86 }}
            animate={{ x: 0, y: 0, rotate: 0, opacity: 1, scale: 1 }}
            exit={{ x: dir > 0 ? -260 : 260, y: -18, rotate: dir > 0 ? -8 : 8, opacity: 0, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 210, damping: 24 }}
            className="relative flex items-center justify-center"
          >
            <img
              src={img.src}
              alt={img.alt}
              className={`${img.className} animate-float-slow select-none pointer-events-none`}
              draggable={false}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom info bar matching the video's weight/price/order footer */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 pb-7 pt-2">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-end">
          {/* Left big metric + copy */}
          <div className="md:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={`left-${slide.id}`}
                initial={{ y: 18, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -14, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="poster-type text-4xl sm:text-5xl leading-none">{slide.statValue}</div>
                <p className="font-mono text-xs uppercase tracking-widest opacity-80 mt-1">
                  {slide.statLabel}
                </p>
                <p className="text-sm sm:text-base font-medium leading-snug max-w-md mt-2 opacity-95">
                  {slide.subtitle}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Center slide controls */}
          <div className="md:col-span-3 flex items-center justify-start md:justify-center gap-2.5">
            <button
              aria-label="Previous slide"
              onClick={() => {
                typewriterAudio.keyClack(0.85);
                goTo(index - 1, -1);
              }}
              className="w-10 h-10 rounded-full bg-[#141210] text-[#F5EFE1] flex items-center justify-center border-2 border-[#F5EFE1]/30 hover:scale-105 transition-transform cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-1.5">
              {HERO_SLIDES.map((s, i) => (
                <button
                  key={s.id}
                  aria-label={`Slide ${i + 1}: ${s.word}`}
                  onClick={() => {
                    typewriterAudio.keyClack(1 + i * 0.06);
                    goTo(i);
                  }}
                  className={`h-2.5 rounded-full transition-all cursor-pointer border border-[#141210] ${
                    i === index ? 'w-9 bg-[#F5EFE1]' : 'w-2.5 bg-[#141210]/45 hover:bg-[#141210]/80'
                  }`}
                />
              ))}
            </div>
            <button
              aria-label="Next slide"
              onClick={() => {
                typewriterAudio.keyClack(1.15);
                goTo(index + 1, 1);
              }}
              className="w-10 h-10 rounded-full bg-[#141210] text-[#F5EFE1] flex items-center justify-center border-2 border-[#F5EFE1]/30 hover:scale-105 transition-transform cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Right fee + CTA button */}
          <div className="md:col-span-4 flex items-center md:justify-end gap-4">
            <div className="text-left md:text-right">
              <div className="font-mono text-[10px] uppercase tracking-widest opacity-80">Starting fee</div>
              <div className="poster-type text-4xl sm:text-5xl leading-none">{slide.fee}</div>
            </div>
            <button
              onClick={() => {
                typewriterAudio.bell();
                onAction(slide.id);
              }}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#F5EFE1] text-[#141210] font-bold text-sm uppercase tracking-wider border-2 border-[#141210] brutal-shadow hover:-translate-y-0.5 transition-transform cursor-pointer"
            >
              {slide.cta}
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom ticker strip */}
      <div className="relative z-10 bg-[#141210] text-[#F5EFE1] border-y-2 border-[#141210] py-2 overflow-hidden">
        <div className="animate-marquee font-mono text-xs uppercase tracking-[0.22em]">
          {Array.from({ length: 2 }).map((_, dup) => (
            <span key={dup} className="flex items-center gap-8 pr-8">
              <span>★ English Lower 30 WPM</span>
              <span className="text-[#F2B705]">•</span>
              <span>English Higher 45 WPM</span>
              <span className="text-[#D92B1E]">•</span>
              <span>Shorthand & Steno 100 WPM</span>
              <span className="text-[#F2B705]">•</span>
              <span>SSC / Court / State Exam Lab</span>
              <span className="text-[#D92B1E]">•</span>
              <span>1 Machine Per Student</span>
              <span className="text-[#F2B705]">•</span>
              <span>Free Trial Session Daily</span>
              <span className="text-[#D92B1E]">•</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
