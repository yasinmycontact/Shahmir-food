import Link from 'next/link';

export default function ShopPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1B4332]">সকল পণ্য</h1>
          <p className="text-sm text-[#52606D]">
            ৫০০ গ্রাম, ১ কেজি, ২ কেজি ও ৫ কেজি প্যাকেজিংয়ে খাঁটি খাদ্যপণ্য
          </p>
        </div>
        <Link href="/" className="text-sm font-medium text-[#1B4332] hover:underline">
          হোম
        </Link>
      </div>
      <div className="mt-8 rounded-xl border border-dashed border-[#E5E0D5] bg-white p-10 text-center text-sm text-[#52606D]">
        ডাটাবেস কানেক্ট হলে এখান থেকে `/api/v1/catalog/products` এর পণ্যগুলো প্রদর্শিত হবে।
      </div>
    </main>
  );
}
