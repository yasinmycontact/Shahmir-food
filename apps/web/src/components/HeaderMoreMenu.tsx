'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { MoreHorizontal } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function HeaderMoreMenu({ lang = 'bn' }: { lang?: 'bn' | 'en' }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const bn = lang === 'bn';

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const links = [
    { href: '/about', label: bn ? 'আমাদের সম্পর্কে' : 'About Us' },
    { href: '/track', label: bn ? 'অর্ডার ট্র্যাকিং' : 'Order Tracking' },
    { href: '/contact', label: bn ? 'যোগাযোগ করুন' : 'Contact Us' },
    { href: '/faq', label: bn ? 'সচরাচর জিজ্ঞাসা' : 'FAQ' },
    { href: '/terms', label: bn ? 'ডেলিভারি ও শর্তাবলি' : 'Delivery & Terms' },
    { href: '/privacy', label: bn ? 'গোপনীয়তা নীতি' : 'Privacy Policy' },
  ];

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={bn ? 'আরও অপশন' : 'More options'}
        className="flex flex-col items-center justify-center rounded-xl border border-[#D8D1C2] bg-white px-3 py-1.5 text-[#1F2933] transition hover:border-[#163628] hover:text-[#163628]"
      >
        <MoreHorizontal className="h-4 w-4 leading-none" />
        <span className="mt-0.5 text-[10px] font-bold leading-none">
          {bn ? 'আরও' : 'More'}
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.16 }}
            className="absolute right-0 top-[calc(100%+8px)] z-50 w-52 overflow-hidden rounded-2xl border border-[#E5E0D5] bg-white py-2 shadow-xl"
          >
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="block px-5 py-2.5 text-sm font-semibold text-[#1F2933] transition hover:bg-[#FAF7F0] hover:text-[#163628]"
              >
                {item.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
