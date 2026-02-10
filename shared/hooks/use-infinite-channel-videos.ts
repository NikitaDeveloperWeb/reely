import { VideoPlayerType } from '@/app/types/video';
import { useInfiniteQuery } from '@tanstack/react-query';
import axios from 'axios';

interface UseInfiniteChannelVideosProps {
  channelId: string | null;
}

export const useInfiniteChannelVideos = ({ channelId }: UseInfiniteChannelVideosProps) => {
  return useInfiniteQuery({
    queryKey: ['infinite-channel-videos', channelId],
    queryFn: async ({ pageParam }) => {
      if (!channelId) throw new Error('Channel ID is required');

      const res = await axios.get<{
        videos: VideoPlayerType[];
        total: number;
        hasMore: boolean;
        page: number;
      }>(`/api/channel/${channelId}/videos`, {
        params: { page: pageParam, limit: 6 },
      });

      return res.data;
    },
    initialPageParam: 1 as number, // ✅ Обязательное поле в v5
    getNextPageParam: (lastPage) => {
      return lastPage.hasMore ? lastPage.page + 1 : undefined;
    },
    enabled: !!channelId,
    staleTime: 1000 * 60, // 1 мин
  });
};
