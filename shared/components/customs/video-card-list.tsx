/* eslint-disable @next/next/no-img-element */
import React from 'react';
import Link from 'next/link';
import { formatDistanceToNow } from '@/shared/lib/time-format';

interface Video {
  id: string;
  title: string;
  thumbnail?: string | null;
  duration?: number | null;
  views: { id: string }[];
  createdAt: Date;
  channel: {
    id: string;
    name: string | null;
    image?: { src: string } | null;
  } | null;
  isWatched?: boolean;
}

interface Props {
  videos: Video[];
  layout?: 'list';
}

// Форматирование числа просмотров
const formatViews = (count: number): string => {
  if (count >= 1_000_000) return `${(count / 1_000_000).toFixed(1)} млн просмотров`;
  if (count >= 1_000) return `${(count / 1_000).toFixed(1)} тыс. просмотров`;
  return `${count} просмотров`;
};

export const VideoCardList: React.FC<Props> = ({ videos, layout = 'list' }) => {
  return (
    <div className="space-y-4">
      {videos.map((video) => {
        const viewCount = video.views?.length || 0;
        const authorName = video.channel?.name || 'Неизвестный канал';
        const publishedDate = formatDistanceToNow(new Date(video.createdAt));
        const avatarSrc = video.channel?.image?.src || '/placeholder-avatar.jpg';

        return (
          <Link
            key={video.id}
            href={`/videos/${video.id}`}
            className={`
    flex gap-4 p-2 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer group
    ${video.isWatched ? 'border-l-2 border-l-gray-400 pl-3' : ''}
  `}>
            <div
              className={`relative shrink-0 w-48 h-28 lg:w-56 lg:h-32 bg-gray-200 rounded-lg overflow-hidden`}>
              <img
                src={video.thumbnail || '/placeholder-thumbnail.jpg'}
                alt={video.title}
                className={`
        object-cover group-hover:scale-105 transition-transform duration-200
        ${video.isWatched ? 'opacity-90' : ''}
      `}
              />
            </div>
            {/* Информация о видео */}
            <div className="flex-1 min-w-0">
              {/* Название видео */}
              <h3
                className={`text-sm font-semibold line-clamp-2 leading-tight mb-2 transition-colors ${video.isWatched ? 'text-gray-500' : 'text-gray-900 group-hover:text-blue-600'}`}>
                {video.title}
              </h3>

              {/* Канал: аватар + имя */}
              <Link
                href={`/channel/${video.channel?.id}`}
                className="flex items-center gap-2 group/channel">
                {/* Аватар */}
                <div className="shrink-0">
                  <img
                    src={avatarSrc}
                    alt={authorName}
                    width={28}
                    height={28}
                    className="rounded-full object-cover border border-gray-300"
                  />
                </div>

                {/* Имя канала */}
                <p className="text-sm text-gray-600 group-hover/channel:text-gray-900 transition-colors">
                  {authorName}
                </p>
              </Link>

              {/* Статистика */}
              <p className="text-sm text-gray-500 mt-1">
                {formatViews(viewCount)} • {publishedDate}
              </p>
            </div>
          </Link>
        );
      })}
    </div>
  );
};
