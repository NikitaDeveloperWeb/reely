import { useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

export const useEditReply = (videoId: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ replyId, text }: { replyId: string; text: string }) => {
      const res = await axios.patch(`/api/reply/${replyId}`, { text });
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['comments', videoId] });
    },
  });
};
