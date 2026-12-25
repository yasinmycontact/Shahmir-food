'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function AdminDashboardPage() {
  const [user, setUser] = useState<{ name: string; roles: string[] } | null>(null);
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [totpCode, setTotpCode] = useState('');
  const [needsTotp, setNeedsTotp] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'orders' | 'inventory'>('overview');

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    try {
      const res = await fetch('/api/v1/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          identifier,
          password,
          ...(needsTotp ? { totpCode } : {}),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.message === 'TOTP_REQUIRED') {
          setNeedsTotp(true);
          setError('অ্যাডমিন লগইনের জন্য ৬ ডিজিটের TOTP (2FA) কোড দিন।');
          return;
        }
        setError(data.message || 'লগইন ব্যর্থ হয়েছে।');
        return;
      }
      if (!data.data.isStaff) {
        setError('এই অ্যাকাউন্টের অ্যাডমিন অ্যাক্সেস নেই।');
        return;
      }
      setUser(data.data);
    } catch {
      setError('API সার্ভার চালু নেই।');
    }
  }

  async function handleLogout() {
    await fetch('/api/v1/auth/logout', { method: 'POST' });
    setUser(null);
    setPassword('');
    setTotpCode('');
    setNeedsTotp(false);
  }

  if (!user) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FAF7F0] px-4">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-sm rounded-2xl border border-[#E5E0D5] bg-white p-6 shadow-sm"
        >
          <h1 className="text-xl font-bold text-[#1B4332]">অ্যাডমিন প্যানেল লগইন</h1>
          <p className="mt-1 text-xs text-[#52606D]">
            সার্ভার-ভেরিফায়েড অ্যাডমিন অ্যাকাউন্ট ও 2FA দিয়ে প্রবেশ করুন
          </p>
          <input
            type="text"
            required
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            placeholder="মোবাইল বা ইমেইল"
            className="mt-4 w-full rounded-lg border border-[#E5E0D5] px-3 py-2 text-sm focus:border-[#1B4332] focus:outline-none"
          />
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="পাসওয়ার্ড"
            className="mt-3 w-full rounded-lg border border-[#E5E0D5] px-3 py-2 text-sm focus:border-[#1B4332] focus:outline-none"
          />
          {needsTotp && (
            <input
              type="text"
              maxLength={6}
              required
              value={totpCode}
              onChange={(e) => setTotpCode(e.target.value)}
              placeholder="৬ ডিজিট TOTP কোড"
              className="mt-3 w-full rounded-lg border border-[#E5E0D5] px-3 py-2 text-sm focus:border-[#1B4332] focus:outline-none"
            />
          )}
          {error && <p className="mt-2 text-xs font-medium text-red-600">{error}</p>}
          <button
            type="submit"
            className="mt-4 w-full rounded-lg bg-[#1B4332] py-2.5 text-sm font-semibold text-white hover:bg-[#2D6A4F]"
          >
            প্রবেশ করুন
          </button>
          <Link href="/" className="mt-3 block text-center text-xs text-[#52606D] hover:underline">
            ← স্টোরফ্রন্টে ফিরে যান
          </Link>
        </form>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FAF7F0] text-[#1F2933]">
      <header className="border-b border-[#E5E0D5] bg-white px-6 py-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-[#1B4332]">🌿 Organik Food — অ্যাডমিন প্যানেল</h1>
            <p className="text-xs text-[#52606D]">লগইনকৃত: {user.name}</p>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/" className="text-xs font-medium text-[#1B4332] hover:underline">
              সাইট দেখুন
            </Link>
            <button
              onClick={handleLogout}
              className="rounded-lg border border-[#E5E0D5] px-3 py-1.5 text-xs font-semibold hover:bg-[#FAF7F0]"
            >
              লগআউট
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-8">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'overview', label: 'ওভারভিউ' },
            { id: 'products', label: 'পণ্য ব্যবস্থাপনা' },
            { id: 'orders', label: 'অর্ডারসমূহ' },
            { id: 'inventory', label: 'ইনভেন্টরি ও ব্যাচ' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`rounded-lg px-4 py-2 text-sm font-semibold ${
                activeTab === tab.id
                  ? 'bg-[#1B4332] text-white'
                  : 'border border-[#E5E0D5] bg-white text-[#1F2933]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <div className="mt-6 grid gap-4 sm:grid-cols-4">
            <div className="rounded-xl border border-[#E5E0D5] bg-white p-5">
              <p className="text-xs text-[#52606D]">মোট বিক্রি</p>
              <p className="mt-1 text-2xl font-bold text-[#1B4332]">৳ ০</p>
            </div>
            <div className="rounded-xl border border-[#E5E0D5] bg-white p-5">
              <p className="text-xs text-[#52606D]">মোট অর্ডার</p>
              <p className="mt-1 text-2xl font-bold text-[#1B4332]">০</p>
            </div>
            <div className="rounded-xl border border-[#E5E0D5] bg-white p-5">
              <p className="text-xs text-[#52606D]">সক্রিয় পণ্য</p>
              <p className="mt-1 text-2xl font-bold text-[#1B4332]">০</p>
            </div>
            <div className="rounded-xl border border-[#E5E0D5] bg-white p-5">
              <p className="text-xs text-[#52606D]">লো-স্টক সতর্কতা</p>
              <p className="mt-1 text-2xl font-bold text-amber-600">০</p>
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <div className="mt-6 rounded-xl border border-[#E5E0D5] bg-white p-6">
            <h2 className="text-lg font-bold text-[#1B4332]">পণ্য তালিকা (৫০০ গ্রাম – ৫ কেজি)</h2>
            <p className="mt-1 text-sm text-[#52606D]">
              BSTI লাইসেন্স ও প্যাকেজিং নিয়ম মেনে `/api/v1/catalog/products` এর মাধ্যমে পণ্য যুক্ত ও পাবলিশ করুন।
            </p>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="mt-6 rounded-xl border border-[#E5E0D5] bg-white p-6">
            <h2 className="text-lg font-bold text-[#1B4332]">অর্ডার ব্যবস্থাপনা</h2>
            <p className="mt-1 text-sm text-[#52606D]">
              `/api/v1/orders/:id/status` এর মাধ্যমে অর্ডার কনফার্ম, প্যাক ও কুরিয়ারে হ্যান্ডওভার করুন।
            </p>
          </div>
        )}

        {activeTab === 'inventory' && (
          <div className="mt-6 rounded-xl border border-[#E5E0D5] bg-white p-6">
            <h2 className="text-lg font-bold text-[#1B4332]">ব্যাচ ও স্টক (FEFO)</h2>
            <p className="mt-1 text-sm text-[#52606D]">
              মেয়াদোত্তীর্ণ হওয়ার আগে পুরনো ব্যাচ আগে ডেলিভারি ও স্টক ট্র্যাকিং।
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
