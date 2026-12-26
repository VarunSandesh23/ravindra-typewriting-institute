import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, RotateCcw, Stamp, MessageCircle, Phone, MessageSquare, Copy, Check } from 'lucide-react';
import { INSTITUTE_CONTACT, type CourseCard } from '../data/institute';
import { typewriterAudio } from '../utils/sound';

type SendChannel = 'whatsapp' | 'sms' | 'both';

interface EnrollAndStampProps {
  selectedCourses: CourseCard[];
  preferredBatch: string;
  onRemoveCourse: (id: string) => void;
}

function buildSmsUrl(phoneE164: string, body: string) {
  const isIOS =
    typeof navigator !== 'undefined' &&
    /iPad|iPhone|iPod/.test(navigator.userAgent);
  const sep = isIOS ? '&' : '?';
  return `sms:${phoneE164}${sep}body=${encodeURIComponent(body)}`;
}

export function EnrollAndStamp({
  selectedCourses,
  preferredBatch,
  onRemoveCourse,
}: EnrollAndStampProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [goal, setGoal] = useState('English Senior (45 WPM)');
  const [message, setMessage] = useState('');
  const [channel, setChannel] = useState<SendChannel>('both');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [sending, setSending] = useState(false);
  const [serverStatus, setServerStatus] = useState<'idle' | 'sent' | 'direct_only'>('idle');

  const total = selectedCourses.reduce((sum, c) => sum + c.price, 0);
  const activeBatch = preferredBatch || 'Early Bell (06:30 – 08:30 AM)';

  const buildMessageText = () => {
    const lines = [
      `Hello ${INSTITUTE_CONTACT.name}!`,
      ``,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Goal: ${goal}`,
      `Preferred Batch: ${activeBatch}`,
    ];
    if (selectedCourses.length > 0) {
      lines.push(`Courses: ${selectedCourses.map((c) => `${c.name} (₹${c.price})`).join(', ')}`);
      lines.push(`Estimated Fee: ₹${total}`);
    }
    if (message.trim()) {
      lines.push(`Message: ${message.trim()}`);
    }
    return lines.join('\n');
  };

  const fullText = buildMessageText();
  const whatsappUrl = `https://wa.me/${INSTITUTE_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    fullText
  )}`;
  const smsUrl = buildSmsUrl(INSTITUTE_CONTACT.phoneE164, fullText);

  const triggerSms = () => {
    const a = document.createElement('a');
    a.href = smsUrl;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || sending) return;
    setSending(true);
    typewriterAudio.stampThud();

    // Deliver directly from the browser (works on ANY free host — Netlify, GitHub Pages, Cloudflare Pages, or localhost — no Vercel needed!)
    const ntfyTopic = (import.meta.env.VITE_NTFY_TOPIC as string | undefined)?.trim();
    const web3Key = (import.meta.env.VITE_WEB3FORMS_KEY as string | undefined)?.trim();
    let autoSent = false;

    const payload = {
      name: name.trim(),
      phone: phone.trim(),
      goal,
      batch: activeBatch,
      courses: selectedCourses.map((c) => `${c.name} (₹${c.price})`),
      estimatedFee: total,
      message: message.trim(),
    };

    if (ntfyTopic) {
      try {
        const r = await fetch(`https://ntfy.sh/${encodeURIComponent(ntfyTopic)}`, {
          method: 'POST',
          headers: {
            Title: `New Inquiry: ${payload.name} (${payload.phone})`,
            Priority: 'high',
            Tags: 'memo,telephone_receiver',
          },
          body: fullText,
        });
        if (r.ok) autoSent = true;
      } catch {
        // Network error — fall back to WhatsApp / SMS links
      }
    }

    if (web3Key) {
      try {
        const r = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: web3Key,
            subject: `New Inquiry: ${payload.name} (${payload.phone}) — Ravindra Typewriting`,
            from_name: 'Ravindra Institute Website',
            ...payload,
            courses: payload.courses.join(', ') || 'Not specified',
            estimatedFee: payload.estimatedFee ? `₹${payload.estimatedFee}` : '-',
            message: payload.message || '-',
          }),
        });
        if (r.ok) autoSent = true;
      } catch {
        // Network error — fall back to WhatsApp / SMS links
      }
    }

    // Also try optional /api/inquiry endpoint if hosted with serverless functions
    if (!autoSent) {
      try {
        const resp = await fetch('/api/inquiry', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (resp.ok) {
          const data = await resp.json();
          autoSent = Boolean(data?.configured);
        }
      } catch {
        // Pure static hosting without /api/inquiry — fall back cleanly to WhatsApp / SMS
      }
    }

    setServerStatus(autoSent ? 'sent' : 'direct_only');
    setSending(false);
    window.setTimeout(() => typewriterAudio.bell(), 220);
    setSubmitted(true);

    if (channel === 'whatsapp' || channel === 'both') {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    } else if (channel === 'sms') {
      triggerSms();
    }
  };

  const copyMessage = () => {
    navigator.clipboard?.writeText(fullText).catch(() => {});
    typewriterAudio.keyClack(1.2);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section
      id="enroll"
      className="relative py-20 sm:py-28 bg-[#D92B1E] text-[#F5EFE1] overflow-hidden paper-grain"
    >
      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Physical vintage rubber stamp visual */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="relative flex flex-col items-center">
              <motion.img
                src="/images/stamp.png"
                alt="Wooden rubber ink stamp"
                animate={
                  submitted
                    ? { y: [0, -70, 12, 0], rotate: [-4, 0, -6, -3], scale: [1, 1.05, 0.96, 1] }
                    : { y: [0, -8, 0], rotate: [-3, -1, -3] }
                }
                transition={
                  submitted
                    ? { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
                    : { duration: 3.8, repeat: Infinity, ease: 'easeInOut' }
                }
                className="w-48 sm:w-60 h-auto object-contain cutout-shadow select-none pointer-events-none"
              />
              <div className="mt-4 bg-[#FFFDF7] text-[#141210] px-6 py-4 rounded-xl border-4 border-[#141210] brutal-shadow-lg -rotate-2 max-w-xs w-full text-center relative">
                <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#141210]/60">
                  Admission Desk
                </div>
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="stamped"
                      initial={{ scale: 2.2, opacity: 0, rotate: -18 }}
                      animate={{ scale: 1, opacity: 1, rotate: -6 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 16 }}
                      className="mt-2 inline-block border-4 border-[#D92B1E] text-[#D92B1E] poster-type text-4xl px-4 py-1 rounded"
                    >
                      ADMITTED
                    </motion.div>
                  ) : (
                    <motion.div
                      key="pending"
                      className="mt-2 inline-block border-2 border-dashed border-[#141210]/35 text-[#141210]/45 font-mono text-sm font-bold px-4 py-1.5 rounded uppercase"
                    >
                      Ready to stamp
                    </motion.div>
                  )}
                </AnimatePresence>
                <a
                  href={`tel:${INSTITUTE_CONTACT.phoneE164}`}
                  className="mt-3 flex items-center justify-center gap-1.5 font-mono text-xs font-bold text-[#135E3A] hover:underline"
                >
                  <Phone className="w-3.5 h-3.5" />
                  {INSTITUTE_CONTACT.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          {/* Right: Receipt & form */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.div
                  key="form"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -24, opacity: 0 }}
                  className="bg-[#FFFDF7] text-[#141210] rounded-2xl border-4 border-[#141210] brutal-shadow-lg p-6 sm:p-8"
                >
                  <div className="flex flex-wrap items-end justify-between gap-2 border-b-2 border-[#141210] pb-4 mb-5">
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#D92B1E] font-bold">
                        Batch #48 Slip
                      </p>
                      <h2 className="poster-type text-4xl sm:text-5xl leading-none mt-1">
                        Where do we seat you?
                      </h2>
                    </div>
                    <span className="font-mono text-xs bg-[#F2B705] px-2.5 py-1 rounded border border-[#141210] font-bold">
                      Free Trial Included
                    </span>
                  </div>

                  {/* Selected courses summary */}
                  {selectedCourses.length > 0 && (
                    <div className="mb-5 bg-[#EFE6D2] rounded-xl p-3.5 border-2 border-[#141210]/15">
                      <div className="font-mono text-[10px] uppercase tracking-widest text-[#141210]/65 mb-2">
                        Added Courses ({selectedCourses.length})
                      </div>
                      <div className="space-y-1.5">
                        {selectedCourses.map((c) => (
                          <div key={c.id} className="flex items-center justify-between text-sm font-bold">
                            <span>{c.name}</span>
                            <div className="flex items-center gap-2">
                              <span className="font-mono">₹{c.price}</span>
                              <button
                                type="button"
                                onClick={() => onRemoveCourse(c.id)}
                                className="text-[#D92B1E] hover:scale-110 cursor-pointer"
                                aria-label={`Remove ${c.name}`}
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="border-t border-dashed border-[#141210]/30 mt-2.5 pt-2 flex justify-between font-mono text-sm font-bold">
                        <span>Estimated Fee</span>
                        <span className="text-[#D92B1E]">₹{total}</span>
                      </div>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <label className="block">
                        <span className="font-mono text-xs font-bold uppercase tracking-wider">Full Name</span>
                        <input
                          required
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Karthik Sundar"
                          className="mt-1.5 w-full px-4 py-3 rounded-lg border-2 border-[#141210] bg-white font-mono text-sm focus:outline-none focus:ring-2 focus:ring-[#D92B1E]"
                        />
                      </label>
                      <label className="block">
                        <span className="font-mono text-xs font-bold uppercase tracking-wider">Your Phone / WhatsApp</span>
                        <input
                          required
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="e.g. 98765 43210"
                          className="mt-1.5 w-full px-4 py-3 rounded-lg border-2 border-[#141210] bg-white font-mono text-sm focus:outline-none focus:ring-2 focus:ring-[#D92B1E]"
                        />
                      </label>
                    </div>

                    <label className="block">
                      <span className="font-mono text-xs font-bold uppercase tracking-wider">Target Exam / Goal</span>
                      <select
                        value={goal}
                        onChange={(e) => setGoal(e.target.value)}
                        className="mt-1.5 w-full px-4 py-3 rounded-lg border-2 border-[#141210] bg-white font-mono text-sm focus:outline-none focus:ring-2 focus:ring-[#D92B1E]"
                      >
                        <option>English Junior (30 WPM)</option>
                        <option>English Senior (45 WPM)</option>
                        <option>Shorthand / Steno (80–100 WPM)</option>
                        <option>SSC / State Board PC Typing Test</option>
                        <option>Free Baseline Speed Demo</option>
                      </select>
                    </label>

                    <label className="block">
                      <span className="font-mono text-xs font-bold uppercase tracking-wider">Message (optional)</span>
                      <textarea
                        rows={2}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Ask about batch timings, demo class, fees..."
                        className="mt-1.5 w-full px-4 py-2.5 rounded-lg border-2 border-[#141210] bg-white font-mono text-sm focus:outline-none focus:ring-2 focus:ring-[#D92B1E] resize-none"
                      />
                    </label>

                    {/* Choose delivery app directly */}
                    <div>
                      <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#141210]/70">
                        Send to {INSTITUTE_CONTACT.phoneDisplay} via
                      </span>
                      <div className="grid grid-cols-3 gap-2 mt-1.5">
                        {([
                          { id: 'both', label: 'WhatsApp + SMS' },
                          { id: 'whatsapp', label: 'WhatsApp' },
                          { id: 'sms', label: 'SMS Only' },
                        ] as const).map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => {
                              typewriterAudio.keyClack(1.08);
                              setChannel(opt.id);
                            }}
                            className={`px-2 py-2 rounded-lg font-mono text-[11px] font-bold uppercase border-2 border-[#141210] transition-all cursor-pointer ${
                              channel === opt.id
                                ? 'bg-[#141210] text-[#F2B705]'
                                : 'bg-[#EFE6D2] text-[#141210] hover:bg-[#F2B705]/40'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="font-mono text-xs text-[#141210]/70">
                      Preferred Shift:{' '}
                      <strong className="text-[#141210]">{activeBatch}</strong>
                    </div>

                    <button
                      type="submit"
                      disabled={sending}
                      className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-[#D92B1E] text-[#F5EFE1] poster-type text-2xl tracking-wider border-2 border-[#141210] brutal-shadow hover:-translate-y-0.5 hover:bg-[#b51f14] transition-all cursor-pointer disabled:opacity-60"
                    >
                      <Stamp className="w-6 h-6" />
                      {sending
                        ? 'Sending...'
                        : channel === 'sms'
                        ? 'Stamp & Send SMS'
                        : channel === 'whatsapp'
                        ? 'Stamp & Send WhatsApp'
                        : 'Stamp & Send Message'}
                    </button>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="receipt"
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="bg-[#FFFDF7] text-[#141210] rounded-2xl border-4 border-[#141210] brutal-shadow-lg p-7 sm:p-9 ruled-paper"
                >
                  <div className="flex items-start justify-between gap-4 border-b-2 border-[#141210] pb-4">
                    <div>
                      <p className="font-mono text-xs text-[#135E3A] font-bold uppercase tracking-widest">
                        Slip Logged & Stamped
                      </p>
                      <h3 className="poster-type text-5xl leading-none mt-1">All booked.</h3>
                    </div>
                    <span className="font-mono text-xs bg-[#141210] text-[#F2B705] px-3 py-1 rounded">
                      #RAV-{String(name.length * 142 + 408)}
                    </span>
                  </div>

                  <div className="mt-5 space-y-2.5 font-mono text-sm">
                    <div className="flex justify-between">
                      <span className="text-[#141210]/65">Candidate</span>
                      <span className="font-bold">{name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#141210]/65">Phone</span>
                      <span className="font-bold">{phone}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#141210]/65">Track</span>
                      <span className="font-bold">{goal}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#141210]/65">Batch</span>
                      <span className="font-bold">{activeBatch}</span>
                    </div>
                    {message.trim() && (
                      <div className="flex justify-between gap-4">
                        <span className="text-[#141210]/65 shrink-0">Message</span>
                        <span className="font-bold text-right">{message.trim()}</span>
                      </div>
                    )}
                    {selectedCourses.length > 0 && (
                      <div className="flex justify-between border-t border-dashed border-[#141210]/30 pt-2">
                        <span className="text-[#141210]/65">Est. Monthly</span>
                        <span className="font-bold text-[#D92B1E]">₹{total}</span>
                      </div>
                    )}
                  </div>

                  <p className="mt-5 text-sm text-[#141210]/85">
                    {serverStatus === 'sent' ? (
                      <>
                        ✅ <strong>Sent automatically to Ravindra Institute!</strong> You can also tap below to chat directly on <strong>{INSTITUTE_CONTACT.phoneDisplay}</strong>:
                      </>
                    ) : (
                      <>
                        Tap below to send this slip to <strong>{INSTITUTE_CONTACT.phoneDisplay}</strong>.{' '}
                        <span className="text-[#D92B1E] font-medium">
                          (Note: SMS opens your phone’s Messages app — on a desktop computer, use WhatsApp or Copy Text.)
                        </span>
                      </>
                    )}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2.5">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-[#135E3A] text-[#F5EFE1] font-mono text-xs font-bold uppercase border-2 border-[#141210] brutal-shadow-sm hover:-translate-y-0.5 transition-transform"
                    >
                      <MessageCircle className="w-4 h-4" />
                      WhatsApp
                    </a>
                    <a
                      href={smsUrl}
                      className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-[#F2B705] text-[#141210] font-mono text-xs font-bold uppercase border-2 border-[#141210] brutal-shadow-sm hover:-translate-y-0.5 transition-transform"
                    >
                      <MessageSquare className="w-4 h-4" />
                      Send SMS
                    </a>
                    <a
                      href={`tel:${INSTITUTE_CONTACT.phoneE164}`}
                      className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-[#1D4ED8] text-[#F5EFE1] font-mono text-xs font-bold uppercase border-2 border-[#141210] brutal-shadow-sm hover:-translate-y-0.5 transition-transform"
                    >
                      <Phone className="w-4 h-4" />
                      Call
                    </a>
                    <button
                      type="button"
                      onClick={copyMessage}
                      className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-[#EFE6D2] text-[#141210] font-mono text-xs font-bold uppercase border-2 border-[#141210] brutal-shadow-sm cursor-pointer hover:-translate-y-0.5 transition-transform"
                    >
                      {copied ? <Check className="w-4 h-4 text-[#135E3A]" /> : <Copy className="w-4 h-4" />}
                      {copied ? 'Copied' : 'Copy Text'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        typewriterAudio.pageFlip();
                        setSubmitted(false);
                        setServerStatus('idle');
                        setName('');
                        setPhone('');
                        setMessage('');
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-[#141210] text-[#F5EFE1] font-mono text-xs font-bold uppercase cursor-pointer hover:bg-[#D92B1E] transition-colors"
                    >
                      <RotateCcw className="w-4 h-4" />
                      New slip
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
