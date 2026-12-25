import Link from 'next/link';

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 text-[#1F2933]">
      <h1 className="text-3xl font-bold text-[#1B4332]">গোপনীয়তা নীতি (Privacy Policy)</h1>
      <div className="mt-6 space-y-4 rounded-2xl border border-[#E5E0D5] bg-white p-6 text-sm leading-relaxed text-[#52606D]">
        <p>
          ১. আমরা শুধুমাত্র অর্ডার ডেলিভারি ও কাস্টমার সাপোর্টের জন্য প্রয়োজনীয় তথ্য (নাম, মোবাইল নম্বর ও
          ঠিকানা) সংগ্রহ করি।
        </p>
        <p>
          ২. আপনার ব্যক্তিগত তথ্য কোনো তৃতীয় পক্ষের কাছে বিক্রি বা শেয়ার করা হয় না।
        </p>
        <p>
          ৩. আপনি চাইলে যেকোনো সময় আপনার অ্যাকাউন্ট ডিলিট করার অনুরোধ করতে পারবেন (আইনগতভাবে
          সংরক্ষণযোগ্য আর্থিক রেকর্ড ব্যতীত)।
        </p>
      </div>
      <Link href="/" className="mt-6 inline-block text-sm font-semibold text-[#1B4332] hover:underline">
        ← হোমপেজে ফিরে যান
      </Link>
    </main>
  );
}
