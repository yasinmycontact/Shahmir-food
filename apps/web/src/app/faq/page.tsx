'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ChevronDown } from 'lucide-react';
import { ShahmirLogo } from '@/components/ShahmirLogo';

const FAQS = [
  {
    qBn: 'কতদিনের মধ্যে ডেলিভারি পাব?',
    aBn: 'ঢাকার ভেতরে সাধারণত ২৪–৪৮ ঘণ্টার মধ্যে এবং ঢাকার বাইরে দেশের ৬৪ জেলায় ৩–৫ কার্যদিবসের মধ্যে ডেলিভারি করা হয়।',
    qEn: 'How long does delivery take?',
    aEn: 'Inside Dhaka delivery takes 24–48 hours. Outside Dhaka across all 64 districts takes 3–5 business days.',
  },
  {
    qBn: 'ডেলিভারি চার্জ কত?',
    aBn: '১,৫০০ টাকা বা তার বেশি অর্ডারে ডেলিভারি সম্পূর্ণ ফ্রি। এর নিচে ঢাকা জেলায় ৬০ টাকা এবং ঢাকার বাইরে ১২০ টাকা।',
    qEn: 'What are the delivery charges?',
    aEn: 'Free delivery on orders of 1,500 BDT or more. Below that, 60 BDT inside Dhaka and 120 BDT outside Dhaka.',
  },
  {
    qBn: 'পেমেন্ট কীভাবে করব?',
    aBn: 'পণ্য হাতে পেয়ে যাচাই করার পর ক্যাশ অন ডেলিভারিতে (COD) মূল্য পরিশোধ করতে পারবেন।',
    qEn: 'How can I pay for my order?',
    aEn: 'You can pay via Cash on Delivery (COD) after receiving your package.',
  },
  {
    qBn: 'সর্বনিম্ন কত গ্রাম অর্ডার করা যায়?',
    aBn: 'আমাদের প্রতিটি প্যাকেজড খাদ্যপণ্য ৫০০ গ্রাম, ১ কেজি, ২ কেজি ও ৫ কেজি ফুড-গ্রেড প্যাকেজিংয়ে পাওয়া যায়।',
    qEn: 'What pack sizes are available?',
    aEn: 'Products are offered in 500 g, 1 kg, 2 kg, and 5 kg food-grade packs.',
  },
  {
    qBn: 'অর্ডারের বর্তমান অবস্থা কীভাবে জানব?',
    aBn: 'মেনু থেকে "অর্ডার ট্র্যাকিং" পেজে গিয়ে আপনার অর্ডার নম্বর ও মোবাইল নম্বর দিলেই বর্তমান স্ট্যাটাস দেখতে পাবেন।',
    qEn: 'How do I track my order?',
    aEn: 'Visit the Order Tracking page from the menu and enter your Order ID and mobile number.',
  },
  {
    qBn: 'খাঁটি মধু বা ঘি কীভাবে সংরক্ষণ করব?',
    aBn: 'মধু রোদ থেকে দূরে শুষ্ক স্থানে কাঁচের বয়ামে রাখুন (ফ্রিজে নয়)। ঘি সবসময় শুকনো ও পরিষ্কার চামচ দিয়ে ব্যবহার করুন।',
    qEn: 'How should I store raw honey and ghee?',
    aEn: 'Store raw honey in a glass jar in a cool, dry place (do not refrigerate). Always use a clean, dry spoon for ghee.',
  },
];

export default function FaqPage() {
  const [lang, setLang] = useState<'bn' | 'en'>('bn');
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const bn = lang === 'bn';

  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#1F2933]">
      <header className="border-b border-[#E5E0D5] bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5">
          <Link href="/">
            <ShahmirLogo lang={lang} />
          </Link>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setLang(bn ? 'en' : 'bn')}
              className="rounded-lg border border-[#D8D1C2] bg-[#FAF7F0] px-3 py-1.5 text-xs font-bold text-[#163628]"
            >
              {bn ? 'English' : 'বাংলা'}
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#163628] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {bn ? 'হোম' : 'Home'}
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-12">
        <h1
          className={`text-center text-3xl font-bold text-[#163628] sm:text-4xl ${
            bn ? 'font-display-bn' : 'font-display-en'
          }`}
        >
          {bn ? 'সচরাচর জিজ্ঞাসা (FAQ)' : 'Frequently Asked Questions'}
        </h1>
        <p className="mt-2 text-center text-sm text-[#52606D]">
          {bn
            ? 'অর্ডার, ডেলিভারি ও পণ্য সংরক্ষণ সম্পর্কে সাধারণ প্রশ্নগুলোর উত্তর।'
            : 'Quick answers about ordering, delivery, and product care.'}
        </p>

        <div className="mt-8 space-y-3">
          {FAQS.map((item, i) => {
            const isOpen = openIdx === i;
            return (
              <div
                key={item.qBn}
                className="overflow-hidden rounded-2xl border border-[#E5E0D5] bg-white shadow-sm"
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : i)}
                  className="flex w-full items-center justify-between px-6 py-4 text-left text-sm font-bold text-[#163628]"
                >
                  <span>{bn ? item.qBn : item.qEn}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-[#E5E0D5] px-6 py-4 text-sm leading-relaxed text-[#52606D]">
                    {bn ? item.aBn : item.aEn}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 rounded-2xl border border-[#E5E0D5] bg-white p-6 text-center shadow-sm">
          <p className="text-sm font-bold text-[#163628]">
            {bn ? 'আরও কোনো প্রশ্ন আছে?' : 'Still have a question?'}
          </p>
          <Link
            href="/contact"
            className="mt-3 inline-block rounded-lg bg-[#163628] px-6 py-2.5 text-xs font-bold text-white hover:bg-[#23503C]"
          >
            {bn ? 'যোগাযোগ করুন' : 'Contact Support'}
          </Link>
        </div>
      </main>
    </div>
  );
}
