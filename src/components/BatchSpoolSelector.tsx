import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Users, CheckCircle2 } from 'lucide-react';
import { BATCH_SPOOLS } from '../data/institute';
import { typewriterAudio } from '../utils/sound';

const SPOOL_SHORT_LABELS = ['06:30', '11:00', '17:30', 'WKND'];

export function BatchSpoolSelector({ onPickBatch }: { onPickBatch: (label: string) => void }) {
  const [idx, setIdx] = useState(0);
  const [spin, setSpin] = useState(0);
  const batch = BATCH_SPOOLS[idx];
  const isLight = batch.color === '#F2B705';

  // Exact rotation math so the selected segment ALWAYS lands upright at 12 o'clock (0°)
  const select = (next: number) => {
    const targetMod = -next * 90;
    const currentMod = ((spin % 360) + 360) % 360;
    const desiredMod = ((targetMod % 360) + 360) % 360;
    let delta = desiredMod - currentMod;
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;
    if (delta === 0 && next !== idx) delta = -90;
    setSpin((prev) => prev + delta);
    setIdx(next);
    typewriterAudio.keyClack(0.95 + next * 0.08);
  };

  return (
    <section
      id="batches"
      className="relative py-20 sm:py-24 transition-colors duration-500 paper-grain overflow-hidden"
      style={{
        backgroundColor: batch.color,
        color: isLight ? '#141210' : '#F5EFE1',
      }}
    >
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left batch details */}
          <div className="lg:col-span-5">
            <span className="inline-block font-mono text-xs uppercase tracking-[0.26em] px-3 py-1 rounded-full bg-[#141210] text-[#F2B705] mb-4">
              Choose Your Shift
            </span>

            <AnimatePresence mode="wait">
              <motion.div
                key={batch.id}
                initial={{ y: 16, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -12, opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                <h2 className="poster-type text-5xl sm:text-7xl leading-[0.88]">{batch.label}</h2>
                <p className="font-mono text-lg sm:text-xl font-bold mt-3 opacity-95">
                  {batch.time}
                </p>
                <p className="text-sm sm:text-base mt-3 max-w-sm leading-relaxed opacity-90">
                  {batch.desc}
                </p>

                <div className="flex flex-wrap gap-2.5 mt-5 font-mono text-xs font-bold">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border ${
                      isLight
                        ? 'bg-[#141210]/10 border-[#141210]/30 text-[#141210]'
                        : 'bg-[#141210]/25 border-[#F5EFE1]/25 text-[#F5EFE1]'
                    }`}
                  >
                    <Clock className="w-3.5 h-3.5" />
                    {batch.days}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border ${
                      isLight
                        ? 'bg-[#141210]/10 border-[#141210]/30 text-[#141210]'
                        : 'bg-[#141210]/25 border-[#F5EFE1]/25 text-[#F5EFE1]'
                    }`}
                  >
                    <Users className="w-3.5 h-3.5" />
                    {batch.seats} seats left
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border ${
                      isLight
                        ? 'bg-[#141210]/10 border-[#141210]/30 text-[#141210]'
                        : 'bg-[#141210]/25 border-[#F5EFE1]/25 text-[#F5EFE1]'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {batch.ratio}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Shift buttons with crisp contrast on BOTH dark and yellow backgrounds */}
            <div className="flex flex-wrap gap-2.5 mt-7">
              {BATCH_SPOOLS.map((s, i) => (
                <button
                  key={s.id}
                  onClick={() => select(i)}
                  className={`px-4 py-2 rounded-full font-mono text-xs font-bold uppercase border-2 border-[#141210] transition-all cursor-pointer ${
                    i === idx
                      ? 'bg-[#F5EFE1] text-[#141210] brutal-shadow-sm -translate-y-0.5'
                      : isLight
                      ? 'bg-[#141210]/12 text-[#141210] hover:bg-[#141210] hover:text-[#F5EFE1]'
                      : 'bg-[#141210]/35 text-[#F5EFE1] hover:bg-[#141210]'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* Center rotating top-down ink-ribbon spool */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div className="relative w-[290px] sm:w-[360px] aspect-square flex items-center justify-center pt-4">
              {/* Top 12 o'clock selector pointer triangle */}
              <div className="absolute -top-1 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center pointer-events-none">
                <div className="w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-t-[18px] border-t-[#141210] drop-shadow" />
              </div>

              {/* Outer chrome bezel ring */}
              <div className="relative w-full aspect-square rounded-full border-4 border-[#141210] bg-[#141210]/15 shadow-2xl flex items-center justify-center">
                <motion.svg
                  viewBox="0 0 360 360"
                  className="w-[92%] h-[92%] drop-shadow-[0_20px_28px_rgba(0,0,0,0.4)] cursor-pointer"
                  animate={{ rotate: spin }}
                  transition={{ type: 'spring', stiffness: 105, damping: 18 }}
                  onClick={() => select((idx + 1) % BATCH_SPOOLS.length)}
                >
                  {/* Metal spool outer rim */}
                  <circle cx="180" cy="180" r="168" fill="#1D1A17" stroke="#E5DFD2" strokeWidth="7" />
                  <circle cx="180" cy="180" r="154" fill="#2A2622" stroke="#141210" strokeWidth="4" />

                  {/* Tightly wound red/black ink ribbon rings */}
                  <circle cx="180" cy="180" r="142" fill="#D92B1E" />
                  <circle cx="180" cy="180" r="126" fill="none" stroke="#141210" strokeWidth="14" opacity="0.35" />
                  <circle cx="180" cy="180" r="106" fill="none" stroke="#141210" strokeWidth="10" opacity="0.45" />
                  <circle cx="180" cy="180" r="88" fill="#141210" />

                  {/* 4 spool windows aligned at 0, 90, 180, 270 so rotating by -idx*90 puts selected UPRIGHT at 12 o'clock */}
                  {[0, 90, 180, 270].map((deg, i) => (
                    <g key={deg} transform={`rotate(${deg} 180 180)`}>
                      <path
                        d="M148 54 A130 130 0 0 1 212 54 L203 104 A82 82 0 0 0 157 104 Z"
                        fill={i === idx ? '#F2B705' : '#F5EFE1'}
                        stroke="#141210"
                        strokeWidth="4"
                      />
                      <text
                        x="180"
                        y="86"
                        textAnchor="middle"
                        fill="#141210"
                        fontFamily="Anton, sans-serif"
                        fontSize="16"
                        letterSpacing="1"
                      >
                        {SPOOL_SHORT_LABELS[i]}
                      </text>
                    </g>
                  ))}

                  {/* Brushed steel center hub */}
                  <circle cx="180" cy="180" r="50" fill="#D8D2C6" stroke="#141210" strokeWidth="5" />
                  <circle cx="180" cy="180" r="22" fill="#141210" />
                  <rect x="174" y="148" width="12" height="64" rx="4" fill="#141210" />
                  <rect x="148" y="174" width="64" height="12" rx="4" fill="#141210" />
                  <circle cx="180" cy="180" r="10" fill="#F2B705" stroke="#141210" strokeWidth="2.5" />
                </motion.svg>
              </div>

              {/* Pulling ticket tab */}
              <motion.div
                key={`ticket-${batch.id}`}
                initial={{ x: 18, rotate: 8, opacity: 0 }}
                animate={{ x: 0, rotate: -5, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                className="absolute -bottom-2 -right-2 bg-[#FFFDF7] text-[#141210] px-4 py-2 rounded-lg border-2 border-[#141210] brutal-shadow"
              >
                <div className="font-mono text-[10px] uppercase tracking-widest text-[#D92B1E] font-bold">
                  Tap spool to spin
                </div>
                <div className="poster-type text-2xl leading-none mt-0.5">{batch.time.split(' ')[0]}</div>
              </motion.div>
            </div>
          </div>

          {/* Right fee + reserve */}
          <div className="lg:col-span-2 flex flex-row lg:flex-col items-center lg:items-end justify-between gap-4 pt-4 lg:pt-0">
            <div className="lg:text-right">
              <div className="font-mono text-[10px] uppercase tracking-widest opacity-80">Monthly</div>
              <div className="poster-type text-5xl sm:text-6xl leading-none">{batch.fee}</div>
            </div>
            <button
              onClick={() => {
                typewriterAudio.bell();
                onPickBatch(`${batch.label} (${batch.time})`);
              }}
              className="px-5 py-3.5 rounded-xl bg-[#F5EFE1] text-[#141210] font-bold text-xs uppercase tracking-wider border-2 border-[#141210] brutal-shadow hover:-translate-y-0.5 transition-transform cursor-pointer whitespace-nowrap"
            >
              Hold Seat →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
