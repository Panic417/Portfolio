import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

const siteTitle = 'Jez Young — Full Stack Developer (React, TypeScript, GraphQL)';
const siteDescription =
  'Full-stack developer (React, TypeScript, GraphQL, Node.js) who also ships VR — production SaaS ' +
  'and a Unity/C# app live on the Meta Quest Store.';

export const metadata: Metadata = {
  title: siteTitle,
  description: siteDescription,
  icons: {
    icon: '/favicon.svg'
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
