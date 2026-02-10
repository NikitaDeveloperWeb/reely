'use client';
import React from 'react';
import { Menu } from 'lucide-react';
import Link from 'next/link';
import { Logo, AuthButtons, ProfilePreview, SearchBar } from './';
import { cn } from '@/shared/lib/utils';
import { useAsideStore } from '@/shared/store/aside';
import { useSession } from 'next-auth/react';
interface Props {
  classname?: string;
}

export const Header: React.FC<Props> = ({ classname }) => {
  const { data: session } = useSession({
    required: false,
  });

  const visableState = useAsideStore((state) => state.asideVisableState);
  const setVisableState = useAsideStore((state) => state.setVisableState);
  const handleclick = (state: boolean) => {
    setVisableState(!state);
  };
  return (
    <header
      className={cn(
        'min-h-1 bg-gray-100 text-4xl p-5 relative display: flex flex-row  items-center justify-between ',
        classname,
      )}>
      <div className="display: flex items-center cursor-pointer">
        <Menu
          className="cursor-pointer hover:text-[#3B6CAE]"
          onClick={() => {
            handleclick(visableState);
          }}
        />
        <Link href="/">
          <Logo classname="ml-3.5" />
        </Link>
      </div>
      {session ? (
        <>
          <SearchBar />

          <ProfilePreview
            showLogout
            user={{
              id: session.user.id,
              firstname: session.user.firstName,
              lastName: session.user.lastName,
              avatar: {
                src: session.user.avatar?.src || '',
              },
            }}
          />
        </>
      ) : (
        <AuthButtons />
      )}
    </header>
  );
};
