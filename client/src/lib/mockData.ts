
import headphonesImg from '@assets/generated_images/wireless_headphones_product_shot.png';
import watchImg from '@assets/generated_images/smart_watch_product_shot.png';
import perfumeImg from '@assets/generated_images/perfume_bottle_product_shot.png';

export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
}

export interface Category {
  id: number;
  name: string;
}

export const categories: Category[] = [
  { id: 1, name: "إلكترونيات" },
  { id: 2, name: "أزياء" },
  { id: 3, name: "منزل" },
  { id: 4, name: "عطور" },
];

export const products: Product[] = [
  {
    id: 1,
    name: "سماعات لاسلكية فاخرة",
    price: 450,
    category: "إلكترونيات",
    image: headphonesImg,
    description: "سماعات لاسلكية عالية الجودة مع خاصية إلغاء الضوضاء وتصميم مريح للاستخدام الطويل."
  },
  {
    id: 2,
    name: "ساعة ذكية معدنية",
    price: 890,
    category: "إلكترونيات",
    image: watchImg,
    description: "ساعة ذكية بتصميم عصري وهيكل معدني متين، تدعم جميع التطبيقات الصحية والرياضية."
  },
  {
    id: 3,
    name: "عطر العود الملكي",
    price: 320,
    category: "عطور",
    image: perfumeImg,
    description: "عطر فاخر بمزيج من العود والعنبر، يدوم طويلاً ويناسب المناسبات الخاصة."
  },
  {
    id: 4,
    name: "حقيبة جلدية كلاسيكية",
    price: 210,
    category: "أزياء",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=800",
    description: "حقيبة يد مصنوعة من الجلد الطبيعي بتصميم كلاسيكي يناسب العمل والخروجات."
  },
  {
    id: 5,
    name: "نظارة شمسية عصرية",
    price: 150,
    category: "أزياء",
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=800",
    description: "نظارة شمسية بإطار معدني خفيف وعدسات تحمي من الأشعة فوق البنفسجية."
  },
  {
    id: 6,
    name: "مصباح طاولة حديث",
    price: 180,
    category: "منزل",
    image: "https://images.unsplash.com/photo-1507473883581-2015955dfa20?auto=format&fit=crop&q=80&w=800",
    description: "مصباح طاولة بتصميم هندسي مميز يضيف لمسة جمالية لغرفة المعيشة أو المكتب."
  }
];
