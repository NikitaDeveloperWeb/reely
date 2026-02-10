import { useInfiniteQuery } from '@tanstack/react-query';
import axios from 'axios';

export const useSearchVideos = (query: string, page = 1) => {
  return useInfiniteQuery({
    queryKey: ['search-videos', query],
    queryFn: async ({ pageParam = 1 }) => {
      const res = await axios.get('/api/search', {
        params: { q: query, page: pageParam, limit: 10 },
      });
      return res.data;
    },
    getNextPageParam: (lastPage, allPages) => {
      return lastPage.nextPage ?? undefined;
    },
    initialPageParam: 1,
    enabled: !!query,
  });
};
