'use client';

import { SubscribesList } from '@/shared/components/customs';
import { useUserSubscriptions } from '@/shared/hooks/use-user-subscriptions';
import { Skeleton } from '@/shared/components/ui/skeleton';
import { Input } from '@/shared/components/ui/input';
import { Search } from 'lucide-react';
import { useState, useMemo } from 'react';

export default function SubscribePage() {
  const { data: subscribes = [], isLoading } = useUserSubscriptions();
  const [searchQuery, setSearchQuery] = useState('');

  // Фильтрация подписок по названию канала
  const filteredSubscribes = useMemo(() => {
    if (!searchQuery.trim()) return subscribes;
    const query = searchQuery.toLowerCase().trim();
    return subscribes.filter((sub) => sub.subscribedTo?.name?.toLowerCase().includes(query));
  }, [subscribes, searchQuery]);

  if (isLoading) {
    return <SubscribeListSkeleton />;
  }

  return (
    <div className="p-5 max-w-3xl mx-auto">
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">Мои подписки</h1>

      {/* Поле поиска */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500 pointer-events-none" />
        <Input
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Поиск по названию канала..."
          className="pl-10"
        />
      </div>

      {filteredSubscribes.length > 0 ? (
        <SubscribesList subscribesList={filteredSubscribes} />
      ) : (
        <p className="text-center text-gray-500 mt-8">Нет подписок, соответствующих запросу</p>
      )}
    </div>
  );
}

function SubscribeListSkeleton() {
  return (
    <div className="p-5 max-w-3xl mx-auto">
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">Мои подписки</h1>
      <div className="space-y-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex items-center justify-between p-2 border-b">
            <div className="flex items-center">
              <Skeleton className="w-12 h-12 rounded-full" />
              <Skeleton className="h-4 w-32 ml-4" />
            </div>
            <Skeleton className="w-20 h-9" />
          </div>
        ))}
      </div>
    </div>
  );
}
