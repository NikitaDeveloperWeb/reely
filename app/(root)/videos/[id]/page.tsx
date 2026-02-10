'use client';

import { ListVideo, VideoPlayerComponent } from '@/shared/components/customs';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { notFound } from 'next/navigation';
import { useParams } from 'next/navigation';
import { VideoPlayerType } from '@/app/types/video';
import { SubscribeUser } from '@/app/types/subscribe';
import { useRecordView } from '@/shared/hooks/use-user-views';
import React from 'react';

export default function VideoPage() {
  const params = useParams();
  const videoId = Array.isArray(params.id) ? params.id[0] : (params.id as string);

  // Загрузка текущего видео
  const {
    data: video,
    isLoading,
    error,
  } = useQuery<VideoPlayerType>({
    queryKey: ['video', videoId],
    queryFn: async () => {
      const res = await axios.get<VideoPlayerType>(`/api/video/${videoId}`);
      return res.data;
    },
    enabled: !!videoId,
  });

  // Загрузка подписок
  const { data: subscribes = [] } = useQuery<SubscribeUser[]>({
    queryKey: ['subscriptions'],
    queryFn: async () => {
      const res = await axios.get<SubscribeUser[]>('/api/subscriptions');
      return res.data;
    },
  });

  // Загрузка похожих видео
  const { data: relatedVideos = [] } = useQuery({
    queryKey: ['related-videos', video?.category?.id],
    queryFn: async () => {
      if (!video?.category?.id) return [];
      const res = await axios.get(
        `/api/video/related?categoryId=${video.category.id}&excludeId=${video.id}`,
      );
      return res.data;
    },
    enabled: !!video?.category?.id,
  });
  const { mutate: recordView } = useRecordView();

  // ✅ Записываем просмотр при первом рендере
  React.useEffect(() => {
    if (videoId && video) {
      recordView(videoId);
    }
  }, [videoId, video, recordView]);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-6 flex flex-col lg:flex-row gap-8 max-w-7xl">
        {/* Основное видео — с загрузкой */}
        <div className="flex-1 min-w-0">
          <VideoPlayerComponent videos={[]} isLoading sub={[]} />
        </div>

        {/* Похожие видео — скелетон */}
        <div className="w-full lg:w-80 shrink-0">
          <h2 className="text-center text-lg font-medium text-gray-800 mb-5">Похожие видео</h2>
          <ListVideo videos={[]} isLoading />
        </div>
      </div>
    );
  }

  if (!video || error) {
    notFound();
  }

  return (
    <div className="container ml-5  py-6 flex flex-col lg:flex-row gap-2 max-w-7xl">
      {/* Основное видео */}
      <div className="flex-1 min-w-[85%]">
        <VideoPlayerComponent videos={[video]} sub={subscribes} />
      </div>

      {/* Похожие видео */}
      <div className="min-w-[35%] lg:w-100 shrink-0">
        <h2 className="text-center text-lg font-medium text-gray-800 mb-5">Похожие видео</h2>
        <ListVideo videos={relatedVideos} />
      </div>
    </div>
  );
}
