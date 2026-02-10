'use client';

import { SubscribeUser } from '@/app/types/subscribe';
import { cn } from '@/shared/lib/utils';
import Link from 'next/link';
import React from 'react';
import { AvatarUser, SubscribeButton } from '.';
import { useSubscribe } from '@/shared/hooks/use-subscribe';
import { useSession } from 'next-auth/react';

interface Props {
  classname?: string;
  subscribeInfo: SubscribeUser;
}

export const SubscribesListItem: React.FC<Props> = ({ classname, subscribeInfo }) => {
  const { data: session } = useSession();
  const { mutate: toggleSubscribe } = useSubscribe(subscribeInfo.subscribedToId);

  // Логи — только при изменении
  React.useEffect(() => {
    console.log('subscribedToId:', subscribeInfo.subscribedToId);
    console.log('subscriberId (session):', session?.user.id);
  }, [subscribeInfo.subscribedToId, session?.user.id]);

  const isOwnChannel = session?.user.id === subscribeInfo.subscribedToId;

  return (
    <div className="flex justify-center items-center border-b border-b-gray-300 hover:bg-gray-50">
      <Link
        href={`/channel/${subscribeInfo.subscribedToId}`}
        className={cn('flex items-center mt-4 p-2 w-full justify-between', classname)}>
        <div className="flex items-center hover:text-blue-800">
          <AvatarUser
            src={subscribeInfo.subscribedTo?.image?.src || ''}
            firstname={subscribeInfo.subscribedTo?.name || ''}
            lastname=""
            size="lg"
          />
          <div className="ml-5">
            <h2 className="text-lg font-medium text-gray-900">
              {subscribeInfo.subscribedTo?.name}
            </h2>
          </div>
        </div>
      </Link>

      {/* Показать кнопку, только если это не мой канал */}
      {session?.user.id && !isOwnChannel && (
        <div className="pr-4">
          <SubscribeButton
            key={subscribeInfo.subscribedToId} // ✅ Принудительный ререндер
            channelId={subscribeInfo.subscribedToId}
            isSubscribed={true}
            unsubText="Отписаться"
            size="sm"
          />
        </div>
      )}
    </div>
  );
};
