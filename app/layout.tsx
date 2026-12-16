import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Meridian Data Academy — Microsoft DP-700 & DP-800 Certification Workspace',
  description:
    'Enterprise-grade certification preparation platform for Microsoft DP-700 (Fabric Data Engineer Associate) and DP-800 (SQL AI Developer Associate).',
  applicationName: 'Meridian Data Academy',
  icons: {
    icon: '/microsoft-certified-associate-badge.svg',
    shortcut: '/microsoft-certified-associate-badge.svg',
    apple: '/microsoft-certified-associate-badge.svg',
  },
  openGraph: {
    title: 'Meridian Data Academy — DP-700 & DP-800',
    description:
      'Structured study plans, technical notes, hands-on labs, question banks, and timed mock exams for Microsoft DP-700 and DP-800.',
    type: 'website',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#022b26" />
        <link rel="manifest" href="/manifest.webmanifest" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
        />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
