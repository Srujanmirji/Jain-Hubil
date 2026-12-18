import type { Metadata } from 'next';
import './globals.css';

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
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500;1,600;1,700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="flex min-h-screen flex-col bg-white font-sans text-slate-900 antialiased">
        <a href="#main-content" className="skip-to-content">
          Skip to Main Content
        </a>
        {children}
      </body>
    </html>
  );
}
