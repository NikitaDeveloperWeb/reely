'use client';

import React from 'react';
import { cn } from '@/shared/lib/utils';
import { AvatarUser } from './avatar-user';
import Link from 'next/link';
import { Button } from '../ui/button';
import { useSession } from 'next-auth/react';
import { useUserProfile } from '@/shared/hooks/use-user-profile';

interface Props {
  profile: {
    id: string;
    firstname: string | null;
    lastName: string | null;
    username: string | null;
    email: string;
    avatar?: { src: string } | null;
    channel?: { id: string; name: string | null } | null;
  };
  classname?: string;
}

export const ProfileHeader: React.FC<Props> = ({ profile, classname }) => {
  const { data: session } = useSession();
  const { data: userProfile, isLoading } = useUserProfile(profile.id);

  // Приоритет: обновлённые данные
  const displayedProfile = userProfile || profile;
  const fullName = [displayedProfile.firstname, displayedProfile.lastName]
    .filter(Boolean)
    .join(' ');
  const username = displayedProfile.username ? `@${displayedProfile.username}` : '—';
  const isOwner = session?.user.id === profile.id;

  if (isLoading && !userProfile) {
    return <div className="p-4">Загрузка...</div>;
  }

  return (
    <div
      className={cn(
        'flex items-start bg-white rounded-lg p-4 border border-gray-200 shadow-sm',
        classname,
      )}>
      {/* Аватар */}
      <div className="shrink-0">
        <AvatarUser
          src={displayedProfile.avatar?.src || ''}
          firstname={displayedProfile.firstname || ''}
          lastname={displayedProfile.lastName || ''}
          size="hg"
        />
      </div>

      {/* Информация */}
      <div className="ml-6 flex-1 min-w-0">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{fullName}</h2>
            <p className="text-lg text-gray-600 mt-1">{username}</p>
            <p className="text-sm text-gray-500 mt-1">{profile.email}</p>

            {displayedProfile.channel ? (
              <p className="text-sm text-blue-600 font-medium mt-2">
                Канал:{' '}
                <Link
                  href={`/channel/${displayedProfile.channel.id}`}
                  className="hover:underline font-semibold">
                  {displayedProfile.channel.name || 'Перейти'}
                </Link>
              </p>
            ) : (
              <p className="text-sm text-gray-400 mt-2">Нет канала</p>
            )}
          </div>

          {/* Кнопка редактирования — только владельцу */}
          {isOwner && (
            <Link href="/profile/edit">
              <Button variant="outline" size="sm">
                Редактировать профиль
              </Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};
