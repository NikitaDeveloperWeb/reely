'use client';
import React from 'react';
import { NavigationListASide, PersonalListForAside, SubscribesListAside } from './index';
import {
  BookOpen,
  Heart,
  History,
  HomeIcon,
  ListChevronsDownUp,
  Settings,
  TimerReset,
  TvMinimalPlay,
  Video,
} from 'lucide-react';
import { cn } from '@/shared/lib/utils';
import { useAsideStore } from '@/shared/store/aside';

interface Props {
  classname?: string;
}

export const Aside: React.FC<Props> = ({ classname }) => {
  const visableState = useAsideStore((state) => state.asideVisableState);
  const links = [
    { linkName: 'Главная', path: '', icon: <HomeIcon />, id: '0' },
    { linkName: 'Журнал', path: 'journal', icon: <BookOpen />, id: '1' },
    { linkName: 'Подписки', path: 'subscribe', icon: <TvMinimalPlay />, id: '2' },
  ];
  const you = [
    { linkName: 'История', path: 'history', icon: <History />, id: '4' },
    { linkName: 'Плейлисты', path: 'playlists', icon: <ListChevronsDownUp />, id: ' 5' },
    { linkName: 'Ваши видео', path: `channel/${1}`, icon: <Video />, id: '6' },
    { linkName: 'Понравившиеся', path: 'likes', icon: <Heart />, id: '7' },
    { linkName: 'Отложенные', path: 'deferred', icon: <TimerReset />, id: '8' },
    { linkName: 'Настройки', path: 'settings', icon: <Settings />, id: '3' },
  ];
  const subscribe = [
    { id: '1u', name: 'Niita Rusakov', avatar: 'https://github.com/shadcn.png' },
    { id: '2u', name: 'Development', avatar: 'https://github.com/shadcn.png' },
    { id: '3u', name: 'Gamedev', avatar: 'https://github.com/shadcn.png' },
    { id: '4u', name: 'JavaScript', avatar: 'https://github.com/shadcn.png' },
    { id: '5u', name: 'JavaScript - One', avatar: 'https://github.com/shadcn.png' },
  ];
  return (
    <div
      className={cn(
        'display: flex items-center flex-col w-3xs bg-gray-50 min-h-full pt-2.5 pl-0.5 pr-1 duration-600',
        !visableState && '-translate-x-full duration-600  overflow-hidden w-0',
        classname,
      )}>
      <NavigationListASide links={links} />
      <SubscribesListAside subscribe={subscribe} />
      <PersonalListForAside links={you} />
    </div>
  );
};
