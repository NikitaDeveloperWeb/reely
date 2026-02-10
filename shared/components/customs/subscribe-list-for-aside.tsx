'use client';

import React from 'react';
import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { LinkElement } from './link-element';
import { useUserSubscriptions } from '@/shared/hooks/use-user-subscriptions';

export const SubscribesListAside: React.FC = () => {
  const { data: subscriptions = [], isLoading } = useUserSubscriptions();
  const [showAll, setShowAll] = React.useState(false);

  const list = showAll ? subscriptions : subscriptions.slice(0, 5);

  if (isLoading && subscriptions.length === 0) {
    return (
      <ul className="flex flex-col border-b border-gray-400 w-full pl-3 pt-2.5 pb-2.5">
        <li className="pb-2.5 text-sm text-gray-500">Загрузка...</li>
      </ul>
    );
  }

  if (subscriptions.length === 0) {
    return (
      <ul className="flex flex-col border-b border-gray-400 w-full pl-3 pt-2.5 pb-2.5">
        <li className="pb-2.5 text-sm text-gray-500">Нет подписок</li>
      </ul>
    );
  }

  return (
    <ul className="flex flex-col border-b border-gray-400 w-full pl-3 pt-2.5 pb-2.5">
      <li>
        <Link href="/subscribe" className="flex items-center pb-2.5 text-sm hover:text-blue-800">
          Подписки <ChevronRight size={16} className="ml-1" />
        </Link>
      </li>

      {list.map((sub) => (
        <LinkElement
          key={sub.id}
          id={sub.id}
          name={sub.subscribedTo?.name || 'Канал'}
          path={`channel/${sub.subscribedToId}`}
          avatar={sub.subscribedTo?.image?.src || ''}
        />
      ))}

      {subscriptions.length > 5 && (
        <li>
          <button
            className="p-1.5 text-sm cursor-pointer hover:text-blue-800"
            onClick={() => setShowAll(!showAll)}>
            {showAll ? 'Скрыть' : 'Показать все'}
          </button>
        </li>
      )}
    </ul>
  );
};
