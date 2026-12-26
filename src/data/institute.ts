export const INSTITUTE_CONTACT = {
  name: 'Ravindra Typewriting & Shorthand Institute',
  phoneDisplay: '9014715198',
  phoneE164: '+919014715198',
  whatsappNumber: '919014715198',
};

export interface HeroSlide {
  id: string;
  word: string;
  bg: string;
  textColor: string;
  accentBg: string;
  accentText: string;
  statValue: string;
  statLabel: string;
  subtitle: string;
  fee: string;
  cta: string;
  imageType: 'typewriter' | 'ribbon' | 'stopwatch' | 'stamp';
  tag: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'speed',
    word: 'SPEED',
    bg: '#D92B1E',
    textColor: '#F5EFE1',
    accentBg: '#F2B705',
    accentText: '#141210',
    statValue: '45 WPM',
    statLabel: 'Senior Grade Target',
    subtitle: 'Forty-five words a minute. Zero looking down. Muscle memory built on real keys.',
    fee: '₹899',
    cta: 'Join next batch',
    imageType: 'typewriter',
    tag: 'Govt Approved Drills',
  },
  {
    id: 'rhythm',
    word: 'RAVINDRA',
    bg: '#135E3A',
    textColor: '#F5EFE1',
    accentBg: '#F2B705',
    accentText: '#141210',
    statValue: '100%',
    statLabel: 'Mechanical + PC Hybrid',
    subtitle: 'Learn finger discipline on real iron typebars, then fly on modern exam keyboards.',
    fee: '₹1,199',
    cta: 'Explore syllabus',
    imageType: 'ribbon',
    tag: 'Fresh Ribbon Daily',
  },
  {
    id: 'timing',
    word: 'SHARP',
    bg: '#F2B705',
    textColor: '#141210',
    accentBg: '#D92B1E',
    accentText: '#F5EFE1',
    statValue: '10 MIN',
    statLabel: 'Timed Speed Trials',
    subtitle: 'Daily stopwatch drills matching exact State Board, SSC, and Court exam pressure.',
    fee: '₹699',
    cta: 'Try live typing test',
    imageType: 'stopwatch',
    tag: 'Clocked Accuracy',
  },
  {
    id: 'certified',
    word: 'STAMP',
    bg: '#1D4ED8',
    textColor: '#F5EFE1',
    accentBg: '#F2B705',
    accentText: '#141210',
    statValue: '99.2%',
    statLabel: 'First-Attempt Pass Rate',
    subtitle: 'Letter formatting, statement tables, shorthand transcription—checked & stamped daily.',
    fee: '₹1,499',
    cta: 'Book free demo',
    imageType: 'stamp',
    tag: 'Batch #48 Open',
  },
];

export interface TypewriterLayer {
  id: string;
  name: string;
  spec: string;
  parts: number;
  weightKg: number;
  detail: string;
}

export const TYPEWRITER_LAYERS: TypewriterLayer[] = [
  { id: 'base', name: 'Rubber Feet & Chassis', spec: 'Cast iron', parts: 24, weightKg: 1.8, detail: 'Deadens desk vibration at 50+ WPM' },
  { id: 'frame', name: 'Outer Body Shell', spec: 'Enamel steel', parts: 38, weightKg: 3.1, detail: 'Matte signal finish, built for 60 yrs' },
  { id: 'keybed', name: 'Key Lever Basket', spec: '44 levers', parts: 96, weightKg: 3.9, detail: 'Even spring weight trains every finger' },
  { id: 'typebars', name: 'Steel Typebar Arc', spec: 'Hardened alloy', parts: 184, weightKg: 4.5, detail: 'Crisp strike arc — no jamming on speed' },
  { id: 'ribbon', name: 'Dual-Color Ink Ribbon', spec: 'Black / Red', parts: 222, weightKg: 4.8, detail: 'Auto-reverse spools for clean dark print' },
  { id: 'platen', name: 'Platen Roller & Carriage', spec: 'Vulcanized rubber', parts: 278, weightKg: 5.7, detail: 'Precision line feed & carriage bell' },
  { id: 'paper', name: 'Exam Bond Sheet', spec: '75 GSM A4', parts: 312, weightKg: 6.4, detail: '10-minute timed speed & letter layout' },
];

export interface SyllabusSpread {
  id: string;
  tab: string;
  color: string;
  accent: string;
  headline: string;
  subline: string;
  items: { title: string; duration: string; speed: string; fee: string }[];
  note: string;
}

