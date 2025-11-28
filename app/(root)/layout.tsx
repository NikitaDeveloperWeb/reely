import { Aside, Header } from '@/shared/components/customs';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Reely | главная',
};

export default function HomeLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="display: flex min-h-screen">
        <div className="h-auto w-auto">
          <Aside />
        </div>
        <div className="w-full">{children}</div>
      </div>
    </main>
  );
}
