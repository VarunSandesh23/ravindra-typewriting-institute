import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Check } from 'lucide-react';
import { COURSE_CARDS, type CourseCard } from '../data/institute';
import { typewriterAudio } from '../utils/sound';

const TABS: { id: CourseCard['category']; label: string; bg: string }[] = [
  { id: 'typewriting', label: 'Typewriting', bg: '#D92B1E' },
  { id: 'shorthand', label: 'Shorthand', bg: '#135E3A' },
  { id: 'combos', label: 'Speed Combos', bg: '#1D4ED8' },
];

const COURSE_PHOTO_BY_ID: Record<string, string> = {
  c1: '/images/imperial.jpg',
  c2: '/images/hands.jpg',
  c3: '/images/underwood.jpg',
  c4: '/images/corona.jpg',
  c5: '/images/steno.jpg',
  c6: '/images/ribbon_macro.jpg',
  c7: '/images/classroom.jpg',
  c8: '/images/hands.jpg',
  c9: '/images/steno.jpg',
  c10: '/images/imperial.jpg',
};

interface CourseCatalogProps {
  selectedIds: string[];
  onToggleCourse: (course: CourseCard) => void;
}

export function CourseCatalog({ selectedIds, onToggleCourse }: CourseCatalogProps) {
  const [tab, setTab] = useState<CourseCard['category']>('typewriting');
  const activeTab = TABS.find((t) => t.id === tab)!;
  const visible = COURSE_CARDS.filter((c) => c.category === tab);

  return (
    <section
      id="courses"
      className="relative pt-24 pb-20 sm:pt-32 sm:pb-28 transition-colors duration-500 paper-grain overflow-hidden"
      style={{ backgroundColor: activeTab.bg, color: '#F5EFE1' }}
    >
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Giant tabs just like "Burgers / French fries / Combos" */}
        <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
          <div className="flex flex-wrap items-baseline gap-4 sm:gap-7">
            {TABS.map((t) => {
              const active = t.id === tab;
              return (
                <button
                  key={t.id}
                  onClick={() => {
                    typewriterAudio.keyClack(1.05);
                    setTab(t.id);
                  }}
                  className={`poster-type text-left transition-all cursor-pointer ${
                    active
                      ? 'text-5xl sm:text-7xl text-[#F5EFE1] underline decoration-[#F2B705] decoration-[6px] underline-offset-8'
                      : 'text-3xl sm:text-5xl text-[#F5EFE1]/45 hover:text-[#F5EFE1]/85'
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
          <p className="font-mono text-xs uppercase tracking-widest max-w-xs opacity-90">
            Tap + to stack courses onto your enrollment slip.
          </p>
        </div>

        {/* Cards grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {visible.map((course, idx) => {
              const added = selectedIds.includes(course.id);
              return (
                <motion.article
                  key={course.id}
                  initial={{ y: 26, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: idx * 0.06 }}
                  className="bg-[#F5EFE1] text-[#141210] rounded-2xl border-2 border-[#141210] brutal-shadow overflow-hidden flex flex-col justify-between group"
                >
                  <div>
                    <div className="relative h-40 overflow-hidden border-b-2 border-[#141210] bg-[#141210]">
                      <img
                        src={COURSE_PHOTO_BY_ID[course.id] || '/images/imperial.jpg'}
                        alt={course.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span
                        className="absolute top-3 left-3 px-2.5 py-1 rounded font-mono text-[10px] font-bold uppercase border border-[#141210]"
                        style={{ backgroundColor: '#F2B705', color: '#141210' }}
                      >
                        {course.speedTag}
                      </span>
                      {course.badge && (
                        <span className="absolute top-3 right-3 px-2.5 py-1 rounded bg-[#D92B1E] text-[#F5EFE1] font-mono text-[10px] font-bold uppercase border border-[#141210]">
                          {course.badge}
                        </span>
                      )}
                    </div>

                    <div className="p-5">
                      <h3 className="poster-type text-3xl leading-none text-[#141210]">
                        {course.name}
                      </h3>
                      <p className="text-sm text-[#141210]/75 mt-2 leading-snug">
                        {course.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-2 flex items-center justify-between">
                    <div>
                      <span className="poster-type text-3xl text-[#141210]">₹{course.price}</span>
                      <span className="font-mono text-xs text-[#141210]/60 ml-1">{course.unit}</span>
                    </div>
                    <button
                      onClick={() => {
                        typewriterAudio.keyClack(added ? 0.78 : 1.25);
                        onToggleCourse(course);
                      }}
                      className={`w-11 h-11 rounded-full border-2 border-[#141210] flex items-center justify-center transition-all cursor-pointer brutal-shadow-sm hover:-translate-y-0.5 ${
                        added
                          ? 'bg-[#135E3A] text-[#F5EFE1]'
                          : 'bg-[#D92B1E] text-[#F5EFE1] hover:bg-[#141210]'
                      }`}
                      aria-label={added ? `Remove ${course.name}` : `Add ${course.name}`}
                    >
                      {added ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
