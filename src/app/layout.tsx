import type { Metadata } from 'next';
import '@fontsource/barlow-condensed/600.css';
import '@fontsource/barlow-condensed/700.css';
import '@fontsource/barlow-condensed/800.css';
import '@fontsource-variable/manrope';
import '@fontsource-variable/noto-sans-kannada';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://hbl.jaincollege.ac.in'),
  title: {
    default: 'JAIN College, Hubballi | Bachelor of Business Administration (BBA)',
    template: '%s | JAIN College, Hubballi — BBA',
  },
  description:
    'JAIN College, Hubballi (Jain Group of Institutions) — Exclusive Bachelor of Business Administration (BBA) campus in Hubballi, Karnataka. Affiliated to Karnatak University, Dharwad.',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'JAIN College, Hubballi — Jain Group of Institutions',
    title: 'THE BUSINESS OF TOMORROW. | JAIN College, Hubballi (BBA)',
    description:
      '3-Year Bachelor of Business Administration (BBA) at JAIN College, Hubballi with Business Analytics, AI & Advanced Excel.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'THE BUSINESS OF TOMORROW. | JAIN College, Hubballi (BBA)',
    description:
      '3-Year Bachelor of Business Administration (BBA) at JAIN College, Hubballi, affiliated to Karnatak University, Dharwad.',
  },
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
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning className="flex min-h-screen flex-col bg-jain-bone font-sans text-jain-ink antialiased">
        <a href="#main-content" className="skip-to-content">
          Skip to Main Content
        </a>
        {children}
      </body>
    </html>
  );
}
