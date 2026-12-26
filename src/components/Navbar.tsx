import { Volume2, VolumeX, ClipboardCheck } from 'lucide-react';
import { typewriterAudio } from '../utils/sound';

interface NavbarProps {
  soundOn: boolean;
  onToggleSound: () => void;
  planCount: number;
  onOpenEnroll: () => void;
}

const NAV_LINKS = [
  { label: 'Machine', href: '#machine' },
  { label: 'Syllabus', href: '#syllabus' },
  { label: 'Courses', href: '#courses' },
  { label: 'Speed Test', href: '#speed-test' },
  { label: 'Batches', href: '#batches' },
  { label: 'Offers', href: '#offers' },
];

export function Navbar({ soundOn, onToggleSound, planCount, onOpenEnroll }: NavbarProps) {
  const handleNav = (href: string) => {
    typewriterAudio.keyClack(1.1);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fixed top-3 left-0 right-0 z-50 px-3 sm:px-6 pointer-events-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        {/* Brand stamp */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            typewriterAudio.bell();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="pointer-events-auto flex items-center gap-2 bg-[#141210] text-[#F5EFE1] px-3.5 py-2 rounded-lg border-2 border-[#F5EFE1] brutal-shadow-sm hover:-translate-y-0.5 transition-transform"
        >
          <span className="w-6 h-6 rounded-full bg-[#D92B1E] text-[#F5EFE1] font-mono text-xs font-bold flex items-center justify-center border border-[#F5EFE1]">
            R
          </span>
          <span className="poster-type text-xl tracking-wide leading-none">RAVINDRA</span>
          <span className="hidden md:inline font-mono text-[10px] uppercase tracking-widest text-[#F2B705] border-l border-[#F5EFE1]/25 pl-2">
            Est. 1998
          </span>
        </a>

        {/* Center pill nav */}
        <nav className="hidden lg:flex pointer-events-auto items-center gap-1 bg-[#141210]/95 backdrop-blur-md text-[#F5EFE1] px-2 py-1.5 rounded-full border-2 border-[#F5EFE1]/20 shadow-xl">
          {NAV_LINKS.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNav(link.href)}
              className="font-sans text-xs font-semibold uppercase tracking-wider px-3.5 py-1.5 rounded-full hover:bg-[#F5EFE1] hover:text-[#141210] transition-colors cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Right actions */}
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            onClick={() => {
              onToggleSound();
            }}
            title={soundOn ? 'Mute typewriter sound' : 'Enable typewriter sound'}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg border-2 border-[#141210] text-xs font-mono font-bold uppercase brutal-shadow-sm transition-transform hover:-translate-y-0.5 cursor-pointer ${
              soundOn ? 'bg-[#F2B705] text-[#141210]' : 'bg-[#F5EFE1] text-[#141210]/70'
            }`}
          >
            {soundOn ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{soundOn ? 'Sound' : 'Muted'}</span>
          </button>

          <button
            onClick={() => {
              typewriterAudio.keyClack(0.95);
              onOpenEnroll();
            }}
            className="flex items-center gap-2 bg-[#D92B1E] text-[#F5EFE1] px-4 py-2 rounded-lg border-2 border-[#141210] text-xs font-bold uppercase tracking-wider brutal-shadow-sm hover:-translate-y-0.5 hover:bg-[#b82115] transition-all cursor-pointer"
          >
            <ClipboardCheck className="w-4 h-4" />
            <span>Enroll</span>
            {planCount > 0 && (
              <span className="ml-0.5 w-5 h-5 rounded-full bg-[#F2B705] text-[#141210] font-mono text-[11px] flex items-center justify-center border border-[#141210]">
                {planCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
