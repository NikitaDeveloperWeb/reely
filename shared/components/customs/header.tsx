'use client';
import React from 'react';
import { Menu } from 'lucide-react';
import Link from 'next/link';
import { Logo, SearchInput, AuthButtons } from './';
import { cn } from '@/shared/lib/utils';
import { useAsideStore } from '@/shared/store/aside';
interface Props {
  classname?: string;
}

export const Header: React.FC<Props> = ({ classname }) => {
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
      <SearchInput />
      <AuthButtons />
    </header>
  );
};
