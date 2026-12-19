import type { CategoryId } from './categories';

import heroCampaignImg from '../assets/images/hero_activewear_campaign_1797687867027.jpg';
import setObsidianImg from '../assets/images/product_set_obsidian_1797687867298.jpg';
import setSageHoodieImg from '../assets/images/product_set_sage_hoodie_1797687867487.jpg';
import leggingsSculptImg from '../assets/images/product_leggings_sculpt_1797687868649.jpg';
import cropJacketImg from '../assets/images/product_crop_jacket_1797687868194.jpg';
import gymDuffelImg from '../assets/images/product_gym_duffel_1797687868998.jpg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerLine {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-campaign',
    eyebrow: 'کالکشن فصل مهیا اسپرت',
    title: 'با استایل خودت بدرخش',
    subtitle:
      'ست‌های ورزشی و اکتیوور زنانه با برش مدرن، پارچه کشی راحت و هارمونی رنگی مینیمال برای باشگاه و روزمره',
    ctaLabel: 'مشاهده ست‌های ورزشی',
    targetCategory: 'sets',
    image: heroCampaignImg,
    gradientBg: 'from-[#09090b] via-[#18181b] to-[#27272a]',
  },
  {
    id: 'slide-fleece',
    eyebrow: 'آسایش در حرکت و استایل اسپرت',
    title: 'ست هودی و جاگر Cloud Fleece',
    subtitle: 'ترکیب نرمی، ایستایی مرتب و رنگ‌های آرام برای مسیر باشگاه و استایل‌های مدرن شهری',
    ctaLabel: 'مشاهده هودی و جاگر',
    targetProductId: 'ms-set-sage-lounge',
    image: setSageHoodieImg,
    gradientBg: 'from-[#18181b] via-[#262b26] to-[#111113]',
  },
  {
    id: 'slide-essentials',
    eyebrow: 'جزئیات تکمیل‌کننده تمرین',
    title: 'کت زیپ‌دار و اکسسوری‌های باشگاه',
    subtitle: 'از کت‌های جذب تنفس‌پذیر تا ساک ورزشی و قمقمه عایق مینیمال در کالکشن مهیا اسپرت',
    ctaLabel: 'مشاهده اکسسوری‌ها',
    targetCategory: 'accessories',
    image: gymDuffelImg,
    gradientBg: 'from-[#0a0a0c] via-[#1f1f23] to-[#27272a]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-sets',
    tag: 'استایل هماهنگ',
    title: 'ست‌های دو تکه باشگاه',
    subtitle: 'برش جذب و راحت',
    categoryId: 'sets',
    image: setObsidianImg,
    surfaceGradient: 'from-[#111113] via-[#1f1f23] to-[#2d2d32]',
  },
  {
    id: 'quad-leggings',
    tag: 'فرم‌دهی و آزادی حرکت',
    title: 'لگ و بایکر شورت',
    subtitle: 'کمر پهن و دوخت نرم',
    categoryId: 'leggings',
    image: leggingsSculptImg,
    surfaceGradient: 'from-[#1c1917] via-[#292524] to-[#3f3835]',
  },
  {
    id: 'quad-outerwear',
    tag: 'لایه‌پوشی مدرن',
    title: 'کت و هودی ورزشی',
    subtitle: 'مناسب تمرین و روزمره',
    categoryId: 'outerwear',
    image: cropJacketImg,
    surfaceGradient: 'from-[#18181b] via-[#27272a] to-[#3f3f46]',
  },
  {
    id: 'quad-accessories',
    tag: 'تکمیل ساک باشگاه',
    title: 'اکسسوری‌های تمرینی',
    subtitle: 'ساک، قمقمه و مت یوگا',
    categoryId: 'accessories',
    image: gymDuffelImg,
    surfaceGradient: 'from-[#09090b] via-[#1c1c1f] to-[#27272a]',
  },
];

export const STYLE_LINES_ROW_1: PartnerLine[] = [
  { id: 'l-seamless', name: 'Seamless', subtitle: 'بافت کش‌باف بدون درز' },
  { id: 'l-sculpt', name: 'Sculpt', subtitle: 'لگ کمر بلند فرم‌دهنده' },
  { id: 'l-studio', name: 'Studio', subtitle: 'کت و لایه‌های تمرینی' },
  { id: 'l-flow', name: 'Flow', subtitle: 'مناسب یوگا و پیلاتس' },
  { id: 'l-fleece', name: 'Cloud Fleece', subtitle: 'هودی و جاگر چهارفصل' },
  { id: 'l-core', name: 'Core Active', subtitle: 'انتخاب روزمره باشگاه' },
];

export const STYLE_LINES_ROW_2: PartnerLine[] = [
  { id: 'l-strength', name: 'Strength', subtitle: 'ست‌های تمرینات قدرتی' },
  { id: 'l-minimal', name: 'Monochrome', subtitle: 'پالت سیاه، سنگی و صدفی' },
  { id: 'l-move', name: 'Move', subtitle: 'بایکر شورت و هوازی' },
  { id: 'l-transit', name: 'Transit', subtitle: 'ساک و اکسسوری باشگاه' },
  { id: 'l-breath', name: 'Air Knit', subtitle: 'پارچه سبک و تنفس‌پذیر' },
  { id: 'l-everyday', name: 'Athleisure', subtitle: 'استایل اسپرت شهری' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-sets',
    title: 'ست‌های ورزشی دو تکه',
    subtitle: 'ترکیب زیبایی و راحتی برای هر جلسه تمرین',
    categoryId: 'sets',
    image: setObsidianImg,
  },
  {
    id: 'spot-fleece',
    title: 'استایل کژوال و هودی جاگر',
    subtitle: 'از مسیر باشگاه تا روزمره‌ای مدرن و راحت',
    categoryId: 'outerwear',
    image: setSageHoodieImg,
  },
];
