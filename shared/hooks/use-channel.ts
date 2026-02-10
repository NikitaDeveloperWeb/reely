import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

export const useChannel = (channelId: string | null) => {
  return useQuery({
    queryKey: ['channel', channelId],
    queryFn: async () => {
      if (!channelId) throw new Error('Channel ID required');
      const res = await axios.get(`/api/channel/${channelId}`);
      return res.data;
    },
    enabled: !!channelId,
  });
};
