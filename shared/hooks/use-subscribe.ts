/* eslint-disable @typescript-eslint/no-explicit-any */
import { useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

export const useSubscribe = (channelId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    // ✅ Подписка = true → POST, Отписка = false → DELETE
    mutationFn: async (subscribe: boolean) => {
      const method = subscribe ? 'POST' : 'DELETE'; // ✅ Исправлено: если subscribe = true → POST
      const res = await axios.request({
        url: `/api/subscribe/${channelId}`,
        method,
      });
      return res.data;
    },
    onMutate: async (subscribe) => {
      await queryClient.cancelQueries({ queryKey: ['channel', channelId] });

      const previous = queryClient.getQueryData(['channel', channelId]);

      queryClient.setQueryData(['channel', channelId], (old: any) => ({
        ...old,
        subscribersCount: subscribe ? old.subscribersCount + 1 : old.subscribersCount - 1,
      }));

      return { previous };
    },
    onError: (err, variables, context) => {
      queryClient.setQueryData(['channel', channelId], context?.previous);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['channel', channelId] });
      queryClient.invalidateQueries({ queryKey: ['user-subscriptions'] });
    },
  });
};
