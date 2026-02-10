import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';

type CreateVideoData = {
  title: string;
  description?: string;
  src: string;
  wallpaper?: string;
};

export const useCreateVideo = () => {
  return useMutation({
    mutationFn: async (data: CreateVideoData) => {
      const res = await fetch('/api/video', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('Не удалось создать видео');
      return res.json();
    },
    onError: () => {
      toast.error('Ошибка при публикации');
    },
  });
};
