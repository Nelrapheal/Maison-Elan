import type { Metadata } from 'next';
import { Cormorant_Garamond, Manrope } from 'next/font/google';
import './globals.css';
import { StoreProvider } from '@/context/StoreContext';
import AppShell from '@/components/layout/AppShell';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-serif',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'MAISON ÉLAN — Contemporary Luxury Fashion | Lagos',
  description:
    'Contemporary luxury fashion boutique in Lagos, Nigeria offering curated clothing, handbags, footwear, and accessories. Wear the moment. Own the presence.',
  openGraph: {
    title: 'MAISON ÉLAN — Contemporary Luxury Fashion | Lagos',
    description:
      'Contemporary luxury fashion boutique in Lagos, Nigeria offering curated clothing, handbags, footwear, and accessories.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MAISON ÉLAN — Contemporary Luxury Fashion | Lagos',
    description:
      'Contemporary luxury fashion boutique in Lagos, Nigeria offering curated clothing, handbags, footwear, and accessories.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${cormorant.variable} ${manrope.variable}`}
    >
      <body suppressHydrationWarning>
        <StoreProvider>
          <AppShell>{children}</AppShell>
        </StoreProvider>
      </body>
    </html>
  );
}
