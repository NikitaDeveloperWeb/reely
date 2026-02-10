import { CommentType } from '@/app/types/comments';
import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query';
import axios from 'axios';

export const useComments = (videoId: string) => {
  return useQuery<CommentType[]>({
    queryKey: ['comments', videoId],
    queryFn: async () => {
      const res = await axios.get(`/api/video/${videoId}/comments`);
      return res.data;
    },
  });
};

export const useAddComment = (videoId: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (text: string) => {
      const res = await axios.post('/api/comment', { videoId, text });
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['comments', videoId] });
    },
  });
};

export const useDeleteComment = (videoId: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (commentId: string) => {
      await axios.delete(`/api/comment/${commentId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['comments', videoId] });
    },
  });
};
