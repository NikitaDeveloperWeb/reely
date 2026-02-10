import { DeferredType } from '@/app/types/deferred';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { toast } from 'react-hot-toast';

// 🔹 Создаём экземпляр axios
const api = axios.create({
  baseURL: '/api', // Все запросы: /api/deferred
  headers: {
    'Content-Type': 'application/json',
  },
});

// 🔹 Перехватчик ошибок (опционально)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.error || error.message || 'Network error';
    return Promise.reject(new Error(message));
  },
);

// 🔹 Получение отложенных видео
const getDeferredVideos = async (): Promise<DeferredType[]> => {
  const res = await api.get<DeferredType[]>('/deferred');
  return res.data;
};

// 🔹 Добавить видео
const addToDeferred = async (videoId: string): Promise<DeferredType> => {
  const res = await api.post<DeferredType>('/deferred', { videoId });
  return res.data;
};

// 🔹 Удалить видео
const removeFromDeferred = async (videoId: string): Promise<void> => {
  try {
    await api.delete('/deferred', { data: { videoId } });
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    // Если видео уже удалено — это не ошибка
    if (error.response?.status === 404) {
      return; // Молча продолжаем
    }
    // Все остальные ошибки — пробрасываем
    const message = error.response?.data?.error || error.message;
    throw new Error(message);
  }
};

// 🔹 Хук: получить список
export const useDeferredVideos = () => {
  return useQuery<DeferredType[]>({
    queryKey: ['deferred'],
    queryFn: getDeferredVideos,
    staleTime: 1000 * 60,
    gcTime: 1000 * 60 * 5,
  });
};

// 🔹 Хук: проверить, в отложенных ли
export const useIsDeferred = (videoId: string): boolean => {
  const queryClient = useQueryClient();
  const cached = queryClient.getQueryData<DeferredType[]>(['deferred']);
  return !!cached?.some((v) => v?.id === videoId);
};

// 🔹 Хук: добавить/удалить
export const useToggleDeferred = (videoId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (isAdd: boolean) => {
      // ✅ Теперь действие передаётся как параметр
      if (!isAdd) {
        console.log('Вызов DELETE');
        await removeFromDeferred(videoId);
      } else {
        console.log('Вызов POST');
        await addToDeferred(videoId);
      }
    },
    onMutate: async () => {
      console.log('1. onMutate: отмена запросов');
      await queryClient.cancelQueries({ queryKey: ['deferred'] });

      const previousVideos = queryClient.getQueryData<DeferredType[]>(['deferred']) || [];
      console.log(
        '2. Текущие видео в кэше:',
        previousVideos.map((v) => v.id),
      );

      const isCurrentlyDeferred = previousVideos.some((v) => v?.id === videoId);
      console.log('3. isCurrentlyDeferred:', isCurrentlyDeferred);

      const newVideos = isCurrentlyDeferred
        ? previousVideos.filter((v) => v?.id !== videoId)
        : [
            ...previousVideos,
            {
              id: videoId,
              title: 'Загружается...',
              channelId: '',
              channelName: '',
              channelAvatar: null,
            },
          ];

      console.log(
        '4. Обновляем кэш:',
        newVideos.map((v) => v.id),
      );
      queryClient.setQueryData(['deferred'], newVideos);

      // ✅ Возвращаем: нужно ли добавлять?
      return { previousVideos, isAdd: !isCurrentlyDeferred };
    },
    onError: (err: Error, variables, context) => {
      queryClient.setQueryData(['deferred'], context?.previousVideos);
      if (err.message === 'Видео уже в отложенных') {
        toast('Видео уже в отложенных', { icon: '⚠️', duration: 3000 });
      } else {
        toast.error(err.message);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['deferred'] });
    },
    onSuccess: (_, variables, context) => {
      const wasDeferred = !context?.isAdd; // Было добавлено → стало удалено
      toast.success(wasDeferred ? 'Видео удалено из отложенных' : 'Видео добавлено в отложенные');
    },
  });
};
