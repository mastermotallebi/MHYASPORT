import heroCampaignImg from '../assets/images/hero_activewear_campaign_1797687867027.jpg';
import leggingsSculptImg from '../assets/images/product_leggings_sculpt_1797687868649.jpg';
import setSageHoodieImg from '../assets/images/product_set_sage_hoodie_1797687867487.jpg';
import cropJacketImg from '../assets/images/product_crop_jacket_1797687868194.jpg';

export interface MagazineArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string[];
  author: string;
  dateLabel: string;
  readTime: string;
  image: string;
  featured?: boolean;
}

export const MAGAZINE_ARTICLES: MagazineArticle[] = [
  {
    id: 'art-activewear-guide',
    title: 'چطور ست ورزشی مناسب فرم بدن و نوع تمرین خود را انتخاب کنیم؟',
    excerpt:
      'مرور نکات کلیدی هنگام انتخاب پارچه، کمر لگ و میزان ساپورت نیم‌تنه برای بدنسازی، فیتنس و پیلاتس.',
    content: [
      'یک ست ورزشی خوب تنها به ظاهر زیبا خلاصه نمی‌شود؛ راحتی در حرکات کششی، ایستایی ثابت کمربند و تنفس‌پذیری پارچه نقش اصلی را در اعتمادبه‌نفس هنگام تمرین دارند.',
      'برای تمرینات قدرتی و هوازی، پارچه‌های کشی چهارجهته با بافت مات و دوخت تخت انتخابی کاربردی هستند؛ در مقابل برای یوگا و پیلاتس، لطافت پارچه و نبود درزهای ضخیم اهمیت بیشتری دارد.',
      'هماهنگی رنگ‌های خنثی مانند مشکی، ذغالی، صدفی و سبز سیج کمک می‌کند تمام تکه‌های کمد ورزشی شما به‌راحتی با یکدیگر ست شوند.',
    ],
    author: 'تحریریه مهیا اسپرت',
    dateLabel: 'آذر ۱۴۰۵',
    readTime: '۵ دقیقه',
    image: heroCampaignImg,
    featured: true,
  },
  {
    id: 'art-wash-care',
    title: 'اصول شست‌وشو و نگهداری از لگ و لباس‌های کش‌باف ورزشی',
    excerpt: 'چهار روش ساده برای حفظ کشسانی، فرم و رنگ مات اکتیوورها در طول زمان.',
    content: [
      'شستن پوشاک ورزشی با آب سرد و دور ملایم ماشین لباسشویی و پرهیز از نرم‌کننده‌های سنگین باعث می‌شود الیاف کشی تنفس‌پذیری و فرم خود را دیرتر از دست بدهند.',
      'بهتر است پس از تمرین، لباس‌ها در فضای باز و به‌دور از نور مستقیم آفتاب یا خشک‌کن داغ خشک شوند.',
    ],
    author: 'بخش سبک زندگی مهیا',
    dateLabel: 'آبان ۱۴۰۵',
    readTime: '۳ دقیقه',
    image: leggingsSculptImg,
  },
  {
    id: 'art-athleisure-style',
    title: 'ترکیب هودی، جاگر و کت زیپ‌دار؛ از باشگاه تا استایل روزمره شهری',
    excerpt: 'چطور با چند تکه مینیمال و رنگ‌های هماهنگ استایلی راحت و مدرن بسازیم؟',
    content: [
      'لایه‌پوشی هوشمندانه با یک کت جذب صدفی یا هودی آزاد سبز سیج روی لگ مشکی، مرز میان لباس تمرین و پوشش شیک روزمره را از بین می‌برد.',
      'استفاده از اکسسوری‌های ساده مانند ساک نایلونی مات و قمقمه هم‌سبک، استایل را یکدست و آراسته نگه می‌دارد.',
    ],
    author: 'تحریریه مهیا اسپرت',
    dateLabel: 'آبان ۱۴۰۵',
    readTime: '۴ دقیقه',
    image: setSageHoodieImg,
  },
  {
    id: 'art-layering-jacket',
    title: 'راهنمای انتخاب کت تمرینی جذب برای گرم‌کردن پیش از ورزش',
    excerpt: 'چرا یقه ایستاده، زیپ کامل و مچ انگشتی در فصل‌های خنک کاربرد زیادی دارند؟',
    content: [
      'در آغاز تمرین یا مسیر رفت‌وآمد به باشگاه، یک لایه سبک و قابل تنفس کمک می‌کند دمای بدن متعادل بماند بدون آن‌که آزادی حرکت شانه‌ها محدود شود.',
    ],
    author: 'تحریریه مهیا اسپرت',
    dateLabel: 'مهر ۱۴۰۵',
    readTime: '۳ دقیقه',
    image: cropJacketImg,
  },
];
