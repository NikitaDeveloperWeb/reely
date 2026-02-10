// shared/components/customs/aside.tsx
'use client';

import React from 'react';
import {
  AuthNotification,
  NavigationListASide,
  PersonalListForAside,
  SubscribesListAside,
} from './index';
import {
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
import { SubscribeUser } from '@/app/types/subscribe';
import { useSession } from 'next-auth/react';
import { usePathname } from 'next/navigation';

interface Props {
  classname?: string;
  subscribe?: SubscribeUser[];
}

// Маппинг пути → id
const PATH_TO_ID: Record<string, string> = {
  '': '0',
  journal: '1',
  subscribe: '2',
  settings: '3',
  history: '4',
  playlists: '5',
  likes: '7',
  deferred: '8',
};

// Динамический путь: channel/[id]
function isChannelPath(pathname: string, userId: string | null | undefined) {
  if (!userId) return false;
  return pathname.startsWith(`/channel/${userId}`);
}

export const Aside: React.FC<Props> = ({ classname }) => {
  const { data: session } = useSession({ required: false });
  const pathname = usePathname();

  const { asideVisableState, activePath, setActivePath } = useAsideStore();

  // Обновляем activePath при изменении URL
  React.useEffect(() => {
    const path = pathname.split('/').pop() || '';

    // Обработка "Ваши видео" — динамический путь
    if (session?.user && isChannelPath(pathname, session.user.id)) {
      if (activePath !== '6') {
        setActivePath('6');
      }
    } else {
      const id = PATH_TO_ID[path] || '0';
      if (activePath !== id) {
        setActivePath(id);
      }
    }
  }, [pathname, session?.user?.id, activePath, setActivePath]);

  const links = [
    { linkName: 'Главная', path: '', icon: <HomeIcon />, id: '0' },
    // { linkName: 'Журнал', path: 'journal', icon: <BookOpen />, id: '1' },
    { linkName: 'Подписки', path: 'subscribe', icon: <TvMinimalPlay />, id: '2' },
  ];

  const you = [
    { linkName: 'История', path: 'views', icon: <History />, id: '4' },
    { linkName: 'Плейлисты', path: 'playlists', icon: <ListChevronsDownUp />, id: '5' },
    {
      linkName: 'Ваши видео',
      path: `channel/${session?.user?.channel?.id}`,
      icon: <Video />,
      id: '6',
    },
    { linkName: 'Понравившиеся', path: 'likes', icon: <Heart />, id: '7' },
    { linkName: 'Отложенные', path: 'deferred', icon: <TimerReset />, id: '8' },
    { linkName: 'Настройки', path: 'settings', icon: <Settings />, id: '3' },
  ];

  return (
    <div
      className={cn(
        'flex flex-col w-3xs bg-gray-50 min-h-full pt-2.5 pl-0.5 pr-1 duration-600',
        !asideVisableState && '-translate-x-full duration-600 overflow-hidden w-0',
        classname,
      )}>
      <NavigationListASide links={links} activePath={activePath} setActivePath={setActivePath} />

      {session && <SubscribesListAside />}

      {session && (
        <PersonalListForAside links={you} activePath={activePath} setActivePath={setActivePath} />
      )}

      {!session && <AuthNotification />}
    </div>
  );
};
