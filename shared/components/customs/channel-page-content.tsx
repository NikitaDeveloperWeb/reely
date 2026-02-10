/* eslint-disable @next/next/no-img-element */
'use client';

import { useChannel } from '@/shared/hooks/use-channel';
import { useSession } from 'next-auth/react';
import { SubscribeButton } from './subscribe-button';
import { Skeleton } from '../ui/skeleton';
import { ClientChannelVideos } from '.';
import Link from 'next/link';
import { Button } from '../ui/button';

interface Props {
  channelId: string;
}

export function ChannelPageContent({ channelId }: Props) {
  const { data: session } = useSession();
  const { data: channel, isLoading } = useChannel(channelId);

  if (isLoading || !channel) {
    return <ChannelHeaderSkeleton />;
  }

  const isOwner = session?.user.id === channel.author;
  console.log(isOwner);
  return (
    <div>
      {/* Заголовок канала */}
      <div className="flex items-start gap-6 p-6 bg-white border-b">
        <div className="shrink-0">
          <img
            src={channel.avatar || '/default-avatar.png'}
            alt={channel.name}
            className="w-24 h-24 rounded-full object-cover border-2 border-gray-200"
          />
        </div>

        <div className="flex-1 min-w-0">
          <h1 className="text-3xl font-bold text-gray-900">{channel.name}</h1>
          <p className="text-sm text-gray-600 mt-1">
            {channel.subscribersCount.toLocaleString()} подписчиков • {channel.videoCount} видео
          </p>
          {channel.description && (
            <p className="text-sm text-gray-700 mt-2">{channel.description}</p>
          )}
        </div>

        {/* Кнопка: подписаться или редактировать */}
        <div>
          {isOwner ? (
            <Link href={`/channel/${channelId}/edit`}>
              <Button variant="outline" size="lg">
                Редактировать канал
              </Button>
            </Link>
          ) : (
            <SubscribeButton channelId={channelId} isSubscribed={channel.isSubscribed} />
          )}
        </div>
      </div>

      {/* Список видео */}
      <ClientChannelVideos channelId={channelId} />
    </div>
  );
}

// Скелетон
const ChannelHeaderSkeleton = () => (
  <div className="flex items-start gap-6 p-6">
    <Skeleton className="w-24 h-24 rounded-full" />
    <div className="flex-1 space-y-3">
      <Skeleton className="h-8 w-64" />
      <Skeleton className="h-4 w-48" />
      <Skeleton className="h-4 w-80" />
    </div>
    <Skeleton className="w-32 h-10" />
  </div>
);
