import { Montserrat } from 'next/font/google';
import './globals.css';
import './scss/app.scss';
const montserrat = Montserrat({
  subsets: ['cyrillic'],
  variable: '--font-monserat',
  weight: ['400', '500', '600', '700', '800', '900'],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link data-rh="true" rel="icon" href="/logo.png" />
      </head>
      <body className={`${montserrat.variable} ${montserrat.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
