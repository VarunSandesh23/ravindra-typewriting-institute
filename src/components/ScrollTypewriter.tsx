import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { TYPEWRITER_LAYERS } from '../data/institute';

// Every single layer uses the EXACT SAME 480x440 coordinate system!
// When exploded (scroll=0) layers float cleanly above their real slot;
// as you scroll down, every layer translates to y=0 and locks pixel-perfect into ONE real typewriter!

function UnifiedLayer({ id }: { id: string }) {
  switch (id) {
    case 'base':
      return (
        <g>
          {/* Contact shadow */}
          <ellipse cx="240" cy="410" rx="206" ry="18" fill="rgba(20,18,16,0.28)" />
          {/* Rubber feet */}
          <rect x="66" y="388" width="44" height="18" rx="6" fill="#141210" stroke="#534D46" strokeWidth="2.5" />
          <rect x="370" y="388" width="44" height="18" rx="6" fill="#141210" stroke="#534D46" strokeWidth="2.5" />
          {/* Lower cast-iron tray */}
          <path d="M54 374 L426 374 L416 394 L64 394 Z" fill="#23201C" stroke="#141210" strokeWidth="3" />
        </g>
      );
    case 'frame':
      return (
        <g>
          {/* Enamel steel body shell */}
          <path
            d="M72 224 C72 208 86 198 104 198 L376 198 C394 198 408 208 408 224 L438 378 L42 378 Z"
            fill="#1D1A17"
            stroke="#141210"
            strokeWidth="3.5"
          />
          <path d="M88 214 L392 214" stroke="#F5EFE1" strokeOpacity="0.22" strokeWidth="3" strokeLinecap="round" />
          {/* Signal red racing stripe */}
          <path d="M58 292 L422 292" stroke="#D92B1E" strokeWidth="4" />
          {/* Recessed keyboard tray */}
          <path d="M56 304 L424 304 L434 374 L46 374 Z" fill="#13110F" stroke="#45403A" strokeWidth="2.5" />
          {/* Front nameplate */}
          <rect x="166" y="274" width="148" height="22" rx="4" fill="#141210" stroke="#F2B705" strokeWidth="2" />
          <text x="240" y="290" textAnchor="middle" fill="#F2B705" fontFamily="Anton, sans-serif" fontSize="12.5" letterSpacing="2.4">
            RAVINDRA NO. 5
          </text>
        </g>
      );
    case 'keybed':
      return (
        <g>
          {/* Top row keys */}
          {['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'].map((k, i) => (
            <g key={`k1-${k}`} transform={`translate(${86 + i * 34.2}, 322)`}>
              <circle r="13.5" fill="#D5CFC3" stroke="#141210" strokeWidth="2" />
              <circle r="10.2" fill={k === 'R' ? '#D92B1E' : '#262320'} />
              <text y="3.8" textAnchor="middle" fill="#F5EFE1" fontFamily="Courier Prime, monospace" fontSize="10.5" fontWeight="700">
                {k}
              </text>
            </g>
          ))}
          {/* Home row keys */}
          {['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'].map((k, i) => (
            <g key={`k2-${k}`} transform={`translate(${103 + i * 34.2}, 351)`}>
              <circle r="13.8" fill="#D5CFC3" stroke="#141210" strokeWidth="2" />
              <circle r="10.5" fill={k === 'F' || k === 'J' ? '#F2B705' : '#F5EFE1'} />
              <text y="3.8" textAnchor="middle" fill="#141210" fontFamily="Courier Prime, monospace" fontSize="10.5" fontWeight="700">
                {k}
              </text>
            </g>
          ))}
          {/* Spacebar */}
          <rect x="148" y="370" width="184" height="13" rx="6" fill="#2E2925" stroke="#CFC9BE" strokeWidth="2" />
        </g>
      );
    case 'typebars':
      return (
        <g>
          {/* Basket well sits cleanly ABOVE the nameplate — never covers keys! */}
          <path d="M148 264 Q240 206 332 264 L344 274 Q240 226 136 274 Z" fill="#100F0D" stroke="#615B53" strokeWidth="2.5" />
          {Array.from({ length: 15 }).map((_, i) => {
            const ang = -66 + i * 9.4;
            const r = (ang * Math.PI) / 180;
            return (
              <line
                key={i}
                x1={240 + Math.sin(r) * 26}
                y1={264 - Math.cos(r) * 14}
                x2={240 + Math.sin(r) * 86}
                y2={266 - Math.cos(r) * 52}
                stroke="#DAD4CA"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            );
          })}
          <rect x="231" y="206" width="18" height="24" rx="2.5" fill="#F2B705" stroke="#141210" strokeWidth="2" />
        </g>
      );
    case 'ribbon':
      return (
        <g>
          {/* Dual-color ribbon fabric connecting the two spool wells */}
          <rect x="136" y="218" width="208" height="8" fill="#141210" />
          <rect x="136" y="226" width="208" height="8" fill="#D92B1E" />
          {/* Left spool */}
          <g transform="translate(132, 228)">
            <circle r="28" fill="#12110F" stroke="#9C958B" strokeWidth="3" />
            <circle r="19" fill="#D92B1E" />
            <circle r="7.5" fill="#E8E3D9" stroke="#141210" strokeWidth="2" />
            <line x1="-22" y1="0" x2="22" y2="0" stroke="#141210" strokeWidth="4.5" />
            <line x1="0" y1="-22" x2="0" y2="22" stroke="#141210" strokeWidth="4.5" />
          </g>
          {/* Right spool */}
          <g transform="translate(348, 228)">
            <circle r="28" fill="#12110F" stroke="#9C958B" strokeWidth="3" />
            <circle r="19" fill="#2A2622" />
            <circle r="7.5" fill="#E8E3D9" stroke="#141210" strokeWidth="2" />
            <line x1="-22" y1="0" x2="22" y2="0" stroke="#5E574F" strokeWidth="4.5" />
            <line x1="0" y1="-22" x2="0" y2="22" stroke="#5E574F" strokeWidth="4.5" />
          </g>
        </g>
      );
    case 'platen':
      return (
        <g>
          {/* Carriage return lever */}
          <path d="M98 164 L54 128 C48 122 56 112 64 116 L112 140 Z" fill="#D5CFC4" stroke="#141210" strokeWidth="2.5" />
          <rect x="44" y="112" width="24" height="11" rx="5" transform="rotate(-24 56 117)" fill="#D92B1E" stroke="#141210" strokeWidth="2" />
          {/* Side platen knobs */}
          <rect x="70" y="152" width="32" height="40" rx="8" fill="#C9C3B8" stroke="#141210" strokeWidth="3" />
          <rect x="378" y="152" width="32" height="40" rx="8" fill="#C9C3B8" stroke="#141210" strokeWidth="3" />
          {/* Main rubber platen roller */}
          <rect x="100" y="146" width="280" height="52" rx="13" fill="#25221E" stroke="#141210" strokeWidth="3.5" />
          <rect x="110" y="159" width="260" height="7" rx="3.5" fill="#E6E1D7" stroke="#141210" strokeWidth="1.8" />
          <rect x="132" y="182" width="216" height="9" rx="2" fill="#F5EFE1" />
          {Array.from({ length: 20 }).map((_, i) => (
            <line
              key={i}
              x1={140 + i * 10.4}
              y1="183"
              x2={140 + i * 10.4}
              y2={i % 5 === 0 ? 190 : 187}
              stroke="#141210"
              strokeWidth="1.3"
            />
          ))}
        </g>
      );
    case 'paper':
      return (
        <g>
          {/* Paper sheet rising crisply out of the platen */}
          <path d="M138 158 L342 158 L330 22 L150 22 Z" fill="#FFFDF7" stroke="#141210" strokeWidth="3" />
          <rect x="168" y="42" width="76" height="7" rx="2" fill="#D92B1E" />
          <text x="168" y="70" fill="#141210" fontFamily="Courier Prime, monospace" fontSize="14.5" fontWeight="700">
            SENIOR — 45 WPM
          </text>
          <line x1="168" y1="84" x2="312" y2="84" stroke="#141210" strokeWidth="2" opacity="0.5" />
          <line x1="168" y1="100" x2="296" y2="100" stroke="#141210" strokeWidth="2" opacity="0.5" />
          <line x1="168" y1="116" x2="274" y2="116" stroke="#141210" strokeWidth="2" opacity="0.5" />
          <g transform="translate(284, 128) rotate(-8)">
            <rect x="-27" y="-12" width="54" height="24" rx="3" fill="none" stroke="#D92B1E" strokeWidth="2.5" />
            <text y="5" textAnchor="middle" fill="#D92B1E" fontFamily="Anton, sans-serif" fontSize="13">PASS</text>
          </g>
        </g>
      );
    default:
      return null;
  }
}

