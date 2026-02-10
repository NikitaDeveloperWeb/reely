import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-hot-toast';
import axios from 'axios';
import { LikedType } from '@/app/types/liked';

type LikeAction = 'like' | 'unlike';

const getLikedVideos = async (): Promise<LikedType[]> => {
  const res = await axios.get<LikedType[]>('/api/likes');
  return res.data;
};

export const useLikedVideos = () => {
  return useQuery<LikedType[]>({
    queryKey: ['likes'],
    queryFn: getLikedVideos,
    staleTime: 1000 * 60, // 1 минута
    gcTime: 1000 * 60 * 5, // 5 минут
    retry: 1,
  });
};

export const useLike = (videoId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (action: LikeAction) => {
      const res = await axios.post('/api/likes', { videoId, action });
      return res.data;
    },
    onMutate: async (action) => {
      await queryClient.cancelQueries({ queryKey: ['likes'] });

      // ✅ Сохраняем предыдущее состояние likes
      const previousLikes = queryClient.getQueryData<{ videoId: string }[]>(['likes']) || [];

      const newLikes =
        action === 'like'
          ? [...previousLikes, { videoId }]
          : previousLikes.filter((like) => like.videoId !== videoId);

      queryClient.setQueryData(['likes'], newLikes);

      // ✅ Сохраняем предыдущее значение счётчика
      const previousCount = queryClient.getQueryData<number>(['like-count', videoId]) || 0;

      // ✅ Оптимистично обновляем счётчик
      queryClient.setQueryData(
        ['like-count', videoId],
        action === 'like' ? previousCount + 1 : previousCount - 1,
      );

      // ✅ Обновляем isLiked
      const previousIsLiked = queryClient.getQueryData<boolean>(['like-status', videoId]);
      queryClient.setQueryData(['like-status', videoId], action === 'like');

      return { previousLikes, previousIsLiked, previousCount };
    },
    onError: (err, variables, context) => {
      queryClient.setQueryData(['likes'], context?.previousLikes);
      queryClient.setQueryData(['like-status', videoId], context?.previousIsLiked);
      queryClient.setQueryData(['like-count', videoId], context?.previousCount);
      toast.error('Не удалось обновить лайк');
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['likes'] });
      queryClient.invalidateQueries({ queryKey: ['like-status', videoId] });
      // ❌ Не инвалидируем счётчик — он обновляется оптимистично
      // Если хотите — можно оставить invalidate для крайних случаев
    },
    onSuccess: (data, action) => {
      toast.success(action === 'like' ? 'Лайк добавлен' : 'Лайк удалён');
    },
  });
};
