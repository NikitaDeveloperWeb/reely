'use client';

import { Skeleton } from '../ui/skeleton';

export const VideoCartSkeleton = () => {
  return (
    <div className="w-full space-y-3">
      {/* Обложка */}
      <Skeleton className="w-full aspect-video rounded-lg bg-gray-300" />

      {/* Информация о канале */}
      <div className="flex gap-3">
        {/* Аватар */}
        <Skeleton className="h-10 w-10 rounded-full bg-gray-300" />
        {/* Название и мета */}
        <div className="flex-1 space-y-2">
          <Skeleton className="h-4 w-3/4 bg-gray-300" />
          <Skeleton className="h-3 w-1/2 bg-gray-300" />
          <Skeleton className="h-3 w-1/4 bg-gray-300" />
        </div>
      </div>
    </div>
  );
};
