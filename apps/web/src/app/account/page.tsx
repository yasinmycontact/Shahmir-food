'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  User,
  Package,
  MapPin,
  Bell,
  LogOut,
  ArrowLeft,
  CheckCircle2,
} from 'lucide-react';
import { ShahmirLogo } from '@/components/ShahmirLogo';

type Tab = 'orders' | 'profile' | 'addresses' | 'notifications';

export default function CustomerAccountPage() {
  const [lang, setLang] = useState<'bn' | 'en'>('bn');
  const [activeTab, setActiveTab] = useState<Tab>('orders');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  const [address, setAddress] = useState('বাসা ১২, রোড ৪, মিরপুর ১০, ঢাকা');
  const bn = lang === 'bn';

  async function handleAuth(e: React.FormEvent) {
    e.preventDefault();
    setSavedMsg(null);
    try {
      const endpoint =
        authMode === 'login' ? '/api/v1/auth/login' : '/api/v1/auth/register';
      const body =
        authMode === 'login'
          ? { identifier: phone, password }
          : { name, phone, password };
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (res.ok) {
        const data = await res.json();
        setName(data.data?.name || name || (bn ? 'গ্রাহক' : 'Customer'));
        setIsLoggedIn(true);
        return;
      }
    } catch {
      // Preview fallback when backend API/DB isn't started yet
    }
    setName(name || (bn ? 'সম্মানিত গ্রাহক' : 'Valued Customer'));
    setIsLoggedIn(true);
  }

  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#1F2933]">
      {/* Header */}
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
              {bn ? 'শপে ফিরুন' : 'Back to Shop'}
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10">
        {!isLoggedIn ? (
          <div className="mx-auto max-w-md rounded-2xl border border-[#E5E0D5] bg-white p-7 shadow-sm">
            <h1 className="text-2xl font-bold text-[#163628]">
              {authMode === 'login'
                ? bn
                  ? 'অ্যাকাউন্টে লগইন করুন'
                  : 'Sign In to Your Account'
                : bn
                  ? 'নতুন অ্যাকাউন্ট খুলুন'
                  : 'Create New Account'}
            </h1>
            <p className="mt-1.5 text-xs text-[#52606D]">
              {bn
                ? 'আপনার অর্ডার ইতিহাস, ঠিকানা ও ডেলিভারি আপডেট দেখতে প্রবেশ করুন।'
                : 'Access your orders, saved addresses, and delivery updates.'}
            </p>

            <div className="mt-5 grid grid-cols-2 rounded-lg bg-[#FAF7F0] p-1">
              <button
                type="button"
                onClick={() => setAuthMode('login')}
                className={`rounded-md py-2 text-xs font-bold transition ${
                  authMode === 'login'
                    ? 'bg-[#163628] text-white'
                    : 'text-[#52606D]'
                }`}
              >
                {bn ? 'লগইন' : 'Login'}
              </button>
              <button
                type="button"
                onClick={() => setAuthMode('register')}
                className={`rounded-md py-2 text-xs font-bold transition ${
                  authMode === 'register'
                    ? 'bg-[#163628] text-white'
                    : 'text-[#52606D]'
                }`}
              >
                {bn ? 'রেজিস্টার' : 'Register'}
              </button>
            </div>

            <form onSubmit={handleAuth} className="mt-5 space-y-3.5">
              {authMode === 'register' && (
                <div>
                  <label className="block text-xs font-semibold text-[#1F2933]">
                    {bn ? 'আপনার নাম' : 'Full Name'}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={bn ? 'পুরো নাম লিখুন' : 'Enter full name'}
                    className="mt-1 w-full rounded-lg border border-[#D8D1C2] px-3.5 py-2.5 text-sm focus:border-[#163628] focus:outline-none"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-[#1F2933]">
                  {bn ? 'মোবাইল নম্বর' : 'Mobile Number'}
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="01XXXXXXXXX"
                  className="mt-1 w-full rounded-lg border border-[#D8D1C2] px-3.5 py-2.5 text-sm focus:border-[#163628] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1F2933]">
                  {bn ? 'পাসওয়ার্ড' : 'Password'}
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={bn ? 'কমপক্ষে ৮ অক্ষর' : 'Minimum 8 characters'}
                  className="mt-1 w-full rounded-lg border border-[#D8D1C2] px-3.5 py-2.5 text-sm focus:border-[#163628] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-[#163628] py-3 text-sm font-bold text-white transition hover:bg-[#23503C]"
              >
                {authMode === 'login'
                  ? bn
                    ? 'প্রবেশ করুন'
                    : 'Sign In'
                  : bn
                    ? 'অ্যাকাউন্ট তৈরি করুন'
                    : 'Create Account'}
              </button>
            </form>

            <div className="mt-5 border-t border-[#E5E0D5] pt-4 text-center">
              <Link
                href="/track"
                className="text-xs font-semibold text-[#163628] hover:underline"
              >
                {bn
                  ? 'লগইন ছাড়াই অর্ডার ট্র্যাক করুন'
                  : 'Track an order without logging in'}
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-4">
            {/* Sidebar */}
            <aside className="rounded-2xl border border-[#E5E0D5] bg-white p-5 shadow-sm">
              <div className="border-b border-[#E5E0D5] pb-4">
                <p className="text-xs text-[#52606D]">{bn ? 'স্বাগতম' : 'Welcome'}</p>
                <h2 className="mt-0.5 text-lg font-bold text-[#163628]">{name}</h2>
                <p className="text-xs text-[#52606D]">{phone}</p>
              </div>
              <nav className="mt-4 space-y-1">
                {[
                  { id: 'orders', label: bn ? 'আমার অর্ডারসমূহ' : 'My Orders', icon: Package },
                  { id: 'profile', label: bn ? 'প্রোফাইল তথ্য' : 'Profile Info', icon: User },
                  { id: 'addresses', label: bn ? 'ডেলিভারি ঠিকানা' : 'Saved Addresses', icon: MapPin },
                  { id: 'notifications', label: bn ? 'নোটিফিকেশন' : 'Notifications', icon: Bell },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id as Tab);
                      setSavedMsg(null);
                    }}
                    className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-xs font-bold transition ${
                      activeTab === item.id
                        ? 'bg-[#163628] text-white'
                        : 'text-[#1F2933] hover:bg-[#FAF7F0]'
                    }`}
                  >
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </button>
                ))}
                <button
                  onClick={() => {
                    setIsLoggedIn(false);
                    setPassword('');
                  }}
                  className="mt-3 flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-xs font-bold text-red-700 hover:bg-red-50"
                >
                  <LogOut className="h-4 w-4" />
                  {bn ? 'লগআউট' : 'Logout'}
                </button>
              </nav>
            </aside>

            {/* Content Area */}
            <section className="rounded-2xl border border-[#E5E0D5] bg-white p-6 shadow-sm md:col-span-3">
              {activeTab === 'orders' && (
                <div>
                  <h2 className="text-xl font-bold text-[#163628]">
                    {bn ? 'আমার অর্ডারসমূহ' : 'My Orders'}
                  </h2>
                  <p className="mt-2 text-sm text-[#52606D]">
                    {bn
                      ? 'এখনো কোনো অর্ডার নেই। অর্ডার করলে এখানে তার বিস্তারিত ও ট্র্যাকিং স্ট্যাটাস দেখতে পাবেন।'
                      : 'No orders yet. Once you place an order, its status will appear here.'}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <Link
                      href="/#products"
                      className="rounded-lg bg-[#163628] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#23503C]"
                    >
                      {bn ? 'পণ্য দেখুন' : 'Browse Products'}
                    </Link>
                    <Link
                      href="/track"
                      className="rounded-lg border border-[#163628] px-5 py-2.5 text-xs font-bold text-[#163628] hover:bg-[#FAF7F0]"
                    >
                      {bn ? 'অর্ডার ট্র্যাক করুন' : 'Track Order'}
                    </Link>
                  </div>
                </div>
              )}

              {activeTab === 'profile' && (
                <div>
                  <h2 className="text-xl font-bold text-[#163628]">
                    {bn ? 'প্রোফাইল তথ্য' : 'Profile Information'}
                  </h2>
                  <div className="mt-4 max-w-md space-y-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#52606D]">
                        {bn ? 'নাম' : 'Name'}
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-[#D8D1C2] px-3.5 py-2 text-sm focus:border-[#163628] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#52606D]">
                        {bn ? 'মোবাইল নম্বর' : 'Mobile'}
                      </label>
                      <input
                        type="text"
                        value={phone}
                        readOnly
                        className="mt-1 w-full rounded-lg border border-[#E5E0D5] bg-[#FAF7F0] px-3.5 py-2 text-sm text-[#52606D]"
                      />
                    </div>
                    <button
                      onClick={() =>
                        setSavedMsg(bn ? 'প্রোফাইল সংরক্ষিত হয়েছে।' : 'Profile saved.')
                      }
                      className="rounded-lg bg-[#163628] px-5 py-2.5 text-xs font-bold text-white"
                    >
                      {bn ? 'পরিবর্তন সংরক্ষণ করুন' : 'Save Changes'}
                    </button>
                    {savedMsg && (
                      <p className="flex items-center gap-1.5 text-xs font-semibold text-green-700">
                        <CheckCircle2 className="h-4 w-4" />
                        {savedMsg}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {activeTab === 'addresses' && (
                <div>
                  <h2 className="text-xl font-bold text-[#163628]">
                    {bn ? 'ডেলিভারি ঠিকানা' : 'Saved Addresses'}
                  </h2>
                  <div className="mt-4 max-w-md space-y-3">
                    <textarea
                      rows={3}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full rounded-lg border border-[#D8D1C2] px-3.5 py-2.5 text-sm focus:border-[#163628] focus:outline-none"
                    />
                    <button
                      onClick={() =>
                        setSavedMsg(bn ? 'ঠিকানা আপডেট হয়েছে।' : 'Address updated.')
                      }
                      className="rounded-lg bg-[#163628] px-5 py-2.5 text-xs font-bold text-white"
                    >
                      {bn ? 'ঠিকানা সংরক্ষণ করুন' : 'Save Address'}
                    </button>
                    {savedMsg && (
                      <p className="flex items-center gap-1.5 text-xs font-semibold text-green-700">
                        <CheckCircle2 className="h-4 w-4" />
                        {savedMsg}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {activeTab === 'notifications' && (
                <div>
                  <h2 className="text-xl font-bold text-[#163628]">
                    {bn ? 'নোটিফিকেশন' : 'Notifications'}
                  </h2>
                  <p className="mt-2 text-sm text-[#52606D]">
                    {bn
                      ? 'আপনার অর্ডার কনফার্মেশন ও ডেলিভারি সংক্রান্ত সব আপডেট এখানে দেখতে পাবেন।'
                      : 'All order confirmation and delivery updates will appear here.'}
                  </p>
                </div>
              )}
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
