import type { CategoryId } from './categories';

import setObsidianImg from '../assets/images/product_set_obsidian_1797687867298.jpg';
import setSageHoodieImg from '../assets/images/product_set_sage_hoodie_1797687867487.jpg';
import leggingsSculptImg from '../assets/images/product_leggings_sculpt_1797687868649.jpg';
import cropJacketImg from '../assets/images/product_crop_jacket_1797687868194.jpg';
import gymDuffelImg from '../assets/images/product_gym_duffel_1797687868998.jpg';
import sportsBraSvg from '../assets/images/product_sports_bra.svg';
import bikerShortsSvg from '../assets/images/product_biker_shorts.svg';
import yogaMatSocksSvg from '../assets/images/product_yoga_mat_socks.svg';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  coverImage: string;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-core-set',
    title: 'ست باشگاه',
    coverImage: setObsidianImg,
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'ست دو تکه Seamless Core',
        caption: 'بافت کش‌باف بدون درز با کمر پهن و فیت مطمئن برای بدنسازی و فیتنس.',
        accentLabel: 'ست‌های ورزشی',
        targetProductId: 'ms-set-obsidian',
        gradientClass: 'from-[#09090b] via-[#1f1f23] to-[#111113]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب آسان سایز و رنگ',
        caption: 'جزئیات سایزبندی و موجودی نمونه هر نسخه داخل صفحه محصول قابل بررسی است.',
        accentLabel: 'راهنمای خرید',
        targetProductId: 'ms-set-obsidian',
        gradientClass: 'from-[#18181b] via-[#27272a] to-[#09090b]',
      },
    ],
  },
  {
    id: 'story-fleece',
    title: 'هودی و جاگر',
    coverImage: setSageHoodieImg,
    badge: 'محبوب',
    slides: [
      {
        id: 'st-2-1',
        headline: 'راحتی مدرن با Cloud Fleece',
        caption: 'رنگ سبز سیج ملایم با تن‌خور آزاد؛ مناسب گرم‌کردن، سفر و استایل روزمره.',
        accentLabel: 'استایل اسپرت',
        targetProductId: 'ms-set-sage-lounge',
        gradientClass: 'from-[#18181b] via-[#2d352c] to-[#111113]',
      },
    ],
  },
  {
    id: 'story-leggings',
    title: 'لگ کمر بلند',
    coverImage: leggingsSculptImg,
    slides: [
      {
        id: 'st-3-1',
        headline: 'لگ مات Sculpt High-Waist',
        caption: 'رنگ اسپرسو ذغالی، دوخت تخت نرم و آزادی حرکت کامل در تمرینات کششی.',
        accentLabel: 'لگ و شورت',
        targetProductId: 'ms-legging-espresso',
        gradientClass: 'from-[#1c1917] via-[#2c2522] to-[#0c0a09]',
      },
    ],
  },
  {
    id: 'story-jacket',
    title: 'کت زیپ‌دار',
    coverImage: cropJacketImg,
    badge: 'جدید',
    slides: [
      {
        id: 'st-4-1',
        headline: 'کت تمرینی Studio Zip',
        caption: 'رنگ صدفی روشن با زیپ کامل مشکی و سرآستین انگشتی برای لایه‌پوشی شیک.',
        accentLabel: 'لایه‌پوشی',
        targetProductId: 'ms-jacket-pearl',
        gradientClass: 'from-[#18181b] via-[#323236] to-[#111113]',
      },
    ],
  },
  {
    id: 'story-bra',
    title: 'نیم‌تنه ریب',
    coverImage: sportsBraSvg,
    slides: [
      {
        id: 'st-5-1',
        headline: 'ساپورت متوسط و راحتی بالا',
        caption: 'نیم‌تنه بدون درز Rib Support با نوار زیرین پهن و بندهای متعادل.',
        accentLabel: 'تاپ و نیم‌تنه',
        targetProductId: 'ms-bra-rib-support',
        gradientClass: 'from-[#111113] via-[#27272a] to-[#09090b]',
      },
    ],
  },
  {
    id: 'story-biker',
    title: 'بایکر شورت',
    coverImage: bikerShortsSvg,
    slides: [
      {
        id: 'st-6-1',
        headline: 'حرکت آزاد با Move Short',
        caption: 'گزینه‌ای سبک برای تمرینات هوازی، اسپینینگ و ترکیب با تیشرت اورسایز.',
        accentLabel: 'فیتنس تابستانی',
        targetProductId: 'ms-biker-olive-slate',
        gradientClass: 'from-[#1c1e1a] via-[#2f332c] to-[#111113]',
      },
    ],
  },
  {
    id: 'story-bag',
    title: 'ساک باشگاه',
    coverImage: gymDuffelImg,
    slides: [
      {
        id: 'st-7-1',
        headline: 'همراه منظم هر جلسه تمرین',
        caption: 'ساک مشکی نایلونی سبک همراه با قمقمه استیل عایق در یک طراحی مینیمال.',
        accentLabel: 'اکسسوری',
        targetProductId: 'ms-bag-duffel-set',
        gradientClass: 'from-[#09090b] via-[#1f1f23] to-[#111113]',
      },
    ],
  },
  {
    id: 'story-yoga',
    title: 'یوگا و پیلاتس',
    coverImage: yogaMatSocksSvg,
    slides: [
      {
        id: 'st-8-1',
        headline: 'کیت تمرینی Flow',
        caption: 'مت چسبنده همراه بند حمل و جوراب ضدلغزش برای تمرینات تعادلی و خانگی.',
        accentLabel: 'تجهیزات سبک',
        targetProductId: 'ms-yoga-mat-socks',
        gradientClass: 'from-[#18181b] via-[#2b2b30] to-[#09090b]',
      },
    ],
  },
];
