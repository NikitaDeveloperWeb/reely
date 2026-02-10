/* eslint-disable @next/next/no-img-element */
import React from 'react';
import { cn } from '@/shared/lib/utils';
import { VideoPlayerType } from '@/app/types/video';
import { Skeleton } from '../ui/skeleton';
import { formatDistanceToNow } from '@/shared/lib/time-format';
import Link from 'next/link';

interface Props {
  classname?: string;
  videos: VideoPlayerType[];
  isLoading?: boolean;
}

export const ListVideo: React.FC<Props> = ({ classname, videos, isLoading }) => {
  const videoList = videos.slice(0, 8);

  if (isLoading) {
    return <ListVideoSkeleton />;
  }

  return (
    <div className={cn('flex flex-col gap-4 p-5 w-full justify-center items-center', classname)}>
      {videoList.length > 0 ? (
        videoList.map((video) => (
          <Link
            href={`/videos/${video.id}`}
            key={video.id}
            className="flex gap-4 hover:bg-gray-50 p-2 rounded-lg transition cursor-pointer">
            {/* Обложка */}
            <div className="shrink-0 w-48 h-28 relative">
              <img
                src={video.wallpaper}
                alt={video.title}
                className="w-full h-full object-cover rounded-lg"
              />
            </div>

            {/* Информация */}
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-semibold line-clamp-2 text-gray-900 mb-2 leading-tight">
                {video.title}
              </h3>
              <p className="text-sm text-gray-600 mb-1">{video.channel?.name || 'Канал'}</p>
              <p className="text-sm text-gray-500">
                {video.views.length.toLocaleString()} просмотров •
                {formatDistanceToNow(new Date(video.date))}
              </p>
            </div>
          </Link>
        ))
      ) : (
        <p className="text-gray-500 text-sm">Нет видео</p>
      )}
    </div>
  );
};

// === Скелетон ===
const ListVideoSkeleton = () => (
  <div className="flex flex-col gap-4 p-5">
    {Array.from({ length: 6 }).map((_, i) => (
      <div key={i} className="flex gap-4">
        <Skeleton className="w-48 h-28 rounded-lg bg-gray-200" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-5 w-3/4 bg-gray-200" />
          <Skeleton className="h-4 w-1/2 bg-gray-200" />
          <Skeleton className="h-4 w-1/3 bg-gray-200" />
        </div>
      </div>
    ))}
  </div>
);
