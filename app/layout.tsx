import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Ananta-Loka',
  description:
    'A respectful, cinematic, exploratory 3D experience inspired by the Hindu cosmic universe.',
  icons: {
    icon: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
