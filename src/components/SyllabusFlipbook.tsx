import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValueEvent, type MotionValue } from 'framer-motion';
import { ChevronLeft, ChevronRight, BookOpen } from 'lucide-react';
import { SYLLABUS_SPREADS, type SyllabusSpread } from '../data/institute';
import { typewriterAudio } from '../utils/sound';

const TOTAL = SYLLABUS_SPREADS.length; // 4 spreads -> 3 turnable double-sided leaves

function LeftPosterFace({ spread, chapterIndex }: { spread: SyllabusSpread; chapterIndex: number }) {
  const isLight = spread.color === '#F2B705';
  return (
    <div
      className="relative w-full h-full p-6 lg:p-8 flex flex-col justify-between paper-grain overflow-hidden"
      style={{
        backgroundColor: spread.color,
        color: isLight ? '#141210' : '#F5EFE1',
      }}
    >
      {/* Center spine gutter shadow */}
      <div className="pointer-events-none absolute top-0 bottom-0 right-0 w-10 bg-gradient-to-l from-black/32 via-black/10 to-transparent z-10" />
      <div className="relative z-10 flex items-center justify-between">
        <span className="font-mono text-xs uppercase tracking-[0.25em] opacity-85">
          Chapter 0{chapterIndex + 1}
        </span>
        <span className="font-mono text-[11px] font-bold uppercase px-2.5 py-1 rounded-full border border-current">
          {spread.tab}
        </span>
      </div>

      <div className="relative z-10 my-4">
        <h3 className="poster-type text-5xl lg:text-[4.1rem] leading-[0.88] whitespace-pre-line">
          {spread.headline}
        </h3>
        <p className="mt-3 text-sm lg:text-[15px] font-medium leading-relaxed max-w-xs opacity-95">
          {spread.subline}
        </p>
      </div>

      <div className="relative z-10 flex items-center justify-between pt-3 border-t border-current/25">
        <span className="font-mono text-[11px] uppercase tracking-wider opacity-90 pr-2 leading-snug">
          {spread.note}
        </span>
        <span
          className="w-9 h-9 rounded-full flex items-center justify-center font-mono text-xs font-bold shrink-0 border-2 border-[#141210]"
          style={{ backgroundColor: spread.accent, color: '#141210' }}
        >
          {chapterIndex + 1}
        </span>
      </div>
    </div>
  );
}

