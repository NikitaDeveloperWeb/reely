import { useInfiniteQuery } from '@tanstack/react-query';
import axios from 'axios';
import { VideoPlayerType } from '@/app/types/video';

interface UseInfiniteVideosProps {
  categoryId?: string | null;
}

export const useInfiniteVideos = ({ categoryId }: UseInfiniteVideosProps) => {
  return useInfiniteQuery({
    queryKey: ['infinite-videos', categoryId],
    queryFn: async ({ pageParam = 1 }) => {
      const res = await axios.get<{
        videos: VideoPlayerType[];
        total: number;
        hasMore: boolean;
      }>('/api/videos', {
        params: {
          page: pageParam,
          limit: 10,
          category: categoryId || undefined,
        },
      });
      return res.data;
    },
    initialPageParam: 1 as number,
    getNextPageParam: (lastPage, pages) => {
      // Если есть `page` в ответе API — лучше его использовать
      // Или считаем: страница 1 → 2 → 3
      const nextPage = pages.length + 1;
      return lastPage.hasMore ? nextPage : undefined;
    },
    refetchOnWindowFocus: false,
  });
};
