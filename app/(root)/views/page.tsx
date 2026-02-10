'use client';

import { useClearViews, useUserViews } from '@/shared/hooks/use-user-views';
import { VideoCart } from '@/shared/components/customs';
import { Skeleton } from '@/shared/components/ui/skeleton';
import { useSession } from 'next-auth/react';
import { Button } from '@/shared/components/ui/button';
import { Trash2 } from 'lucide-react';
import { useState } from 'react';

export default function HistoryPage() {
  const { data: session } = useSession();
  const { data: views = [], isLoading } = useUserViews();
  const { mutate: clearViews, isPending } = useClearViews();
  const [confirmOpen, setConfirmOpen] = useState(false);

  if (!session) {
    return <div>Загрузка...</div>;
  }

  const handleClear = () => {
    clearViews();
    setConfirmOpen(false);
  };

  return (
    <div className="p-5">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl">История просмотров:</h1>

        {views.length > 0 && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => setConfirmOpen(true)}
            disabled={isPending}
            className="flex items-center gap-1.5 text-sm">
            <Trash2 size={16} />
            <span>{isPending ? 'Очистка...' : 'Очистить историю'}</span>
          </Button>
        )}
      </div>

      {/* Подтверждение */}
      {confirmOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-sm w-full">
            <h3 className="text-lg font-semibold mb-2">Очистить историю?</h3>
            <p className="text-gray-600 mb-6 text-sm">
              Все записанные просмотры будут удалены. Это действие нельзя отменить.
            </p>
            <div className="flex justify-end gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setConfirmOpen(false)}
                disabled={isPending}>
                Отмена
              </Button>
              <Button variant="destructive" size="sm" onClick={handleClear} disabled={isPending}>
                {isPending ? 'Удаление...' : 'Удалить'}
              </Button>
            </div>
          </div>
        </div>
      )}

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 px-2.5 pt-5">
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} className="w-full h-64 rounded-lg bg-gray-200" />
          ))}
        </div>
      ) : views.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 px-2.5">
          {views.map((view) => (
            <VideoCart
              key={view.videoId}
              id={view.videoId}
              title={view.title || 'Без названия'}
              wallpaper={view.wallpaper}
              date={view.date || view.watchedAt}
              views={view.views}
              channel={view.channel}
              classname="w-full"
            />
          ))}
        </div>
      ) : (
        <p className="text-gray-500">Вы ещё не смотрели видео</p>
      )}
    </div>
  );
}