export const SYLLABUS_SPREADS: SyllabusSpread[] = [
  {
    id: 'junior',
    tab: 'Junior',
    color: '#D92B1E',
    accent: '#F2B705',
    headline: 'Junior\nGrade',
    subline: 'Build rock-solid touch typing from scratch.',
    items: [
      { title: 'Home Row & Finger Map', duration: 'Week 1–3', speed: '12 WPM', fee: 'Incl.' },
      { title: 'Full Alphabet & Symbols', duration: 'Week 4–7', speed: '20 WPM', fee: 'Incl.' },
      { title: 'Simple Business Letters', duration: 'Week 8–10', speed: '26 WPM', fee: 'Incl.' },
      { title: 'English Lower Exam Prep', duration: 'Week 11–12', speed: '30 WPM', fee: '₹899/mo' },
    ],
    note: 'Perfect for absolute beginners & students.',
  },
  {
    id: 'senior',
    tab: 'Senior',
    color: '#135E3A',
    accent: '#F2B705',
    headline: 'Senior\nGrade',
    subline: 'Command 45 WPM with court-ready formatting.',
    items: [
      { title: 'Speed Drills & Rhythm', duration: 'Week 1–4', speed: '35 WPM', fee: 'Incl.' },
      { title: 'Tabular Statements', duration: 'Week 5–8', speed: '40 WPM', fee: 'Incl.' },
      { title: 'Official Govt Memos', duration: 'Week 9–12', speed: '43 WPM', fee: 'Incl.' },
      { title: 'English Higher Mock Tests', duration: 'Week 13–16', speed: '45 WPM', fee: '₹1,099/mo' },
    ],
    note: 'Includes 20 graded mock exam papers.',
  },
  {
    id: 'steno',
    tab: 'Steno',
    color: '#F2B705',
    accent: '#D92B1E',
    headline: 'Shorthand\n& Steno',
    subline: 'Capture live speech at 80–120 words a minute.',
    items: [
      { title: 'Pitman Consonants & Vowels', duration: 'Month 1–2', speed: '40 WPM', fee: 'Incl.' },
      { title: 'Grammalogues & Phrases', duration: 'Month 3–4', speed: '60 WPM', fee: 'Incl.' },
      { title: 'Live Audio Dictation', duration: 'Month 5–6', speed: '80 WPM', fee: 'Incl.' },
      { title: 'SSC / High Court Steno', duration: 'Batch Pro', speed: '100 WPM', fee: '₹1,499/mo' },
    ],
    note: 'Dedicated dictation cabin & audio tapes.',
  },
  {
    id: 'govt',
    tab: 'Govt Exams',
    color: '#1D4ED8',
    accent: '#F2B705',
    headline: 'Computer\n& Exams',
    subline: 'Translate mechanical mastery to CBT keyboards.',
    items: [
      { title: 'SSC CGL / CHSL DEST', duration: '6 Weeks', speed: '35 WPM', fee: '₹799' },
      { title: 'State Board / TNPSC / KPSC', duration: '8 Weeks', speed: '45 WPM', fee: '₹999' },
      { title: 'Railways NTPC Typing Test', duration: '6 Weeks', speed: '30 WPM', fee: '₹799' },
      { title: 'Bilingual (Eng + Regional)', duration: '12 Weeks', speed: '35 WPM', fee: '₹1,299' },
    ],
    note: 'Real exam-interface software with error logs.',
  },
];

export interface CourseCard {
  id: string;
  category: 'typewriting' | 'shorthand' | 'combos';
  name: string;
  subtitle: string;
  speedTag: string;
  price: number;
  unit: string;
  accent: string;
  badge?: string;
}

export const COURSE_CARDS: CourseCard[] = [
  { id: 'c1', category: 'typewriting', name: 'Junior English', subtitle: 'Foundation touch typing + home row drills', speedTag: '30 WPM', price: 899, unit: '/mo', accent: '#D92B1E', badge: 'Popular' },
  { id: 'c2', category: 'typewriting', name: 'Senior English', subtitle: 'Statements, letters & high-speed endurance', speedTag: '45 WPM', price: 1099, unit: '/mo', accent: '#135E3A', badge: 'Best Seller' },
  { id: 'c3', category: 'typewriting', name: 'Speed Clinic', subtitle: 'Error-cut workshop for 35→55 WPM jump', speedTag: '55 WPM', price: 699, unit: '4 wks', accent: '#F2B705' },
  { id: 'c4', category: 'typewriting', name: 'PC Exam Lab', subtitle: 'Real SSC / State Board mock software', speedTag: '35+ WPM', price: 799, unit: '6 wks', accent: '#1D4ED8' },
  { id: 'c5', category: 'shorthand', name: 'Pitman Lower', subtitle: 'Core strokes, hooks & live 60 WPM audio', speedTag: '80 WPM', price: 1299, unit: '/mo', accent: '#D92B1E' },
  { id: 'c6', category: 'shorthand', name: 'High Court Steno', subtitle: 'Legal dictation + clean transcription', speedTag: '100 WPM', price: 1499, unit: '/mo', accent: '#135E3A', badge: 'Pro Track' },
  { id: 'c7', category: 'shorthand', name: 'Dictation Boot', subtitle: 'Twice-daily timed unseen passage reading', speedTag: '90 WPM', price: 899, unit: '4 wks', accent: '#1D4ED8' },
  { id: 'c8', category: 'combos', name: 'Dual Track', subtitle: 'English Senior + PC Speed Exam Lab', speedTag: '45 WPM', price: 1499, unit: '/mo', accent: '#D92B1E', badge: 'Save ₹400' },
  { id: 'c9', category: 'combos', name: 'Officer Bundle', subtitle: 'Senior Typing + Shorthand + Mock Tests', speedTag: '100 WPM', price: 2199, unit: '/mo', accent: '#135E3A', badge: 'All-In' },
  { id: 'c10', category: 'combos', name: 'Exam Crash Pass', subtitle: '30-day intensive daily double session', speedTag: 'Exam Ready', price: 1699, unit: '1 mo', accent: '#F2B705' },
];

