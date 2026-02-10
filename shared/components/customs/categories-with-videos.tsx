'use client';

import React, { useState } from 'react';
import { Categories } from './categories';
import { InfiniteVideos } from './infinite-videos';
import { useCategories } from '@/shared/hooks/use-categories';

export const CategoriesWithVideos: React.FC = () => {
  const { data: categories = [], isLoading } = useCategories();
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);

  if (isLoading) {
    return <CategoriesSkeleton />;
  }

  return (
    <div>
      <Categories
        categories={categories}
        selected={selectedCategoryId}
        onSelect={setSelectedCategoryId}
      />
      <div className="flex justify-center">
        <InfiniteVideos categoryId={selectedCategoryId} />
      </div>
    </div>
  );
};

// Скелетон для категорий
const CategoriesSkeleton = () => (
  <div className="flex gap-3 px-3 py-4 overflow-x-auto">
    {Array.from({ length: 8 }).map((_, i) => (
      <div key={i} className="h-10 bg-gray-200 rounded-full animate-pulse w-24"></div>
    ))}
  </div>
);
