'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function TrackOrderPage() {
  const [orderNumber, setOrderNumber] = useState('');
  const [phone, setPhone] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleTrack(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setResult(null);
    try {
      const res = await fetch(
        `/api/v1/orders/track?orderNumber=${encodeURIComponent(orderNumber)}&phone=${encodeURIComponent(phone)}`,
      );
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || 'অর্ডার খুঁজে পাওয়া যায়নি।');
        return;
      }
      setResult(`অর্ডার স্ট্যাটাস: ${data.data.orderStatus} | পেমেন্ট: ${data.data.paymentStatus}`);
    } catch {
      setError('সার্ভারের সাথে সংযোগ করা যায়নি।');
    }
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-md items-center bg-[#FAF7F0] px-4">
      <div className="w-full rounded-3xl border border-[#E5E0D5] bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-[#1B4332]">অর্ডার ট্র্যাকিং</h1>
        <p className="mt-1 text-sm text-[#52606D]">
          আপনার অর্ডার নম্বর এবং মোবাইল নম্বর দিয়ে বর্তমান অবস্থা জানুন
        </p>

        <form onSubmit={handleTrack} className="mt-5 space-y-4">
          <input
            type="text"
            required
            value={orderNumber}
            onChange={(e) => setOrderNumber(e.target.value)}
            placeholder="অর্ডার নম্বর (যেমন: ORG-123456)"
            className="w-full rounded-xl border border-[#E5E0D5] px-3.5 py-2.5 text-sm focus:border-[#1B4332] focus:outline-none"
          />
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="মোবাইল নম্বর (01XXXXXXXXX)"
            className="w-full rounded-xl border border-[#E5E0D5] px-3.5 py-2.5 text-sm focus:border-[#1B4332] focus:outline-none"
          />
          {error && <p className="text-xs font-medium text-red-600">{error}</p>}
          {result && <p className="text-sm font-semibold text-[#1B4332]">{result}</p>}
          <button
            type="submit"
            className="w-full rounded-xl bg-[#1B4332] py-3 text-sm font-bold text-white hover:bg-[#2D6A4F]"
          >
            অর্ডার খুঁজুন
          </button>
        </form>

        <Link href="/" className="mt-4 block text-center text-xs text-[#52606D] hover:underline">
          ← হোমপেজে ফিরে যান
        </Link>
      </div>
    </main>
  );
}
