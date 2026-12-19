export type CategoryId =
  | 'all'
  | 'sets'
  | 'leggings'
  | 'tops'
  | 'outerwear'
  | 'accessories';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام پوشاک ورزشی و اکتیوور زنانه در پیش‌نمایش مهیا اسپرت',
  },
  {
    id: 'sets',
    title: 'ست‌های ورزشی',
    shortTitle: 'ست‌ها',
    description: 'ست‌های هماهنگ باشگاه، فیتنس و پیلاتس با برش مدرن و پارچه تنفس‌پذیر',
  },
  {
    id: 'leggings',
    title: 'لگ و بایکر شورت',
    shortTitle: 'لگ و شورت',
    description: 'لگ‌های کمر بلند فرم‌دهنده و بایکر شورت‌های مناسب تمرینات روزانه',
  },
  {
    id: 'tops',
    title: 'تاپ، نیم‌تنه و تیشرت',
    shortTitle: 'تاپ و تیشرت',
    description: 'نیم‌تنه‌های ساپورتیو، کراپ‌تاپ و تیشرت‌های اورسایز سبک',
  },
  {
    id: 'outerwear',
    title: 'هودی و کت ورزشی',
    shortTitle: 'هودی و کت',
    description: 'کت‌های زیپ‌دار تمرینی و ست‌های هودی و جاگر راحت',
  },
  {
    id: 'accessories',
    title: 'اکسسوری ورزشی',
    shortTitle: 'اکسسوری',
    description: 'ساک باشگاه، قمقمه عایق، مت یوگا و جوراب ضدلغزش',
  },
];
