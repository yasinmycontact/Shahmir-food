'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, ShieldCheck, Star, ShoppingBag, CheckCircle2 } from 'lucide-react';
import { PRODUCTS } from '@/data/products';

export default function ProductDetailPage() {
  const params = useParams<{ id: string }>();
  const product = PRODUCTS.find((p) => p.id === params.id) ?? PRODUCTS[0];
  const [sizeIdx, setSizeIdx] = useState(0);
  const [added, setAdded] = useState(false);

  const currentSize = product.sizes[sizeIdx];
  const pricePerKg = Math.round((currentSize.price / currentSize.weightG) * 1000);

  return (
    <main className="min-h-screen bg-[#FAF7F0] px-4 py-8 text-[#1F2933]">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B4332] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          সব পণ্যে ফিরে যান
        </Link>

        <div className="mt-6 grid gap-8 rounded-3xl border border-[#E5E0D5] bg-white p-6 shadow-sm md:grid-cols-2 md:p-8">
          <div className="overflow-hidden rounded-2xl bg-[#FAF7F0]">
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#1B4332]/10 px-3 py-1 text-xs font-semibold text-[#1B4332]">
                  {product.badge}
                </span>
                <span className="flex items-center gap-1 text-sm font-semibold">
                  <Star className="h-4 w-4 fill-[#C9A227] text-[#C9A227]" />
                  {product.rating} ({product.reviews} রিভিউ)
                </span>
              </div>

              <h1 className="mt-3 text-2xl font-bold text-[#1B4332] sm:text-3xl">
                {product.name}
              </h1>
              <p className="mt-2 text-sm text-[#52606D]">{product.description}</p>

              <div className="mt-4 flex items-baseline gap-3">
                <span className="text-3xl font-bold text-[#1B4332]">
                  ৳ {currentSize.price}
                </span>
                {currentSize.oldPrice && (
                  <span className="text-base text-[#52606D] line-through">
                    ৳ {currentSize.oldPrice}
                  </span>
                )}
                <span className="text-xs font-medium text-[#52606D]">
                  (প্রতি কেজি ~৳ {pricePerKg})
                </span>
              </div>

              <div className="mt-5">
                <p className="text-xs font-semibold text-[#52606D]">প্যাকেটের ওজন নির্বাচন করুন:</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.sizes.map((s, i) => (
                    <button
                      key={s.label}
                      onClick={() => setSizeIdx(i)}
                      className={`rounded-xl border px-4 py-2 text-xs font-bold transition ${
                        i === sizeIdx
                          ? 'border-[#1B4332] bg-[#1B4332] text-white'
                          : 'border-[#E5E0D5] bg-[#FAF7F0] text-[#1F2933]'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 space-y-2.5 rounded-2xl bg-[#FAF7F0] p-4 text-xs leading-relaxed">
                <p><strong>উৎস:</strong> {product.origin}</p>
                <p><strong>উপাদান:</strong> {product.ingredients}</p>
                <p><strong>পুষ্টিগুণ:</strong> {product.nutrition}</p>
                <p><strong>সংরক্ষণ:</strong> {product.storage}</p>
                <p><strong>মেয়াদ:</strong> {product.shelfLife}</p>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3">
              {added && (
                <div className="flex items-center gap-2 rounded-xl bg-green-50 px-3 py-2 text-xs font-semibold text-green-800">
                  <CheckCircle2 className="h-4 w-4" />
                  পণ্যটি কার্টে যোগ হয়েছে! হোমপেজ থেকে অর্ডার সম্পন্ন করুন।
                </div>
              )}
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setAdded(true)}
                  className="flex items-center justify-center gap-2 rounded-xl border border-[#1B4332] py-3 text-sm font-bold text-[#1B4332] hover:bg-[#1B4332]/5"
                >
                  <ShoppingBag className="h-4 w-4" />
                  কার্টে যোগ করুন
                </button>
                <Link
                  href="/#products"
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#1B4332] py-3 text-sm font-bold text-white hover:bg-[#2D6A4F]"
                >
                  <ShieldCheck className="h-4 w-4 text-[#C9A227]" />
                  অর্ডার করতে এগিয়ে যান
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
