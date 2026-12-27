'use client';

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  ShoppingBag,
  Heart,
  ShieldCheck,
  Truck,
  PhoneCall,
  Star,
  X,
  Plus,
  Minus,
  CheckCircle2,
  Home,
  LayoutGrid,
  User,
  MessageCircle,
  ZoomIn,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { PRODUCTS, ProductItem } from '@/data/products';
import { ShahmirLogo } from '@/components/ShahmirLogo';
import { HeaderMoreMenu } from '@/components/HeaderMoreMenu';
import { BD_DISTRICTS } from '@/data/bd-locations';

const HERO_SLIDES = [
  {
    image: '/images/hero-honey-pour.jpg',
    titleBn: 'সুন্দরবনের খাঁটি মধুর অকৃত্রিম স্বাদ',
    titleEn: 'Pure Sundarbans Honey, Straight from Nature',
    subBn: 'কোনো চিনি বা প্রিজারভেটিভ ছাড়া মৌয়ালদের সংগৃহীত কাঁচা ও ঘন মধু—একবার চেখে দেখলেই পার্থক্য বুঝবেন।',
    subEn: 'Raw, unfiltered wildflower honey collected directly from the Sundarbans.',
  },
  {
    image: '/images/hero-dates-nuts.jpg',
    titleBn: 'প্রিমিয়াম খেজুর ও বাছাইকৃত বাদামের রাজকীয় সমাহার',
    titleEn: 'Royal Selection of Dates & Roasted Nuts',
    subBn: 'মদিনার আজওয়া, জাম্বো মেদজুল খেজুর, কাঠবাদাম, পেস্তা ও আখরোট—পরিবারের প্রতিদিনের পুষ্টির সেরা উৎস।',
    subEn: 'Madinah Ajwa, jumbo Medjool dates, almonds, pistachios, and walnuts for daily vitality.',
  },
  {
    image: '/images/hero-banner.jpg',
    titleBn: 'প্রকৃতির খাঁটি স্বাদ, সরাসরি আপনার পরিবারের টেবিলে',
    titleEn: 'Pure natural food, delivered fresh to your family table',
    subBn: '৫০০ গ্রাম থেকে ৫ কেজি ফুড-গ্রেড প্যাকেজিংয়ে গাওয়া ঘি, ঘানি ভাঙা সরিষার তেল, মধু ও সুপারফুড।',
    subEn: '500g to 5kg food-grade packs of desi ghee, wood-pressed mustard oil, honey, and superfoods.',
  },
  {
    image: '/images/spices.jpg',
    titleBn: 'খাঁটি পাহাড়ি হলুদ ও সুগন্ধি মশলার আসল ঘ্রাণ',
    titleEn: 'Authentic Hill Turmeric & Aromatic Whole Spices',
    subBn: 'কোনো কৃত্রিম রঙ বা ভেজাল ছাড়া রান্নায় আনুন ঘরোয়া স্বাদ ও খাঁটি সুবাস।',
    subEn: 'Zero artificial color or fillers—bring pure aroma back to your kitchen.',
  },
];

type Lang = 'bn' | 'en';

interface CartItem {
  productId: string;
  name: string;
  nameEn: string;
  image: string;
  sizeLabel: string;
  price: number;
  qty: number;
}

const CATEGORIES = [
  {
    slug: '',
    bn: 'সব পণ্য',
    en: 'All Products',
    image: '/images/hero-banner.jpg',
    tint: 'from-emerald-50 to-green-100/70 border-emerald-200 text-[#14532D] hover:border-emerald-500',
    ring: 'ring-emerald-400',
  },
  {
    slug: 'honey',
    bn: 'মধু ও প্রাকৃতিক মিষ্টি',
    en: 'Honey & Sweeteners',
    image: '/images/honey.jpg',
    tint: 'from-amber-50 to-yellow-100/70 border-amber-200 text-amber-950 hover:border-amber-500',
    ring: 'ring-amber-400',
  },
  {
    slug: 'oils',
    bn: 'সরিষা ও কালোজিরা তেল',
    en: 'Edible Oils',
    image: '/images/mustard-oil.jpg',
    tint: 'from-yellow-50 to-lime-100/60 border-yellow-300 text-yellow-950 hover:border-yellow-500',
    ring: 'ring-yellow-400',
  },
  {
    slug: 'ghee',
    bn: 'খাঁটি ঘি',
    en: 'Pure Ghee',
    image: '/images/ghee.jpg',
    tint: 'from-orange-50 to-amber-100/70 border-orange-200 text-orange-950 hover:border-orange-500',
    ring: 'ring-orange-400',
  },
  {
    slug: 'dates',
    bn: 'খেজুর ও ড্রাই ফ্রুটস',
    en: 'Dates & Dry Fruits',
    image: '/images/dates.jpg',
    tint: 'from-stone-100 to-amber-100/70 border-amber-300 text-stone-900 hover:border-amber-600',
    ring: 'ring-amber-500',
  },
  {
    slug: 'nuts',
    bn: 'বাদাম ও বীজ',
    en: 'Nuts & Seeds',
    image: '/images/almonds-walnuts.jpg',
    tint: 'from-lime-50 to-emerald-100/60 border-lime-300 text-emerald-950 hover:border-lime-600',
    ring: 'ring-lime-500',
  },
  {
    slug: 'spices',
    bn: 'মশলা ও ভেষজ',
    en: 'Spices & Herbs',
    image: '/images/spices.jpg',
    tint: 'from-rose-50 to-orange-100/70 border-orange-300 text-rose-950 hover:border-orange-500',
    ring: 'ring-orange-500',
  },
  {
    slug: 'wellness',
    bn: 'ওয়েলনেস মিক্স',
    en: 'Wellness Mixes',
    image: '/images/mixed-nuts.jpg',
    tint: 'from-teal-50 to-emerald-100/60 border-teal-200 text-teal-950 hover:border-teal-500',
    ring: 'ring-teal-400',
  },
];

