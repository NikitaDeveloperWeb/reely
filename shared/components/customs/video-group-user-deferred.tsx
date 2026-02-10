'use client';
import React from 'react';
import { cn } from '@/shared/lib/utils';
import { VideoCart } from './video-cart';
import { VideoCartSkeleton } from './video-cart-skeleton';
import { DeferredType } from '@/app/types/deferred';

interface Props {
  classname?: string;
  deferrendList: DeferredType[];
  isLoading?: boolean;
  skeletonCount?: number;
}

export const VideosGroupUserDeferred: React.FC<Props> = ({
  classname,
  deferrendList,
  isLoading = false,
  skeletonCount = 8,
}) => {
  if (isLoading) {
    return (
      <div
        className={cn(
          'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 px-2.5 pt-5 pb-10 w-full',
          classname,
        )}>
        {Array.from({ length: skeletonCount }).map((_, i) => (
          <div key={`skeleton-${i}`} className="w-full">
            <VideoCartSkeleton />
          </div>
        ))}
      </div>
    );
  }

  if (!deferrendList || deferrendList.length === 0) {
    return <p>Нет отложенных видео</p>;
  }

  return (
    <div
      className={cn(
        'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 px-2.5 pt-5 pb-10 w-full',
        classname,
      )}>
      {deferrendList.map((video) => (
        <div key={video.id} className="w-full">
          <VideoCart
            id={video.id}
            title={video.title || ''}
            wallpaper={video.wallpaper}
            date={video.date}
            views={0}
            channel={{
              id: video.channelId || '',
              name: video.channelName || '',
              avatar: video.channelAvatar || '',
            }}
          />
        </div>
      ))}
    </div>
  );
};
