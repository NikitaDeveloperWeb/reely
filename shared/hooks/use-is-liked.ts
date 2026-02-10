import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

export const useIsLiked = (videoId: string) => {
  return useQuery({
    queryKey: ['like-status', videoId],
    queryFn: async () => {
      const res = await axios.get<{ isLiked: boolean }>(`/api/likes/${videoId}`);
      return res.data.isLiked;
    },
    enabled: !!videoId,
  });
};
