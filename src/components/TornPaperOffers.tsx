import { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, ArrowRight } from 'lucide-react';
import { OFFER_BANNERS } from '../data/institute';
import { typewriterAudio } from '../utils/sound';

// Jagged vertical torn-paper edge SVG used as the real physical rip seam on the moving sheet
function TornEdge({ side, fill = '#F5EFE1' }: { side: 'left' | 'right'; fill?: string }) {
  const path =
    side === 'right'
      ? 'M0,0 L16,0 L28,24 L14,50 L30,78 L12,108 L26,138 L14,168 L32,200 L12,232 L28,262 L14,294 L30,324 L12,356 L26,384 L16,410 L0,410 Z'
      : 'M36,0 L20,0 L8,24 L22,50 L6,78 L24,108 L10,138 L22,168 L4,200 L24,232 L8,262 L22,294 L6,324 L24,356 L10,384 L20,410 L36,410 Z';

  return (
    <svg
      viewBox="0 0 36 410"
      preserveAspectRatio="none"
      className={`h-full w-7 pointer-events-none shrink-0 ${
        side === 'right' ? '-ml-1' : '-mr-1'
      }`}
    >
      {/* Subtle cream paper fiber thickness edge */}
      <path d={path} fill={fill} />
    </svg>
  );
}

