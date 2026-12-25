export default function AdminProductsPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-2xl font-bold text-[#1B4332]">অ্যাডমিন — পণ্য ব্যবস্থাপনা</h1>
      <p className="mt-1 text-sm text-[#52606D]">
        BSTI লাইসেন্স ও প্যাকেজিং নিয়ম (৫০০ গ্রাম – ৫ কেজি) যাচাই করে পণ্য পাবলিশ করুন।
      </p>
      <div className="mt-6 rounded-xl border border-[#E5E0D5] bg-white p-6 text-sm text-[#52606D]">
        পণ্য তৈরি ও পাবলিশ করার জন্য `/api/v1/catalog/products` এন্ডপয়েন্ট প্রস্তুত।
      </div>
    </main>
  );
}
