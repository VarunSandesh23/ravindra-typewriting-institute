import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { HeroCarousel } from './components/HeroCarousel';
import { ScrollTypewriter } from './components/ScrollTypewriter';
import { SyllabusFlipbook } from './components/SyllabusFlipbook';
import { CourseCatalog } from './components/CourseCatalog';
import { LiveTypingDial } from './components/LiveTypingDial';
import { BatchSpoolSelector } from './components/BatchSpoolSelector';
import { TornPaperOffers } from './components/TornPaperOffers';
import { SplitFlapGallery } from './components/SplitFlapGallery';
import { EnrollAndStamp } from './components/EnrollAndStamp';
import { PhysicsFooter } from './components/PhysicsFooter';
import { MessageCircle, MessageSquare } from 'lucide-react';
import { INSTITUTE_CONTACT, type CourseCard } from './data/institute';
import { typewriterAudio } from './utils/sound';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [soundOn, setSoundOn] = useState(true);
  const [selectedCourses, setSelectedCourses] = useState<CourseCard[]>([]);
  const [preferredBatch, setPreferredBatch] = useState('Early Bell (06:30 – 08:30 AM)');

  useEffect(() => {
    const lenis = new Lenis({
      duration: 0.7,
      lerp: 0.14,
      smoothWheel: true,
    });
    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    typewriterAudio.enabled = next;
    if (next) {
      typewriterAudio.unlock();
      typewriterAudio.bell();
    }
  };

  const toggleCourse = (course: CourseCard) => {
    setSelectedCourses((prev) =>
      prev.some((c) => c.id === course.id)
        ? prev.filter((c) => c.id !== course.id)
        : [...prev, course]
    );
  };

  const scrollTo = (selector: string) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#141210] text-[#F5EFE1]">
      {loading && <Preloader onComplete={() => setLoading(false)} />}

      <Navbar
        soundOn={soundOn}
        onToggleSound={toggleSound}
        planCount={selectedCourses.length}
        onOpenEnroll={() => scrollTo('#enroll')}
      />

      <main>
        <HeroCarousel
          onAction={(id) => {
            if (id === 'rhythm') scrollTo('#syllabus');
            else if (id === 'timing') scrollTo('#speed-test');
            else scrollTo('#enroll');
          }}
        />

        <ScrollTypewriter />

        <SyllabusFlipbook
          onSelectCourse={() => scrollTo('#enroll')}
        />

        <CourseCatalog
          selectedIds={selectedCourses.map((c) => c.id)}
          onToggleCourse={toggleCourse}
        />

        <LiveTypingDial />

        <BatchSpoolSelector
          onPickBatch={(label) => {
            setPreferredBatch(label);
            scrollTo('#enroll');
          }}
        />

        <TornPaperOffers />

        <SplitFlapGallery />

        <EnrollAndStamp
          selectedCourses={selectedCourses}
          preferredBatch={preferredBatch}
          onRemoveCourse={(id) =>
            setSelectedCourses((prev) => prev.filter((c) => c.id !== id))
          }
        />
      </main>

      <PhysicsFooter />

      {/* Quick floating WhatsApp & SMS links to 9014715198 */}
      <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2">
        <a
          href={`sms:${INSTITUTE_CONTACT.phoneE164}${
            typeof navigator !== 'undefined' && /iPad|iPhone|iPod/.test(navigator.userAgent) ? '&' : '?'
          }body=${encodeURIComponent(
            'Hello Ravindra Typewriting & Shorthand Institute, I would like to know about batch timings and fees.'
          )}`}
          aria-label={`Send SMS to ${INSTITUTE_CONTACT.phoneDisplay}`}
          className="inline-flex items-center gap-1.5 px-3.5 py-3 rounded-full bg-[#F2B705] text-[#141210] border-2 border-[#141210] brutal-shadow hover:-translate-y-0.5 transition-transform font-mono text-xs font-bold uppercase tracking-wider"
        >
          <MessageSquare className="w-4 h-4" />
          <span className="hidden sm:inline">SMS</span>
        </a>
        <a
          href={`https://wa.me/${INSTITUTE_CONTACT.whatsappNumber}?text=${encodeURIComponent(
            'Hello Ravindra Typewriting & Shorthand Institute, I would like to know about batch timings and fees.'
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Message ${INSTITUTE_CONTACT.phoneDisplay} on WhatsApp`}
          className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full bg-[#135E3A] text-[#F5EFE1] border-2 border-[#141210] brutal-shadow hover:-translate-y-0.5 transition-transform font-mono text-xs font-bold uppercase tracking-wider"
        >
          <MessageCircle className="w-4 h-4 text-[#F2B705]" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
