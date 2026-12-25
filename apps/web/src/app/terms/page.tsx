import Link from 'next/link';

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 text-[#1F2933]">
      <h1 className="text-3xl font-bold text-[#1B4332]">শর্তাবলি ও নীতিমালা</h1>
      <div className="mt-6 space-y-4 rounded-2xl border border-[#E5E0D5] bg-white p-6 text-sm leading-relaxed text-[#52606D]">
        <p>
          ১. বাংলাদেশের ডিজিটাল কমার্স নির্দেশিকা ২০২১ অনুযায়ী প্রতিটি পণ্যের মূল্য, ডেলিভারি চার্জ এবং
          সর্বমোট পরিমাণ অর্ডার কনফার্মের আগেই স্পষ্টভাবে প্রদর্শিত হয়।
        </p>
        <p>
          ২. পেমেন্ট সম্পন্ন হওয়া অর্ডার ৪৮ ঘণ্টার মধ্যে কুরিয়ারে হস্তান্তর করা হয় এবং একই শহরে সর্বোচ্চ
          ৫ দিন ও দেশের অন্যান্য এলাকায় সর্বোচ্চ ১০ দিনের মধ্যে ডেলিভারি করা হয়।
        </p>
        <p>
          ৩. প্রতিটি প্যাকেজড খাদ্যপণ্যের ন্যূনতম ওজন ৫০০ গ্রাম এবং সর্বোচ্চ ৫ কেজি।
        </p>
      </div>
      <Link href="/" className="mt-6 inline-block text-sm font-semibold text-[#1B4332] hover:underline">
        ← হোমপেজে ফিরে যান
      </Link>
    </main>
  );
}