// Strict back-to-front visual z-order matching real mechanical assembly
const Z_ORDER: Record<string, number> = {
  base: 1,
  paper: 2,
  platen: 3,
  frame: 4,
  typebars: 5,
  ribbon: 6,
  keybed: 7,
};

export function ScrollTypewriter() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeLayer, setActiveLayer] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const idx = Math.min(
      TYPEWRITER_LAYERS.length - 1,
      Math.max(0, Math.floor(latest * TYPEWRITER_LAYERS.length))
    );
    setActiveLayer(idx);
  });

  const current = TYPEWRITER_LAYERS[activeLayer];

  return (
    <section
      id="machine"
      ref={containerRef}
      className="relative h-[260vh] bg-[#E8D9BF] text-[#141210] paper-grain"
    >
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center pt-20 pb-14">
        <div className="max-w-7xl w-full mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-8 items-center relative z-10">
          {/* Left: Giant live counter */}
          <div className="md:col-span-4 order-2 md:order-1">
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#D92B1E] font-bold mb-1.5">
              Anatomy of real speed
            </p>
            <div className="poster-type text-5xl sm:text-7xl lg:text-[6.2rem] text-[#D92B1E] leading-none tabular-nums">
              {current.parts}
              <span className="text-2xl sm:text-4xl ml-1 text-[#141210]">pcs</span>
            </div>
            <h2 className="poster-type text-3xl sm:text-4xl lg:text-5xl text-[#141210] mt-2 leading-[0.95]">
              Seven layers.
              <br />
              Built to click.
            </h2>
            <p className="text-xs sm:text-sm text-[#141210]/80 mt-2.5 max-w-xs leading-relaxed">
              Scroll to drop every mechanical assembly together—each layer snaps precisely into its real slot.
            </p>
            <div className="mt-3.5 inline-flex items-center gap-3 px-3.5 py-1.5 rounded-lg bg-[#141210] text-[#F5EFE1] font-mono text-xs">
              <span>WEIGHT</span>
              <span className="text-[#F2B705] font-bold text-sm">{current.weightKg.toFixed(1)} kg</span>
            </div>
          </div>

          {/* Center: Unified SVG stage — all 7 layers share 480x440 coordinate space */}
          <div className="md:col-span-4 order-1 md:order-2 flex items-center justify-center">
            <div className="relative w-full max-w-[330px] sm:max-w-[380px] aspect-[480/440]">
              {TYPEWRITER_LAYERS.map((layer, i) => {
                // Every layer drops in sequence and locks cleanly to y = 0!
                const start = i * 0.11;
                const end = Math.min(0.95, start + 0.18);
                return (
                  <SnapLayer
                    key={layer.id}
                    id={layer.id}
                    progress={scrollYProgress}
                    start={start}
                    end={end}
                    zIndex={Z_ORDER[layer.id]}
                  />
                );
              })}
            </div>
          </div>

          {/* Right: Live spec ledger */}
          <div className="md:col-span-4 order-3 hidden md:block">
            <div className="bg-[#F5EFE1] border-2 border-[#141210] rounded-xl p-4 brutal-shadow">
              <div className="flex items-center justify-between border-b-2 border-[#141210] pb-1.5 mb-2.5">
                <span className="font-mono text-[11px] font-bold uppercase tracking-widest">
                  Assembly Ledger
                </span>
                <span className="font-mono text-[11px] text-[#D92B1E] font-bold">
                  {String(activeLayer + 1).padStart(2, '0')} / {String(TYPEWRITER_LAYERS.length).padStart(2, '0')}
                </span>
              </div>
              <div className="space-y-1.5">
                {TYPEWRITER_LAYERS.map((layer, i) => {
                  const isActive = i === activeLayer;
                  const isDone = i <= activeLayer;
                  return (
                    <div
                      key={layer.id}
                      className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg transition-all text-xs ${
                        isActive
                          ? 'bg-[#D92B1E] text-[#F5EFE1] font-bold translate-x-1'
                          : isDone
                          ? 'text-[#141210] bg-[#141210]/5'
                          : 'text-[#141210]/35'
                      }`}
                    >
                      <span className="truncate pr-2">{layer.name}</span>
                      <span className="font-mono text-[11px] shrink-0">{layer.spec}</span>
                    </div>
                  );
                })}
              </div>
              <div className="mt-3 pt-2.5 border-t-2 border-dashed border-[#141210]/25 font-mono text-[11px] text-[#141210]/80 leading-snug">
                <strong className="text-[#141210]">{current.name}:</strong> {current.detail}
              </div>
            </div>
          </div>
        </div>

        {/* Scroll progress bar */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-3 z-20 bg-[#E8D9BF]/95 px-4 py-1.5 rounded-full border border-[#141210]/15">
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#141210]/75">
            Scroll to assemble
          </span>
          <div className="w-32 sm:w-40 h-1.5 bg-[#141210]/15 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-[#D92B1E] origin-left"
              style={{ scaleX: scrollYProgress }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function SnapLayer({
  id,
  progress,
  start,
  end,
  zIndex,
}: {
  id: string;
  progress: ReturnType<typeof useScroll>['scrollYProgress'];
  start: number;
  end: number;
  zIndex: number;
}) {
  // Base starts visible so the stage never looks empty!
  const isBase = id === 'base';
  const y = useTransform(progress, [start, end], [isBase ? 0 : -110, 0]);
  const opacity = useTransform(
    progress,
    [isBase ? 0 : start, isBase ? 0.01 : Math.min(1, start + 0.07)],
    [isBase ? 1 : 0, 1]
  );

  return (
    <motion.div
      style={{ y, opacity, zIndex }}
      className="absolute inset-0 pointer-events-none"
    >
      <svg viewBox="0 0 480 440" className="w-full h-full drop-shadow-md">
        <UnifiedLayer id={id} />
      </svg>
    </motion.div>
  );
}
