/* eslint-disable @typescript-eslint/no-explicit-any */
import { useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

export const useUpdateVideo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      videoId,
      data,
    }: {
      videoId: string;
      data: { title: string; description?: string; wallpaper?: string };
    }) => {
      const res = await axios.patch(`/api/video/${videoId}`, data);
      return res.data;
    },
    onSuccess: (updatedVideo) => {
      queryClient.setQueryData(['video', updatedVideo.id], updatedVideo);
      queryClient.setQueriesData({ queryKey: ['videos'] }, (oldData: any) => {
        if (!oldData || !oldData.pages) return oldData;
        return {
          ...oldData,
          pages: oldData.pages.map((page: any) =>
            page.videos.map((v: any) => (v.id === updatedVideo.id ? { ...v, ...updatedVideo } : v)),
          ),
        };
      });
      queryClient.invalidateQueries({ queryKey: ['videos'], type: 'active' });
    },
  });
};
