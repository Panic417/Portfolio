import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import type { Metadata, Viewport } from 'next';
import { Ubuntu } from 'next/font/google';
import './globals.css';

const ubuntu = Ubuntu({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-ubuntu',
  display: 'swap'
});

const siteTitle = 'Jez Young — Senior Full Stack Engineer (React, TypeScript, Node.js, GraphQL)';
const siteDescription =
  'Senior full stack engineer with four years’ experience, currently at TrainMyAthlete, a ' +
  'multi-tenant sports-science platform. React, TypeScript, Node.js, GraphQL and PostgreSQL.';

export const metadata: Metadata = {
  metadataBase: new URL('https://jezy.vercel.app'),
  title: siteTitle,
  description: siteDescription,
  icons: {
    icon: '/favicon.svg'
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    type: 'website',
    url: '/'
  },
  twitter: {
    card: 'summary',
    title: siteTitle,
    description: siteDescription
  }
};

export const viewport: Viewport = {
  themeColor: '#292f36'
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className={ubuntu.variable}>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
