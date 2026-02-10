'use client';
import { useSession } from 'next-auth/react';
import { useEffect, useState } from 'react';
import { Button } from '@/shared/components/ui/button';
import { Input } from '@/shared/components/ui/input';
import { Label } from '@/shared/components/ui/label';
import { AvatarUser } from '@/shared/components/customs/avatar-user';
import { useUpdateProfile } from '@/shared/hooks/use-update-profile';
import { useUpdateAvatar } from '@/shared/hooks/use-update-avatar'; // новый хук
import toast from 'react-hot-toast';
import { ImageUploadUploadThing } from '@/shared/components/customs/image-upload-uploadthing';
import React from 'react';
import { useCurrentAvatar } from '@/shared/hooks/use-current-avatar';

export default function EditProfilePage() {
  const { data: session, update } = useSession();
  const user = session?.user;
  const userId = user?.id || '';
  const avatarSrc = useCurrentAvatar();
  const [form, setForm] = useState(() => ({
    firstname: user?.firstName || '',
    lastName: user?.lastName || '',
    username: user?.username || '',
  }));

  const { mutate: updateProfile, isPending } = useUpdateProfile(userId);
  const { mutate: updateAvatar } = useUpdateAvatar(); // <-- добавлено

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(form, {
      onSuccess: async () => {
        toast.success('Профиль обновлён');
        await update(); // ← ждём
        console.log('✅ Профиль и сессия обновлены');
      },
      onError: () => {
        toast.error('Не удалось обновить профиль');
      },
    });
  };
  useEffect(() => {
    console.log('📋 Текущий аватар в сессии:', user?.avatar?.src);
  }, [user]);
  if (!user) {
    return <div>Загрузка...</div>;
  }

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Редактировать профиль</h1>

      <div className="flex items-center gap-4 mb-6">
        <div>
          <p className="text-sm text-gray-500">Аватар</p>
          <ImageUploadUploadThing
            initialUrl={avatarSrc || ''}
            onUpload={(url: string) => {
              updateAvatar(
                { userId, avatarUrl: url },
                {
                  onSuccess: async () => {
                    console.log('🔄 Начинаем обновление сессии...');
                    await update(); // ← ждём полного обновления
                    console.log('✅ Сессия обновлена:', session?.user.avatar?.src);
                  },
                },
              );
            }}
          />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Поля формы */}
        <div>
          <Label htmlFor="firstname">Имя</Label>
          <Input
            id="firstname"
            value={form.firstname}
            onChange={(e) => setForm({ ...form, firstname: e.target.value })}
            placeholder="Иван"
          />
        </div>

        <div>
          <Label htmlFor="lastName">Фамилия</Label>
          <Input
            id="lastName"
            value={form.lastName}
            onChange={(e) => setForm({ ...form, lastName: e.target.value })}
            placeholder="Иванов"
          />
        </div>

        <div>
          <Label htmlFor="username">Имя пользователя</Label>
          <Input
            id="username"
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
            placeholder="ivan_123"
          />
          <p className="text-xs text-gray-500 mt-1">
            Это имя, по которому вас будут знать на платформе
          </p>
        </div>

        <div>
          <Label>Email</Label>
          <Input type="email" value={user.email || ''} disabled />
          <p className="text-xs text-gray-500 mt-1">Email нельзя изменить</p>
        </div>

        <div className="flex gap-3 pt-2">
          <Button type="submit" disabled={isPending}>
            {isPending ? 'Сохранение...' : 'Сохранить'}
          </Button>
          <Button type="button" variant="outline" onClick={() => window.history.back()}>
            Отмена
          </Button>
        </div>
      </form>
    </div>
  );
}
