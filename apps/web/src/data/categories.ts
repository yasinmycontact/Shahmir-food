export interface CategoryConfig {
  slug: string;
  bn: string;
  en: string;
  image: string;
  storyTitleBn: string;
  storyTitleEn: string;
  storyDescBn: string;
  storyDescEn: string;
  slides: { image: string; captionBn: string; captionEn: string }[];
  tint: string;
  ring: string;
}

export const CATEGORY_LIST: CategoryConfig[] = [
  {
    slug: 'honey',
    bn: 'মধু ও প্রাকৃতিক মিষ্টি',
    en: 'Honey & Sweeteners',
    image: '/images/honey.jpg',
    storyTitleBn: 'সুন্দরবন থেকে সরাসরি আপনার কাঁচের বয়ামে',
    storyTitleEn: 'Straight from Sundarbans to Your Jar',
    storyDescBn: 'কোনো তাপ, চিনি বা কৃত্রিম প্রিজারভেটিভ ছাড়াই অপরিশোধিত খলিশা ও কালোজিরা ফুলের ঘন মধু।',
    storyDescEn: 'Raw, unfiltered wildflower honey harvested carefully with zero added sugar.',
    slides: [
      { image: '/images/hero-honey-pour.jpg', captionBn: '১. গভীর অরণ্য থেকে সংগ্রহ', captionEn: '1. Harvested from pure wild flora' },
      { image: '/images/honey.jpg', captionBn: '২. অপরিশোধিত ও ঘন সোনালি মধু', captionEn: '2. Raw golden richness preserved' },
      { image: '/images/kalojira-honey.jpg', captionBn: '৩. ফুড-গ্রেড নিরাপদ প্যাকেজিং', captionEn: '3. Sealed fresh in food-grade jars' },
    ],
    tint: 'from-amber-50 to-yellow-100/80 border-amber-200 text-amber-950 hover:border-amber-500',
    ring: 'ring-amber-400',
  },
  {
    slug: 'oils',
    bn: 'সরিষা ও কালোজিরা তেল',
    en: 'Edible Oils',
    image: '/images/mustard-oil.jpg',
    storyTitleBn: 'ঐতিহ্যবাহী কাঠের ঘানিতে প্রথম চাপের খাঁটি তেল',
    storyTitleEn: 'First-Press Cold-Pressed Pure Oils',
    storyDescBn: 'কম তাপমাত্রায় ভাঙানো খাঁটি সরিষা, কালোজিরা ও নারিকেল তেল—যাতে আসল ঘ্রাণ ও পুষ্টি অটুট থাকে।',
    storyDescEn: 'Cold-pressed mustard, black seed, and virgin coconut oils keeping every natural nutrient intact.',
    slides: [
      { image: '/images/mustard-oil.jpg', captionBn: '১. বাছাইকৃত দেশি সরিষা ও কালোজিরা দানা', captionEn: '1. Selected local seeds' },
      { image: '/images/black-seed-oil.jpg', captionBn: '২. কোল্ড-প্রেসড প্রথম চাপের বিশুদ্ধতা', captionEn: '2. First-press cold extraction' },
      { image: '/images/coconut-oil.jpg', captionBn: '৩. তাজা ঘ্রাণে বোতলজাত', captionEn: '3. Bottled fresh with full aroma' },
    ],
    tint: 'from-yellow-50 to-lime-100/75 border-yellow-300 text-yellow-950 hover:border-yellow-500',
    ring: 'ring-yellow-400',
  },
  {
    slug: 'ghee',
    bn: 'খাঁটি ঘি',
    en: 'Pure Ghee',
    image: '/images/ghee.jpg',
    storyTitleBn: 'সিরাজগঞ্জের খাঁটি দুধের ননী থেকে তৈরি দানাদার ঘি',
    storyTitleEn: 'Rich Granular Desi Cow Ghee',
    storyDescBn: 'ঐতিহ্যবাহী পদ্ধতিতে ধীর আঁচে জ্বাল দিয়ে তৈরি সুগন্ধি ও স্বাদযুক্ত গাওয়া ঘি—গরম ভাতে অসাধারণ।',
    storyDescEn: 'Slow-simmered traditional desi ghee with unmistakable aroma and granular texture.',
    slides: [
      { image: '/images/ghee.jpg', captionBn: '১. খাঁটি দুধের সর থেকে মাখন', captionEn: '1. Fresh cream cultured gently' },
      { image: '/images/hero-banner.jpg', captionBn: '২. ধীর আঁচে সুগন্ধি দানাদার ঘি', captionEn: '2. Slow-simmered golden aroma' },
    ],
    tint: 'from-orange-50 to-amber-100/80 border-orange-200 text-orange-950 hover:border-orange-500',
    ring: 'ring-orange-400',
  },
  {
    slug: 'dates',
    bn: 'খেজুর ও ড্রাই ফ্রুটস',
    en: 'Dates & Dry Fruits',
    image: '/images/dates.jpg',
    storyTitleBn: 'মদিনার বাগান থেকে সরাসরি আপনার পরিবারের টেবিলে',
    storyTitleEn: 'From Sunlit Palm Groves to Your Table',
    storyDescBn: 'বাছাইকৃত নরম, রসালো আজওয়া ও জাম্বো মেদজুল খেজুর—কোনো কৃত্রিম গ্লেজ ছাড়াই প্রাকৃতিক মিষ্টতা।',
    storyDescEn: 'Hand-sorted plump Ajwa and Jumbo Medjool dates with pure caramel sweetness.',
    slides: [
      { image: '/images/hero-dates-nuts.jpg', captionBn: '১. প্রিমিয়াম বাগান থেকে বাছাইকৃত খেজুর', captionEn: '1. Hand-picked from premium groves' },
      { image: '/images/dates.jpg', captionBn: '২. নরম ও রসালো আজওয়া গ্রেড', captionEn: '2. Plump, tender Ajwa selection' },
      { image: '/images/medjool-dates.jpg', captionBn: '৩. যত্নসহকারে এয়ার-টাইট প্যাকেজিং', captionEn: '3. Hygienically packed for freshness' },
    ],
    tint: 'from-stone-100 to-amber-100/80 border-amber-300 text-stone-900 hover:border-amber-600',
    ring: 'ring-amber-500',
  },
  {
    slug: 'nuts',
    bn: 'বাদাম ও বীজ',
    en: 'Nuts & Seeds',
    image: '/images/almonds-walnuts.jpg',
    storyTitleBn: 'প্রতিদিনের এনার্জি ও পুষ্টির জন্য সেরা বাদাম ও বীজ',
    storyTitleEn: 'Crunchy Nutrient-Dense Nuts & Seeds',
    storyDescBn: 'ক্যালিফোর্নিয়া কাঠবাদাম, আখরোট, পেস্তা ও ব্ল্যাক চিয়া সিড—ধুলোমুক্ত ও বাছাইকৃত।',
    storyDescEn: 'Premium almonds, walnuts, pistachios, and clean black chia seeds.',
    slides: [
      { image: '/images/almonds-walnuts.jpg', captionBn: '১. বড় দানার বাছাইকৃত বাদাম', captionEn: '1. Carefully graded whole nuts' },
      { image: '/images/chia.jpg', captionBn: '২. ধুলোমুক্ত সুপারফুড বীজ', captionEn: '2. Cleaned nutrient-rich seeds' },
    ],
    tint: 'from-lime-50 to-emerald-100/75 border-lime-300 text-emerald-950 hover:border-lime-600',
    ring: 'ring-lime-500',
  },
  {
    slug: 'spices',
    bn: 'মশলা ও ভেষজ',
    en: 'Spices & Herbs',
    image: '/images/spices.jpg',
    storyTitleBn: 'কৃত্রিম রঙ ছাড়া খাঁটি পাহাড়ি হলুদ ও সুগন্ধি মশলা',
    storyTitleEn: 'Pure Hill Turmeric & Whole Aromatic Spices',
    storyDescBn: 'খাগড়াছড়ি ও সিলেটের খাঁটি মশলা—রান্নায় আনুন আসল ঘ্রাণ ও ঘরোয়া স্বাদ।',
    storyDescEn: 'Zero artificial color or fillers—pure aroma in every dish.',
    slides: [
      { image: '/images/spices.jpg', captionBn: '১. প্রাকৃতিকভাবে শুকানো ও বাছাইকৃত মশলা', captionEn: '1. Sun-dried and carefully sorted' },
      { image: '/images/hero-banner.jpg', captionBn: '২. ফ্রেশ ঘ্রাণে নিরাপদ প্যাকেজিং', captionEn: '2. Sealed to lock in natural aroma' },
    ],
    tint: 'from-rose-50 to-orange-100/80 border-orange-300 text-rose-950 hover:border-orange-500',
    ring: 'ring-orange-500',
  },
  {
    slug: 'wellness',
    bn: 'ওয়েলনেস মিক্স',
    en: 'Wellness Mixes',
    image: '/images/mixed-nuts.jpg',
    storyTitleBn: 'স্বাস্থ্যকর স্ন্যাকস ও প্রতিদিনের পুষ্টিকর মিক্স',
    storyTitleEn: 'Wholesome Daily Energy Mixes',
    storyDescBn: 'বাদাম ও ড্রাই ফ্রুটসের সুষম মিশ্রণ—অফিস, স্কুল বা পরিবারের সবার জন্য পারফেক্ট।',
    storyDescEn: 'Balanced blends of roasted nuts and dry fruits for every age.',
    slides: [
      { image: '/images/mixed-nuts.jpg', captionBn: '১. বাছাইকৃত বাদাম ও কিশমিশের সুষম মিশ্রণ', captionEn: '1. Perfectly balanced wholesome mix' },
      { image: '/images/hero-dates-nuts.jpg', captionBn: '২. সতেজ অবস্থায় আপনার হাতে', captionEn: '2. Delivered crisp and fresh' },
    ],
    tint: 'from-teal-50 to-emerald-100/75 border-teal-200 text-teal-950 hover:border-teal-500',
    ring: 'ring-teal-400',
  },
];
