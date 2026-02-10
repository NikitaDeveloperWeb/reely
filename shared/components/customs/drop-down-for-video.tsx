'use client';
import React from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import { EllipsisVertical, PlusCircle, Edit } from 'lucide-react'; // ✅ Добавлен Edit
import { cn } from '@/shared/lib/utils';
import { useIsDeferred, useToggleDeferred } from '@/shared/hooks/use-deferrend';
import { useState } from 'react';
import { PlaylistModal } from '.';
import { useSession } from 'next-auth/react'; // ✅ Получаем сессию
import { VideoEditModal } from './video-edit-modal'; // ✅ Новое модальное окно

interface Props {
  classname?: string;
  videoId: string;
  channelId?: string; // ✅ Передаём channelId видео
}

export const DropDownForVideo: React.FC<Props> = ({ classname, videoId, channelId }) => {
  const isDeferred = useIsDeferred(videoId);
  const { mutate: toggle, isPending: isTogglePending } = useToggleDeferred(videoId);
  const [playlistModalOpen, setPlaylistModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);

  const { data: session } = useSession();
  const isOwner = session?.user.id && channelId ? session.user.channel?.id === channelId : false;

  const handleToggleDeferred = () => {
    toggle(isDeferred ? false : true);
  };

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger className={cn('border-0 outline-none', classname)}>
          <EllipsisVertical className="text-gray-500 hover:text-gray-900" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48 p-1">
          <DropdownMenuLabel>Действия</DropdownMenuLabel>
          <DropdownMenuSeparator />

          <DropdownMenuItem
            onClick={handleToggleDeferred}
            className="cursor-pointer"
            disabled={isTogglePending}>
            {isTogglePending
              ? 'Загрузка...'
              : isDeferred
                ? 'Удалить из отложенных'
                : 'Добавить в отложенные'}
          </DropdownMenuItem>

          <DropdownMenuItem
            onClick={() => setPlaylistModalOpen(true)}
            className="cursor-pointer flex items-center gap-2">
            <PlusCircle size={14} />
            Добавить в плейлист
          </DropdownMenuItem>

          {/* Пункт "Редактировать" — только для владельца */}
          {isOwner && (
            <>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() => setEditModalOpen(true)}
                className="cursor-pointer flex items-center gap-2">
                <Edit size={14} />
                Редактировать видео
              </DropdownMenuItem>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Модальные окна */}
      <PlaylistModal
        videoId={videoId}
        open={playlistModalOpen}
        onOpenChange={setPlaylistModalOpen}
      />
      <VideoEditModal videoId={videoId} open={editModalOpen} onOpenChange={setEditModalOpen} />
    </>
  );
};
