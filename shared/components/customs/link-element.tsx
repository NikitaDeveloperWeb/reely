'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import React from 'react';
import { AvatarUser } from './avatar-user';

interface Props {
  id?: string; // может не быть
  name: string;
  path: string;
  icon?: React.ReactNode;
  avatar?: string;
  // Больше не нужны: activePath, setActivePath
}

export const LinkElement: React.FC<Props> = ({ name, path, icon, avatar }) => {
  const pathname = usePathname();
  // Проверяем, активен ли путь
  const isActive =
    pathname === `/${path}` ||
    pathname.startsWith(`/${path}/`) ||
    (path === '' && pathname === '/'); // главная
  return (
    <li className={isActive ? 'bg-gray-200' : 'hover:bg-gray-100'}>
      <Link
        href={`/${path}`}
        className={`flex items-center px-2.5 py-1.5 rounded w-full transition-all duration-200 ${
          isActive ? 'font-medium' : 'text-gray-700 hover:text-gray-900'
        }`}>
        {/* Иконка или аватар */}
        {avatar ? (
          <AvatarUser src={avatar} firstname={name} lastname={''} size={'sm'} />
        ) : (
          icon && (
            <span className={`mr-3 text-gray-600 ${isActive ? 'text-blue-800' : ''}`}>{icon}</span>
          )
        )}
        <span className={`truncate ${isActive ? 'text-gray-900 ml-2' : 'text-gray-700 ml-1'}`}>
          {name}
        </span>
      </Link>
    </li>
  );
};
