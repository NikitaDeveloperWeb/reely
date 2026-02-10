import { useMutation } from '@tanstack/react-query';
import { toast } from 'react-hot-toast';

export const useUpdateAvatar = () => {
  return useMutation({
    mutationFn: async ({ userId, avatarUrl }: { userId: string; avatarUrl: string }) => {
      const res = await fetch(`/api/user/${userId}/avatar`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ avatarUrl }),
      });
      console.log(res);
      if (!res.ok) throw new Error('Не удалось обновить аватар');
      return res.json();
    },
    onSuccess: () => {
      toast.success('Аватар обновлён');
    },
    onError: () => {
      toast.error('Ошибка при обновлении аватара');
    },
  });
};
