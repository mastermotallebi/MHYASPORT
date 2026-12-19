export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  latinSubtitle: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

const basePrefix = import.meta.env.BASE_URL.replace(/\/$/, '');

export const BRAND: BrandConfig = {
  id: 'mhyasport',
  persianName: 'مهیا اسپرت',
  latinName: 'Mhyasport',
  latinSubtitle: 'ACTIVEWEAR',
  domainTitle: 'پوشاک ورزشی و اکتیوور زنانه',
  slogan: 'با استایل خودت بدرخش',
  description:
    'فروشگاه اینترنتی مهیا اسپرت؛ ترکیب زیبایی، راحتی و کاربردپذیری در پوشاک ورزشی و اکتیوور زنانه با تمرکز بر ست‌های ورزشی، تمرینات باشگاهی، فیتنس و استایل‌های مدرن روزمره.',
  previewNotice:
    'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها، موجودی و مشخصات نمایش‌داده‌شده نمونه هستند.',
  logoUrl: `${basePrefix}/assets/aistudio/800993353_18104911729977484_2457395918404921471_n_9464a7eb.jpg`,
  palette: {
    primary: '#18181b',
    primaryHover: '#000000',
    primarySoft: 'rgba(24, 24, 27, 0.08)',
    secondary: '#3f3f46',
    background: '#fafafa',
    surface: '#ffffff',
    surfaceAlt: '#f4f4f5',
    text: '#111113',
    muted: '#63636b',
    border: '#e4e4e7',
    dark: '#111113',
    darkElevated: '#1d1d21',
  },
  searchKeywords: [
    'ست ورزشی',
    'لگ کمر بلند',
    'هودی و جاگر',
    'نیم‌تنه ورزشی',
    'کت زیپ‌دار',
    'ساک باشگاه',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
