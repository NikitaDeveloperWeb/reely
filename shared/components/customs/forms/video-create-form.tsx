'use client';
import { useCreateVideo } from '@/shared/hooks/use-create-video';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { Input } from '../../ui/input';
import { Textarea } from '../../ui/textarea';
import { VideoUploadButton } from '../video-upload-button';
import { ImageUploadUploadThing } from '../image-upload-uploadthing';
import { Button } from '../../ui/button';
export function VideoCreateForm() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [wallpaper, setWallpaper] = useState('');

  const { mutate: createVideo, isPending } = useCreateVideo();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !videoUrl) {
      toast.error('Заполните название и загрузите видео');
      return;
    }

    createVideo(
      { title, description, src: videoUrl, wallpaper },
      {
        onSuccess: () => {
          toast.success('Видео добавлено');
          // Опционально: перенаправить
          // router.push('/profile/videos');
        },
        onError: () => {
          toast.error('Не удалось создать видео');
        },
      },
    );
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Название */}
      <div>
        <label className="text-sm font-medium">Название</label>
        <Input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Как назвать видео?"
          required
        />
      </div>

      {/* Описание */}
      <div>
        <label className="text-sm font-medium">Описание</label>
        <Textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Расскажите о видео..."
          rows={4}
        />
      </div>

      {/* Загрузка видео */}
      <div>
        <label className="text-sm font-medium block mb-2">Видео файл</label>
        {!videoUrl ? (
          <VideoUploadButton onUpload={setVideoUrl} />
        ) : (
          <div className="p-4 border rounded-md bg-green-50">
            <p className="text-sm text-green-700">✅ Видео загружено</p>
          </div>
        )}
      </div>

      {/* Обложка */}
      <div>
        <label className="text-sm font-medium block mb-2">Обложка видео</label>
        <ImageUploadUploadThing
          initialUrl={wallpaper}
          type="WALPAPER"
          onUpload={(url) => {
            setWallpaper(url);
            toast.success('Обложка загружена');
          }}
        />
      </div>

      {/* Кнопки */}
      <div className="flex gap-3">
        <Button type="submit" disabled={isPending || !videoUrl}>
          {isPending ? 'Публикация...' : 'Опубликовать'}
        </Button>
        <Button type="button" variant="outline" onClick={() => window.history.back()}>
          Отмена
        </Button>
      </div>
    </form>
  );
}
