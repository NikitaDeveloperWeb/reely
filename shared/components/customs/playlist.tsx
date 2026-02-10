/* eslint-disable @next/next/no-img-element */
'use client';
import React from 'react';
import { cn } from '@/shared/lib/utils';
import Link from 'next/link';
import { Trash, Plus, PlayCircle } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import {
  usePlaylists,
  useCreatePlaylist,
  useDeletePlaylist,
  useRemoveVideoFromPlaylist,
} from '@/shared/hooks/use-playlists';
import toast from 'react-hot-toast';
import { formatDistanceToNow } from '@/shared/lib/time-format';

export const PlaylistComponent: React.FC = () => {
  const { data: playlists = [], isLoading } = usePlaylists();
  const { mutate: createPlaylist } = useCreatePlaylist();
  const { mutate: deletePlaylist } = useDeletePlaylist();
  const { mutate: removeVideo } = useRemoveVideoFromPlaylist();

  const [newPlaylistName, setNewPlaylistName] = React.useState('');
  const [newPlaylistDesc, setNewPlaylistDesc] = React.useState('');
  const [selectedPlaylistId, setSelectedPlaylistId] = React.useState<string | null>(null);
  const selectedPlaylist = playlists.find((p) => p.id === selectedPlaylistId);
  const activePlaylistItems = selectedPlaylist?.playlistsItems || [];

  const handleCreate = () => {
    if (!newPlaylistName.trim()) return;
    createPlaylist(
      { name: newPlaylistName, description: newPlaylistDesc },
      {
        onSuccess: () => {
          setNewPlaylistName('');
          setNewPlaylistDesc('');
          toast.success('Плейлист создан');
        },
      },
    );
  };

  const handleDeletePlaylist = (id: string) => {
    if (confirm('Удалить плейлист?')) {
      deletePlaylist(id, {
        onSuccess: () => toast.success('Плейлист удалён'),
      });
    }
  };

  const handleRemoveVideo = (id: string) => {
    removeVideo(id, { onSuccess: () => toast.success('Видео удалено') });
  };

  if (isLoading) {
    return <div className="p-8 text-center">Загрузка плейлистов...</div>;
  }

  return (
    <div className="flex bg-white min-h-screen">
      {/* Сайдбар с плейлистами */}
      <div className="w-1/3 max-w-sm border-r border-gray-200 bg-gray-50 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
            <PlayCircle className="text-gray-600" size={20} />
            Мои плейлисты
          </h2>
          <p className="text-sm text-gray-500 mt-1">Создайте или выберите плейлист</p>
        </div>

        {/* Создание нового */}
        <div className="p-4 bg-white border-b border-gray-200">
          <div className="space-y-2">
            <Input
              placeholder="Название плейлиста"
              value={newPlaylistName}
              onChange={(e) => setNewPlaylistName(e.target.value)}
              className="text-sm"
            />
            <Input
              placeholder="Описание (необязательно)"
              value={newPlaylistDesc}
              onChange={(e) => setNewPlaylistDesc(e.target.value)}
              className="text-sm"
            />
            <Button
              onClick={handleCreate}
              size="sm"
              className="w-full text-sm"
              disabled={!newPlaylistName.trim()}>
              <Plus size={14} className="mr-1" /> Создать
            </Button>
          </div>
        </div>

        {/* Список плейлистов */}
        <div className="flex-1 overflow-y-auto p-2">
          {playlists.length === 0 ? (
            <p className="text-gray-400 text-sm text-center py-8">Нет плейлистов</p>
          ) : (
            playlists.map((pl) => (
              <div
                key={pl.id}
                onClick={() => setSelectedPlaylistId(pl.id)}
                className={cn(
                  'flex items-center gap-3 p-3 mb-1 rounded-lg cursor-pointer transition-all hover:bg-gray-200',
                  selectedPlaylistId === pl.id && 'bg-gray-200 shadow-sm',
                )}>
                <div className="shrink-0">
                  <img
                    src="/playlist-img.jpg"
                    alt=""
                    className="w-12 h-12 rounded object-cover border border-gray-300"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-medium text-gray-800 truncate">{pl.name}</h3>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {pl.playlistsItems?.length} видео •{' '}
                    {formatDistanceToNow(new Date(pl.createdAt))}
                  </p>
                </div>
                <Trash
                  size={14}
                  className="text-gray-400 hover:text-red-500 transition"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeletePlaylist(pl.id);
                  }}
                />
              </div>
            ))
          )}
        </div>
      </div>

      {/* Контент — видео в плейлисте */}
      <div className="flex-1 bg-white flex flex-col">
        {selectedPlaylist ? (
          <>
            <div className="p-6 border-b border-gray-200">
              <h1 className="text-2xl font-bold text-gray-900">{selectedPlaylist.name}</h1>
              {selectedPlaylist.descriprion && (
                <p className="text-gray-600 mt-1">{selectedPlaylist.descriprion}</p>
              )}
              <p className="text-sm text-gray-500 mt-1">
                {selectedPlaylist.playlistsItems?.length} видео
              </p>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              {activePlaylistItems.length > 0 ? (
                <div className="space-y-2">
                  {activePlaylistItems.map((item, index) => {
                    const video = item.video;
                    if (!item.id || !video) return null;

                    return (
                      <div
                        key={item.id}
                        className="flex gap-4 p-3 rounded-lg group hover:bg-gray-50 transition cursor-pointer">
                        <div className="shrink-0 w-14 h-10 relative">
                          <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white bg-black bg-opacity-50 rounded">
                            {index + 1}
                          </span>
                          <img
                            src={video.wallpaper}
                            alt={video.title}
                            className="w-full h-full object-cover rounded"
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <Link
                            href={`/videos/${video.id}`}
                            className="text-sm font-medium text-gray-900 line-clamp-2 leading-tight">
                            {video.title}
                          </Link>
                          <p className="text-xs text-gray-600 mt-1">{video.channel?.name}</p>
                        </div>

                        <div className="flex items-center text-xs text-gray-500">
                          {video.views.length.toLocaleString()} просмотров
                        </div>

                        <Trash
                          size={16}
                          className="text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 cursor-pointer transition"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            handleRemoveVideo(item.id);
                          }}
                        />
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-gray-500 text-center py-10">Плейлист пуст</p>
              )}
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-400">
            <p>Выберите плейлист</p>
          </div>
        )}
      </div>
    </div>
  );
};