export interface BatchSpool {
  id: string;
  label: string;
  time: string;
  seats: number;
  fee: string;
  color: string;
  desc: string;
  days: string;
  ratio: string;
}

export const BATCH_SPOOLS: BatchSpool[] = [
  {
    id: 'morning',
    label: 'Early Bell',
    time: '06:30 – 08:30 AM',
    seats: 4,
    fee: '₹899',
    color: '#135E3A',
    desc: 'Cool morning silence, crisp mechanical drills before college or office hours.',
    days: 'Mon – Sat',
    ratio: '1 Machine : 1 Student',
  },
  {
    id: 'day',
    label: 'Midday Press',
    time: '11:00 – 01:00 PM',
    seats: 7,
    fee: '₹799',
    color: '#1D4ED8',
    desc: 'Steady afternoon pace with extended tutor feedback on posture and margin math.',
    days: 'Mon – Fri',
    ratio: '1 Machine : 1 Student',
  },
  {
    id: 'evening',
    label: 'Rush Hour',
    time: '05:30 – 07:30 PM',
    seats: 2,
    fee: '₹999',
    color: '#D92B1E',
    desc: 'Our most energetic batch. Full room clack, competitive 10-minute timed heat rounds.',
    days: 'Mon – Sat',
    ratio: 'Timed Mock Daily',
  },
  {
    id: 'weekend',
    label: 'Weekend Express',
    time: '09:00 – 12:30 PM',
    seats: 5,
    fee: '₹1,099',
    color: '#F2B705',
    desc: 'Built for working professionals aiming to crack SSC or State typing exams fast.',
    days: 'Sat & Sun',
    ratio: 'Intensive 3.5 hrs',
  },
];

export const OFFER_BANNERS = [
  {
    id: 'demo',
    bg: '#D92B1E',
    fg: '#F5EFE1',
    accent: '#F2B705',
    kicker: 'First Visit Offer',
    headline: 'FREE DEMO CLASS',
    copy: 'Sit at a real mechanical machine, test your baseline WPM, and get a custom speed roadmap.',
    code: 'RAVINDRA',
  },
  {
    id: 'crash',
    bg: '#F2B705',
    fg: '#141210',
    accent: '#D92B1E',
    kicker: 'Exam Season Special',
    headline: '30-DAY SPEED SPRINT',
    copy: 'Double sessions every day + 15 graded board-format statement sheets checked with red ink.',
    code: 'BELL30',
  },
  {
    id: 'student',
    bg: '#135E3A',
    fg: '#F5EFE1',
    accent: '#F2B705',
    kicker: 'Bring a Benchmate',
    headline: 'DOUBLE ENROLL 20% OFF',
    copy: 'Sign up with a friend for Junior or Senior grade and both get a fresh cotton ribbon free.',
    code: 'DUOKEY',
  },
  {
    id: 'lab',
    bg: '#1D4ED8',
    fg: '#F5EFE1',
    accent: '#F2B705',
    kicker: 'Hybrid Guarantee',
    headline: 'ZERO TO 45 WPM',
    copy: 'Unlimited extra practice hours on our PC exam simulators during the final 3 weeks.',
    code: 'PASS45',
  },
];

export const TYPING_SNIPPETS = [
  'The quick rhythmic clack of brass keys teaches steady breath, clean posture, and calm speed under exam pressure.',
  'Touch typing frees the mind from the keyboard so every word flows straight from thought onto crisp white paper.',
  'Strike each lever evenly from the home row, swing the carriage on the bell, and keep your eyes glued to the copy.',
  'Precision comes first and velocity follows closely behind; master zero errors and forty-five words a minute arrives naturally.',
];

export const GALLERY_MOMENTS = [
  {
    id: 'hands',
    image: '/images/hands.jpg',
    title: 'Eyes off\nthe keys.',
    caption: 'Every finger owns its lane. Home row discipline builds speed that lasts a lifetime.',
  },
  {
    id: 'typebars',
    image: '/images/corona.jpg',
    title: 'Real iron.\nReal feedback.',
    caption: 'Mechanical levers strengthen your stroke so modern keyboards feel effortless.',
  },
  {
    id: 'steno',
    image: '/images/steno.jpg',
    title: 'Catch every\nsingle word.',
    caption: 'Live chorded shorthand and dictation drills built for court and SSC stenography.',
  },
  {
    id: 'classroom',
    image: '/images/classroom.jpg',
    title: 'Hear the\nwhole room.',
    caption: 'Forty machines clicking in rhythm builds calm focus for real timed hall exams.',
  },
];
