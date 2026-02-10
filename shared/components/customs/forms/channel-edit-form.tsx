'use client';

import { useState, useMemo } from 'react';
import { Button } from '@/shared/components/ui/button';
import { Input } from '@/shared/components/ui/input';
import { Label } from '@/shared/components/ui/label';
import { Textarea } from '@/shared/components/ui/textarea';
import { useChannel } from '@/shared/hooks/use-channel';
import { useUpdateChannel } from '@/shared/hooks/use-update-channel';
import toast from 'react-hot-toast';
import { UpdateChannelData } from '@/app/types/channel';
import { ImageUploadUploadThing } from '../image-upload-uploadthing';
import { useUpdateChannelAvatar } from '@/shared/hooks/use-update-channel-avatar';
import { useSession } from 'next-auth/react';
interface Props {
  channelId: string;
}

export const ChannelEditForm = ({ channelId }: Props) => {
  const { data: channel, isLoading, error } = useChannel(channelId);
  const { mutate: updateChannel, isPending } = useUpdateChannel(channelId);
  const { mutate: updateChannelAvatar } = useUpdateChannelAvatar(channelId);
  const { update } = useSession();

  // ✅ Создаём начальные значения один раз при получении канала
  const initialData = useMemo(
    () => ({
      name: channel?.name || '',
      description: channel?.description || '',
    }),
    [channel],
  );

  // ✅ Инициализируем форму через функцию
  const [form, setForm] = useState<UpdateChannelData>(() => ({
    name: initialData.name,
    description: initialData.description,
  }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) {
      toast.error('Название канала обязательно');
      return;
    }

    updateChannel(form, {
      onSuccess: () => {
        toast.success('Канал успешно обновлён');
      },
      onError: () => {
        toast.error('Не удалось обновить канал');
      },
    });
  };

  if (isLoading) {
    return <div>Загрузка данных канала...</div>;
  }

  if (error || !channel) {
    return <div className="text-red-500">Не удалось загрузить канал</div>;
  }

  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <ImageUploadUploadThing
          initialUrl={channel.avatar || ''} // ← аватар канала
          onUpload={(url: string) => {
            updateChannelAvatar(
              { imageUrl: url },
              {
                onSuccess: async () => {
                  console.log('🔄 Аватар канала обновлён, обновляем сессию...');
                  await update(); // ← если нужно обновить UI
                },
              },
            );
          }}
        />
        <div>
          <p className="text-sm text-gray-500">Логотип канала</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <Label htmlFor="name">Название канала</Label>
          <Input
            id="name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Мой YouTube канал"
            disabled={isPending}
            className="mt-1"
          />
          <p className="text-sm text-gray-500 mt-1">Это имя будет отображаться на вашем канале.</p>
        </div>

        <div>
          <Label htmlFor="description">Описание канала</Label>
          <Textarea
            id="description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Расскажите, о чём ваш канал..."
            rows={4}
            disabled={isPending}
            className="mt-1"
          />
          <p className="text-sm text-gray-500 mt-1">
            Краткое описание поможет зрителям понять, что вы публикуете.
          </p>
        </div>

        <div className="flex gap-3 pt-4">
          <Button type="submit" disabled={isPending}>
            {isPending ? 'Сохранение...' : 'Сохранить изменения'}
          </Button>
          <Button type="button" variant="outline" onClick={() => window.history.back()}>
            Отмена
          </Button>
        </div>
      </form>
    </div>
  );
};
