'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ShieldCheck, HeartHandshake, Leaf, Truck } from 'lucide-react';
import { ShahmirLogo } from '@/components/ShahmirLogo';

export default function AboutPage() {
  const [lang, setLang] = useState<'bn' | 'en'>('bn');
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

      {/* Hero */}
      <section className="mx-auto max-w-5xl px-4 pt-10">
        <div className="overflow-hidden rounded-3xl bg-[#163628] p-8 text-white shadow-lg sm:p-14">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C9A227]">
            {bn ? 'আমাদের গল্প' : 'OUR STORY'}
          </p>
          <h1
            className={`mt-3 text-3xl font-bold leading-tight sm:text-5xl ${
              bn ? 'font-display-bn' : 'font-display-en'
            }`}
          >
            {bn
              ? 'খাঁটি খাবারের প্রতি ভালোবাসা থেকেই শাহমির ফুডের যাত্রা'
              : 'Born from a simple promise: honest, pure food for every home'}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/90 sm:text-base">
            {bn
              ? 'ভেজালের ভিড়ে প্রতিটি পরিবার যেন নিরাপদ, নির্ভেজাল ও প্রকৃতির আসল স্বাদের খাবার নিশ্চিন্তে গ্রহণ করতে পারে—এই বিশ্বাস নিয়েই শাহমির ফুডের পথচলা শুরু।'
              : 'In a crowded market full of compromises, Shahmir Food started with one goal: making honest, wholesome, traceable food easy for every Bangladeshi family to trust.'}
          </p>
        </div>
      </section>

      {/* Story Body */}
      <section className="mx-auto max-w-5xl px-4 py-10">
        <div className="rounded-3xl border border-[#E5E0D5] bg-white p-7 leading-relaxed shadow-sm sm:p-10">
          <h2
            className={`text-2xl font-bold text-[#163628] ${
              bn ? 'font-display-bn' : 'font-display-en'
            }`}
          >
            {bn ? 'কেন আমরা ভিন্ন?' : 'Why Shahmir Food Exists'}
          </h2>
          <div className="mt-4 space-y-4 text-sm text-[#52606D] sm:text-base">
            <p>
              {bn
                ? 'খাবার শুধু ক্ষুধা মেটানোর মাধ্যম নয়—খাবার হলো একটি পরিবারের সুস্থতা, ভালোবাসা ও আগামীর শক্তি। আমরা বিশ্বাস করি, একজন ক্রেতা যখন মধু, ঘি, তেল কিংবা খেজুর অর্ডার করেন, তখন তিনি শুধু একটি পণ্য নয়, আমাদের ওপর তাঁর আস্থা রাখেন।'
                : 'Food is not just fuel—it is a family’s health, care, and future. Every time someone orders honey, ghee, oil, or dates from us, they are placing their trust in our hands.'}
            </p>
            <p>
              {bn
                ? 'তাই শাহমির ফুড প্রতিটি পণ্য সরাসরি নির্ভরযোগ্য উৎস থেকে সংগ্রহ করে, পরিষ্কার ফুড-গ্রেড প্যাকেজিংয়ে (৫০০ গ্রাম থেকে ৫ কেজি) যত্নসহকারে প্যাক করে এবং আপনার দরজায় পৌঁছে দেয়।'
                : 'That is why we source carefully from trusted producers, pack strictly in clean food-grade packages (500g to 5kg), and deliver directly to your doorstep.'}
            </p>
            <p>
              {bn
                ? 'আমাদের লক্ষ্য বড় কথা বলা নয়—আমাদের লক্ষ্য প্রতিটি অর্ডারে এমন মান উপহার দেওয়া, যাতে একবার ব্যবহার করলেই আপনার পরিবার বারবার শাহমির ফুডকে বেছে নেয়।'
                : 'Our goal is not loud slogans—our goal is consistent quality that makes your family come back to Shahmir Food order after order.'}
            </p>
          </div>
        </div>

        {/* 4 Values */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Leaf,
              title: bn ? 'প্রাকৃতিক উৎস' : 'Natural Sourcing',
              desc: bn
                ? 'বিশ্বস্ত উৎপাদক ও বাছাইকৃত খামার থেকে সরাসরি সংগ্রহ।'
                : 'Carefully sourced from reliable, trusted growers.',
            },
            {
              icon: ShieldCheck,
              title: bn ? 'স্বচ্ছতা ও মান' : 'Honest Quality',
              desc: bn
                ? 'প্রতিটি ব্যাচের ওজন, মেয়াদ ও প্যাকেজিং যত্নে যাচাই করা।'
                : 'Weight, expiry, and sealing checked on every batch.',
            },
            {
              icon: HeartHandshake,
              title: bn ? 'ক্রেতার আস্থা' : 'Customer Trust',
              desc: bn
                ? 'সঠিক দামে খাঁটি পণ্য—অপ্রয়োজনীয় বাড়তি দাবি নেই।'
                : 'Fair pricing and honest promises—no exaggerated claims.',
            },
            {
              icon: Truck,
              title: bn ? 'সারা দেশে ডেলিভারি' : 'Nationwide Delivery',
              desc: bn
                ? 'ঢাকায় দ্রুত ডেলিভারি এবং দেশের ৬৪ জেলায় কুরিয়ার সেবা।'
                : 'Fast Dhaka delivery and shipping across all 64 districts.',
            },
          ].map((v) => (
            <div key={v.title} className="rounded-2xl border border-[#E5E0D5] bg-white p-5 shadow-sm">
              <v.icon className="h-6 w-6 text-[#163628]" />
              <h3 className="mt-3 font-bold text-[#163628]">{v.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-[#52606D]">{v.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/#products"
            className="inline-block rounded-xl bg-[#C9A227] px-8 py-3.5 text-sm font-bold text-[#163628] shadow-md transition hover:bg-[#b8921f]"
          >
            {bn ? 'আমাদের পণ্যগুলো দেখুন' : 'Explore Our Products'}
          </Link>
        </div>
      </section>
    </div>
  );
}
