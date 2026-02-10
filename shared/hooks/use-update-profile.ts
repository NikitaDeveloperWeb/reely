import { useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

export const useUpdateProfile = (userId: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: { firstname: string; lastName: string; username: string }) => {
      const res = await axios.patch('/api/profile', data);
      return res.data;
    },
    onSuccess: () => {
      // Инвалидируем по userId
      queryClient.invalidateQueries({ queryKey: ['user-profile', userId] });
    },
  });
};
