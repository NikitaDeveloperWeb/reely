'use client';
import { ChannelInfo } from '@/app/types/channel';
import { cn } from '@/shared/lib/utils';
import { useParams } from 'next/navigation';
import React from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import Link from 'next/link';
import { Subscriptions } from '@prisma/client';
import { Button } from '../ui/button';
import { useSession } from 'next-auth/react';
import { Settings } from 'lucide-react';

interface Props {
  classname?: string;
  channelInfo: ChannelInfo[];
  subsribes: Subscriptions[];
}

export const ChannelPreview: React.FC<Props> = ({ classname, channelInfo, subsribes }) => {
  const { data: session } = useSession();
  const params = useParams();
  const thisChannel = channelInfo.filter((channel) => channel.id === params.id);
  const subChannel = subsribes.filter((sub) => sub.subscribedToId === params.id);

  const subIdList = subChannel.map((item) => item.subscriberId);
  return (
    <div className={cn('display: flex items-center border-b-gray-300 border-b', classname)}>
      {session &&
        thisChannel.map((channel) => (
          <div key={channel.id} className="display: flex justify-center items-center p-4">
            <div className="display: flex p-3.5 justify-between items-center">
              <div>
                <Avatar className="w-[100px] h-[100px]">
                  <AvatarImage src={channel?.image?.src} />
                  <AvatarFallback>CN</AvatarFallback>
                </Avatar>
              </div>
              <div className="ml-4">
                <h2 className="text-2xl">{channel.name}</h2>

                <div>
                  автор:
                  <Link href={`/profile/${channel.userId}`} className="hover:text-blue-800 ml-2">
                    @{channel.user?.username}
                  </Link>
                </div>
                <p>
                  {subChannel.length + 1} {'подписчиков'}
                </p>
                <p className="text-gray-600 text-sm">{channel.description}</p>
                <p className="text-gray-600 text-sm">
                  Канал создан: {channel.createdAt.toLocaleDateString()}
                </p>
              </div>
            </div>
            <div>
              {session.user.channel?.id !== params.id ? (
                subIdList.includes(session?.user.id || '') ? (
                  <Button>Отписаться</Button>
                ) : (
                  <Button>Подписаться</Button>
                )
              ) : (
                <>
                  <Link href={`/`} title="Найстройки канала">
                    <Settings className="text-sm text-gray-600 ho ver:text-gray-800 transition-colors cursor-pointer hover:text-blue-800" />
                  </Link>
                </>
              )}
            </div>
          </div>
        ))}
    </div>
  );
};
