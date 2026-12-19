export const FESTIVAL_THEME_IDS = [
  'default',
  'diwali',
  'holi',
  'eid',
  'durga-puja',
  'chhath-puja',
  'christmas-new-year',
  'raksha-bandhan',
  'ganesh-chaturthi',
  'janmashtami',
  'makar-sankranti',
  'gurpurab',
  'onam',
  'baisakhi-lohri',
  'maha-shivratri',
  'basant-panchami',
  'karwa-chauth',
] as const;

export type FestivalThemeId = (typeof FESTIVAL_THEME_IDS)[number];

export interface FestivalThemeConfig {
  id: FestivalThemeId;
  name: string;
  tag: string;
  desc: string;
  defaultBanner: string;
  swatches: [string, string, string];
  halo: boolean;
  darkHero?: boolean;
  vars: {
    '--fest-hero-bg': string;
    '--fest-accent': string;
    '--fest-ink': string;
    '--fest-muted': string;
    '--fest-banner-bg': string;
    '--fest-banner-ink': string;
    '--fest-banner-line': string;
    '--fest-halo': string;
  };
}

export const BRAND_NAME = 'WhatsMsg';
export const BRAND_COLOR = '#EA580C';

export const FESTIVAL_THEMES: FestivalThemeConfig[] = [
  {
    id: 'default',
    name: 'Default',
    tag: 'Classic Brand',
    desc: 'Warm cream canvas with WhatsMsg signature orange accents.',
    defaultBanner: '',
    swatches: ['#F5F5F0', '#FFFFFF', '#EA580C'],
    halo: false,
    vars: {
      '--fest-hero-bg': 'linear-gradient(180deg, #F5F5F0 0%, #F5F5F0 58%, #FFFFFF 100%)',
      '--fest-accent': '#EA580C',
      '--fest-ink': '#111418',
      '--fest-muted': '#4B5563',
      '--fest-banner-bg': 'rgba(255, 247, 237, 0.94)',
      '--fest-banner-ink': '#9A3412',
      '--fest-banner-line': 'rgba(234, 88, 12, 0.25)',
      '--fest-halo': 'rgba(245, 245, 240, 0)',
    },
  },
  {
    id: 'diwali',
    name: 'Diwali',
    tag: 'Festival of Lights',
    desc: 'Warm glowing diyas, marigold garlands, subtle rangoli & golden sparkles.',
    defaultBanner: 'Happy Diwali from WhatsMsg — scale your festive WhatsApp campaigns.',
    swatches: ['#FFF4DF', '#F59E0B', '#9A3412'],
    halo: true,
    vars: {
      '--fest-hero-bg': 'linear-gradient(180deg, #FFF4DF 0%, #FDE8C8 56%, #FFFFFF 100%)',
      '--fest-accent': '#C2410C',
      '--fest-ink': '#1C130C',
      '--fest-muted': '#5C4332',
      '--fest-banner-bg': 'rgba(255, 243, 214, 0.95)',
      '--fest-banner-ink': '#9A3412',
      '--fest-banner-line': 'rgba(217, 119, 6, 0.34)',
      '--fest-halo': 'rgba(255, 248, 235, 0.86)',
    },
  },
  {
    id: 'holi',
    name: 'Holi',
    tag: 'Festival of Colours',
    desc: 'Vibrant gulal splashes in pink, yellow, orange and teal along the edges.',
    defaultBanner: 'Happy Holi — celebrate with colourful customer broadcasts.',
    swatches: ['#FDF2F8', '#EC4899', '#F59E0B'],
    halo: true,
    vars: {
      '--fest-hero-bg': 'linear-gradient(180deg, #FDF2F8 0%, #FFF7ED 58%, #FFFFFF 100%)',
      '--fest-accent': '#BE185D',
      '--fest-ink': '#18111A',
      '--fest-muted': '#524356',
      '--fest-banner-bg': 'rgba(253, 242, 248, 0.95)',
      '--fest-banner-ink': '#9D174D',
      '--fest-banner-line': 'rgba(236, 72, 153, 0.32)',
      '--fest-halo': 'rgba(255, 250, 253, 0.88)',
    },
  },
  {
    id: 'eid',
    name: 'Eid',
    tag: 'Eid Mubarak',
    desc: 'Emerald green & warm gold accents with crescent moon and brass lanterns.',
    defaultBanner: 'Eid Mubarak from WhatsMsg — connect with every customer seamlessly.',
    swatches: ['#064E3B', '#D4AF37', '#ECFDF5'],
    halo: true,
    darkHero: true,
    vars: {
      '--fest-hero-bg': 'linear-gradient(180deg, #052E24 0%, #064E3B 62%, #0B3B2E 100%)',
      '--fest-accent': '#FBBF24',
      '--fest-ink': '#F8FAFC',
      '--fest-muted': '#CBD5E1',
      '--fest-banner-bg': 'rgba(6, 78, 59, 0.92)',
      '--fest-banner-ink': '#FDE68A',
      '--fest-banner-line': 'rgba(251, 191, 36, 0.36)',
      '--fest-halo': 'rgba(5, 46, 36, 0.72)',
    },
  },
  {
    id: 'durga-puja',
    name: 'Durga Puja',
    tag: 'Sharodotsav',
    desc: 'Traditional sindoor red & gold border with marigold garlands and kaash phool.',
    defaultBanner: 'Shubho Sharodiya — power your festive alerts with WhatsMsg.',
    swatches: ['#FEF2F2', '#DC2626', '#D97706'],
    halo: true,
    vars: {
      '--fest-hero-bg': 'linear-gradient(180deg, #FEF2F2 0%, #FFFBEB 58%, #FFFFFF 100%)',
      '--fest-accent': '#B91C1C',
      '--fest-ink': '#1C1111',
      '--fest-muted': '#573F3F',
      '--fest-banner-bg': 'rgba(254, 242, 242, 0.95)',
      '--fest-banner-ink': '#991B1B',
      '--fest-banner-line': 'rgba(220, 38, 38, 0.28)',
      '--fest-halo': 'rgba(255, 250, 250, 0.88)',
    },
  },
  {
    id: 'chhath-puja',
    name: 'Chhath Puja',
    tag: 'Surya Arghya',
    desc: 'Warm sunrise orange & golden river glow with sugarcane stalks and diyas.',
    defaultBanner: 'Happy Chhath Puja — wishing peace, prosperity and bright mornings.',
    swatches: ['#FFF7ED', '#F97316', '#EAB308'],
    halo: true,
    vars: {
      '--fest-hero-bg': 'linear-gradient(180deg, #FFEDD5 0%, #FFF7ED 58%, #FFFFFF 100%)',
      '--fest-accent': '#C2410C',
      '--fest-ink': '#1C140D',
      '--fest-muted': '#5C4633',
      '--fest-banner-bg': 'rgba(255, 247, 237, 0.95)',
      '--fest-banner-ink': '#9A3412',
      '--fest-banner-line': 'rgba(249, 115, 22, 0.32)',
      '--fest-halo': 'rgba(255, 249, 242, 0.88)',
    },
  },
  {
    id: 'christmas-new-year',
    name: 'Christmas & New Year',
    tag: 'Festive Season',
    desc: 'Pine branches, winter berries, golden stars & crisp snowflakes.',
    defaultBanner: 'Season Greetings & Happy New Year from WhatsMsg.',
    swatches: ['#F8FAF5', '#15803D', '#B91C1C'],
    halo: true,
    vars: {
      '--fest-hero-bg': 'linear-gradient(180deg, #F0F7F2 0%, #F8FAF5 58%, #FFFFFF 100%)',
      '--fest-accent': '#B91C1C',
      '--fest-ink': '#111814',
      '--fest-muted': '#47554D',
      '--fest-banner-bg': 'rgba(240, 253, 244, 0.95)',
      '--fest-banner-ink': '#166534',
      '--fest-banner-line': 'rgba(21, 128, 61, 0.28)',
      '--fest-halo': 'rgba(248, 252, 248, 0.88)',
    },
  },
  {
    id: 'raksha-bandhan',
    name: 'Raksha Bandhan',
    tag: 'Bond of Love',
    desc: 'Warm festive rose-peach & gold with decorative rakhi motifs.',
    defaultBanner: 'Happy Raksha Bandhan — celebrate the bond with instant updates.',
    swatches: ['#FFF1F2', '#E11D48', '#F59E0B'],
    halo: true,
    vars: {
      '--fest-hero-bg': 'linear-gradient(180deg, #FFF1F2 0%, #FFF7ED 58%, #FFFFFF 100%)',
      '--fest-accent': '#BE123C',
      '--fest-ink': '#1B1114',
      '--fest-muted': '#573F47',
      '--fest-banner-bg': 'rgba(255, 241, 242, 0.95)',
      '--fest-banner-ink': '#9F1239',
      '--fest-banner-line': 'rgba(225, 29, 72, 0.28)',
      '--fest-halo': 'rgba(255, 248, 249, 0.88)',
    },
  },
  {
    id: 'ganesh-chaturthi',
    name: 'Ganesh Chaturthi',
    tag: 'Ganpati Bappa',
    desc: 'Saffron, marigold, temple bells & warm festive glow.',
    defaultBanner: 'Ganpati Bappa Morya — wishing your business auspicious growth.',
    swatches: ['#FFF7ED', '#EA580C', '#FACC15'],
    halo: true,
    vars: {
      '--fest-hero-bg': 'linear-gradient(180deg, #FFF3E0 0%, #FFFBEB 58%, #FFFFFF 100%)',
      '--fest-accent': '#C2410C',
      '--fest-ink': '#1D130B',
      '--fest-muted': '#5C4432',
      '--fest-banner-bg': 'rgba(255, 247, 237, 0.95)',
      '--fest-banner-ink': '#9A3412',
      '--fest-banner-line': 'rgba(234, 88, 12, 0.3)',
      '--fest-halo': 'rgba(255, 250, 244, 0.88)',
    },
  },
  {
    id: 'janmashtami',
    name: 'Janmashtami',
    tag: 'Gokulashtami',
    desc: 'Royal blue & cream with peacock feather, flute & festive gold accents.',
    defaultBanner: 'Happy Janmashtami — automate your festive customer care.',
    swatches: ['#EFF6FF', '#1D4ED8', '#D97706'],
    halo: true,
    vars: {
      '--fest-hero-bg': 'linear-gradient(180deg, #EFF6FF 0%, #FEFCE8 58%, #FFFFFF 100%)',
      '--fest-accent': '#1D4ED8',
      '--fest-ink': '#101626',
      '--fest-muted': '#424E6B',
      '--fest-banner-bg': 'rgba(239, 246, 255, 0.95)',
      '--fest-banner-ink': '#1E40AF',
      '--fest-banner-line': 'rgba(29, 78, 216, 0.28)',
      '--fest-halo': 'rgba(247, 250, 255, 0.88)',
    },
  },
  {
    id: 'makar-sankranti',
    name: 'Makar Sankranti',
    tag: 'Kite Festival',
    desc: 'Sky blue & warm yellow with colorful kites, sugarcane & bunting.',
    defaultBanner: 'Happy Makar Sankranti — soar higher with WhatsMsg APIs.',
    swatches: ['#F0F9FF', '#0284C7', '#F59E0B'],
    halo: true,
    vars: {
      '--fest-hero-bg': 'linear-gradient(180deg, #E0F2FE 0%, #FEF9C3 58%, #FFFFFF 100%)',
      '--fest-accent': '#0369A1',
      '--fest-ink': '#0F172A',
      '--fest-muted': '#475569',
      '--fest-banner-bg': 'rgba(240, 249, 255, 0.95)',
      '--fest-banner-ink': '#075985',
      '--fest-banner-line': 'rgba(2, 132, 199, 0.28)',
      '--fest-halo': 'rgba(247, 252, 255, 0.88)',
    },
  },
  {
    id: 'gurpurab',
    name: 'Gurpurab',
    tag: 'Prakash Purab',
    desc: 'Serene golden glow with marigold garlands, hanging lanterns & soft diyas.',
    defaultBanner: 'Happy Gurpurab — wishing harmony and continued success.',
    swatches: ['#FFFBEB', '#D97706', '#92400E'],
    halo: true,
    vars: {
      '--fest-hero-bg': 'linear-gradient(180deg, #FEF3C7 0%, #FFFBEB 58%, #FFFFFF 100%)',
      '--fest-accent': '#B45309',
      '--fest-ink': '#1C160C',
      '--fest-muted': '#5C4B32',
      '--fest-banner-bg': 'rgba(255, 251, 235, 0.95)',
      '--fest-banner-ink': '#92400E',
      '--fest-banner-line': 'rgba(217, 119, 6, 0.3)',
      '--fest-halo': 'rgba(255, 253, 245, 0.88)',
    },
  },
  {
    id: 'onam',
    name: 'Onam',
    tag: 'Harvest Festival',
    desc: 'Kerala kasavu cream & gold with pookalam floral ring & lamp accents.',
    defaultBanner: 'Happy Onam — harvest more engagement with automated messaging.',
    swatches: ['#FFFDF5', '#D97706', '#15803D'],
    halo: true,
    vars: {
      '--fest-hero-bg': 'linear-gradient(180deg, #FEFCE8 0%, #FFFDF5 58%, #FFFFFF 100%)',
      '--fest-accent': '#15803D',
      '--fest-ink': '#161812',
      '--fest-muted': '#4B5243',
      '--fest-banner-bg': 'rgba(254, 252, 232, 0.95)',
      '--fest-banner-ink': '#854D0E',
      '--fest-banner-line': 'rgba(202, 138, 4, 0.3)',
      '--fest-halo': 'rgba(255, 254, 249, 0.88)',
    },
  },
  {
    id: 'baisakhi-lohri',
    name: 'Baisakhi & Lohri',
    tag: 'Harvest Joy',
    desc: 'Vibrant yellow & orange harvest palette with wheat stalks & dhol.',
    defaultBanner: 'Happy Baisakhi & Lohri — celebrate the harvest season.',
    swatches: ['#FEFCE8', '#EA580C', '#CA8A04'],
    halo: true,
    vars: {
      '--fest-hero-bg': 'linear-gradient(180deg, #FEF9C3 0%, #FFF7ED 58%, #FFFFFF 100%)',
      '--fest-accent': '#C2410C',
      '--fest-ink': '#1A140B',
      '--fest-muted': '#57462F',
      '--fest-banner-bg': 'rgba(254, 252, 232, 0.95)',
      '--fest-banner-ink': '#9A3412',
      '--fest-banner-line': 'rgba(234, 88, 12, 0.28)',
      '--fest-halo': 'rgba(255, 252, 242, 0.88)',
    },
  },
  {
    id: 'maha-shivratri',
    name: 'Maha Shivratri',
    tag: 'Divine Night',
    desc: 'Deep indigo midnight blue & golden aura with bells, lotus & diya accents.',
    defaultBanner: 'Om Namah Shivaya — calm, reliable messaging around the clock.',
    swatches: ['#1E1B4B', '#818CF8', '#F59E0B'],
    halo: true,
    darkHero: true,
    vars: {
      '--fest-hero-bg': 'linear-gradient(180deg, #1E1B4B 0%, #272262 62%, #17153B 100%)',
      '--fest-accent': '#FBBF24',
      '--fest-ink': '#F8FAFC',
      '--fest-muted': '#CBD5E1',
      '--fest-banner-bg': 'rgba(30, 27, 75, 0.92)',
      '--fest-banner-ink': '#FDE68A',
      '--fest-banner-line': 'rgba(129, 140, 248, 0.36)',
      '--fest-halo': 'rgba(30, 27, 75, 0.72)',
    },
  },
  {
    id: 'basant-panchami',
    name: 'Basant Panchami',
    tag: 'Spring Festival',
    desc: 'Soft mustard yellow & cream with marigold garlands & spring florals.',
    defaultBanner: 'Happy Basant Panchami — welcome fresh spring campaigns.',
    swatches: ['#FEFCE8', '#EAB308', '#CA8A04'],
    halo: true,
    vars: {
      '--fest-hero-bg': 'linear-gradient(180deg, #FEF08A 0%, #FEFCE8 58%, #FFFFFF 100%)',
      '--fest-accent': '#A16207',
      '--fest-ink': '#1B170A',
      '--fest-muted': '#574E2E',
      '--fest-banner-bg': 'rgba(254, 252, 232, 0.95)',
      '--fest-banner-ink': '#854D0E',
      '--fest-banner-line': 'rgba(234, 179, 8, 0.34)',
      '--fest-halo': 'rgba(255, 253, 240, 0.88)',
    },
  },
  {
    id: 'karwa-chauth',
    name: 'Karwa Chauth',
    tag: 'Moonlit Celebration',
    desc: 'Deep maroon-rose & gold with glowing crescent moon and fairy lights.',
    defaultBanner: 'Happy Karwa Chauth — warm festive wishes from WhatsMsg.',
    swatches: ['#4C0519', '#F43F5E', '#F59E0B'],
    halo: true,
    darkHero: true,
    vars: {
      '--fest-hero-bg': 'linear-gradient(180deg, #4C0519 0%, #6B0B26 62%, #3B0414 100%)',
      '--fest-accent': '#FBBF24',
      '--fest-ink': '#FFF1F2',
      '--fest-muted': '#FECDD3',
      '--fest-banner-bg': 'rgba(76, 5, 25, 0.92)',
      '--fest-banner-ink': '#FDE68A',
      '--fest-banner-line': 'rgba(244, 63, 94, 0.36)',
      '--fest-halo': 'rgba(76, 5, 25, 0.72)',
    },
  },
];

