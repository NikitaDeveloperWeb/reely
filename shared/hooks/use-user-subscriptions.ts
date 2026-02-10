import { SubscribeUser } from '@/app/types/subscribe';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

export const useUserSubscriptions = () => {
  return useQuery<SubscribeUser[]>({
    queryKey: ['user-subscriptions'],
    queryFn: async () => {
      const res = await axios.get('/api/subscribe/my');
      return res.data;
    },
  });
};
