import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

export const useUserProfile = (userId: string) => {
  return useQuery({
    queryKey: ['user-profile', userId],
    queryFn: async () => {
      const res = await axios.get(`/api/user/${userId}`);
      return res.data;
    },
  });
};
