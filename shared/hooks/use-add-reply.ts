import { useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

export const useAddReply = (videoId: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ commentId, text }: { commentId: string; text: string }) => {
      const res = await axios.post(`/api/comment/${commentId}/reply`, { text });
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['comments', videoId] });
    },
  });
};
