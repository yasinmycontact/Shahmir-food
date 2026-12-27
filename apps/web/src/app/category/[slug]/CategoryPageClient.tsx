'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Star, ShoppingBag, CheckCircle2 } from 'lucide-react';
import { CATEGORY_LIST } from '@/data/categories';
import { PRODUCTS } from '@/data/products';
import { ShahmirLogo } from '@/components/ShahmirLogo';
import { HeaderMoreMenu } from '@/components/HeaderMoreMenu';

export default function CategoryPageClient({ slug }: { slug: string }) {
  const category = CATEGORY_LIST.find((c) => c.slug === slug) ?? CATEGORY_LIST[0];
  const [lang, setLang] = useState<'bn' | 'en'>('bn');
  const [slideIdx, setSlideIdx] = useState(0);
  const [selectedSizes, setSelectedSizes] = useState<Record<string, number>>({});
  const [toast, setToast] = useState<string | null>(null);

  const bn = lang === 'bn';
  const items = PRODUCTS.filter((p) => p.category === category.bn);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % category.slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [category.slides.length]);

  const currentSlide = category.slides[slideIdx] ?? category.slides[0];

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#0b1320] text-[#1F2933]">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-[#E5E0D5] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
          <Link href="/">
            <ShahmirLogo lang={lang} />
          </Link>
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setLang(bn ? 'en' : 'bn')}
              className="rounded-lg border border-[#D8D1C2] bg-[#FAF7F0] px-3 py-1.5 text-xs font-bold text-[#163628]"
            >
              {bn ? 'English' : 'বাংলা'}
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-1 rounded-lg bg-[#163628] px-3 py-1.5 text-xs font-bold text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {bn ? 'হোম' : 'Home'}
            </Link>
            <HeaderMoreMenu lang={lang} />
          </div>
        </div>
      </header>

      {toast && (
        <div className="fixed right-4 top-20 z-50 flex items-center gap-2 rounded-lg bg-[#163628] px-4 py-3 text-sm font-medium text-white shadow-xl">
          <CheckCircle2 className="h-4 w-4 text-[#C9A227]" />
          {toast}
        </div>
      )}

      {/* Cinematic Animated Category Showcase Banner (Video-like Ken Burns Motion) */}
      <section className="relative h-[58vh] min-h-[380px] w-full overflow-hidden bg-[#0d1f17] sm:h-[68vh]">
        <AnimatePresence mode="wait">
          <motion.div
            key={slideIdx}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.85 }}
            className="absolute inset-0"
          >
            <motion.img
              src={currentSlide.image}
              alt={bn ? category.bn : category.en}
              initial={{ scale: 1.02 }}
              animate={{ scale: 1.13 }}
              transition={{ duration: 5.5, ease: 'easeOut' }}
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b1320]/95 via-[#0b1320]/45 to-[#0b1320]/25" />
          </motion.div>
        </AnimatePresence>

        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-10 sm:px-10 sm:pb-14">
          <span className="inline-block w-fit rounded-full bg-[#C9A227] px-3.5 py-1 text-xs font-bold text-[#122a1f]">
            {bn ? currentSlide.captionBn : currentSlide.captionEn}
          </span>
          <h1 className="mt-3 text-3xl font-bold text-white drop-shadow sm:text-5xl">
            {bn ? category.storyTitleBn : category.storyTitleEn}
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-white/90 sm:text-base">
            {bn ? category.storyDescBn : category.storyDescEn}
          </p>

          {/* Slide Dots */}
          <div className="mt-5 flex items-center gap-2">
            {category.slides.map((s, i) => (
              <button
                key={s.image + i}
                onClick={() => setSlideIdx(i)}
                aria-label={`Scene ${i + 1}`}
                className={`h-2 rounded-full transition-all ${
                  i === slideIdx ? 'w-8 bg-[#C9A227]' : 'w-2 bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Products Section Over Seamless Winter Snowflake Background */}
      <section
        className="relative bg-cover bg-center bg-no-repeat py-14"
        style={{ backgroundImage: "url('/images/winter-bg.jpg')" }}
      >
        <div className="pointer-events-none absolute inset-0 bg-[#0b1320]/35" />
        <div className="relative z-10 mx-auto max-w-7xl px-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl font-bold text-white drop-shadow">
              {bn ? `${category.bn} — সকল পণ্য` : `${category.en} — All Products`}
            </h2>
            <span className="rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-xs font-semibold text-white backdrop-blur-md">
              {bn ? `মোট ${items.length}টি পণ্য` : `${items.length} products`}
            </span>
          </div>

          <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((p) => {
              const idx = selectedSizes[p.id] ?? 0;
              const currentSize = p.sizes[idx];
              return (
                <div
                  key={p.id}
                  className="flex flex-col justify-between overflow-hidden rounded-2xl bg-white shadow-[0_14px_36px_rgba(0,0,0,0.35)] transition hover:-translate-y-1"
                >
                  <div>
                    <Link href={`/product/${p.id}`} className="block aspect-[4/3] overflow-hidden bg-[#FAF7F0]">
                      <img
                        src={p.image}
                        alt={bn ? p.name : p.nameEn}
                        className="h-full w-full object-cover transition duration-500 hover:scale-105"
                      />
                    </Link>
                    <div className="p-5">
                      <div className="flex items-center justify-between text-xs text-[#52606D]">
                        <span>{bn ? p.badge : p.badgeEn}</span>
                        <span className="flex items-center gap-1 font-semibold text-[#1F2933]">
                          <Star className="h-3.5 w-3.5 fill-[#C9A227] text-[#C9A227]" />
                          {p.rating}
                        </span>
                      </div>
                      <Link href={`/product/${p.id}`}>
                        <h3 className="mt-2 text-lg font-bold text-[#1F2933] hover:text-[#163628]">
                          {bn ? p.name : p.nameEn}
                        </h3>
                      </Link>
                      <p className="mt-2 text-2xl font-bold text-[#163628]">
                        ৳ {currentSize.price}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {p.sizes.map((s, i) => (
                          <button
                            key={s.label}
                            onClick={() =>
                              setSelectedSizes((prev) => ({ ...prev, [p.id]: i }))
                            }
                            className={`rounded-md border px-3 py-1 text-xs font-semibold ${
                              i === idx
                                ? 'border-[#163628] bg-[#163628] text-white'
                                : 'border-[#D8D1C2] bg-[#FAF7F0]'
                            }`}
                          >
                            {bn ? s.label : s.labelEn}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5 px-5 pb-5">
                    <button
                      onClick={() => {
                        setToast(
                          bn
                            ? `"${p.name}" নির্বাচন করা হয়েছে`
                            : `"${p.nameEn}" selected`,
                        );
                        setTimeout(() => setToast(null), 2200);
                      }}
                      className="rounded-lg border-2 border-[#163628] py-2.5 text-xs font-bold text-[#163628] hover:bg-[#163628] hover:text-white"
                    >
                      {bn ? 'কার্টে যোগ করুন' : 'Add to Cart'}
                    </button>
                    <Link
                      href={`/product/${p.id}`}
                      className="flex items-center justify-center rounded-lg bg-[#C9A227] py-2.5 text-xs font-bold text-[#163628] hover:bg-[#b8921f]"
                    >
                      <ShoppingBag className="mr-1 hidden h-3.5 w-3.5 sm:inline" />
                      {bn ? 'বিস্তারিত দেখুন' : 'View Details'}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
