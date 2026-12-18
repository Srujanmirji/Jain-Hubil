import type { Metadata } from 'next';
import { Inter, Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-playfair',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://hbl.jaincollege.ac.in'),
  title: {
    default: 'JAIN College, Hubli | Bachelor of Business Administration (BBA)',
    template: '%s | JAIN College, Hubli — BBA',
  },
  description:
    'JAIN College, Hubli (JGI Group) — Exclusive Bachelor of Business Administration (BBA) campus in Hubballi, Karnataka. Affiliated to Karnatak University, Dharwad.',
  icons: {
    icon: '/images/brand/favicon.png',
    shortcut: '/images/brand/favicon.png',
    apple: '/images/brand/favicon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakarta.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col bg-white font-sans text-slate-900 antialiased">
        <a href="#main-content" className="skip-to-content">
          Skip to Main Content
        </a>
        {children}
      </body>
    </html>
  );
}
