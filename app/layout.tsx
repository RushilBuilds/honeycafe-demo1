import type { Metadata } from 'next';
import { Cormorant_Garamond, DM_Mono } from 'next/font/google';
import './globals.css';

const cormorant = Cormorant_Garamond({
  variable: '--font-cormorant',
  subsets: ['latin'],
  weight: ['300', '400', '600'],
  style: ['normal', 'italic'],
  display: 'swap',
});

const dmMono = DM_Mono({
  variable: '--font-dm-mono',
  subsets: ['latin'],
  weight: ['300', '400'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Honey Cafe — I'm home.",
  description:
    'Four neighbourhood cafés across Auckland, serving breakfast & brunch daily. Takapuna, Ponsonby, CBD & Glendowie Park.',
  keywords: ['Honey Cafe', 'Auckland cafe', 'brunch Auckland', 'breakfast Auckland'],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${cormorant.variable} ${dmMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
