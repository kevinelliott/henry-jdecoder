import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'JDecoder — Decode Job Listings Before You Apply',
  description:
    'Find red flags, translate corporate speak, and know what you\'re really applying for. AI-powered job description analysis.',
  keywords: 'job description decoder, red flags, corporate speak, job search, toxic workplace',
  openGraph: {
    title: 'JDecoder — Decode Job Listings Before You Apply',
    description: 'Find red flags, translate corporate speak, and know what you\'re really applying for.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
