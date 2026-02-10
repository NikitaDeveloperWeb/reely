'use client';

import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { useSearchVideos } from '@/shared/hooks/use-search-videos';
import { VideoCardList } from '.';

interface Props {
  query: string;
}

export const SearchResults = ({ query }: Props) => {
  const [page, setPage] = useState(1);
  const { data, isLoading, isFetchingNextPage, hasNextPage, fetchNextPage } = useSearchVideos(
    query,
    page,
  );

  const videos = data?.pages.flatMap((page) => page.videos) || [];

  const loadMore = () => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
      setPage((p) => p + 1);
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center mt-8">
        <Loader2 className="animate-spin" />
      </div>
    );
  }

  if (videos.length === 0) {
    return <p className="text-center text-gray-500 mt-8">Видео не найдены</p>;
  }

  return (
    <div>
      <VideoCardList videos={videos} layout="list" />
      {hasNextPage && (
        <div className="flex justify-center mt-6">
          <button
            onClick={loadMore}
            disabled={isFetchingNextPage}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50">
            {isFetchingNextPage ? 'Загрузка...' : 'Показать ещё'}
          </button>
        </div>
      )}
    </div>
  );
};