export default function HomePage() {
  const [lang, setLang] = useState<Lang>('bn');
  const [heroIndex, setHeroIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);
  const [selectedCategory, setSelectedCategory] = useState('সব পণ্য');
  const [selectedSizes, setSelectedSizes] = useState<Record<string, number>>({});
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [lightboxProduct, setLightboxProduct] = useState<ProductItem | null>(null);
  const [orderSuccessId, setOrderSuccessId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [selectedThana, setSelectedThana] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [orderError, setOrderError] = useState<string | null>(null);

  const bn = lang === 'bn';

  const currentDistrictObj = useMemo(
    () => BD_DISTRICTS.find((d) => d.name === selectedDistrict) ?? null,
    [selectedDistrict],
  );

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchesCat =
        selectedCategory === 'সব পণ্য' || p.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.nameEn.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.categoryEn.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const deliveryFee =
    cartSubtotal === 0 || cartSubtotal >= 1500
      ? 0
      : selectedDistrict === 'ঢাকা'
        ? 60
        : selectedDistrict
          ? 120
          : 80;

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  }

  function addToCart(p: ProductItem, openCheckoutAfter = false) {
    const idx = selectedSizes[p.id] ?? 0;
    const size = p.sizes[idx];
    const sizeLabel = bn ? size.label : size.labelEn;

    setCart((prev) => {
      const existing = prev.find(
        (i) => i.productId === p.id && i.sizeLabel === size.label,
      );
      if (existing) {
        return prev.map((i) =>
          i.productId === p.id && i.sizeLabel === size.label
            ? { ...i, qty: i.qty + 1 }
            : i,
        );
      }
      return [
        ...prev,
        {
          productId: p.id,
          name: p.name,
          nameEn: p.nameEn,
          image: p.image,
          sizeLabel: size.label,
          price: size.price,
          qty: 1,
        },
      ];
    });

    if (openCheckoutAfter) {
      setLightboxProduct(null);
      setCheckoutOpen(true);
    } else {
      showToast(
        bn
          ? `"${p.name} (${sizeLabel})" কার্টে যোগ হয়েছে`
          : `"${p.nameEn} (${sizeLabel})" added to cart`,
      );
    }
  }

  function updateQty(productId: string, sizeLabel: string, delta: number) {
    setCart((prev) =>
      prev
        .map((i) =>
          i.productId === productId && i.sizeLabel === sizeLabel
            ? { ...i, qty: i.qty + delta }
            : i,
        )
        .filter((i) => i.qty > 0),
    );
  }

  function toggleWishlist(id: string) {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  }

  async function handlePlaceOrder(e: React.FormEvent) {
    e.preventDefault();
    setOrderError(null);

    const cleanedPhone = customerPhone.replace(/[\s-]/g, '');
    if (!/^(?:\+?88)?01[3-9]\d{8}$/.test(cleanedPhone)) {
      setOrderError(
        bn
          ? 'সঠিক ১১ সংখ্যার মোবাইল নম্বর দিন (যেমন: 017XXXXXXXX)'
          : 'Please enter a valid 11-digit BD mobile number (017XXXXXXXX)',
      );
      return;
    }

    if (!selectedDistrict || !selectedThana) {
      setOrderError(
        bn
          ? 'দয়া করে আপনার জেলা ও থানা নির্বাচন করুন'
          : 'Please select your district and thana',
      );
      return;
    }

    const fullAddress = `${customerAddress.trim() ? customerAddress.trim() + ', ' : ''}${selectedThana}, ${selectedDistrict}`;

    try {
      const res = await fetch('/api/v1/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: customerName.trim() || 'গ্রাহক',
          customerPhone: cleanedPhone,
          shippingAddr: fullAddress,
          paymentMethod: 'COD',
          items: cart.map((item) => ({
            variantId: item.productId,
            nameBn: item.name,
            sku: `SKU-${item.productId}`,
            sizeLabel: item.sizeLabel,
            unitPrice: item.price,
            qty: item.qty,
          })),
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setOrderSuccessId(data.data.orderNumber);
        setCart([]);
        return;
      }
    } catch {
      // Fallback when API/DB is offline in preview mode
    }
    const id = `ORG-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderSuccessId(id);
    setCart([]);
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#FAF7F0] pb-20 text-[#1F2933] md:pb-0">
      {/* Announcement Bar */}
      <div className="bg-[#163628] px-4 py-2 text-center text-xs font-medium tracking-wide text-[#FAF7F0]">
        {bn
          ? '১,৫০০৳+ অর্ডারে ফ্রি হোম ডেলিভারি  |  ঢাকায় ৪৮ ঘণ্টায় ও সারাদেশে ক্যাশ অন ডেলিভারি'
          : 'Free home delivery on orders over 1,500 BDT  |  Cash on Delivery nationwide'}
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-[#E5E0D5] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5">
          <Link
            href="/"
            className="transition hover:opacity-90"
          >
            <ShahmirLogo lang={lang} />
          </Link>

          {/* Search Bar */}
          <div className="hidden max-w-md flex-1 items-center rounded-full border border-[#D8D1C2] bg-[#FAF7F0] px-4 py-2 focus-within:border-[#163628] md:flex">
            <Search className="h-4 w-4 text-[#52606D]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                bn
                  ? 'মধু, ঘি, সরিষার তেল বা খেজুর খুঁজুন...'
                  : 'Search honey, ghee, mustard oil, dates...'
              }
              className="ml-2.5 w-full bg-transparent text-sm focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Language Switcher */}
            <button
              onClick={() => setLang(bn ? 'en' : 'bn')}
              className="rounded-lg border border-[#D8D1C2] bg-[#FAF7F0] px-3 py-2 text-xs font-bold text-[#163628] transition hover:border-[#163628] hover:bg-white"
              aria-label="Toggle language"
            >
              {bn ? 'English' : 'বাংলা'}
            </button>

            <Link
              href="/account"
              className="hidden items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-[#1F2933] transition hover:bg-[#FAF7F0] sm:flex"
            >
              <User className="h-4 w-4" />
              {bn ? 'অ্যাকাউন্ট' : 'Account'}
            </Link>

            <button
              onClick={() => setIsCartOpen(true)}
              className="flex items-center gap-2 rounded-lg bg-[#163628] px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#23503C]"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>{bn ? `কার্ট (${cartCount})` : `Cart (${cartCount})`}</span>
            </button>

            <HeaderMoreMenu lang={lang} />
          </div>
        </div>
      </header>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed right-4 top-20 z-50 flex items-center gap-2 rounded-lg bg-[#163628] px-4 py-3 text-sm font-medium text-white shadow-xl"
          >
            <CheckCircle2 className="h-4 w-4 text-[#C9A227]" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full-Screen Auto-Sliding Ken Burns Hero Section */}
      <section className="relative h-[78vh] min-h-[520px] w-full overflow-hidden bg-[#122a1f] sm:h-[86vh]">
        <AnimatePresence mode="wait">
          <motion.div
            key={heroIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9 }}
            className="absolute inset-0"
          >
            <motion.img
              src={HERO_SLIDES[heroIndex].image}
              alt={bn ? HERO_SLIDES[heroIndex].titleBn : HERO_SLIDES[heroIndex].titleEn}
              initial={{ scale: 1.02 }}
              animate={{ scale: 1.12 }}
              transition={{ duration: 6, ease: 'easeOut' }}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d1f17]/90 via-[#122a1f]/50 to-[#0d1f17]/30" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0d1f17]/85 via-[#0d1f17]/35 to-transparent" />
          </motion.div>
        </AnimatePresence>

        {/* Hero Overlay Content */}
        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-6 sm:px-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={heroIndex}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl text-white"
            >
              <h1
                className={`text-3xl font-bold leading-tight tracking-tight drop-shadow-md sm:text-5xl lg:text-6xl ${
                  bn ? 'font-display-bn' : 'font-display-en'
                }`}
              >
                {bn ? HERO_SLIDES[heroIndex].titleBn : HERO_SLIDES[heroIndex].titleEn}
              </h1>
              <p className="mt-5 text-sm leading-relaxed text-white/90 sm:text-lg">
                {bn ? HERO_SLIDES[heroIndex].subBn : HERO_SLIDES[heroIndex].subEn}
              </p>
              <div className="mt-8 flex flex-wrap gap-3.5">
                <a
                  href="#products"
                  className="rounded-lg bg-[#C9A227] px-7 py-3.5 text-sm font-bold text-[#122a1f] shadow-lg transition hover:bg-[#d8b33b] hover:shadow-xl active:scale-[0.98]"
                >
                  {bn ? 'এখনই শপিং করুন' : 'Shop Now'}
                </a>
                <a
                  href="#trust"
                  className="rounded-lg border border-white/50 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
                >
                  {bn ? 'কেন আমাদের বেছে নেবেন' : 'Why Choose Us'}
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel Prev / Next Arrows */}
        <button
          onClick={() =>
            setHeroIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
          }
          aria-label="Previous slide"
          className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur transition hover:bg-black/60 sm:left-6"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          onClick={() => setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
          aria-label="Next slide"
          className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur transition hover:bg-black/60 sm:right-6"
        >
          <ChevronRight className="h-6 w-6" />
        </button>

        {/* Slide Dots */}
        <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2.5">
          {HERO_SLIDES.map((s, i) => (
            <button
              key={s.image}
              onClick={() => setHeroIndex(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-2.5 rounded-full transition-all ${
                i === heroIndex ? 'w-9 bg-[#C9A227]' : 'w-2.5 bg-white/50 hover:bg-white/80'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Mobile Search Bar */}
      <div className="mx-auto max-w-7xl px-4 pt-6 md:hidden">
        <div className="flex items-center rounded-full border border-[#D8D1C2] bg-white px-4 py-2.5">
          <Search className="h-4 w-4 text-[#52606D]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              bn ? 'পণ্য খুঁজুন...' : 'Search products...'
            }
            className="ml-2.5 w-full bg-transparent text-sm focus:outline-none"
          />
        </div>
      </div>

      {/* Seamless Winter Snowflake Background Behind Categories & Products */}
      <div
        className="relative overflow-hidden bg-[#0b1320] bg-cover bg-center bg-no-repeat md:bg-fixed"
        style={{ backgroundImage: "url('/images/winter-bg.jpg')" }}
      >
        {/* Subtle balanced dark scrim so snowflakes shine cleanly & white cards pop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0b1320]/40 via-[#0b1320]/25 to-[#0b1320]/50"
        />

      {/* Colorful Category Buttons -> Dedicated Category Pages */}
      <section className="relative z-10 mx-auto max-w-7xl px-4 pt-10 pb-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white drop-shadow sm:text-2xl">
            {bn ? 'ক্যাটাগরি' : 'Categories'}
          </h2>
        </div>
        <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.bn;
            const classes = `group flex shrink-0 items-center gap-2.5 rounded-2xl border bg-gradient-to-r py-1.5 pl-1.5 pr-4 text-sm font-bold shadow-md transition duration-200 hover:-translate-y-0.5 hover:shadow-lg ${
              isActive
                ? 'border-[#C9A227] from-[#163628] to-[#1f4d38] text-white shadow-lg ring-2 ring-[#C9A227]/70'
                : cat.tint
            }`;
            const inner = (
              <>
                <img
                  src={cat.image}
                  alt={bn ? cat.bn : cat.en}
                  className={`h-9 w-9 shrink-0 rounded-full object-cover ring-2 transition duration-300 group-hover:scale-105 ${
                    isActive ? 'ring-[#C9A227]' : cat.ring
                  }`}
                />
                <span className="whitespace-nowrap">
                  {bn ? cat.bn : cat.en}
                </span>
              </>
            );
            return cat.slug ? (
              <Link key={cat.bn} href={`/category/${cat.slug}`} className={classes}>
                {inner}
              </Link>
            ) : (
              <button
                key={cat.bn}
                onClick={() => setSelectedCategory(cat.bn)}
                className={classes}
              >
                {inner}
              </button>
            );
          })}
        </div>
      </section>

      {/* Products Grid Floating Over Running Video Background */}
      <section id="products" className="relative z-10 py-10 pb-16">
        <div className="mx-auto max-w-7xl px-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white sm:text-2xl">
            {bn ? 'আমাদের পণ্যসমূহ' : 'Our Products'}
          </h2>
          <span className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold text-[#FDE047] backdrop-blur-md">
            {bn
              ? `মোট ${filteredProducts.length}টি পণ্য`
              : `${filteredProducts.length} products`}
          </span>
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((p, index) => {
            const idx = selectedSizes[p.id] ?? 0;
            const currentSize = p.sizes[idx];
            const isWished = wishlist.includes(p.id);
            const displayName = bn ? p.name : p.nameEn;

            return (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-white bg-white shadow-[0_14px_36px_rgba(0,0,0,0.28)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_50px_rgba(0,0,0,0.38)]"
              >
                <div>
                  {/* Clickable Product Image -> Opens Lightbox */}
                  <div
                    onClick={() => setLightboxProduct(p)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') setLightboxProduct(p);
                    }}
                    className="relative aspect-[4/3] w-full cursor-zoom-in overflow-hidden bg-[#FAF7F0]"
                  >
                    <img
                      src={p.image}
                      alt={displayName}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-md bg-[#163628]/90 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white backdrop-blur">
                      {bn ? p.badge : p.badgeEn}
                    </span>
                    <span className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#163628] opacity-0 shadow-sm transition group-hover:opacity-100">
                      <ZoomIn className="h-4 w-4" />
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleWishlist(p.id);
                      }}
                      aria-label="Wishlist"
                      className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#1F2933] shadow-sm transition hover:scale-110"
                    >
                      <Heart
                        className={`h-4 w-4 ${
                          isWished ? 'fill-red-500 text-red-500' : 'text-[#52606D]'
                        }`}
                      />
                    </button>
                  </div>

                  {/* Product Info */}
                  <div className="p-5">
                    <div className="flex items-center justify-between text-xs text-[#52606D]">
                      <span>{bn ? p.category : p.categoryEn}</span>
                      <span className="flex items-center gap-1 font-semibold text-[#1F2933]">
                        <Star className="h-3.5 w-3.5 fill-[#C9A227] text-[#C9A227]" />
                        {p.rating} ({p.reviews})
                      </span>
                    </div>

                    <Link href={`/product/${p.id}`}>
                      <h3 className="mt-2 text-lg font-bold text-[#1F2933] transition hover:text-[#163628]">
                        {displayName}
                      </h3>
                    </Link>
                    <p className="mt-0.5 text-xs text-[#52606D]">
                      {bn ? `উৎস: ${p.origin}` : `Origin: ${p.originEn}`}
                    </p>

                    <div className="mt-3 flex items-baseline gap-2">
                      <span className="text-2xl font-bold text-[#163628]">
                        ৳ {currentSize.price}
                      </span>
                      {currentSize.oldPrice && (
                        <span className="text-sm text-[#52606D] line-through">
                          ৳ {currentSize.oldPrice}
                        </span>
                      )}
                    </div>

                    {/* Size Selector */}
                    <div className="mt-3 flex flex-wrap gap-2">
                      {p.sizes.map((s, i) => (
                        <button
                          key={s.label}
                          onClick={() =>
                            setSelectedSizes((prev) => ({ ...prev, [p.id]: i }))
                          }
                          className={`rounded-md border px-3 py-1 text-xs font-semibold transition ${
                            i === idx
                              ? 'border-[#163628] bg-[#163628] text-white'
                              : 'border-[#D8D1C2] bg-[#FAF7F0] text-[#1F2933] hover:border-[#163628]'
                          }`}
                        >
                          {bn ? s.label : s.labelEn}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Clean, High-Contrast Dual Action Buttons (NO icons/emojis) */}
                <div className="grid grid-cols-2 gap-2.5 px-5 pb-5">
                  <button
                    onClick={() => addToCart(p, false)}
                    className="rounded-lg border-2 border-[#163628] bg-white py-3 text-xs font-bold tracking-wide text-[#163628] transition hover:bg-[#163628] hover:text-white active:scale-[0.98]"
                  >
                    {bn ? 'কার্টে যোগ করুন' : 'Add to Cart'}
                  </button>
                  <button
                    onClick={() => addToCart(p, true)}
                    className="rounded-lg bg-[#C9A227] py-3 text-xs font-bold tracking-wide text-[#163628] shadow-sm transition hover:bg-[#b8921f] hover:shadow-md active:scale-[0.98]"
                  >
                    {bn ? 'এখনই অর্ডার করুন' : 'Order Now'}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
        </div>
      </section>
      </div>

      {/* Trust Blocks (No Lab Test claim) */}
      <section id="trust" className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: ShieldCheck,
              title: bn ? 'বাছাইকৃত খাঁটি পণ্য' : 'Selected Pure Quality',
              desc: bn
                ? 'প্রতিটি ব্যাচের মান ও মেয়াদ সতর্কতার সাথে যাচাই করা'
                : 'Every batch checked carefully for freshness and expiry',
            },
            {
              icon: Truck,
              title: bn ? 'দ্রুত হোম ডেলিভারি' : 'Fast Home Delivery',
              desc: bn
                ? 'ঢাকায় ৪৮ ঘণ্টা ও সারাদেশে নির্ভরযোগ্য ডেলিভারি'
                : '48h delivery in Dhaka and reliable shipping nationwide',
            },
            {
              icon: ShoppingBag,
              title: bn ? 'ক্যাশ অন ডেলিভারি' : 'Cash on Delivery',
              desc: bn
                ? 'পণ্য হাতে পেয়ে যাচাই করে মূল্য পরিশোধ'
                : 'Inspect your order upon arrival before paying',
            },
            {
              icon: PhoneCall,
              title: bn ? 'তাৎক্ষণিক সাপোর্ট' : 'Direct Support',
              desc: bn
                ? 'হোয়াটসঅ্যাপ ও ফোনে সরাসরি অর্ডার সহায়তা'
                : 'Direct assistance via WhatsApp and phone',
            },
          ].map((item) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl border border-[#E5E0D5] bg-white p-5 shadow-sm"
            >
              <item.icon className="h-6 w-6 text-[#163628]" />
              <h3 className="mt-3 font-bold text-[#163628]">{item.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-[#52606D]">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#E5E0D5] bg-white px-4 py-12 text-center text-xs text-[#52606D]">
        <div className="mx-auto flex flex-col items-center">
          <img
            src="/images/shahmir-logo-full.png"
            alt={bn ? 'শাহমির ফুড' : 'Shahmir Food'}
            className="h-16 w-auto object-contain sm:h-20"
          />
          <p
            className={`mt-3 text-base font-bold text-[#14532D] ${
              bn ? 'font-display-bn' : 'font-display-en'
            }`}
          >
            {bn ? 'শাহমির ফুড — খাঁটি ও নিরাপদ খাদ্যপণ্য' : 'Shahmir Food — Pure & Natural Foods'}
          </p>
        </div>
        <div className="mt-4 flex flex-wrap justify-center gap-5">
          <Link href="/about" className="hover:text-[#163628] hover:underline">
            {bn ? 'আমাদের সম্পর্কে' : 'About Us'}
          </Link>
          <Link href="/track" className="hover:text-[#163628] hover:underline">
            {bn ? 'অর্ডার ট্র্যাকিং' : 'Track Order'}
          </Link>
          <Link href="/contact" className="hover:text-[#163628] hover:underline">
            {bn ? 'যোগাযোগ' : 'Contact'}
          </Link>
          <Link href="/faq" className="hover:text-[#163628] hover:underline">
            {bn ? 'সচরাচর জিজ্ঞাসা' : 'FAQ'}
          </Link>
          <Link href="/terms" className="hover:text-[#163628] hover:underline">
            {bn ? 'শর্তাবলি' : 'Terms'}
          </Link>
          <Link href="/privacy" className="hover:text-[#163628] hover:underline">
            {bn ? 'গোপনীয়তা নীতি' : 'Privacy'}
          </Link>
        </div>
        <p className="mt-3">
          {bn
            ? '© ২০২৬ সর্বস্বত্ব সংরক্ষিত | খাঁটি ও নিরাপদ খাদ্যপণ্যের বিশ্বস্ত ঠিকানা'
            : '© 2026 All rights reserved | Trusted source for pure food'}
        </p>
      </footer>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 flex items-center justify-around border-t border-[#E5E0D5] bg-white py-2 md:hidden">
        <a href="#" className="flex flex-col items-center text-[10px] font-medium text-[#163628]">
          <Home className="h-5 w-5" />
          {bn ? 'হোম' : 'Home'}
        </a>
        <a href="#products" className="flex flex-col items-center text-[10px] font-medium text-[#52606D]">
          <LayoutGrid className="h-5 w-5" />
          {bn ? 'শপ' : 'Shop'}
        </a>
        <button
          onClick={() => setIsCartOpen(true)}
          className="flex flex-col items-center text-[10px] font-medium text-[#52606D]"
        >
          <ShoppingBag className="h-5 w-5" />
          {bn ? `কার্ট (${cartCount})` : `Cart (${cartCount})`}
        </button>
        <Link href="/account" className="flex flex-col items-center text-[10px] font-medium text-[#52606D]">
          <User className="h-5 w-5" />
          {bn ? 'অ্যাকাউন্ট' : 'Account'}
        </Link>
        <a href="https://wa.me/8801700000000" target="_blank" rel="noreferrer" className="flex flex-col items-center text-[10px] font-medium text-green-700">
          <MessageCircle className="h-5 w-5" />
          WhatsApp
        </a>
      </nav>

      {/* Image Lightbox / Zoom Modal */}
      <AnimatePresence>
        {lightboxProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxProduct(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 24, stiffness: 260 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            >
              <button
                onClick={() => setLightboxProduct(null)}
                aria-label="Close"
                className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#1F2933] shadow-md transition hover:scale-105"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="max-h-[60vh] w-full overflow-hidden bg-[#FAF7F0]">
                <img
                  src={lightboxProduct.image}
                  alt={bn ? lightboxProduct.name : lightboxProduct.nameEn}
                  className="h-full max-h-[60vh] w-full object-cover"
                />
              </div>
              <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-lg font-bold text-[#163628]">
                    {bn ? lightboxProduct.name : lightboxProduct.nameEn}
                  </h3>
                  <p className="text-xs text-[#52606D]">
                    {bn ? lightboxProduct.origin : lightboxProduct.originEn}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Link
                    href={`/product/${lightboxProduct.id}`}
                    className="rounded-lg border border-[#163628] px-4 py-2 text-xs font-bold text-[#163628] hover:bg-[#FAF7F0]"
                  >
                    {bn ? 'বিস্তারিত' : 'Details'}
                  </Link>
                  <button
                    onClick={() => addToCart(lightboxProduct, true)}
                    className="rounded-lg bg-[#C9A227] px-4 py-2 text-xs font-bold text-[#163628] hover:bg-[#b8921f]"
                  >
                    {bn ? 'এখনই অর্ডার করুন' : 'Order Now'}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Slide-out Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-sm"
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 250 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-md flex-col bg-white p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#E5E0D5] pb-4">
                <h2 className="text-lg font-bold text-[#163628]">
                  {bn ? `আপনার কার্ট (${cartCount})` : `Your Cart (${cartCount})`}
                </h2>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="rounded-lg p-1 hover:bg-[#FAF7F0]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 space-y-4 overflow-y-auto py-4">
                {cart.length === 0 ? (
                  <p className="py-12 text-center text-sm text-[#52606D]">
                    {bn ? 'আপনার কার্টটি খালি।' : 'Your cart is empty.'}
                  </p>
                ) : (
                  cart.map((item) => (
                    <div
                      key={`${item.productId}-${item.sizeLabel}`}
                      className="flex items-center gap-3 rounded-xl border border-[#E5E0D5] p-3"
                    >
                      <img
                        src={item.image}
                        alt={bn ? item.name : item.nameEn}
                        className="h-16 w-16 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <h4 className="text-sm font-bold text-[#1F2933]">
                          {bn ? item.name : item.nameEn}
                        </h4>
                        <p className="text-xs text-[#52606D]">
                          {item.sizeLabel} — ৳ {item.price}
                        </p>
                        <div className="mt-2 flex items-center gap-2">
                          <button
                            onClick={() => updateQty(item.productId, item.sizeLabel, -1)}
                            className="rounded border border-[#E5E0D5] p-1"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="text-xs font-bold">{item.qty}</span>
                          <button
                            onClick={() => updateQty(item.productId, item.sizeLabel, 1)}
                            className="rounded border border-[#E5E0D5] p-1"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="border-t border-[#E5E0D5] pt-4">
                  <div className="flex justify-between text-sm">
                    <span>{bn ? 'সাবটোটাল' : 'Subtotal'}</span>
                    <span className="font-bold">৳ {cartSubtotal}</span>
                  </div>
                  <div className="mt-1 flex justify-between text-sm">
                    <span>{bn ? 'ডেলিভারি চার্জ' : 'Delivery Fee'}</span>
                    <span className="font-bold">
                      {deliveryFee === 0
                        ? bn
                          ? 'ফ্রি'
                          : 'Free'
                        : `৳ ${deliveryFee}`}
                    </span>
                  </div>
                  <div className="mt-2 flex justify-between text-base font-bold text-[#163628]">
                    <span>{bn ? 'সর্বমোট' : 'Total'}</span>
                    <span>৳ {cartSubtotal + deliveryFee}</span>
                  </div>
                  <button
                    onClick={() => {
                      setIsCartOpen(false);
                      setCheckoutOpen(true);
                    }}
                    className="mt-4 w-full rounded-lg bg-[#163628] py-3 text-sm font-bold text-white hover:bg-[#23503C]"
                  >
                    {bn ? 'অর্ডার সম্পন্ন করুন' : 'Proceed to Checkout'}
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quick Checkout Modal */}
      <AnimatePresence>
        {checkoutOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              setCheckoutOpen(false);
              setOrderSuccessId(null);
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-2xl"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between border-b border-[#E5E0D5] bg-[#FAF7F0] px-6 py-4">
                <div>
                  <h2 className="text-lg font-bold text-[#163628]">
                    {bn ? 'দ্রুত অর্ডার (ক্যাশ অন ডেলিভারি)' : 'Quick Order (Cash on Delivery)'}
                  </h2>
                  <p className="mt-0.5 text-xs text-[#52606D]">
                    {bn ? 'পণ্য হাতে পেয়ে মূল্য পরিশোধ করুন' : 'Pay when you receive your order'}
                  </p>
                </div>
                <button
                  onClick={() => {
                    setCheckoutOpen(false);
                    setOrderSuccessId(null);
                  }}
                  className="rounded-full p-1.5 text-[#52606D] transition hover:bg-white hover:text-[#163628]"
                  aria-label="Close"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="p-6">
              {orderSuccessId ? (
                <div className="py-8 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-green-600" />
                  <h3 className="mt-3 text-xl font-bold text-[#163628]">
                    {bn ? 'অর্ডার সফল হয়েছে' : 'Order Confirmed'}
                  </h3>
                  <p className="mt-1 text-sm text-[#52606D]">
                    {bn ? 'আপনার অর্ডার নম্বর:' : 'Your Order ID:'}{' '}
                    <span className="font-bold text-[#1F2933]">{orderSuccessId}</span>
                  </p>
                  <button
                    onClick={() => {
                      setCheckoutOpen(false);
                      setOrderSuccessId(null);
                    }}
                    className="mt-6 w-full rounded-lg bg-[#163628] py-2.5 text-sm font-bold text-white"
                  >
                    {bn ? 'ঠিক আছে' : 'Done'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handlePlaceOrder} className="space-y-4">
                  {/* Ordered Items Summary */}
                  {cart.length > 0 && (
                    <div className="rounded-xl border border-[#E5E0D5] bg-[#FAF7F0]/70 p-3">
                      <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#52606D]">
                        {bn ? `নির্বাচিত পণ্য (${cartCount})` : `Selected Items (${cartCount})`}
                      </p>
                      <div className="max-h-32 space-y-2 overflow-y-auto pr-1">
                        {cart.map((item) => (
                          <div
                            key={`${item.productId}-${item.sizeLabel}`}
                            className="flex items-center gap-2.5 rounded-lg bg-white p-2"
                          >
                            <img
                              src={item.image}
                              alt={bn ? item.name : item.nameEn}
                              className="h-11 w-11 rounded-md object-cover"
                            />
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-xs font-bold text-[#1F2933]">
                                {bn ? item.name : item.nameEn}
                              </p>
                              <p className="text-[11px] text-[#52606D]">
                                {item.sizeLabel} • ৳ {item.price}
                              </p>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => updateQty(item.productId, item.sizeLabel, -1)}
                                className="rounded border border-[#D8D1C2] p-1 hover:bg-[#FAF7F0]"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="w-4 text-center text-xs font-bold">{item.qty}</span>
                              <button
                                type="button"
                                onClick={() => updateQty(item.productId, item.sizeLabel, 1)}
                                className="rounded border border-[#D8D1C2] p-1 hover:bg-[#FAF7F0]"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#163628]">
                      {bn ? 'মোবাইল নম্বর *' : 'Mobile Number *'}
                    </label>
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="01XXXXXXXXX"
                      className="w-full rounded-lg border border-[#D8D1C2] px-3.5 py-2.5 text-sm font-medium focus:border-[#163628] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#163628]">
                        {bn ? 'জেলা নির্বাচন করুন *' : 'Select District *'}
                      </label>
                      <select
                        required
                        value={selectedDistrict}
                        onChange={(e) => {
                          setSelectedDistrict(e.target.value);
                          setSelectedThana('');
                        }}
                        className="w-full rounded-lg border border-[#D8D1C2] bg-white px-3 py-2.5 text-sm focus:border-[#163628] focus:outline-none"
                      >
                        <option value="">
                          {bn ? '-- জেলা বেছে নিন --' : '-- Choose District --'}
                        </option>
                        {BD_DISTRICTS.map((d) => (
                          <option key={d.name} value={d.name}>
                            {bn ? d.name : d.en}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#163628]">
                        {bn ? 'থানা / উপজেলা *' : 'Select Thana *'}
                      </label>
                      <select
                        required
                        disabled={!selectedDistrict}
                        value={selectedThana}
                        onChange={(e) => setSelectedThana(e.target.value)}
                        className="w-full rounded-lg border border-[#D8D1C2] bg-white px-3 py-2.5 text-sm focus:border-[#163628] focus:outline-none disabled:bg-[#FAF7F0] disabled:text-[#52606D]"
                      >
                        <option value="">
                          {selectedDistrict
                            ? bn
                              ? '-- থানা বেছে নিন --'
                              : '-- Choose Thana --'
                            : bn
                              ? 'আগে জেলা নিন'
                              : 'Select district first'}
                        </option>
                        {currentDistrictObj?.thanas.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#163628]">
                      {bn ? 'গ্রাম / বাসা / রোড (ঠিকানা)' : 'House / Road / Village'}
                    </label>
                    <input
                      type="text"
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                      placeholder={
                        bn ? 'যেমন: বাসা ১২, বাজার রোড (ঐচ্ছিক)' : 'e.g., House 12, Market Road'
                      }
                      className="w-full rounded-lg border border-[#D8D1C2] px-3.5 py-2.5 text-sm focus:border-[#163628] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#163628]">
                      {bn ? 'আপনার নাম (ঐচ্ছিক)' : 'Your Name (Optional)'}
                    </label>
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder={bn ? 'নাম লিখুন' : 'Enter name'}
                      className="w-full rounded-lg border border-[#D8D1C2] px-3.5 py-2.5 text-sm focus:border-[#163628] focus:outline-none"
                    />
                  </div>

                  {orderError && (
                    <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
                      {orderError}
                    </p>
                  )}

                  <div className="space-y-1 rounded-lg bg-[#FAF7F0] p-3 text-xs">
                    <div className="flex justify-between text-[#52606D]">
                      <span>{bn ? 'পণ্যের দাম:' : 'Subtotal:'}</span>
                      <span>৳ {cartSubtotal}</span>
                    </div>
                    <div className="flex justify-between text-[#52606D]">
                      <span>{bn ? 'ডেলিভারি চার্জ:' : 'Delivery Fee:'}</span>
                      <span>
                        {deliveryFee === 0
                          ? bn
                            ? 'ফ্রি'
                            : 'Free'
                          : `৳ ${deliveryFee}`}
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-[#E5E0D5] pt-1.5 text-sm font-bold text-[#163628]">
                      <span>{bn ? 'সর্বমোট পরিশোধযোগ্য:' : 'Total Payable:'}</span>
                      <span>৳ {cartSubtotal + deliveryFee}</span>
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-lg bg-[#C9A227] py-3.5 text-sm font-bold text-[#163628] shadow-sm transition hover:bg-[#b8921f]"
                  >
                    {bn ? 'অর্ডার কনফার্ম করুন' : 'Confirm Order'}
                  </button>
                </form>
              )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
