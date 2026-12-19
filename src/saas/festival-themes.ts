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
    '--fest-notch': string;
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
      '--fest-notch': '#080809',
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
      '--fest-hero-bg': 'radial-gradient(ellipse 78% 68% at 50% 45%, #FFFDF8 0%, #FFF4DF 56%, #F7DFB5 100%)',
      '--fest-accent': '#C2410C',
      '--fest-ink': '#1C130C',
      '--fest-muted': '#5C4332',
      '--fest-banner-bg': '#FEF3C7',
      '--fest-banner-ink': '#9A3412',
      '--fest-banner-line': 'rgba(217, 119, 6, 0.34)',
      '--fest-halo': 'rgba(255, 251, 242, 0.78)',
      '--fest-notch': '#1C120A',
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
      '--fest-hero-bg': 'radial-gradient(ellipse 78% 68% at 50% 45%, #FFFFFF 0%, #FDF2F8 56%, #FCE7F3 100%)',
      '--fest-accent': '#BE185D',
      '--fest-ink': '#18111A',
      '--fest-muted': '#524356',
      '--fest-banner-bg': '#FCE7F3',
      '--fest-banner-ink': '#9D174D',
      '--fest-banner-line': 'rgba(236, 72, 153, 0.32)',
      '--fest-halo': 'rgba(255, 250, 253, 0.82)',
      '--fest-notch': '#1A0E17',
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
      '--fest-hero-bg': 'radial-gradient(ellipse 78% 68% at 50% 45%, #0B5D47 0%, #064E3B 58%, #032B21 100%)',
      '--fest-accent': '#FBBF24',
      '--fest-ink': '#F8FAFC',
      '--fest-muted': '#CBD5E1',
      '--fest-banner-bg': 'rgba(6, 78, 59, 0.92)',
      '--fest-banner-ink': '#FDE68A',
      '--fest-banner-line': 'rgba(251, 191, 36, 0.36)',
      '--fest-halo': 'rgba(5, 46, 36, 0.65)',
      '--fest-notch': '#04261D',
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
      '--fest-hero-bg': 'radial-gradient(ellipse 78% 68% at 50% 45%, #FFFFFF 0%, #FEF2F2 56%, #FDE2E2 100%)',
      '--fest-accent': '#B91C1C',
      '--fest-ink': '#1C1111',
      '--fest-muted': '#573F3F',
      '--fest-banner-bg': '#FEE2E2',
      '--fest-banner-ink': '#991B1B',
      '--fest-banner-line': 'rgba(220, 38, 38, 0.28)',
      '--fest-halo': 'rgba(255, 250, 250, 0.8)',
      '--fest-notch': '#1E0D0D',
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
      '--fest-hero-bg': 'radial-gradient(ellipse 78% 68% at 50% 45%, #FFFFFF 0%, #FFF7ED 56%, #FDE3C2 100%)',
      '--fest-accent': '#C2410C',
      '--fest-ink': '#1C140D',
      '--fest-muted': '#5C4633',
      '--fest-banner-bg': '#FFEDD5',
      '--fest-banner-ink': '#9A3412',
      '--fest-banner-line': 'rgba(249, 115, 22, 0.32)',
      '--fest-halo': 'rgba(255, 249, 242, 0.8)',
      '--fest-notch': '#1D1209',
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
      '--fest-hero-bg': 'radial-gradient(ellipse 78% 68% at 50% 45%, #FFFFFF 0%, #FDF8EE 56%, #EFE6D5 100%)',
      '--fest-accent': '#B91C1C',
      '--fest-ink': '#181311',
      '--fest-muted': '#4A423C',
      '--fest-banner-bg': '#FEE2E2',
      '--fest-banner-ink': '#991B1B',
      '--fest-banner-line': 'rgba(220, 38, 38, 0.28)',
      '--fest-halo': 'rgba(255, 253, 248, 0.72)',
      '--fest-notch': '#141B15',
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
      '--fest-hero-bg': 'radial-gradient(ellipse 78% 68% at 50% 45%, #FFFFFF 0%, #FFF1F2 56%, #FFE4E6 100%)',
      '--fest-accent': '#BE123C',
      '--fest-ink': '#1B1114',
      '--fest-muted': '#573F47',
      '--fest-banner-bg': '#FFE4E6',
      '--fest-banner-ink': '#9F1239',
      '--fest-banner-line': 'rgba(225, 29, 72, 0.28)',
      '--fest-halo': 'rgba(255, 248, 249, 0.8)',
      '--fest-notch': '#1E0D13',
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
      '--fest-hero-bg': 'radial-gradient(ellipse 78% 68% at 50% 45%, #FFFFFF 0%, #FFF7ED 56%, #FFEDD5 100%)',
      '--fest-accent': '#C2410C',
      '--fest-ink': '#1D130B',
      '--fest-muted': '#5C4432',
      '--fest-banner-bg': '#FFEDD5',
      '--fest-banner-ink': '#9A3412',
      '--fest-banner-line': 'rgba(234, 88, 12, 0.3)',
      '--fest-halo': 'rgba(255, 250, 244, 0.8)',
      '--fest-notch': '#1D1109',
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
      '--fest-hero-bg': 'radial-gradient(ellipse 78% 68% at 50% 45%, #FFFFFF 0%, #EFF6FF 56%, #DBEAFE 100%)',
      '--fest-accent': '#1D4ED8',
      '--fest-ink': '#101626',
      '--fest-muted': '#424E6B',
      '--fest-banner-bg': '#DBEAFE',
      '--fest-banner-ink': '#1E40AF',
      '--fest-banner-line': 'rgba(29, 78, 216, 0.28)',
      '--fest-halo': 'rgba(247, 250, 255, 0.8)',
      '--fest-notch': '#0D1528',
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
      '--fest-hero-bg': 'radial-gradient(ellipse 78% 68% at 50% 45%, #FFFFFF 0%, #F0F9FF 56%, #E0F2FE 100%)',
      '--fest-accent': '#0369A1',
      '--fest-ink': '#0F172A',
      '--fest-muted': '#475569',
      '--fest-banner-bg': '#E0F2FE',
      '--fest-banner-ink': '#075985',
      '--fest-banner-line': 'rgba(2, 132, 199, 0.28)',
      '--fest-halo': 'rgba(247, 252, 255, 0.8)',
      '--fest-notch': '#0B1726',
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
      '--fest-hero-bg': 'radial-gradient(ellipse 78% 68% at 50% 45%, #FFFFFF 0%, #FFFBEB 56%, #FEF3C7 100%)',
      '--fest-accent': '#B45309',
      '--fest-ink': '#1C160C',
      '--fest-muted': '#5C4B32',
      '--fest-banner-bg': '#FEF3C7',
      '--fest-banner-ink': '#92400E',
      '--fest-banner-line': 'rgba(217, 119, 6, 0.3)',
      '--fest-halo': 'rgba(255, 253, 245, 0.8)',
      '--fest-notch': '#1B140A',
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
      '--fest-hero-bg': 'radial-gradient(ellipse 78% 68% at 50% 45%, #FFFFFF 0%, #FFFDF5 56%, #FEF9C3 100%)',
      '--fest-accent': '#15803D',
      '--fest-ink': '#161812',
      '--fest-muted': '#4B5243',
      '--fest-banner-bg': '#FEF9C3',
      '--fest-banner-ink': '#854D0E',
      '--fest-banner-line': 'rgba(202, 138, 4, 0.3)',
      '--fest-halo': 'rgba(255, 254, 249, 0.8)',
      '--fest-notch': '#141B12',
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
      '--fest-hero-bg': 'radial-gradient(ellipse 78% 68% at 50% 45%, #FFFFFF 0%, #FEFCE8 56%, #FDE68A 100%)',
      '--fest-accent': '#C2410C',
      '--fest-ink': '#1A140B',
      '--fest-muted': '#57462F',
      '--fest-banner-bg': '#FEF3C7',
      '--fest-banner-ink': '#9A3412',
      '--fest-banner-line': 'rgba(234, 88, 12, 0.28)',
      '--fest-halo': 'rgba(255, 252, 242, 0.8)',
      '--fest-notch': '#1B1308',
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
      '--fest-hero-bg': 'radial-gradient(ellipse 78% 68% at 50% 45%, #312E81 0%, #1E1B4B 58%, #0F0E29 100%)',
      '--fest-accent': '#FBBF24',
      '--fest-ink': '#F8FAFC',
      '--fest-muted': '#CBD5E1',
      '--fest-banner-bg': 'rgba(30, 27, 75, 0.92)',
      '--fest-banner-ink': '#FDE68A',
      '--fest-banner-line': 'rgba(129, 140, 248, 0.36)',
      '--fest-halo': 'rgba(30, 27, 75, 0.65)',
      '--fest-notch': '#110F30',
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
      '--fest-hero-bg': 'radial-gradient(ellipse 78% 68% at 50% 45%, #FFFFFF 0%, #FEFCE8 56%, #FEF08A 100%)',
      '--fest-accent': '#A16207',
      '--fest-ink': '#1B170A',
      '--fest-muted': '#574E2E',
      '--fest-banner-bg': '#FEF9C3',
      '--fest-banner-ink': '#854D0E',
      '--fest-banner-line': 'rgba(234, 179, 8, 0.34)',
      '--fest-halo': 'rgba(255, 253, 240, 0.8)',
      '--fest-notch': '#1A1607',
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
      '--fest-hero-bg': 'radial-gradient(ellipse 78% 68% at 50% 45%, #700926 0%, #4C0519 58%, #28020C 100%)',
      '--fest-accent': '#FBBF24',
      '--fest-ink': '#FFF1F2',
      '--fest-muted': '#FECDD3',
      '--fest-banner-bg': 'rgba(76, 5, 25, 0.92)',
      '--fest-banner-ink': '#FDE68A',
      '--fest-banner-line': 'rgba(244, 63, 94, 0.36)',
      '--fest-halo': 'rgba(76, 5, 25, 0.65)',
      '--fest-notch': '#2B030F',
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

