import type { CategoryId } from './categories';

import setObsidianImg from '../assets/images/product_set_obsidian_1797687867298.jpg';
import setSageHoodieImg from '../assets/images/product_set_sage_hoodie_1797687867487.jpg';
import leggingsSculptImg from '../assets/images/product_leggings_sculpt_1797687868649.jpg';
import cropJacketImg from '../assets/images/product_crop_jacket_1797687868194.jpg';
import gymDuffelImg from '../assets/images/product_gym_duffel_1797687868998.jpg';
import sportsBraSvg from '../assets/images/product_sports_bra.svg';
import bikerShortsSvg from '../assets/images/product_biker_shorts.svg';
import tshirtOversizeSvg from '../assets/images/product_tshirt_oversize.svg';
import yogaMatSocksSvg from '../assets/images/product_yoga_mat_socks.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'ms-set-obsidian',
    title: 'ست دو تکه ورزشی زنانه مهیا مدل Seamless Core',
    englishModel: 'Seamless Core Set',
    brandName: 'Mhyasport',
    categoryId: 'sets',
    categoryLabel: 'ست‌های ورزشی',
    image: setObsidianImg,
    gallery: [setObsidianImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'ست نمونه شامل نیم‌تنه کش‌باف ساپورتیو و لگ کمر بلند بدون درز مناسب بدنسازی، فیتنس و پیلاتس.',
    fullDescription:
      'این ست نمونه برای نمایش تجربه انتخاب سایز و رنگ در فروشگاه مهیا اسپرت آماده شده است. پارچه کشی چهارجهته و کمر پهن، آزادی حرکت کامل در تمرینات باشگاهی و فرم ایستایی منظم را بدون محدودیت ایجاد می‌کند.',
    variants: [
      {
        id: 'core-black-s',
        label: 'مشکی مات · سایز S',
        colorName: 'مشکی مات',
        colorHex: '#18181b',
        optionGroupLabel: 'سایز',
        optionValue: 'S (۳۶ تا ۳۸)',
        price: 1980000,
        originalPrice: 2350000,
        stock: 8,
        image: setObsidianImg,
      },
      {
        id: 'core-black-m',
        label: 'مشکی مات · سایز M',
        colorName: 'مشکی مات',
        colorHex: '#18181b',
        optionGroupLabel: 'سایز',
        optionValue: 'M (۳۸ تا ۴۰)',
        price: 1980000,
        originalPrice: 2350000,
        stock: 6,
        image: setObsidianImg,
      },
      {
        id: 'core-black-l',
        label: 'مشکی مات · سایز L',
        colorName: 'مشکی مات',
        colorHex: '#18181b',
        optionGroupLabel: 'سایز',
        optionValue: 'L (۴۰ تا ۴۲)',
        price: 1980000,
        originalPrice: 2350000,
        stock: 0,
        image: setObsidianImg,
      },
      {
        id: 'core-charcoal-m',
        label: 'ذغالی سنگی · سایز M',
        colorName: 'ذغالی سنگی',
        colorHex: '#3f3f46',
        optionGroupLabel: 'سایز',
        optionValue: 'M (۳۸ تا ۴۰)',
        price: 2050000,
        stock: 5,
        image: setObsidianImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'ست دو تکه (نیم‌تنه و لگ کمر بلند)' },
      { label: 'جنس پارچه (نمونه)', value: 'ترکیب نایلون کشی و اسپندکس با بافت ریب' },
      { label: 'نوع فیت', value: 'جذب و فرم‌دهنده (Sculpt Fit)' },
      { label: 'کاربرد پیشنهادی', value: 'بدنسازی، فیتنس، تمرینات هوازی و پیلاتس' },
      { label: 'نگهداری', value: 'شست‌وشوی سرد با دور ملایم، بدون سفیدکننده' },
    ],
    faqs: [
      {
        question: 'راهنمای انتخاب سایز این ست نمونه چیست؟',
        answer:
          'برش لباس جذب و کشسان است. اگر بین دو سایز هستید، برای فیت راحت‌تر سایز بزرگ‌تر را انتخاب کنید.',
      },
      {
        question: 'آیا نیم‌تنه دارای کاپ متحرک است؟',
        answer:
          'در اطلاعات این مدل نمونه، کاپ داخلی نرم و قابل جداسازی در نظر گرفته شده است.',
      },
    ],
  },
  {
    id: 'ms-set-sage-lounge',
    title: 'ست هودی و جاگر زنانه مهیا مدل Cloud Fleece',
    englishModel: 'Cloud Fleece Tracksuit',
    brandName: 'Mhyasport',
    categoryId: 'outerwear',
    categoryLabel: 'هودی و کت ورزشی',
    image: setSageHoodieImg,
    gallery: [setSageHoodieImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'ست هودی اورسایز و شلوار جاگر پنبه‌ای با رنگ سبز سیج ملایم برای گرم‌کردن و استایل روزمره اسپرت.',
    fullDescription:
      'ست Cloud Fleece با پارچه لطیف و تن‌خور آزاد، گزینه‌ای کاربردی برای مسیر باشگاه، پیاده‌روی عصرانه و استایل کژوال مدرن است. کمر کشی بنددار و جیب‌های کناری راحتی استفاده روزمره را کامل می‌کنند.',
    variants: [
      {
        id: 'sage-m',
        label: 'سبز سیج · سایز M',
        colorName: 'سبز سیج',
        colorHex: '#849582',
        optionGroupLabel: 'سایز',
        optionValue: 'M (آزاد / ۳۸ تا ۴۲)',
        price: 2650000,
        originalPrice: 2990000,
        stock: 7,
        image: setSageHoodieImg,
      },
      {
        id: 'sage-l',
        label: 'سبز سیج · سایز L',
        colorName: 'سبز سیج',
        colorHex: '#849582',
        optionGroupLabel: 'سایز',
        optionValue: 'L (آزاد / ۴۲ تا ۴۶)',
        price: 2650000,
        originalPrice: 2990000,
        stock: 4,
        image: setSageHoodieImg,
      },
      {
        id: 'sage-stone-m',
        label: 'سنگی روشن · سایز M',
        colorName: 'سنگی روشن',
        colorHex: '#a8a29e',
        optionGroupLabel: 'سایز',
        optionValue: 'M (آزاد / ۳۸ تا ۴۲)',
        price: 2690000,
        stock: 3,
        image: setSageHoodieImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'ست هودی کلاه‌دار و شلوار جاگر' },
      { label: 'جنس پارچه (نمونه)', value: 'دورس پنبه‌ای لطیف مناسب چهارفصل' },
      { label: 'تن‌خور', value: 'آزاد و مدرن (Relaxed Fit)' },
      { label: 'جزئیات', value: 'مچ کشباف، بند کمر هم‌رنگ و دو جیب کناری' },
    ],
    faqs: [
      {
        question: 'آیا برای فصل بهار و پاییز مناسب است؟',
        answer:
          'بله، این مدل نمونه با ضخامت متوسط طراحی شده تا هم در مسیر باشگاه و هم در استفاده روزمره راحت باشد.',
      },
    ],
  },
  {
    id: 'ms-legging-espresso',
    title: 'لگ ورزشی کمر بلند زنانه مهیا مدل Sculpt High-Waist',
    englishModel: 'Sculpt High-Waist Legging',
    brandName: 'Mhyasport',
    categoryId: 'leggings',
    categoryLabel: 'لگ و بایکر شورت',
    image: leggingsSculptImg,
    gallery: [leggingsSculptImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'لگ کمر پهن مات در رنگ اسپرسو ذغالی با دوخت تخت ضدسایش و انعطاف چهارجهته.',
    fullDescription:
      'لگ Sculpt High-Waist برای تمرینات پرفشار و روزهای پرانرژی طراحی شده است. کمربند دولایه پهن باعث ایستایی مطمئن در حرکات کششی و اسکوات می‌شود و بافت مات آن ظاهری یکدست و شیک ایجاد می‌کند.',
    variants: [
      {
        id: 'leg-espresso-s',
        label: 'اسپرسو ذغالی · سایز S',
        colorName: 'اسپرسو ذغالی',
        colorHex: '#443e3b',
        optionGroupLabel: 'سایز',
        optionValue: 'S (۳۶ تا ۳۸)',
        price: 1290000,
        originalPrice: 1490000,
        stock: 10,
        image: leggingsSculptImg,
      },
      {
        id: 'leg-espresso-m',
        label: 'اسپرسو ذغالی · سایز M',
        colorName: 'اسپرسو ذغالی',
        colorHex: '#443e3b',
        optionGroupLabel: 'سایز',
        optionValue: 'M (۳۸ تا ۴۰)',
        price: 1290000,
        originalPrice: 1490000,
        stock: 9,
        image: leggingsSculptImg,
      },
      {
        id: 'leg-espresso-l',
        label: 'اسپرسو ذغالی · سایز L',
        colorName: 'اسپرسو ذغالی',
        colorHex: '#443e3b',
        optionGroupLabel: 'سایز',
        optionValue: 'L (۴۰ تا ۴۲)',
        price: 1290000,
        stock: 4,
        image: leggingsSculptImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'لگ ورزشی قد کامل کمر بلند' },
      { label: 'جنس پارچه (نمونه)', value: 'مات کشی چهارجهته با خشک‌شدن سریع' },
      { label: 'نوع دوخت', value: 'دوخت تخت نرم برای جلوگیری از حساسیت' },
      { label: 'کاربرد', value: 'بدنسازی، یوگا، دویدن سبک و استفاده روزمره' },
    ],
    faqs: [
      {
        question: 'آیا کمر لگ در حین تمرین می‌چرخد؟',
        answer:
          'در طراحی نمونه این مدل از کمربند پهن و یکپارچه استفاده شده تا ایستایی ثابتی هنگام خم‌شدن داشته باشد.',
      },
    ],
  },
  {
    id: 'ms-jacket-pearl',
    title: 'کت ورزشی زیپ‌دار زنانه مهیا مدل Studio Zip',
    englishModel: 'Studio Fitted Zip Jacket',
    brandName: 'Mhyasport',
    categoryId: 'outerwear',
    categoryLabel: 'هودی و کت ورزشی',
    image: cropJacketImg,
    gallery: [cropJacketImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'کت تمرینی جذب در رنگ صدفی روشن با زیپ کامل مشکی، یقه ایستاده و مچ انگشتی.',
    fullDescription:
      'کت Studio Zip انتخابی شیک برای لایه‌پوشی روی نیم‌تنه یا تاپ ورزشی است. خطوط دوخت منحنی کناری به همراه زیپ مشکی مات و سرآستین دارای جای شست، ترکیبی مینیمال و کاربردی می‌سازند.',
    variants: [
      {
        id: 'jkt-pearl-s',
        label: 'صدفی روشن · سایز S',
        colorName: 'صدفی روشن',
        colorHex: '#e7e5e0',
        optionGroupLabel: 'سایز',
        optionValue: 'S (۳۶ تا ۳۸)',
        price: 1750000,
        originalPrice: 1980000,
        stock: 6,
        image: cropJacketImg,
      },
      {
        id: 'jkt-pearl-m',
        label: 'صدفی روشن · سایز M',
        colorName: 'صدفی روشن',
        colorHex: '#e7e5e0',
        optionGroupLabel: 'سایز',
        optionValue: 'M (۳۸ تا ۴۰)',
        price: 1750000,
        originalPrice: 1980000,
        stock: 8,
        image: cropJacketImg,
      },
      {
        id: 'jkt-pearl-l',
        label: 'صدفی روشن · سایز L',
        colorName: 'صدفی روشن',
        colorHex: '#e7e5e0',
        optionGroupLabel: 'سایز',
        optionValue: 'L (۴۰ تا ۴۲)',
        price: 1750000,
        stock: 5,
        image: cropJacketImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'کت ورزشی جذب زیپ‌دار آستین‌بلند' },
      { label: 'جنس پارچه (نمونه)', value: 'نایلون-اسپندکس لطیف با تنفس‌پذیری بالا' },
      { label: 'ویژگی ظاهری', value: 'یقه ایستاده، جیب‌های مخفی زیپ‌دار و مچ انگشتی' },
      { label: 'فیت', value: 'جذب روی اندام (Slim Fit)' },
    ],
    faqs: [
      {
        question: 'چطور رنگ روشن کت را بهتر نگهداری کنیم؟',
        answer:
          'توصیه می‌شود همراه لباس‌های هم‌رنگ و با شوینده ملایم در آب سرد شسته شود.',
      },
    ],
  },
  {
    id: 'ms-bag-duffel-set',
    title: 'ساک باشگاه مینیمال و قمقمه عایق مهیا مدل Transit',
    englishModel: 'Transit Gym Duffel & Bottle',
    brandName: 'Mhyasport',
    categoryId: 'accessories',
    categoryLabel: 'اکسسوری ورزشی',
    image: gymDuffelImg,
    gallery: [gymDuffelImg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'ساک ورزشی سبک نایلونی مشکی مات همراه با قمقمه استیل دوجداره سنگی برای وسایل باشگاه.',
    fullDescription:
      'ترکیب ساک جادار Transit با دسته‌های بافت مقاوم و قمقمه عایق‌دار مینیمال، همراه ایده‌آل برای حمل لباس تمرین، حوله و کفش ورزشی بدون شلوغی اضافه است.',
    variants: [
      {
        id: 'bag-transit-std',
        label: 'مشکی مات + قمقمه سنگی',
        colorName: 'مشکی مات',
        colorHex: '#1c1c1e',
        optionGroupLabel: 'ظرفیت',
        optionValue: 'ساک ۲۵ لیتری + قمقمه ۷۰۰ میلی‌لیتر',
        price: 1890000,
        originalPrice: 2150000,
        stock: 11,
        image: gymDuffelImg,
      },
    ],
    specs: [
      { label: 'اقلام نمونه', value: 'ساک دستی و دوشی ورزشی به همراه قمقمه عایق' },
      { label: 'جنس بدنه', value: 'پارچه نایلون فشرده سبک مقاوم در برابر رطوبت سطحی' },
      { label: 'بند', value: 'دسته دستی پهن و بند دوشی قابل تنظیم' },
    ],
    faqs: [
      {
        question: 'آیا فضای داخلی ساک برای کفش و حوله کافی است؟',
        answer:
          'بله، ظرفیت نمایشی ۲۵ لیتری برای لباس کامل باشگاه، بطری آب و وسایل شخصی روزانه مناسب است.',
      },
    ],
  },
  {
    id: 'ms-bra-rib-support',
    title: 'نیم‌تنه ورزشی بدون درز مهیا مدل Rib Support',
    englishModel: 'Rib Support Sports Bra',
    brandName: 'Mhyasport',
    categoryId: 'tops',
    categoryLabel: 'تاپ، نیم‌تنه و تیشرت',
    image: sportsBraSvg,
    gallery: [sportsBraSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'نیم‌تنه کش‌باف با نوار زیرین پهن برای ساپورت متوسط و راحتی بالا در تمرینات روزمره.',
    fullDescription:
      'طراحی یقه گرد باز و بندهای پهن سرشانه در نیم‌تنه Rib Support، توزیع وزن یکنواختی ایجاد می‌کند و به‌راحتی با انواع لگ و جاگر ست می‌شود.',
    variants: [
      {
        id: 'bra-obsidian-s',
        label: 'مشکی ذغالی · سایز S',
        colorName: 'مشکی ذغالی',
        colorHex: '#27272a',
        optionGroupLabel: 'سایز',
        optionValue: 'S (۷۰ تا ۷۵)',
        price: 780000,
        originalPrice: 890000,
        stock: 14,
        image: sportsBraSvg,
      },
      {
        id: 'bra-obsidian-m',
        label: 'مشکی ذغالی · سایز M',
        colorName: 'مشکی ذغالی',
        colorHex: '#27272a',
        optionGroupLabel: 'سایز',
        optionValue: 'M (۷۵ تا ۸۰)',
        price: 780000,
        stock: 12,
        image: sportsBraSvg,
      },
      {
        id: 'bra-obsidian-l',
        label: 'مشکی ذغالی · سایز L',
        colorName: 'مشکی ذغالی',
        colorHex: '#27272a',
        optionGroupLabel: 'سایز',
        optionValue: 'L (۸۰ تا ۸۵)',
        price: 780000,
        stock: 6,
        image: sportsBraSvg,
      },
    ],
    specs: [
      { label: 'سطح ساپورت (نمونه)', value: 'متوسط — مناسب بدنسازی، پیلاتس و یوگا' },
      { label: 'نوع دوخت', value: 'کش‌باف بدون درز جانبی' },
      { label: 'بخش زیرین', value: 'کش پهن نرم با ایستایی ثابت' },
    ],
    faqs: [],
  },
  {
    id: 'ms-biker-olive-slate',
    title: 'بایکر شورت کمر بلند زنانه مهیا مدل Move Short',
    englishModel: 'Move High-Waist Biker Short',
    brandName: 'Mhyasport',
    categoryId: 'leggings',
    categoryLabel: 'لگ و بایکر شورت',
    image: bikerShortsSvg,
    gallery: [bikerShortsSvg],
    hasVariants: true,
    bestSellerRank: 7,
    shortDescription:
      'بایکر شورت زیتونی دودی با قد استاندارد بالای زانو مناسب فیتنس، دوچرخه‌سواری و تابستان.',
    fullDescription:
      'بایکر شورت Move با بافت نرم مات و بدون درز اضافی روی لبه پاچه، از جمع‌شدن هنگام تمرین جلوگیری می‌کند و در کنار تیشرت اورسایز استایلی مدرن می‌سازد.',
    variants: [
      {
        id: 'biker-olive-s',
        label: 'زیتونی دودی · سایز S',
        colorName: 'زیتونی دودی',
        colorHex: '#52564f',
        optionGroupLabel: 'سایز',
        optionValue: 'S (۳۶ تا ۳۸)',
        price: 890000,
        stock: 9,
        image: bikerShortsSvg,
      },
      {
        id: 'biker-olive-m',
        label: 'زیتونی دودی · سایز M',
        colorName: 'زیتونی دودی',
        colorHex: '#52564f',
        optionGroupLabel: 'سایز',
        optionValue: 'M (۳۸ تا ۴۰)',
        price: 890000,
        originalPrice: 1050000,
        stock: 11,
        image: bikerShortsSvg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'بایکر شورت ورزشی کمر بلند' },
      { label: 'پارچه (نمونه)', value: 'کشی مات تنفس‌پذیر با لمس نرم' },
      { label: 'مناسب برای', value: 'هوازی، اسپینینگ، فیتنس و پیاده‌روی' },
    ],
    faqs: [],
  },
  {
    id: 'ms-tee-oversize-sand',
    title: 'تیشرت لانگ اورسایز تمرینی مهیا مدل Easy Drop',
    englishModel: 'Easy Drop Oversize Tee',
    brandName: 'Mhyasport',
    categoryId: 'tops',
    categoryLabel: 'تاپ، نیم‌تنه و تیشرت',
    image: tshirtOversizeSvg,
    gallery: [tshirtOversizeSvg],
    hasVariants: true,
    bestSellerRank: 8,
    shortDescription:
      'تیشرت نخی سرشانه افتاده با رنگ شنی گرم، ایده‌آل برای ست‌کردن روی لگ و بایکر شورت.',
    fullDescription:
      'اگر طرفدار استایل آزاد و راحت در باشگاه هستید، تیشرت لانگ Easy Drop با افت ملایم شانه و یقه گرد مقاوم، تن‌خوری سبک و شیک به شما می‌دهد.',
    variants: [
      {
        id: 'tee-sand-free',
        label: 'شنی گرم · سایز S/M',
        colorName: 'شنی گرم',
        colorHex: '#dfddd6',
        optionGroupLabel: 'سایز',
        optionValue: 'S / M (آزاد)',
        price: 690000,
        stock: 15,
        image: tshirtOversizeSvg,
      },
      {
        id: 'tee-sand-ml',
        label: 'شنی گرم · سایز L/XL',
        colorName: 'شنی گرم',
        colorHex: '#dfddd6',
        optionGroupLabel: 'سایز',
        optionValue: 'L / XL (آزاد)',
        price: 690000,
        stock: 10,
        image: tshirtOversizeSvg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'تیشرت لانگ اورسایز آستین کوتاه' },
      { label: 'جنس (نمونه)', value: 'نخ پنبه‌ای سبک و لطیف' },
      { label: 'جزئیات', value: 'سرشانه افتاده و چاپ مینیمال MS' },
    ],
    faqs: [],
  },
  {
    id: 'ms-yoga-mat-socks',
    title: 'ست مت یوگا و جوراب ضدلغزش مهیا مدل Flow Kit',
    englishModel: 'Flow Yoga Mat & Grip Socks',
    brandName: 'Mhyasport',
    categoryId: 'accessories',
    categoryLabel: 'اکسسوری ورزشی',
    image: yogaMatSocksSvg,
    gallery: [yogaMatSocksSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'مت تمرینی ذغالی همراه بند حمل و جوراب ساق‌بلند ورزشی ضدلغزش مناسب پیلاتس و یوگا.',
    fullDescription:
      'Flow Kit ابزارهای پایه تمرینات تعادلی و کششی را در یک پکیج جمع‌وجور و هماهنگ با زیبایی‌شناسی مینیمال مهیا اسپرت گردآوری کرده است.',
    variants: [
      {
        id: 'yoga-kit-std',
        label: 'مت ذغالی + جوراب سفید خط‌دار',
        colorName: 'ذغالی و سفید',
        colorHex: '#27272a',
        optionGroupLabel: 'ابعاد (نمونه)',
        optionValue: 'ضخامت ۶ میلی‌متر · سایز جوراب فری',
        price: 1120000,
        originalPrice: 1290000,
        stock: 9,
        image: yogaMatSocksSvg,
      },
    ],
    specs: [
      { label: 'اقلام نمونه', value: 'مت تمرینی، بند حمل و یک جفت جوراب ضدلغزش' },
      { label: 'سطح', value: 'بافت چسبنده جهت پایداری بهتر در حرکات تعادلی' },
      { label: 'کاربرد', value: 'یوگا، پیلاتس و تمرینات خانگی' },
    ],
    faqs: [],
  },
  {
    id: 'ms-set-studio-combo',
    title: 'پکیج ترکیبی کت زیپ‌دار و لگ فرم‌دهنده مهیا مدل Duo',
    englishModel: 'Studio Duo Set',
    brandName: 'Mhyasport',
    categoryId: 'sets',
    categoryLabel: 'ست‌های ورزشی',
    image: cropJacketImg,
    gallery: [cropJacketImg, leggingsSculptImg],
    hasVariants: true,
    shortDescription:
      'پیشنهاد استایل دو تکه شامل کت صدفی روشن و لگ اسپرسو ذغالی با هارمونی رنگی مدرن.',
    fullDescription:
      'این ست ترکیبی برای کاربرانی آماده شده که می‌خواهند با یک انتخاب هماهنگ، هم در باشگاه و هم در مسیر رفت‌وآمد استایلی مرتب، راحت و الهام‌بخش داشته باشند.',
    variants: [
      {
        id: 'duo-s',
        label: 'صدفی / اسپرسو · سایز S',
        colorName: 'صدفی و اسپرسو',
        colorHex: '#d6d3ce',
        optionGroupLabel: 'سایز',
        optionValue: 'S (۳۶ تا ۳۸)',
        price: 2890000,
        originalPrice: 3250000,
        stock: 5,
        image: cropJacketImg,
      },
      {
        id: 'duo-m',
        label: 'صدفی / اسپرسو · سایز M',
        colorName: 'صدفی و اسپرسو',
        colorHex: '#d6d3ce',
        optionGroupLabel: 'سایز',
        optionValue: 'M (۳۸ تا ۴۰)',
        price: 2890000,
        originalPrice: 3250000,
        stock: 4,
        image: cropJacketImg,
      },
    ],
    specs: [
      { label: 'اقلام پکیج', value: 'کت زیپ‌دار Studio Zip + لگ Sculpt High-Waist' },
      { label: 'هماهنگی رنگ', value: 'کنتراست صدفی روشن و اسپرسو ذغالی' },
      { label: 'مناسب برای', value: 'پیلاتس، تمرینات سبک و استایل روزمره' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
