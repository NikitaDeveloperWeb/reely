'use client';
import { cn } from '@/shared/lib/utils';
import { useAsideStore } from '@/shared/store/aside';
import Link from 'next/link';
import React from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';

interface Props {
  classname?: string;
  id: string;
  name: string;
  path: string;
  icon?: React.ReactNode;
  avatar?: string;
}

export const LinkElement: React.FC<Props> = ({ id, name, path, icon, avatar }) => {
  const asideActiveId = useAsideStore((state) => state.activePath);
  const setActiveAsideLink = useAsideStore((state) => state.setActiveId);
  const handleclick = (id: string) => {
    if (id === asideActiveId) {
      setActiveAsideLink('');
    } else {
      setActiveAsideLink(id);
    }
  };
  return (
    <li
      className={cn(
        'display: flex p-2 hover:bg-gray-200 cursor-pointer hover:text-[#3B6CAE] rounded mt-1 items-center',
        asideActiveId === id && 'bg-gray-200 text-[#3B6CAE]',
      )}>
      {avatar ? (
        <Avatar>
          <AvatarImage src={avatar} />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
      ) : (
        icon
      )}
      <Link href={`/${path}`} className="ml-2" onClick={() => handleclick(id)}>
        {name}
      </Link>
    </li>
  );
};
