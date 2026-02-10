'use client';
import React from 'react';
import { cn } from '@/shared/lib/utils';
import { VideoCart } from './video-cart';
import { LikedType } from '@/app/types/liked';
import { Skeleton } from '../ui/skeleton';

interface Props {
  classname?: string;
  likedVideo?: LikedType[];
  isLoading?: boolean;
}

export const VideosGroupUserLiked: React.FC<Props> = ({ classname, likedVideo, isLoading }) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 px-2.5 pt-5 pb-10">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="w-full">
            <VideoCartSkeleton />
          </div>
        ))}
      </div>
    );
  }

  if (!likedVideo || likedVideo.length === 0) {
    return <p>Нет понравившихся видео</p>;
  }

  return (
    <div
      className={cn(
        'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 px-2.5 pt-5 pb-10',
        classname,
      )}>
      {likedVideo.map((like) => (
        <VideoCart
          key={like.id + like.channelId}
          id={like.id}
          title={like.title || 'Без названия'}
          wallpaper={like.wallpaper}
          date={like.videDate}
          views={like.views?.length || 0}
          channel={{
            id: like.channelId,
            name: like.channelName || 'Канал',
            avatar: like.channelAvatar || '',
          }}
        />
      ))}
    </div>
  );
};

// Вспомогательный компонент
const VideoCartSkeleton = () => (
  <div className="w-full space-y-3">
    <Skeleton className="w-full aspect-video rounded-lg bg-gray-300" />
    <div className="flex gap-3">
      <Skeleton className="h-10 w-10 rounded-full bg-gray-300" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-3/4 bg-gray-300" />
        <Skeleton className="h-3 w-1/2 bg-gray-300" />
      </div>
    </div>
  </div>
);
