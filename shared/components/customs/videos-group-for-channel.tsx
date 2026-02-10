'use client';

import React from 'react';
import { cn } from '@/shared/lib/utils';
import { VideoCart } from './video-cart';
import { Skeleton } from '../ui/skeleton';
import { VideosType } from '@/app/types/videos';

interface Props {
  videos: VideosType[];
  isLoading: boolean;
  classname?: string;
}

export const VideosGroupForChannel: React.FC<Props> = ({ videos = [], isLoading, classname }) => {
  if (isLoading && videos.length === 0) {
    return (
      <div className={cn('flex flex-wrap gap-5 w-full pt-5 pl-2.5', classname)}>
        {Array.from({ length: 6 }).map((_, index) => (
          <Skeleton key={index} className="w-[500px] h-[300px] rounded-lg" />
        ))}
      </div>
    );
  }

  return (
    <div className={cn('flex flex-wrap gap-5 w-full pt-5 pl-2.5', classname)}>
      {videos.length > 0 ? (
        videos.map((video) => (
          <VideoCart
            key={video.id + video.channelId}
            id={video.id}
            title={video.title}
            wallpaper={video.wallpaper}
            date={video.createdAt}
            views={video.views.length}
            classname="w-[500px]"
            channel={{
              id: video.channel?.id || '',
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
