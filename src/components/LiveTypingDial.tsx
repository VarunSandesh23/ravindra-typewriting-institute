import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, Keyboard, Bell } from 'lucide-react';
import { TYPING_SNIPPETS } from '../data/institute';
import { typewriterAudio } from '../utils/sound';

type CalcMode = 'words' | 'exam';

// Shared polar geometry so arcs, ticks, labels, and needle align perfectly
const CX = 120;
const CY = 128;
const ARC_R = 88;
const START_DEG = -125; // 0 WPM (bottom-left)
const SWEEP_DEG = 250;  // 0..100 WPM full sweep
const MAX_WPM = 100;
const IDLE_THRESHOLD_MS = 5000;

function polar(radius: number, degFromTop: number) {
  const rad = ((degFromTop - 90) * Math.PI) / 180;
  return {
    x: CX + Math.cos(rad) * radius,
    y: CY + Math.sin(rad) * radius,
  };
}

function describeArc(radius: number, startDeg: number, endDeg: number) {
  const start = polar(radius, startDeg);
  const end = polar(radius, endDeg);
  const largeArc = endDeg - startDeg > 180 ? 1 : 0;
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${radius} ${radius} 0 ${largeArc} 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
}

export function LiveTypingDial() {
  const [snippetIdx, setSnippetIdx] = useState(0);
  const [mode, setMode] = useState<CalcMode>('words');
  const [typed, setTyped] = useState('');
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [activeMs, setActiveMs] = useState(0);
  const [keystrokes, setKeystrokes] = useState(0);

  // Refs for rock-solid wall-clock timing (never tears down interval on keystrokes!)
  const inputRef = useRef<HTMLInputElement>(null);
  const startTimeRef = useRef<number | null>(null);
  const lastKeyRef = useRef<number | null>(null);
  const pausedTotalRef = useRef(0);
  const pauseStartRef = useRef<number | null>(null);
  const endTimeRef = useRef<number | null>(null);

  const target = TYPING_SNIPPETS[snippetIdx];
  const targetWords = target.split(' ');
  const typedWords = typed.length === 0 ? [] : typed.split(' ');

  const computeActiveMs = (now: number) => {
    if (!startTimeRef.current) return 0;
    const effectiveEnd = endTimeRef.current ?? pauseStartRef.current ?? now;
    return Math.max(0, effectiveEnd - startTimeRef.current - pausedTotalRef.current);
  };

  useEffect(() => {
    if (!started || finished) return;
    const id = window.setInterval(() => {
      const now = Date.now();
      if (lastKeyRef.current && now - lastKeyRef.current > IDLE_THRESHOLD_MS) {
        if (!pauseStartRef.current) {
          pauseStartRef.current = lastKeyRef.current + IDLE_THRESHOLD_MS;
          setIsPaused(true);
        }
      }
      setActiveMs(computeActiveMs(now));
    }, 100);
    return () => clearInterval(id);
  }, [started, finished]);

  // Character-level metrics
  const correctChars = typed.split('').filter((ch, i) => ch === target[i]).length;
  const wrongChars = typed.length - correctChars;
  const accuracy = typed.length === 0 ? 100 : Math.round((correctChars / typed.length) * 100);

  // Word-level metrics (only increments when a real word is completed with Space or end of text!)
  let correctWords = 0;
  let completedWords = 0;
  if (typed.length > 0) {
    const checkCount = finished ? typedWords.length : Math.max(0, typedWords.length - 1);
    for (let i = 0; i < Math.min(checkCount, targetWords.length); i++) {
      completedWords++;
      if (typedWords[i] === targetWords[i]) correctWords++;
    }
  }

  const elapsedSec = activeMs / 1000;
  const minutes = activeMs / 60000;
  const readyToShowWpm = finished ? activeMs > 0 : activeMs >= 2000;

  // True WPM calculation based on selected mode:
  // - 'words': Actual correctly completed words / minutes (NO keystroke-by-keystroke inflation!)
  // - 'exam':  Standard Govt Exam formula: ((correctChars / 5) - wrongChars) / minutes, floored at 0
  const wordsWpm =
    !readyToShowWpm || correctWords === 0 ? 0 : Math.round(correctWords / minutes);
  const examWpm =
    !readyToShowWpm ? 0 : Math.max(0, Math.round((correctChars / 5 - wrongChars) / minutes));

  const displayWpm = mode === 'words' ? wordsWpm : examWpm;
  const dialWpm = Math.min(Math.max(displayWpm, 0), MAX_WPM);
  const needleAngle = START_DEG + (dialWpm / MAX_WPM) * SWEEP_DEG;
  const progress = Math.min(1, typed.length / target.length);

  const handleChange = (val: string) => {
    if (finished || val.length > target.length) return;
    const now = Date.now();

    if (!startTimeRef.current && val.length > 0) {
      startTimeRef.current = now;
      lastKeyRef.current = now;
      setStarted(true);
    } else if (pauseStartRef.current) {
      pausedTotalRef.current += now - pauseStartRef.current;
      pauseStartRef.current = null;
      setIsPaused(false);
    }

    lastKeyRef.current = now;

    if (val.length > typed.length) {
      const ch = val[val.length - 1];
      setKeystrokes((k) => k + 1);
      if (ch === ' ') typewriterAudio.spaceClack();
      else typewriterAudio.keyClack(0.92 + Math.random() * 0.18);
    }

    setTyped(val);
    setActiveMs(computeActiveMs(now));

    if (val.length === target.length) {
      endTimeRef.current = now;
      setActiveMs(computeActiveMs(now));
      setFinished(true);
      setIsPaused(false);
      typewriterAudio.bell();
    }
  };

  const reset = (nextIdx?: number) => {
    if (typeof nextIdx === 'number') setSnippetIdx(nextIdx);
    startTimeRef.current = null;
    lastKeyRef.current = null;
    pausedTotalRef.current = 0;
    pauseStartRef.current = null;
    endTimeRef.current = null;
    setTyped('');
    setStarted(false);
    setFinished(false);
    setIsPaused(false);
    setActiveMs(0);
    setKeystrokes(0);
    typewriterAudio.pageFlip();
    window.setTimeout(() => inputRef.current?.focus(), 40);
  };

  const formulaNote = !started
    ? 'Start typing to measure'
    : !readyToShowWpm
    ? 'Warming up (2s)...'
    : mode === 'words'
    ? `${correctWords} words ÷ ${minutes.toFixed(2)} min = ${displayWpm} WPM`
    : `(${(correctChars / 5).toFixed(1)} − ${wrongChars} err) ÷ ${minutes.toFixed(2)} min = ${displayWpm}`;

  return (
    <section
      id="speed-test"
      className="relative pt-24 pb-20 sm:pt-32 sm:pb-28 bg-[#F2B705] text-[#141210] overflow-hidden paper-grain"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Interactive typing sheet */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.24em] bg-[#141210] text-[#F5EFE1] px-3 py-1 rounded-full mb-3">
              <Keyboard className="w-3.5 h-3.5 text-[#F2B705]" />
              Live Mechanical Trial
            </div>
            <h2 className="poster-type text-5xl sm:text-7xl leading-[0.9] text-[#141210]">
              Clock your speed.
            </h2>
            <p className="text-sm sm:text-base font-medium text-[#141210]/85 mt-3 max-w-xl">
              {mode === 'words'
                ? 'Counts real completed words divided by elapsed minutes — only updates after you finish a word (Space).'
                : 'Uses the Govt Exam 5-character word formula minus error penalties, timed to the exact millisecond.'}
            </p>

            {/* Drill selector + calculation mode switch */}
            <div className="flex flex-wrap items-center gap-2 mt-5">
              {TYPING_SNIPPETS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => reset(i)}
                  className={`px-3 py-1.5 rounded-lg font-mono text-xs font-bold border-2 border-[#141210] cursor-pointer transition-all ${
                    i === snippetIdx
                      ? 'bg-[#141210] text-[#F2B705]'
                      : 'bg-[#F5EFE1] text-[#141210] hover:-translate-y-0.5'
                  }`}
                >
                  Drill #0{i + 1}
                </button>
              ))}

              <div className="inline-flex rounded-lg border-2 border-[#141210] overflow-hidden bg-[#F5EFE1] ml-0 sm:ml-2">
                <button
                  type="button"
                  onClick={() => {
                    typewriterAudio.keyClack(1.1);
                    setMode('words');
                  }}
                  className={`px-2.5 py-1.5 font-mono text-[11px] font-bold uppercase cursor-pointer transition-colors ${
                    mode === 'words' ? 'bg-[#135E3A] text-[#F5EFE1]' : 'text-[#141210] hover:bg-[#141210]/10'
                  }`}
                >
                  Real Words
                </button>
                <button
                  type="button"
                  onClick={() => {
                    typewriterAudio.keyClack(0.95);
                    setMode('exam');
                  }}
                  className={`px-2.5 py-1.5 font-mono text-[11px] font-bold uppercase cursor-pointer border-l-2 border-[#141210] transition-colors ${
                    mode === 'exam' ? 'bg-[#135E3A] text-[#F5EFE1]' : 'text-[#141210] hover:bg-[#141210]/10'
                  }`}
                >
                  Exam (5-char)
                </button>
              </div>

              <button
                onClick={() => reset()}
                className="ml-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-xs font-bold bg-[#D92B1E] text-[#F5EFE1] border-2 border-[#141210] cursor-pointer hover:-translate-y-0.5 transition-transform"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>

            {/* Paper sheet sitting inside a vintage platen bar */}
            <div
              onClick={() => inputRef.current?.focus()}
              className="mt-5 bg-[#FFFDF7] border-2 border-[#141210] rounded-2xl brutal-shadow-lg overflow-hidden cursor-text"
            >
              {/* Moving carriage rail header */}
              <div className="bg-[#141210] text-[#F5EFE1] px-4 py-2.5 flex items-center justify-between gap-3 border-b-2 border-[#141210]">
                <div className="flex items-center gap-2 font-mono text-xs shrink-0">
                  <span className={`w-2.5 h-2.5 rounded-full ${isPaused ? 'bg-[#F2B705]' : 'bg-[#D92B1E]'}`} />
                  <span>{isPaused ? 'PAUSED' : `${elapsedSec.toFixed(1)}s`}</span>
                </div>
                <div className="flex-1 h-2 bg-[#F5EFE1]/15 rounded-full relative overflow-hidden">
                  <motion.div
                    className="absolute top-0 bottom-0 left-0 bg-[#F2B705]"
                    animate={{ width: `${progress * 100}%` }}
                    transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                  />
                </div>
                <span className="font-mono text-xs text-[#F2B705] flex items-center gap-1 shrink-0">
                  <Bell className="w-3.5 h-3.5" />
                  {completedWords}/{targetWords.length} w
                </span>
              </div>

              {/* Ruled typing surface */}
              <div className="relative p-6 sm:p-8 ruled-paper min-h-[168px]">
                <input
                  ref={inputRef}
                  type="text"
                  value={typed}
                  onChange={(e) => handleChange(e.target.value)}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-text"
                  aria-label="Type the displayed sentence"
                  autoComplete="off"
                  autoCorrect="off"
                  spellCheck={false}
                />
                <p className="font-mono text-lg sm:text-xl leading-relaxed tracking-wide select-none break-words">
                  {target.split('').map((char, i) => {
                    const isTyped = i < typed.length;
                    const isCorrect = isTyped && typed[i] === char;
                    const isCursor = i === typed.length;
                    return (
                      <span
                        key={i}
                        className={`relative ${
                          isCursor
                            ? 'bg-[#F2B705] text-[#141210] underline decoration-[#D92B1E] decoration-2'
                            : isTyped
                            ? isCorrect
                              ? 'text-[#135E3A] font-bold'
                              : 'bg-[#D92B1E] text-[#F5EFE1] rounded-sm'
                            : 'text-[#141210]/40'
                        }`}
                      >
                        {char}
                      </span>
                    );
                  })}
                </p>

                {finished && (
                  <motion.div
                    initial={{ scale: 1.8, rotate: -14, opacity: 0 }}
                    animate={{ scale: 1, rotate: -5, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                    className="inline-flex flex-wrap items-center gap-3 mt-5"
                  >
                    <span className="px-5 py-1.5 border-4 border-[#D92B1E] text-[#D92B1E] poster-type text-3xl rounded">
                      {displayWpm >= 45 ? 'SENIOR READY!' : displayWpm >= 30 ? 'JUNIOR PASSED!' : 'KEEP PRACTICING!'}
                    </span>
                    <span className="font-mono text-xs font-bold text-[#141210]/75">
                      {correctWords}/{targetWords.length} words right in {elapsedSec.toFixed(1)}s
                    </span>
                  </motion.div>
                )}

                {!started && (
                  <p className="mt-4 font-mono text-xs text-[#D92B1E] font-bold uppercase tracking-wider animate-pulse">
                    ▶ Click anywhere on the paper & begin typing…
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Right: Vintage red analog WPM dial (0–100 WPM) */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-[360px] bg-[#D92B1E] border-4 border-[#141210] rounded-t-[170px] rounded-b-3xl p-6 pb-6 brutal-shadow-lg text-[#F5EFE1]">
              <div className="bg-[#FFFDF7] border-4 border-[#141210] rounded-full aspect-square p-2 relative shadow-inner flex items-center justify-center">
                <svg viewBox="0 0 240 240" className="w-full h-full">
                  <path
                    d={describeArc(ARC_R, START_DEG, START_DEG + SWEEP_DEG)}
                    fill="none"
                    stroke="#E7DEC9"
                    strokeWidth="14"
                    strokeLinecap="round"
                  />
                  <path
                    d={describeArc(ARC_R, START_DEG + (30 / MAX_WPM) * SWEEP_DEG, START_DEG + (45 / MAX_WPM) * SWEEP_DEG)}
                    fill="none"
                    stroke="#F2B705"
                    strokeWidth="14"
                    opacity="0.75"
                  />
                  <path
                    d={describeArc(ARC_R, START_DEG + (45 / MAX_WPM) * SWEEP_DEG, START_DEG + SWEEP_DEG)}
                    fill="none"
                    stroke="#135E3A"
                    strokeWidth="14"
                    strokeLinecap="round"
                    opacity="0.85"
                  />

                  {Array.from({ length: 11 }).map((_, i) => {
                    const deg = START_DEG + (i / 10) * SWEEP_DEG;
                    const major = i % 2 === 0;
                    const p1 = polar(ARC_R - (major ? 12 : 8), deg);
                    const p2 = polar(ARC_R + 6, deg);
                    const lbl = polar(ARC_R - 29, deg);
                    return (
                      <g key={i}>
                        <line
                          x1={p1.x}
                          y1={p1.y}
                          x2={p2.x}
                          y2={p2.y}
                          stroke="#141210"
                          strokeWidth={major ? 3 : 1.8}
                          strokeLinecap="round"
                        />
                        {major && (
                          <text
                            x={lbl.x}
                            y={lbl.y + 4}
                            textAnchor="middle"
                            fill="#141210"
                            fontFamily="Courier Prime, monospace"
                            fontSize="11.5"
                            fontWeight="700"
                          >
                            {i * 10}
                          </text>
                        )}
                      </g>
                    );
                  })}

                  <text
                    x={CX}
                    y={180}
                    textAnchor="middle"
                    fill="#141210"
                    fontFamily="Anton, sans-serif"
                    fontSize="14.5"
                    letterSpacing="2"
                  >
                    RAVINDRA WPM
                  </text>
                  <text
                    x={CX}
                    y={195}
                    textAnchor="middle"
                    fill="#D92B1E"
                    fontFamily="Courier Prime, monospace"
                    fontSize="9"
                    fontWeight="700"
                  >
                    {mode === 'words' ? 'REAL WORDS / MIN' : '5-CHAR EXAM NET WPM'}
                  </text>

                  <g
                    transform={`rotate(${needleAngle} ${CX} ${CY})`}
                    style={{ transition: 'transform 0.2s cubic-bezier(0.22, 1, 0.36, 1)' }}
                  >
                    <line x1={CX} y1={CY + 14} x2={CX} y2={CY} stroke="#141210" strokeWidth="6" strokeLinecap="round" />
                    <polygon
                      points={`${CX - 3.5},${CY} ${CX + 3.5},${CY} ${CX},${CY - 70}`}
                      fill="#D92B1E"
                      stroke="#141210"
                      strokeWidth="1.2"
                      strokeLinejoin="round"
                    />
                  </g>

                  <circle cx={CX} cy={CY} r="10" fill="#141210" />
                  <circle cx={CX} cy={CY} r="3.8" fill="#F2B705" />
                </svg>
              </div>

              {/* Digital mechanical counter readout */}
              <div className="mt-5 grid grid-cols-3 gap-2 text-center">
                <div className="bg-[#141210] rounded-xl p-2.5 border-2 border-[#141210]">
                  <div className="poster-type text-3xl text-[#F2B705] tabular-nums">{displayWpm}</div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#F5EFE1]/75">
                    {mode === 'words' ? 'Words/Min' : 'Exam WPM'}
                  </div>
                </div>
                <div className="bg-[#141210] rounded-xl p-2.5 border-2 border-[#141210]">
                  <div className="poster-type text-3xl text-[#F5EFE1] tabular-nums">{correctWords}</div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#F5EFE1]/75">
                    Words OK
                  </div>
                </div>
                <div className="bg-[#141210] rounded-xl p-2.5 border-2 border-[#141210]">
                  <div className="poster-type text-3xl text-[#F5EFE1] tabular-nums">{accuracy}%</div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#F5EFE1]/75">
                    Accuracy
                  </div>
                </div>
              </div>

              {/* Transparent live math line so users can verify the exact calculation */}
              <div className="mt-3 text-center font-mono text-[11px] bg-[#141210]/30 rounded-lg py-1.5 px-2 text-[#F5EFE1]">
                {formulaNote}
              </div>
              {keystrokes > 0 && (
                <div className="mt-1 text-center font-mono text-[10px] opacity-80">
                  {keystrokes} total keys • {wrongChars} error{wrongChars === 1 ? '' : 's'}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
