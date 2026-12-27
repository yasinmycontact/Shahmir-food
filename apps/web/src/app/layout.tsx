import type { Metadata, Viewport } from 'next';
import { Hind_Siliguri, Inter, Playfair_Display, Baloo_Da_2 } from 'next/font/google';
import './globals.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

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

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  display: 'swap',
  variable: '--font-display-en',
});

const balooDa2 = Baloo_Da_2({
  subsets: ['bengali', 'latin'],
  weight: ['600', '700', '800'],
  display: 'swap',
  variable: '--font-display-bn',
});

export const metadata: Metadata = {
  title: 'শাহমির ফুড | Shahmir Food — খাঁটি ও প্রাকৃতিক খাদ্যপণ্য',
  description: 'বাংলাদেশের বিশ্বস্ত খাঁটি ও প্রাকৃতিক খাদ্যপণ্যের অনলাইন স্টোর — শাহমির ফুড।',
  icons: {
    icon: '/images/shahmir-emblem.png',
    apple: '/images/shahmir-emblem.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="bn"
      className={`${hindSiliguri.variable} ${inter.variable} ${playfair.variable} ${balooDa2.variable}`}
    >
      <body className="min-h-screen bg-[#FAF7F0] text-[#1F2933] antialiased">
        {children}
      </body>
    </html>
  );
}