function OfferSheetContent({
  offer,
  offerIndex,
  copied,
  isRipping,
  onCopy,
  onRip,
}: {
  offer: (typeof OFFER_BANNERS)[number];
  offerIndex: number;
  copied: boolean;
  isRipping: boolean;
  onCopy: () => void;
  onRip: () => void;
}) {
  return (
    <div
      className="relative w-full h-full flex items-center paper-grain"
      style={{ backgroundColor: offer.bg, color: offer.fg }}
    >
      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 sm:px-14 py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-8">
          <span
            className="inline-block px-3 py-1 rounded font-mono text-xs font-bold uppercase tracking-widest border-2 border-[#141210] mb-4"
            style={{
              backgroundColor: offer.accent,
              color: offer.accent === '#F2B705' ? '#141210' : '#F5EFE1',
            }}
          >
            {offer.kicker}
          </span>
          <h2 className="poster-type text-6xl sm:text-8xl lg:text-[7.2rem] leading-[0.86]">
            {offer.headline}
          </h2>
          <p className="mt-4 text-base sm:text-lg font-medium max-w-xl opacity-95">
            {offer.copy}
          </p>

          <div className="flex flex-wrap items-center gap-3 mt-7">
            <button
              onClick={onCopy}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#F5EFE1] text-[#141210] font-mono text-sm font-bold border-2 border-[#141210] brutal-shadow hover:-translate-y-0.5 transition-transform cursor-pointer"
            >
              <span>CODE: {offer.code}</span>
              {copied ? <Check className="w-4 h-4 text-[#135E3A]" /> : <Copy className="w-4 h-4" />}
            </button>

            <button
              onClick={onRip}
              disabled={isRipping}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#141210] text-[#F5EFE1] font-bold text-xs uppercase tracking-wider border-2 border-[#F5EFE1]/30 hover:bg-[#141210]/85 transition-colors cursor-pointer disabled:opacity-60"
            >
              Rip Next Sheet
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right visual card prop */}
        <div className="lg:col-span-4 flex justify-center lg:justify-end">
          <div className="relative bg-[#F5EFE1] text-[#141210] p-4 rounded-xl border-4 border-[#141210] brutal-shadow-lg rotate-[4deg] max-w-[260px]">
            <img
              src={offerIndex % 2 === 0 ? '/images/ribbon.png' : '/images/stopwatch.png'}
              alt="Typewriter offer prop"
              className="w-48 h-40 object-contain mx-auto"
            />
            <div className="border-t-2 border-dashed border-[#141210]/30 pt-2 mt-2 flex items-center justify-between font-mono text-xs font-bold">
              <span>COUPON #{offerIndex + 1}</span>
              <span className="text-[#D92B1E]">{offer.code}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function TornPaperOffers() {
  const [idx, setIdx] = useState(0);
  const [leaving, setLeaving] = useState<{ offerIdx: number; id: number } | null>(null);
  const [copied, setCopied] = useState(false);

  const ripTo = (nextIdx: number) => {
    if (leaving || nextIdx === idx) return;
    typewriterAudio.pageFlip();
    const prev = idx;
    setLeaving({ offerIdx: prev, id: Date.now() });
    setIdx(nextIdx);
    setCopied(false);
    // Clear leaving sheet cleanly after the smooth tear-off completes
    window.setTimeout(() => {
      setLeaving(null);
    }, 780);
  };

  const nextOffer = () => ripTo((idx + 1) % OFFER_BANNERS.length);

  const copyCode = () => {
    navigator.clipboard?.writeText(OFFER_BANNERS[idx].code).catch(() => {});
    typewriterAudio.stampThud();
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const currentOffer = OFFER_BANNERS[idx];

  return (
    <section id="offers" className="relative bg-[#141210] overflow-hidden border-y-4 border-[#141210]">
      {/* Top perforated tractor-feed strip */}
      <div className="h-7 bg-[#F5EFE1] border-b-2 border-dashed border-[#141210]/40 flex items-center justify-between px-4 relative z-30">
        <div className="w-full h-full tractor-holes opacity-75" />
      </div>

      {/* Layered physical paper stack: next offer sits ready underneath while top sheet tears away */}
      <div
        className="relative min-h-[430px] sm:min-h-[480px] overflow-hidden"
        style={{ backgroundColor: currentOffer.bg }}
      >
        {/* Base sheet (already fully visible underneath — zero blank flash!) */}
        <div className="absolute inset-0 z-10">
          <OfferSheetContent
            offer={currentOffer}
            offerIndex={idx}
            copied={copied}
            isRipping={Boolean(leaving)}
            onCopy={copyCode}
            onRip={nextOffer}
          />
        </div>

        {/* Leaving sheet physically ripping away to the left with jagged paper edge + cast shadow */}
        {leaving && (
          <motion.div
            key={leaving.id}
            initial={{ x: '0%', y: '0%', rotate: 0 }}
            animate={{ x: '-112%', y: '6%', rotate: -4.2 }}
            transition={{
              duration: 0.72,
              ease: [0.36, 0.02, 0.24, 1],
            }}
            style={{
              transformOrigin: 'left bottom',
              filter: 'drop-shadow(18px 8px 26px rgba(10, 8, 6, 0.52))',
            }}
            className="absolute inset-0 z-20 flex items-stretch pointer-events-none"
          >
            <div className="flex-1 h-full overflow-hidden">
              <OfferSheetContent
                offer={OFFER_BANNERS[leaving.offerIdx]}
                offerIndex={leaving.offerIdx}
                copied={false}
                isRipping={true}
                onCopy={() => {}}
                onRip={() => {}}
              />
            </div>
            {/* Cream torn-paper jagged border moving right along the ripped edge */}
            <TornEdge side="right" fill="#F5EFE1" />
          </motion.div>
        )}

        {/* Bottom strip selector dots */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
          {OFFER_BANNERS.map((o, i) => (
            <button
              key={o.id}
              onClick={() => ripTo(i)}
              aria-label={`Show offer ${o.headline}`}
              className={`h-2.5 rounded-full border border-[#141210] transition-all cursor-pointer ${
                i === idx ? 'w-10 bg-[#F5EFE1]' : 'w-2.5 bg-[#141210]/45 hover:bg-[#141210]/70'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Bottom perforated tractor-feed strip */}
      <div className="h-7 bg-[#F5EFE1] border-t-2 border-dashed border-[#141210]/40 relative z-30">
        <div className="w-full h-full tractor-holes opacity-75" />
      </div>
    </section>
  );
}
