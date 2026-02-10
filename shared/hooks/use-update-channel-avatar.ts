import { useMutation } from '@tanstack/react-query';
import { toast } from 'react-hot-toast';

export const useUpdateChannelAvatar = (channelId: string) => {
  return useMutation({
    mutationFn: async ({ imageUrl }: { imageUrl: string }) => {
      const res = await fetch(`/api/channel/${channelId}/avatar`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageUrl }),
      });
      if (!res.ok) throw new Error('Не удалось обновить аватар канала');
      return res.json();
    },
    onSuccess: () => {
      toast.success('Аватар канала обновлён');
    },
    onError: (error) => {
      toast.error('Ошибка при обновлении аватара');
      console.error('Ошибка:', error);
    },
  });
};
