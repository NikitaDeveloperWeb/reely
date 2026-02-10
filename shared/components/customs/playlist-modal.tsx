'use client';

import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../ui/dialog';
import { Button } from '../ui/button';
import { usePlaylists } from '@/shared/hooks/use-playlists';
import { useAddVideoToPlaylist } from '@/shared/hooks/use-playlists';
import { toast } from 'react-hot-toast';

interface Props {
  videoId: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const PlaylistModal: React.FC<Props> = ({ videoId, open, onOpenChange }) => {
  const { data: playlists = [], isLoading } = usePlaylists();
  const { mutate: addVideo, isPending } = useAddVideoToPlaylist();

  const handleAdd = (playlistId: string) => {
    addVideo(
      { playlistId, videoId },
      {
        onSuccess: () => {
          toast.success('Видео добавлено в плейлист');
          onOpenChange(false);
        },
        onError: () => {
          toast.error('Не удалось добавить видео');
        },
      },
    );
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Добавить в плейлист</DialogTitle>
        </DialogHeader>

        {isLoading ? (
          <div className="py-4 text-center text-sm text-gray-500">Загрузка...</div>
        ) : playlists.length === 0 ? (
          <div className="py-4 text-center text-sm text-gray-500">Нет плейлистов</div>
        ) : (
          <div className="py-2 max-h-60 overflow-y-auto space-y-2">
            {playlists.map((playlist) => (
              <button
                key={playlist.id}
                onClick={() => handleAdd(playlist.id)}
                disabled={isPending}
                className="w-full text-left p-2 hover:bg-gray-100 rounded flex items-center gap-3 disabled:opacity-50">
                <div className="w-8 h-8 bg-gray-200 rounded shrink-0 flex items-center justify-center">
                  <span className="text-xs font-medium text-gray-600">
                    {playlist.name.slice(0, 1).toUpperCase()}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-gray-900 truncate">{playlist.name}</p>
                  <p className="text-xs text-gray-500">{playlist.playlistsItems?.length} видео</p>
                </div>
              </button>
            ))}
          </div>
        )}

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={isPending}>
            Закрыть
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
