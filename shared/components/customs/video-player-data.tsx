// shared/components/customs/video-player-data.tsx
'use client';
import React from 'react';
import { Button } from '../ui/button';
import { Eye, Heart } from 'lucide-react';
import ReactPlayer from 'react-player';
import Link from 'next/link';
import { AvatarUser, Comments, DropDownForVideo, SubscribeButton } from '.';
import { cn } from '@/shared/lib/utils';
import { useSession } from 'next-auth/react';
import { CommentType } from '@/app/types/comments';
import { useLike } from '@/shared/hooks/use-liked';
import { useIsLiked } from '@/shared/hooks/use-is-liked';
import { useLikeCount } from '@/shared/hooks/use-like-count';
import { useChannel } from '@/shared/hooks/use-channel';

interface Props {
  classname?: string;
  data: {
    videoId: string;
    wallper: string;
    title: string;
    channelId: string;
    subList: string[];
    avatar: string;
    channelName: string;
    description: string;
    likes: { id: string }[];
    views: number;
  };
  comments: CommentType[];
}

export const VideoPlayerData: React.FC<Props> = ({ classname, data, comments }) => {
  const { data: session } = useSession();
  const { data: isLiked, isLoading: isLikedLoading } = useIsLiked(data.videoId);
  const { mutate: toggleLike, isPending } = useLike(data.videoId);
  const { data: likeCount = data.likes.length } = useLikeCount(data.videoId);
  // Канал
  const { data: channel, isLoading: channelLoading } = useChannel(data.channelId);

  // Проверка: подписан ли пользователь
  const isSubscribed = channel?.isSubscribed || false;

  const handleLike = () => {
    if (!session) return;
    toggleLike(isLiked ? 'unlike' : 'like');
  };
  if (channelLoading) {
    return (
      <div className={cn('w-full', classname)}>
        <div className="h-[450px] bg-gray-200 rounded animate-pulse"></div>
        <div className="mt-4 space-y-3">
          <div className="h-6 bg-gray-200 rounded w-3/4"></div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
              <div className="h-4 bg-gray-200 rounded w-24"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className={cn('w-full h-[720px]', classname)}>
      {/* Видео */}
      <ReactPlayer
        src="/videos/video.mp4"
        width="100%"
        height="720px"
        controls
        light={data.wallper}
        playIcon={
          <div className="w-20 h-20 bg-gray-600 bg-opacity-50 rounded-full flex items-center justify-center mx-auto">
            <span className="text-white text-4xl">▶</span>
          </div>
        }
        config={{}}
        className="h-[450px] rounded"
      />
      {/* Информация о видео */}
      <div className="mt-6">
        <h1 className="text-2xl font-bold text-gray-900">{data.title}</h1>

        <div className="flex items-center justify-between mt-4">
          {/* Канал */}
          <div className="flex items-center">
            <Link href={`/channel/${data.channelId}`} className="flex items-center gap-3">
              <AvatarUser
                src={data.avatar || channel?.avatar || '/avatar-placeholder.jpg'}
                firstname={data.channelName}
                lastname=""
                size="lg"
              />
              <div>
                <h2 className="text-xl font-semibold text-gray-900">{data.channelName}</h2>
                <p className="text-sm text-gray-600">
                  {channel?.subscribersCount?.toLocaleString()} подписчиков
                </p>
              </div>
            </Link>
          </div>

          {/* Действия */}
          <div className="flex items-center gap-2 justify-center">
            {/* Подписаться */}
            {session?.user.id && session.user.id !== data.channelId && (
              <div className="">
                <SubscribeButton channelId={data.channelId} isSubscribed={isSubscribed} />
              </div>
            )}
            {/* Лайк */}
            <Button
              variant={isLiked ? 'default' : 'outline'}
              size="sm"
              className="flex items-center gap-1 px-3"
              onClick={handleLike}
              disabled={isPending || isLikedLoading}>
              <Heart size={16} fill={isLiked ? 'currentColor' : 'none'} />
              <span>{likeCount}</span>
            </Button>
            {/* Меню */}
            <DropDownForVideo videoId={data.videoId} />
          </div>
        </div>

        {/* Описание */}
        <div className="bg-gray-50 rounded-lg p-4 mt-6 border">
          <p className="text-gray-700 flex items-center gap-4 text-sm">
            <span className="flex items-center">
              <Eye size={14} className="mr-1" />
              {data.views.toLocaleString()} просмотров
            </span>
          </p>
          <p className="mt-3 text-gray-800 whitespace-pre-line text-sm leading-relaxed">
            {data.description}
          </p>
        </div>
      </div>

      {/* Комментарии */}
      <div className="mt-8">
        <Comments videoId={data.videoId} />
      </div>
    </div>
  );
};
