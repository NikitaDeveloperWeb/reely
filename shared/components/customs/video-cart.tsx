'use client';
/* eslint-disable @next/next/no-img-element */
import React from 'react';
import { cn } from '@/shared/lib/utils';
import Link from 'next/link';
import { AvatarUser, DropDownForVideo } from '.';
import { formatDistanceToNow } from '@/shared/lib/time-format';

interface Props {
  classname?: string;
  id: string;
  title?: string;
  wallpaper?: string;
  date?: Date;
  views?: number;
  channel: {
    id: string;
    name: string;
    avatar: string;
  };
  isWatched?: boolean;
}

export const VideoCart: React.FC<Props> = ({
  classname,
  id,
  title,
  wallpaper,
  channel,
  views,
  date,
  isWatched,
}) => {
  return (
    <div
      className={cn(
        'rounded hover:bg-[#ebebeb96] p-2.5 transition-opacity duration-200',
        isWatched && 'opacity-90', // ✅ Прозрачность для просмотренного
        classname,
      )}>
      <div>
        <div className="relative">
          <img
            src={wallpaper || './i.jpg'}
            alt={title}
            className={cn('w-[500px] h-[250px] rounded object-cover', isWatched && 'opacity-80')}
          />
          {isWatched && (
            <span className="absolute bottom-2 right-2 bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded">
              Просмотрено
            </span>
          )}
        </div>

        <div className="flex p-1 justify-center items-center">
          <Link href={`/channel/${channel.id}`}>
            <AvatarUser src={channel.avatar} firstname={channel.name} lastname="" size="md" />
          </Link>
          <div className="ml-2.5 w-full text-gray-600 flex flex-col">
            <Link
              href={`/videos/${id}`}
              className={cn(
                'text-lg hover:text-gray-950 transition-colors font-bold',
                isWatched ? 'text-gray-500' : 'text-gray-700', // Серый текст, если просмотрено
              )}>
              {title}
            </Link>
            <Link href={`/channel/${channel.id}`} className="hover:text-[#3B6CAE]">
              {channel.name}
            </Link>
            <div className="flex justify-between">
              <p>{views} просмотров</p>
            </div>
            <p className="text-sm text-gray-500">
              {date && formatDistanceToNow(new Date(date))} назад
            </p>
          </div>
          <DropDownForVideo videoId={id} channelId={channel.id} />
        </div>
      </div>
    </div>
  );
};