function RightLessonsFace({
  spread,
  chapterIndex,
  onSelectCourse,
}: {
  spread: SyllabusSpread;
  chapterIndex: number;
  onSelectCourse: (title: string) => void;
}) {
  return (
    <div className="relative w-full h-full bg-[#F5EFE1] text-[#141210] p-6 lg:p-8 flex flex-col justify-between ruled-paper overflow-hidden">
      {/* Center spine gutter shadow */}
      <div className="pointer-events-none absolute top-0 bottom-0 left-0 w-10 bg-gradient-to-r from-black/22 via-black/6 to-transparent z-10" />
      <div className="relative z-10">
        <div className="flex items-center justify-between border-b-2 border-[#141210] pb-2 mb-4">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#D92B1E]">
            Lesson Breakdown
          </span>
          <span className="font-mono text-xs text-[#141210]/60">RAVINDRA MANUAL</span>
        </div>

        <div className="space-y-3">
          {spread.items.map((item, i) => (
            <div
              key={item.title}
              className="flex items-start justify-between gap-3 pb-2.5 border-b border-dashed border-[#141210]/25"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] font-bold text-[#D92B1E]">
                    0{i + 1}
                  </span>
                  <span className="font-bold text-sm lg:text-[15px] text-[#141210]">
                    {item.title}
                  </span>
                </div>
                <div className="font-mono text-[11px] lg:text-xs text-[#141210]/65 mt-0.5 pl-6">
                  {item.duration} • Target: {item.speed}
                </div>
              </div>
              <span className="font-mono text-[11px] font-bold bg-[#141210] text-[#F5EFE1] px-2.5 py-1 rounded shrink-0">
                {item.fee}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 pt-3 flex items-center justify-between gap-3">
        <button
          onClick={() => {
            typewriterAudio.stampThud();
            onSelectCourse(spread.headline.replace('\n', ' '));
          }}
          className="px-4 py-2 rounded-lg bg-[#D92B1E] text-[#F5EFE1] font-mono text-xs font-bold uppercase tracking-wider border-2 border-[#141210] brutal-shadow-sm hover:-translate-y-0.5 transition-transform cursor-pointer"
        >
          Enroll {spread.tab} →
        </button>
        <span className="font-mono text-[11px] text-[#141210]/60 uppercase">
          Page {chapterIndex + 1} of {TOTAL}
        </span>
      </div>
    </div>
  );
}

// Single physical double-sided book leaf hinged along the center spine
function BookLeaf({
  leafIndex,
  progress,
  frontSpread,
  backSpread,
  onSelectCourse,
}: {
  leafIndex: number; // 0, 1, 2
  progress: MotionValue<number>;
  frontSpread: SyllabusSpread;
  backSpread: SyllabusSpread;
  onSelectCourse: (title: string) => void;
}) {
  const leafCount = TOTAL - 1; // 3 leaves
  const sliceStart = leafIndex / leafCount;
  const sliceEnd = (leafIndex + 1) / leafCount;
  const mid = (sliceStart + sliceEnd) / 2;

  // Smooth continuous 0deg -> -180deg page rotation driven directly by scroll
  const rotateY = useTransform(progress, [sliceStart, sliceEnd], [0, -180], { clamp: true });

  // Dynamic z-index flips cleanly at midpoint so left stack & right stack overlap in true paper order!
  const zIndex = useTransform(progress, (v) => {
    if (v >= mid) {
      // Already turned onto left stack — later leaves sit on top
      return 20 + leafIndex;
    }
    // Still on right stack — earlier leaves sit on top
    return 20 + (leafCount - leafIndex);
  });

  // Realistic curl shadow darkening the front as the leaf lifts toward the viewer
  const frontShadow = useTransform(progress, [sliceStart, mid, sliceEnd], [0, 0.34, 0], { clamp: true });
  // Realistic highlight/shadow softening as the back face settles onto the left stack
  const backShadow = useTransform(progress, [sliceStart, mid, sliceEnd], [0.3, 0.28, 0], { clamp: true });

  return (
    <motion.div
      style={{
        rotateY,
        zIndex,
        transformOrigin: 'left center',
      }}
      className="absolute top-0 bottom-0 right-0 w-1/2 preserve-3d will-change-transform"
    >
      {/* Front face: Right Lesson Breakdown of Chapter leafIndex */}
      <div
        className="absolute inset-0 backface-hidden overflow-hidden"
        style={{ transform: 'rotateY(0deg)' }}
      >
        <RightLessonsFace
          spread={frontSpread}
          chapterIndex={leafIndex}
          onSelectCourse={onSelectCourse}
        />
        <motion.div
          style={{ opacity: frontShadow }}
          className="pointer-events-none absolute inset-0 bg-gradient-to-l from-black/45 via-black/15 to-transparent"
        />
      </div>

      {/* Back face: Left Poster Cover of Chapter leafIndex + 1 */}
      <div
        className="absolute inset-0 backface-hidden overflow-hidden"
        style={{ transform: 'rotateY(180deg)' }}
      >
        <LeftPosterFace spread={backSpread} chapterIndex={leafIndex + 1} />
        <motion.div
          style={{ opacity: backShadow }}
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/45 via-black/15 to-transparent"
        />
      </div>
    </motion.div>
  );
}

export function SyllabusFlipbook({ onSelectCourse }: { onSelectCourse: (title: string) => void }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  // Gentle spring smoothing so mouse-wheel clicks glide like silk instead of stepping harshly
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.4,
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const next = Math.min(TOTAL - 1, Math.max(0, Math.round(latest * (TOTAL - 1))));
    if (next !== activeTab) {
      setActiveTab(next);
      typewriterAudio.pageFlip();
    }
  });

  const scrollToChapter = (idx: number) => {
    const clamped = Math.max(0, Math.min(TOTAL - 1, idx));
    if (!sectionRef.current) {
      setActiveTab(clamped);
      return;
    }
    const top = sectionRef.current.offsetTop;
    const scrollable = Math.max(1, sectionRef.current.offsetHeight - window.innerHeight);
    // Chapter 0 = 0.0, Chapter 1 = 0.333, Chapter 2 = 0.666, Chapter 3 = 1.0
    const targetFraction = clamped / (TOTAL - 1);
    typewriterAudio.pageFlip();
    window.scrollTo({
      top: top + scrollable * targetFraction,
      behavior: 'smooth',
    });
  };

  const mobileSpread = SYLLABUS_SPREADS[activeTab];

  return (
    <section
      id="syllabus"
      ref={sectionRef}
      className="relative h-[380vh] bg-[#3A2216] text-[#F5EFE1]"
    >
      {/* Subtle wood-desk grain lines */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, rgba(20,10,4,0.6) 0px, rgba(20,10,4,0.6) 2px, transparent 2px, transparent 90px), repeating-linear-gradient(180deg, rgba(255,220,180,0.06) 0px, transparent 6px, transparent 22px)',
        }}
      />

      <div className="sticky top-0 h-screen overflow-hidden flex flex-col items-center justify-center pt-16 pb-6">
        {/* Side desk props for editorial realism */}
        <img
          src="/images/hands.jpg"
          alt=""
          aria-hidden="true"
          className="hidden xl:block absolute -left-24 top-1/2 -translate-y-1/2 w-64 h-80 object-cover rounded-lg rotate-[-8deg] shadow-2xl border-4 border-[#F5EFE1]/90 opacity-90 pointer-events-none"
        />
        <img
          src="/images/underwood.jpg"
          alt=""
          aria-hidden="true"
          className="hidden xl:block absolute -right-20 top-1/2 -translate-y-1/2 w-60 h-80 object-cover rounded-lg rotate-[9deg] shadow-2xl border-4 border-[#F5EFE1]/90 opacity-90 pointer-events-none"
        />

        <div className="relative z-10 max-w-5xl w-full mx-auto px-4 sm:px-8">
          <div className="text-center mb-4 sm:mb-5">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.26em] text-[#F2B705] mb-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              Scroll Slowly To Turn Each Page
            </div>
            <h2 className="poster-type text-3xl sm:text-5xl text-[#F5EFE1] leading-none">
              Flip through the book
            </h2>
          </div>

          {/* Desktop true physical 3D double-sided book */}
          <div className="hidden md:block perspective-1600 mx-auto max-w-4xl">
            <div className="relative bg-[#1E140E] p-3 rounded-2xl shadow-[0_32px_64px_rgba(0,0,0,0.68)] border-2 border-[#6B442D]">
              {/* Side paper-thickness ridges */}
              <div className="pointer-events-none absolute left-1 top-5 bottom-5 w-2 bg-gradient-to-r from-[#cbbfa4] to-[#f5efe1] rounded-l-sm" />
              <div className="pointer-events-none absolute right-1 top-5 bottom-5 w-2 bg-gradient-to-l from-[#cbbfa4] to-[#f5efe1] rounded-r-sm" />

              {/* Open book spread stage */}
              <div className="relative h-[440px] lg:h-[465px] w-full rounded-xl overflow-visible preserve-3d">
                {/* Base left page (always Chapter 01 cover underneath the turned stack) */}
                <div className="absolute top-0 bottom-0 left-0 w-1/2 rounded-l-xl overflow-hidden border-r border-black/25 z-0">
                  <LeftPosterFace spread={SYLLABUS_SPREADS[0]} chapterIndex={0} />
                </div>

                {/* Base right page (always Chapter 04 lessons underneath the unturned stack) */}
                <div className="absolute top-0 bottom-0 right-0 w-1/2 rounded-r-xl overflow-hidden z-0">
                  <RightLessonsFace
                    spread={SYLLABUS_SPREADS[TOTAL - 1]}
                    chapterIndex={TOTAL - 1}
                    onSelectCourse={onSelectCourse}
                  />
                </div>

                {/* Center book spine seam */}
                <div className="pointer-events-none absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[3px] bg-black/45 z-[50]" />

                {/* Physical double-sided turning leaves */}
                {SYLLABUS_SPREADS.slice(0, TOTAL - 1).map((spread, i) => (
                  <BookLeaf
                    key={spread.id}
                    leafIndex={i}
                    progress={smoothProgress}
                    frontSpread={spread}
                    backSpread={SYLLABUS_SPREADS[i + 1]}
                    onSelectCourse={onSelectCourse}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Mobile compact spread */}
          <div className="md:hidden rounded-xl overflow-hidden border-2 border-[#6B442D] shadow-2xl">
            <div className="min-h-[210px]">
              <LeftPosterFace spread={mobileSpread} chapterIndex={activeTab} />
            </div>
            <div className="min-h-[260px]">
              <RightLessonsFace
                spread={mobileSpread}
                chapterIndex={activeTab}
                onSelectCourse={onSelectCourse}
              />
            </div>
          </div>

          {/* Chapter tabs + arrows synced directly to scroll position */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
            <button
              onClick={() => scrollToChapter(activeTab - 1)}
              disabled={activeTab === 0}
              className="w-9 h-9 rounded-full bg-[#F5EFE1] text-[#141210] flex items-center justify-center border-2 border-[#141210] brutal-shadow-sm disabled:opacity-40 cursor-pointer"
              aria-label="Previous page"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {SYLLABUS_SPREADS.map((s, i) => (
              <button
                key={s.id}
                onClick={() => scrollToChapter(i)}
                className={`px-3.5 py-1.5 rounded-full font-mono text-[11px] font-bold uppercase tracking-wider border-2 border-[#141210] transition-all cursor-pointer ${
                  i === activeTab
                    ? 'bg-[#F2B705] text-[#141210] -translate-y-0.5 brutal-shadow-sm'
                    : 'bg-[#141210]/70 text-[#F5EFE1] hover:bg-[#141210]'
                }`}
              >
                {s.tab}
              </button>
            ))}

            <button
              onClick={() => scrollToChapter(activeTab + 1)}
              disabled={activeTab === TOTAL - 1}
              className="w-9 h-9 rounded-full bg-[#F5EFE1] text-[#141210] flex items-center justify-center border-2 border-[#141210] brutal-shadow-sm disabled:opacity-40 cursor-pointer"
              aria-label="Next page"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-3 flex items-center justify-center gap-3">
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#F5EFE1]/70">
              Turn progress
            </span>
            <div className="w-36 h-1.5 bg-[#F5EFE1]/20 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-[#F2B705] origin-left"
                style={{ scaleX: smoothProgress }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
