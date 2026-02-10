/* eslint-disable @next/next/no-img-element */
'use client';

import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Button } from '../ui/button';
import toast from 'react-hot-toast';
import { useUpdateVideo } from '@/shared/hooks/use-update-video';
import { ImageUploadUploadThing } from './image-upload-uploadthing';

interface Props {
  videoId: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const VideoEditModal: React.FC<Props> = ({ videoId, open, onOpenChange }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [wallpaper, setWallpaper] = useState(''); // ✅ состояние для обложки

  const { mutate: updateVideo, isPending } = useUpdateVideo();

  // Загрузка данных видео
  useEffect(() => {
    if (open && videoId) {
      fetch(`/api/video/${videoId}`)
        .then((res) => res.json())
        .then((data) => {
          setTitle(data.title);
          setDescription(data.description || '');
          setWallpaper(data.wallpaper || ''); // ✅ загружаем текущую обложку
        })
        .catch(() => {
          toast.error('Не удалось загрузить данные видео');
          onOpenChange(false);
        });
    }
  }, [videoId, open, onOpenChange]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateVideo(
      { videoId, data: { title, description, wallpaper } }, // ✅ + wallpaper
      {
        onSuccess: () => {
          toast.success('Видео обновлено');
          onOpenChange(false);
        },
        onError: () => {
          toast.error('Не удалось обновить видео');
        },
      },
    );
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Редактировать видео</DialogTitle>
          <DialogDescription>Измените название, описание и обложку</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Название */}
          <div>
            <label className="text-sm font-medium">Название</label>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} required />
          </div>

          {/* Описание */}
          <div>
            <label className="text-sm font-medium">Описание</label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
            />
          </div>

          {/* Обложка */}
          <div>
            <label className="text-sm font-medium block mb-2">Обложка видео</label>
            <ImageUploadUploadThing
              initialUrl={wallpaper}
              onUpload={(url: string) => {
                setWallpaper(url); // ✅ обновляем локально при загрузке
                toast.success('Обложка загружена');
              }}
            />
            {wallpaper && (
              <div className="mt-3">
                <p className="text-xs text-gray-500 mb-1">Текущая обложка:</p>
                <img
                  src={wallpaper}
                  alt="Preview"
                  className="w-full h-40 object-cover rounded-md border"
                />
              </div>
            )}
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Отмена
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? 'Сохранение...' : 'Сохранить'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
