import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

export const useLikeCount = (videoId: string) => {
  return useQuery({
    queryKey: ['like-count', videoId],
    queryFn: async () => {
      const res = await axios.get<{ count: number }>(`/api/likes/${videoId}/count`);
      return res.data.count;
    },
    enabled: !!videoId,
    staleTime: 1000 * 30, // 30 сек
  });
};
