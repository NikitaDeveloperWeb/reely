'use client';

import React from 'react';
import { useInfiniteChannelVideos } from '@/shared/hooks/use-infinite-channel-videos';
import { VideosGroupForChannel } from './videos-group-for-channel';
import { Button } from '../ui/button';

interface Props {
  channelId: string;
}

export const ClientChannelVideos: React.FC<Props> = ({ channelId }) => {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, status } = useInfiniteChannelVideos(
    { channelId },
  );

  const videos = data?.pages.flatMap((page) => page.videos) ?? [];

  if (status === 'pending') {
    return <VideosGroupForChannel videos={[]} isLoading />;
  }

  if (status === 'error') {
    return <div className="text-center text-red-500 py-4">Ошибка загрузки видео</div>;
  }

  return (
    <div className="w-full">
      <VideosGroupForChannel videos={videos} isLoading={false} />

      {hasNextPage && (
        <div className="flex justify-center mt-6">
          <Button
            onClick={() => fetchNextPage()}
            disabled={isFetchingNextPage}
            variant="outline"
            size="lg">
            {isFetchingNextPage ? 'Загрузка...' : 'Загрузить ещё'}
          </Button>
        </div>
      )}

      {!hasNextPage && videos.length > 0 && (
        <p className="text-center text-gray-500 mt-6">Больше видео нет</p>
      )}
    </div>
  );
};
