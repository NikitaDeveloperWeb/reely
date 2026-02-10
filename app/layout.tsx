import { Montserrat } from 'next/font/google';
import './globals.css';
import './scss/app.scss';
import { auth } from '@/shared/lib/auth/auth';
import NextTopLoader from 'nextjs-toploader';
import { Toaster } from 'react-hot-toast';
import React from 'react';
import { Providers } from '@/shared/components/customs/providers';
const montserrat = Montserrat({
  subsets: ['cyrillic'],
  variable: '--font-monserat',
  weight: ['400', '500', '600', '700', '800', '900'],
});

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth();

  return (
    <html lang="en">
      <head>
        <link data-rh="true" rel="icon" href="/logo.png" />
      </head>
      <body className={`${montserrat.variable} ${montserrat.variable} antialiased`}>
        <Providers session={session}>{children}</Providers>
        <NextTopLoader />

        <Toaster />
      </body>
    </html>
  );
}
