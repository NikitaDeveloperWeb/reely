import { Aside, Header } from '@/shared/components/customs';
import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'Reely | главная',
};

export default async function HomeLayout({
  children,
  auth,
}: Readonly<{
  children: React.ReactNode;
  auth: React.ReactNode;
}>) {
  return (
    <main className="min-h-screen">
      {auth}
      <Header />
      <div className="flex min-h-screen">
        <div className="h-auto w-auto">
          <Aside />
        </div>
        <div className="w-full">{children}</div>
      </div>
    </main>
  );
}