export const FESTIVAL_THEME_MAP = new Map<string, FestivalThemeConfig>(
  FESTIVAL_THEMES.map((t) => [t.id, t]),
);

export type ScheduleState = 'paused' | 'upcoming' | 'ended' | 'scheduled' | 'always';

export interface SiteThemeConfig {
  active_theme: FestivalThemeId;
  theme_enabled: boolean;
  banner_message: string;
  scheduled_start: string;
  scheduled_end: string;
  updated_at: number;
}

export function getIstDateString(now: Date = new Date()): string {
  const ist = new Date(now.getTime() + 5.5 * 60 * 60 * 1000);
  const y = ist.getUTCFullYear();
  const m = String(ist.getUTCMonth() + 1).padStart(2, '0');
  const d = String(ist.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function resolveEffectiveTheme(
  cfg: SiteThemeConfig,
  now: Date = new Date(),
): { effective_theme: FestivalThemeId; schedule_state: ScheduleState } {
  if (!cfg.theme_enabled) {
    return { effective_theme: 'default', schedule_state: 'paused' };
  }
  const today = getIstDateString(now);
  const start = (cfg.scheduled_start || '').trim();
  const end = (cfg.scheduled_end || '').trim();

  if (start && today < start) {
    return { effective_theme: 'default', schedule_state: 'upcoming' };
  }
  if (end && today > end) {
    return { effective_theme: 'default', schedule_state: 'ended' };
  }
  if (start || end) {
    return { effective_theme: cfg.active_theme, schedule_state: 'scheduled' };
  }
  return { effective_theme: cfg.active_theme, schedule_state: 'always' };
}

export function buildFestivalThemesCss(): string {
  return FESTIVAL_THEMES.map((t) => {
    const varsCss = Object.entries(t.vars)
      .map(([k, v]) => `${k}: ${v};`)
      .join(' ');
    return `html[data-theme="${t.id}"] { ${varsCss} }`;
  }).join('\n    ');
}
