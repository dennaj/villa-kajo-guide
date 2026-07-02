import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Villa Kajo Guest Guide',
  description: 'A simple digital guidebook for Villa Kajo in Ruka.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
