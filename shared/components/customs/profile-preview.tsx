'use client';

import React from 'react';
import { cn } from '@/shared/lib/utils';
import Link from 'next/link';
import { AvatarUser, NotificationPopover } from '.';
import { signOut } from 'next-auth/react';
import { BadgePlus, LogOut, Settings } from 'lucide-react';
import { useUserProfile } from '@/shared/hooks/use-user-profile';

interface Props {
  classname?: string;
  user: {
    id: string;
    firstname: string;
    lastName: string;
    avatar: {
      src: string;
    };
  };
  showLogout?: boolean;
}

export const ProfilePreview: React.FC<Props> = ({ classname, user, showLogout = false }) => {
  const { data: userProfile } = useUserProfile(user.id);
  const userData = userProfile || user;

  return (
    <div className="flex items-center justify-between">
      <Link href="/video/add" className="mr-4" title="Добавить видео">
        <BadgePlus className="text-2xl  text-gray-600  transition-colors cursor-pointer hover:text-blue-800" />
      </Link>
      <div className="mr-4 text-2xl" title="Уведомления">
        {/* <Bell className="" /> */}
        <NotificationPopover />
      </div>
      <Link href="/setting" className="mr-4" title="Настройки">
        <Settings className="text-2xl text-gray-600  transition-colors cursor-pointer hover:text-blue-800" />
      </Link>
      <Link
        href={`/profile/${userData.id}`}
        className={cn('flex items-center w-[220px] justify-center', classname)}>
        <AvatarUser
          src={userData.avatar?.src || ''}
          firstname={userData.firstname}
          lastname={userData.lastName}
          size="sm"
        />
        <h3 className="text-gray-800 text-lg ml-2 hover:text-blue-800">
          {userData.firstname} {userData.lastName}
        </h3>
      </Link>
      {showLogout && (
        <button
          onClick={() => signOut({ callbackUrl: '/' })}
          className="text-sm text-gray-600  transition-colors cursor-pointer hover:text-blue-800"
          title="Выйти">
          <LogOut size={20} />
        </button>
      )}
    </div>
  );
};
