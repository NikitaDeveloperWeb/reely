import { UserViewType } from '@/app/types/views';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

export const useUserViews = () => {
  return useQuery<UserViewType[]>({
    queryKey: ['user-views'],
    queryFn: async () => {
      const res = await axios.get<UserViewType[]>('/api/views');
      return res.data;
    },
  });
};
export const useRecordView = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (videoId: string) => {
      const res = await axios.post('/api/views', { videoId });
      return res.data;
    },
    onSuccess: () => {
      // Обновляем кэш "Истории просмотров"
      queryClient.invalidateQueries({ queryKey: ['user-views'] });
    },
    onError: (error) => {
      console.error('Failed to record view:', error);
    },
  });
};
export const useClearViews = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const res = await axios.delete('/api/views');
      return res.data;
    },
    onSuccess: () => {
      // Успешно очистили
      queryClient.setQueryData(['user-views'], []); // мгновенный UI-обновление
      queryClient.invalidateQueries({ queryKey: ['user-views'] }); // перезапрос (на случай ошибки)
    },
  });
};
