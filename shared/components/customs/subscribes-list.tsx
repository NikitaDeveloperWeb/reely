'use client';
import { SubscribeUser } from '@/app/types/subscribe';
import { cn } from '@/shared/lib/utils';
import React from 'react';
import { SubscribesListItem } from './subscribes-list-item';

interface Props {
  classname?: string;
  subscribesList?: SubscribeUser[];
}

export const SubscribesList: React.FC<Props> = ({ classname, subscribesList }) => {
  return (
    <div className={cn('display: flex flex-col w-full', classname)}>
      {subscribesList &&
        subscribesList.map((subscribe) => (
          <SubscribesListItem key={subscribe.id} subscribeInfo={subscribe} />
        ))}
    </div>
  );
};
