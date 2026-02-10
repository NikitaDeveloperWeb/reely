'use client';

import React, { useEffect, useRef } from 'react';
import { useInfiniteVideos } from '@/shared/hooks/use-infinite-videos';
import { VideoCart } from './video-cart';
import { Skeleton } from '../ui/skeleton';

interface Props {
  categoryId?: string | null;
}

export const InfiniteVideos: React.FC<Props> = ({ categoryId }) => {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, status } = useInfiniteVideos({
    categoryId,
  });

  const videos = data?.pages.flatMap((page) => page.videos) ?? [];
  const loader = useRef<HTMLDivElement>(null);

  // Intersection Observer
  useEffect(() => {
    const currentLoader = loader.current;
    if (!currentLoader || !hasNextPage || isFetchingNextPage) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          fetchNextPage();
        }
      },
      { threshold: 1.0 },
    );

    observer.observe(currentLoader);

    return () => {
      if (currentLoader) {
        observer.unobserve(currentLoader);
      }
    };
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  if (status === 'pending') {
    return <VideoGroupSkeleton count={6} />;
  }

  if (status === 'error') {
    return <div className="text-center text-red-500 py-6">Ошибка загрузки видео</div>;
  }

  return (
    <div className="w-full">
      <div className="flex flex-wrap gap-5 w-full pt-5 pl-2.5">
        {videos.length > 0 ? (
          videos.map((video) => (
            <VideoCart
              key={video.id}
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
              isWatched={video.isWatched}
            />
          ))
        ) : (
          <p className="text-2xl text-gray-400">Видео не найдены</p>
        )}
      </div>

      {/* Лоадер для Intersection Observer */}
      <div ref={loader} className="flex justify-center py-6" aria-label="Загрузка следующих видео">
        {isFetchingNextPage && hasNextPage ? (
          <div className="w-8 h-8 border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin"></div>
        ) : null}
      </div>

      {!hasNextPage && videos.length > 0 && (
        <p className="text-center text-gray-500 py-6">Больше видео нет</p>
      )}
    </div>
  );
};

// Скелетон
const VideoGroupSkeleton = ({ count }: { count: number }) => (
  <div className="flex flex-wrap gap-5 w-full pt-5 pl-2.5">
    {Array.from({ length: count }).map((_, i) => (
      <Skeleton key={i} className="w-[500px] h-[300px] rounded-lg" />
    ))}
  </div>
);
