'use client';

import { VideosGroupUserDeferred } from '@/shared/components/customs';
import { useDeferredVideos } from '@/shared/hooks/use-deferrend';

export default function DeferrendPage() {
  const { data: deferrendList = [], isLoading } = useDeferredVideos();

  return (
    <div className="p-5 flex flex-col">
      <h1 className="text-2xl mb-5">Посмотреть позже:</h1>
      <VideosGroupUserDeferred deferrendList={deferrendList} isLoading={isLoading} />
    </div>
  );
}
