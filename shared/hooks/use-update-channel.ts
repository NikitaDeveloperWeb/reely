import { UpdateChannelData } from '@/app/types/channel';
import { useMutation, useQueryClient } from '@tanstack/react-query';

const updateChannel = async (channelId: string, data: UpdateChannelData): Promise<void> => {
  const response = await fetch(`/api/channel/${channelId}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name: data.name,
      description: data.description,
    }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || 'Не удалось обновить канал');
  }
};

export const useUpdateChannel = (channelId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: UpdateChannelData) => {
      const response = await fetch(`/api/channel/${channelId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: data.name,
          description: data.description,
        }),
      });

      if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw new Error(error.message || 'Не удалось обновить канал');
      }

      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['channel', channelId] });
    },
  });
};