export function getFestivalCornerArtJs(): string {
  return `function buildCornerSvg(themeId) {
    if (!themeId || themeId === 'default') return '';
    var palettes = {
      diwali: ['#F59E0B', '#EA580C', '#FDE68A', 'diya'],
      holi: ['#EC4899', '#F59E0B', '#06B6D4', 'gulal'],
      eid: ['#FBBF24', '#10B981', '#FDE68A', 'lantern'],
      'durga-puja': ['#DC2626', '#D97706', '#FEF08A', 'garland'],
      'chhath-puja': ['#F97316', '#EAB308', '#FED7AA', 'diya'],
      'christmas-new-year': ['#15803D', '#B91C1C', '#FBBF24', 'pine'],
      'raksha-bandhan': ['#E11D48', '#F59E0B', '#FECDD3', 'garland'],
      'ganesh-chaturthi': ['#EA580C', '#FACC15', '#FED7AA', 'garland'],
      janmashtami: ['#1D4ED8', '#F59E0B', '#93C5FD', 'lantern'],
      'makar-sankranti': ['#0284C7', '#F59E0B', '#EF4444', 'kite'],
      gurpurab: ['#D97706', '#F59E0B', '#FDE68A', 'lantern'],
      onam: ['#D97706', '#15803D', '#FDE047', 'garland'],
      'baisakhi-lohri': ['#EA580C', '#EAB308', '#FDE047', 'garland'],
      'maha-shivratri': ['#818CF8', '#F59E0B', '#C7D2FE', 'lantern'],
      'basant-panchami': ['#EAB308', '#CA8A04', '#FEF08A', 'garland'],
      'karwa-chauth': ['#F43F5E', '#FBBF24', '#FECDD3', 'lantern']
    };
    var p = palettes[themeId] || palettes.diwali;
    var kind = p[3];
    var tl = '';
    var bl = '';
    if (kind === 'pine') {
      tl = '<svg class="fest-corner fest-corner--tl" viewBox="0 0 280 180" fill="none">'
        + '<path d="M0 0 L250 0 Q180 42 110 72 Q52 96 0 155 Z" fill="#14532D" opacity="0.28"/>'
        + '<path d="M-10 18 Q72 48 165 18 Q195 8 235 0" stroke="#166534" stroke-width="14" stroke-linecap="round" opacity="0.72"/>'
        + '<path d="M0 54 Q62 72 118 46" stroke="#15803D" stroke-width="10" stroke-linecap="round" opacity="0.68"/>'
        + '<path d="M0 16 Q88 64 196 22" stroke="#FBBF24" stroke-width="1.6" stroke-dasharray="4 5" opacity="0.85"/>'
        + '<circle cx="48" cy="40" r="8" fill="#B91C1C"/><circle cx="45" cy="37" r="2.2" fill="#FCA5A5"/>'
        + '<circle cx="108" cy="54" r="9" fill="#F59E0B"/><circle cx="105" cy="51" r="2.4" fill="#FEF3C7"/>'
        + '<circle cx="158" cy="32" r="7" fill="#B91C1C"/><circle cx="155" cy="29" r="2" fill="#FCA5A5"/>'
        + '<circle cx="76" cy="24" r="3.5" fill="#FEF08A"/><circle cx="136" cy="18" r="3.5" fill="#FEF08A"/><circle cx="204" cy="12" r="3" fill="#FEF08A"/>'
        + '</svg>';
      bl = '<svg class="fest-corner fest-corner--bl" viewBox="0 0 240 150" fill="none">'
        + '<path d="M0 150 L0 48 Q46 92 112 118 Q165 138 220 150 Z" fill="#14532D" opacity="0.18"/>'
        + '<circle cx="42" cy="118" r="7" fill="#B91C1C" opacity="0.85"/><circle cx="94" cy="134" r="6" fill="#F59E0B" opacity="0.85"/>'
        + '<path d="M26 88 L30 96 L38 98 L30 100 L26 108 L22 100 L14 98 L22 96 Z" fill="#FBBF24" opacity="0.8"/>'
        + '</svg>';
    } else if (kind === 'gulal') {
      tl = '<svg class="fest-corner fest-corner--tl" viewBox="0 0 280 180" fill="none">'
        + '<circle cx="38" cy="38" r="68" fill="' + p[0] + '" opacity="0.22"/>'
        + '<circle cx="114" cy="24" r="44" fill="' + p[1] + '" opacity="0.22"/>'
        + '<circle cx="64" cy="94" r="36" fill="' + p[2] + '" opacity="0.18"/>'
        + '<circle cx="148" cy="64" r="14" fill="' + p[0] + '" opacity="0.32"/>'
        + '<circle cx="178" cy="30" r="8" fill="' + p[2] + '" opacity="0.45"/>'
        + '</svg>';
      bl = '<svg class="fest-corner fest-corner--bl" viewBox="0 0 260 160" fill="none">'
        + '<circle cx="32" cy="128" r="72" fill="' + p[1] + '" opacity="0.2"/>'
        + '<circle cx="112" cy="138" r="46" fill="' + p[0] + '" opacity="0.18"/>'
        + '<circle cx="72" cy="78" r="22" fill="' + p[2] + '" opacity="0.22"/>'
        + '</svg>';
    } else if (kind === 'lantern') {
      tl = '<svg class="fest-corner fest-corner--tl" viewBox="0 0 260 180" fill="none">'
        + '<line x1="48" y1="0" x2="48" y2="54" stroke="' + p[0] + '" stroke-width="1.6" opacity="0.7"/>'
        + '<path d="M34 54 L62 54 L68 82 L48 96 L28 82 Z" fill="' + p[0] + '" opacity="0.82"/>'
        + '<circle cx="48" cy="74" r="7" fill="' + p[2] + '" opacity="0.95"/>'
        + '<line x1="112" y1="0" x2="112" y2="36" stroke="' + p[0] + '" stroke-width="1.4" opacity="0.65"/>'
        + '<path d="M101 36 L123 36 L127 58 L112 68 L97 58 Z" fill="' + p[1] + '" opacity="0.82"/>'
        + '<path d="M168 38 A18 18 0 1 0 188 58 A14 14 0 1 1 168 38 Z" fill="' + p[0] + '" opacity="0.88"/>'
        + '</svg>';
      bl = '<svg class="fest-corner fest-corner--bl" viewBox="0 0 240 150" fill="none">'
        + '<circle cx="46" cy="126" r="64" fill="' + p[0] + '" opacity="0.14"/>'
        + '<circle cx="110" cy="140" r="38" fill="' + p[1] + '" opacity="0.12"/>'
        + '</svg>';
    } else if (kind === 'kite') {
      tl = '<svg class="fest-corner fest-corner--tl" viewBox="0 0 260 170" fill="none">'
        + '<polygon points="62,22 92,52 62,88 32,52" fill="' + p[1] + '" opacity="0.85"/>'
        + '<line x1="62" y1="22" x2="62" y2="88" stroke="#fff" stroke-width="1.2" opacity="0.7"/>'
        + '<polygon points="142,16 164,38 142,64 120,38" fill="' + p[2] + '" opacity="0.82"/>'
        + '<path d="M0 10 Q90 45 210 8" stroke="' + p[0] + '" stroke-width="1.8" stroke-dasharray="5 4" opacity="0.65"/>'
        + '</svg>';
      bl = '<svg class="fest-corner fest-corner--bl" viewBox="0 0 240 150" fill="none">'
        + '<circle cx="40" cy="130" r="58" fill="' + p[0] + '" opacity="0.14"/>'
        + '</svg>';
    } else {
      tl = '<svg class="fest-corner fest-corner--tl" viewBox="0 0 260 160" fill="none">'
        + '<path d="M0 0 Q82 64 185 20 Q220 5 260 0 L0 0 Z" fill="' + p[2] + '" opacity="0.28"/>'
        + '<path d="M0 12 Q84 72 194 20" stroke="' + p[0] + '" stroke-width="2.5" stroke-dasharray="6 5" opacity="0.82"/>'
        + '<circle cx="42" cy="40" r="11" fill="' + p[0] + '" opacity="0.88"/>'
        + '<circle cx="88" cy="48" r="9" fill="' + p[1] + '" opacity="0.88"/>'
        + '<circle cx="134" cy="36" r="10" fill="' + p[0] + '" opacity="0.85"/>'
        + '<circle cx="176" cy="20" r="7" fill="' + p[1] + '" opacity="0.82"/>'
        + '</svg>';
      bl = '<svg class="fest-corner fest-corner--bl" viewBox="0 0 240 160" fill="none">'
        + '<circle cx="46" cy="128" r="68" fill="' + p[0] + '" opacity="0.18"/>'
        + '<circle cx="108" cy="142" r="42" fill="' + p[1] + '" opacity="0.14"/>'
        + '<path d="M22 134 C34 118 54 118 66 134 C54 144 34 144 22 134 Z" fill="' + p[1] + '" opacity="0.82"/>'
        + '<path d="M44 100 C49 110 53 117 44 121 C35 117 39 110 44 100 Z" fill="' + p[0] + '" opacity="0.95"/>'
        + '</svg>';
    }
    return tl + tl.replace('fest-corner--tl', 'fest-corner--tr') + bl + bl.replace('fest-corner--bl', 'fest-corner--br');
  }`;
}
