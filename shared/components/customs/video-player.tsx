'use client';
import { VideoPlayerType } from '@/app/types/video';
import { useParams } from 'next/navigation';
import React from 'react';
import { SubscribeUser } from '@/app/types/subscribe';
import { VideoPlayerData } from '.';
import { useSession } from 'next-auth/react';
import { Skeleton } from '../ui/skeleton';

interface Props {
  classname?: string;
  videos: VideoPlayerType[];
  sub: SubscribeUser[];
  isLoading?: boolean; // ← добавим возможность передавать состояние загрузки извне
}

export const VideoPlayerComponent: React.FC<Props> = ({
  classname,
  videos,
  sub,
  isLoading: externalLoading,
}) => {
  const { data: session } = useSession();
  const params = useParams();
  const video = videos.find((video) => video.id === params.id);

  const subUser = sub.filter((item) => item.subscriberId === session?.user.id);
  const subList = subUser.map((item) => item.subscribedToId);

  // Определяем: загружаем ли мы
  const isLoading = externalLoading || videos.length === 0 || !params.id;

  if (isLoading) {
    return (
      <div className={classname}>
        <VideoPlayerSkeleton />
      </div>
    );
  }

  if (!video) {
    return <div className="p-8 text-center text-gray-500">Видео не найдено</div>;
  }

  return (
    <div className={classname}>
      <VideoPlayerData
        data={{
          videoId: video.id,
          wallper: video.wallpaper,
          title: video.title,
          channelId: video.channelId || '',
          subList,
          avatar: video.channel?.image?.src || '',
          channelName: video.channel?.name || '',
          description: video.descriprion || '',
          likes: [],
          views: video.views.length,
        }}
        comments={video.comments}
      />
    </div>
  );
};

// === Скелетон ===
const VideoPlayerSkeleton = () => (
  <div className="w-full space-y-6">
    {/* Видео */}
    <Skeleton className="w-full aspect-video rounded-lg bg-gray-300" />

    {/* Заголовок */}
    <div className="h-8 bg-gray-200 rounded w-3/4"></div>

    {/* Информация о канале */}
    <div className="flex items-center justify-between pt-2">
      <div className="flex items-center gap-3">
        <Skeleton className="h-12 w-12 rounded-full bg-gray-300" />
        <div>
          <Skeleton className="h-5 w-40 bg-gray-200 rounded" />
        </div>
      </div>

      {/* Кнопки */}
      <div className="flex items-center gap-3">
        <Skeleton className="h-10 w-24 rounded-full bg-gray-200" />
        <Skeleton className="h-10 w-10 rounded-full bg-gray-200" />
      </div>
    </div>

    {/* Описание */}
    <div className="space-y-2">
      <Skeleton className="h-4 w-full bg-gray-200 rounded" />
      <Skeleton className="h-4 w-5/6 bg-gray-200 rounded" />
      <Skeleton className="h-4 w-4/6 bg-gray-200 rounded" />
    </div>

    {/* Комментарии (заглушка) */}
    <div className="mt-8">
      <Skeleton className="h-6 w-40 bg-gray-200 rounded mb-4" />
      <Skeleton className="h-20 w-full bg-gray-100 rounded" />
    </div>
  </div>
);
