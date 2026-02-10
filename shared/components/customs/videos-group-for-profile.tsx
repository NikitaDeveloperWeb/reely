// shared/components/customs/videos-group-for-channel.tsx
'use client';

import React from 'react';
import { cn } from '@/shared/lib/utils';
import { VideoCart } from './video-cart';
import { Skeleton } from '../ui/skeleton';
import { VideosType } from '@/app/types/videos';

interface Props {
  classname?: string;
  videos?: VideosType[];
}

export const VideosGroupForProfile: React.FC<Props> = ({ classname, videos }) => {
  if (videos?.length === 0) {
    return (
      <div className={cn('flex flex-wrap gap-5 w-full pt-5 pl-2.5', classname)}>
        {Array(6)
          .fill(0)
          .map((_, index) => (
            <Skeleton key={index} className="w-[500px] h-[300px] rounded-lg" />
          ))}
      </div>
    );
  }

  return (
    <div className={cn('flex flex-wrap gap-5 w-full pt-5 pl-2.5', classname)}>
      {videos && videos.length > 0 ? (
        videos?.map((video) => (
          <VideoCart
            key={video.id}
            id={video.id}
            title={video.title}
            wallpaper={video.wallpaper}
            date={video.date}
            views={video.views.length}
            classname="w-[500px]"
            channel={{
              id: video.channelId || '',
              name: video.channel?.name || 'Канал',
              avatar: video.channel?.image?.src || '',
            }}
          />
        ))
      ) : (
        <p className="text-2xl text-gray-400">Пока видео отсутствуют.</p>
      )}
    </div>
  );
};
