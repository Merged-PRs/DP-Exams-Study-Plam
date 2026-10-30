import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'DP-800 Sprint — A calmer path to exam day',
  description: 'A focused, community-ready study planner for Microsoft DP-800: Developing AI-Enabled Database Solutions.',
  applicationName: 'DP-800 Sprint',
  icons: { icon: '/microsoft-certified-associate-badge.svg', shortcut: '/microsoft-certified-associate-badge.svg', apple: '/microsoft-certified-associate-badge.svg' },
  openGraph: { title: 'DP-800 Sprint', description: 'Build confidence for DP-800, one focused session at a time.', type: 'website' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  // Browser extensions can add attributes to <html> and <body> before React hydrates.
  return <html lang="en" suppressHydrationWarning><head><meta name="theme-color" content="#173d42"/><link rel="manifest" href="/manifest.webmanifest"/></head><body suppressHydrationWarning>{children}</body></html>;
}
