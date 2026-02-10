import { useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

export const useDeleteReply = (videoId: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (replyId: string) => {
      await axios.delete(`/api/reply/${replyId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['comments', videoId] });
    },
  });
};
