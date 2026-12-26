import type { Metadata } from 'next';
import { Hind_Siliguri, Inter } from 'next/font/google';
import './globals.css';

const hindSiliguri = Hind_Siliguri({
  subsets: ['bengali', 'latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-bengali',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: 'শাহমির ফুড | Shahmir Food — খাঁটি ও প্রাকৃতিক খাদ্যপণ্য',
  description: 'বাংলাদেশের বিশ্বস্ত খাঁটি ও প্রাকৃতিক খাদ্যপণ্যের অনলাইন স্টোর — শাহমির ফুড।',
  icons: {
    icon: '/images/shahmir-logo-main.jpg',
    apple: '/images/shahmir-logo-main.jpg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn" className={`${hindSiliguri.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-[#FAF7F0] text-[#1F2933] antialiased font-[family-name:var(--font-bengali)]">
        {children}
      </body>
    </html>
  );
}
