'use client';

import { useState } from 'react';

export default function LoginPage() {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [totpCode, setTotpCode] = useState('');
  const [needsTotp, setNeedsTotp] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus(null);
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
        setStatus('অ্যাডমিন লগইনের জন্য ২-ফ্যাক্টর (TOTP) কোড দিন।');
        return;
      }
      setStatus(data.message || 'লগইন ব্যর্থ হয়েছে।');
      return;
    }
    setStatus(`স্বাগতম, ${data.data.name}!`);
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-md items-center px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full rounded-2xl border border-[#E5E0D5] bg-white p-6 shadow-sm"
      >
        <h1 className="text-2xl font-bold text-[#1B4332]">লগইন করুন</h1>
        <p className="mt-1 text-sm text-[#52606D]">
          মোবাইল নম্বর (01XXXXXXXXX) অথবা ইমেইল ব্যবহার করুন
        </p>

        <div className="mt-5 space-y-4">
          <div>
            <label className="block text-sm font-medium">মোবাইল বা ইমেইল</label>
            <input
              type="text"
              required
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="017XXXXXXXX"
              className="mt-1 w-full rounded-lg border border-[#E5E0D5] px-3 py-2 text-sm focus:border-[#1B4332] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">পাসওয়ার্ড</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#E5E0D5] px-3 py-2 text-sm focus:border-[#1B4332] focus:outline-none"
            />
          </div>
          {needsTotp && (
            <div>
              <label className="block text-sm font-medium">TOTP কোড (৬ ডিজিট)</label>
              <input
                type="text"
                maxLength={6}
                required
                value={totpCode}
                onChange={(e) => setTotpCode(e.target.value)}
                className="mt-1 w-full rounded-lg border border-[#E5E0D5] px-3 py-2 text-sm focus:border-[#1B4332] focus:outline-none"
              />
            </div>
          )}
          {status && <p className="text-sm font-medium text-[#1B4332]">{status}</p>}
          <button
            type="submit"
            className="w-full rounded-lg bg-[#1B4332] py-2.5 text-sm font-semibold text-white hover:bg-[#2D6A4F]"
          >
            লগইন
          </button>
        </div>
      </form>
    </main>
  );
}
