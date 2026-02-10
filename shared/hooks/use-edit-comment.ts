import { useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

export const useEditComment = (videoId: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ commentId, text }: { commentId: string; text: string }) => {
      const res = await axios.patch(`/api/comment/${commentId}`, { text });
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['comments', videoId] });
    },
  });
};
