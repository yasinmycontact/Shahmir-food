'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, PhoneCall, MessageCircle, Mail, MapPin, Clock, CheckCircle2 } from 'lucide-react';
import { ShahmirLogo } from '@/components/ShahmirLogo';

export default function ContactPage() {
  const [lang, setLang] = useState<'bn' | 'en'>('bn');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const bn = lang === 'bn';

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
    setName('');
    setPhone('');
    setMessage('');
  }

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

      <main className="mx-auto max-w-5xl px-4 py-12">
        <h1
          className={`text-center text-3xl font-bold text-[#163628] sm:text-4xl ${
            bn ? 'font-display-bn' : 'font-display-en'
          }`}
        >
          {bn ? 'আমাদের সাথে যোগাযোগ করুন' : 'Contact Shahmir Food'}
        </h1>
        <p className="mt-2 text-center text-sm text-[#52606D]">
          {bn
            ? 'যেকোনো প্রশ্ন, অর্ডার সহায়তা বা পাইকারি তথ্যের জন্য সরাসরি যোগাযোগ করুন।'
            : 'Reach out anytime for order help, product questions, or bulk inquiries.'}
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {/* Contact Info */}
          <div className="space-y-4 rounded-3xl border border-[#E5E0D5] bg-white p-7 shadow-sm">
            {[
              {
                icon: PhoneCall,
                title: bn ? 'ফোন কল' : 'Phone',
                value: '+880 1700-000000',
                href: 'tel:+8801700000000',
              },
              {
                icon: MessageCircle,
                title: bn ? 'হোয়াটসঅ্যাপ' : 'WhatsApp',
                value: bn ? 'সরাসরি চ্যাট করুন' : 'Chat on WhatsApp',
                href: 'https://wa.me/8801700000000',
              },
              {
                icon: Mail,
                title: bn ? 'ইমেইল' : 'Email',
                value: 'support@shahmirfood.com',
                href: 'mailto:support@shahmirfood.com',
              },
              {
                icon: MapPin,
                title: bn ? 'ঠিকানা' : 'Location',
                value: bn ? 'ঢাকা, বাংলাদেশ' : 'Dhaka, Bangladesh',
              },
              {
                icon: Clock,
                title: bn ? 'সেবার সময়' : 'Support Hours',
                value: bn ? 'প্রতিদিন সকাল ৯টা – রাত ১০টা' : 'Daily, 9:00 AM – 10:00 PM',
              },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-3.5 rounded-xl bg-[#FAF7F0] p-4">
                <item.icon className="mt-0.5 h-5 w-5 shrink-0 text-[#163628]" />
                <div>
                  <p className="text-xs font-bold text-[#52606D]">{item.title}</p>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel="noreferrer"
                      className="text-sm font-bold text-[#163628] hover:underline"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-sm font-bold text-[#1F2933]">{item.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Message Form */}
          <div className="rounded-3xl border border-[#E5E0D5] bg-white p-7 shadow-sm">
            <h2 className="text-xl font-bold text-[#163628]">
              {bn ? 'বার্তা পাঠান' : 'Send a Message'}
            </h2>
            {sent ? (
              <div className="py-12 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-green-600" />
                <p className="mt-3 text-base font-bold text-[#163628]">
                  {bn ? 'আপনার বার্তাটি গ্রহণ করা হয়েছে!' : 'Message Received!'}
                </p>
                <p className="mt-1 text-xs text-[#52606D]">
                  {bn
                    ? 'আমাদের টিম খুব দ্রুত আপনার সাথে যোগাযোগ করবে।'
                    : 'Our support team will reach out shortly.'}
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-5 rounded-lg bg-[#163628] px-5 py-2 text-xs font-bold text-white"
                >
                  {bn ? 'আরেকটি বার্তা পাঠান' : 'Send Another'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={bn ? 'আপনার নাম' : 'Your Name'}
                  className="w-full rounded-lg border border-[#D8D1C2] px-3.5 py-2.5 text-sm focus:border-[#163628] focus:outline-none"
                />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={bn ? 'মোবাইল নম্বর (01XXXXXXXXX)' : 'Mobile (01XXXXXXXXX)'}
                  className="w-full rounded-lg border border-[#D8D1C2] px-3.5 py-2.5 text-sm focus:border-[#163628] focus:outline-none"
                />
                <textarea
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={bn ? 'আপনার বার্তা লিখুন...' : 'Write your message...'}
                  className="w-full rounded-lg border border-[#D8D1C2] px-3.5 py-2.5 text-sm focus:border-[#163628] focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full rounded-lg bg-[#163628] py-3 text-sm font-bold text-white transition hover:bg-[#23503C]"
                >
                  {bn ? 'বার্তা পাঠান' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
