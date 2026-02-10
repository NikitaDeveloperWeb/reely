'use client';

import { VideosGroupUserLiked } from '@/shared/components/customs';
import { useLikedVideos } from '@/shared/hooks/use-liked';
import { useSession } from 'next-auth/react';

export default function LikesPage() {
  const { data: session } = useSession();
  const { data: likedVideo = [], isLoading } = useLikedVideos();

  if (!session) {
    return <div>Загрузка...</div>;
  }

  return (
    <div className="p-5 flex flex-col">
      <h1 className="text-2xl mb-5">Понравившиеся видео:</h1>
      <VideosGroupUserLiked likedVideo={likedVideo} isLoading={isLoading} />
    </div>
  );
}
