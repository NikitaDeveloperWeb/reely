/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import React from 'react';
import { Button } from '../ui/button';
import { Bell } from 'lucide-react';
import { useNotifications, useMarkAsRead } from '@/shared/hooks/use-notifications';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { formatDistanceToNow } from '@/shared/lib/time-format';
import { ScrollArea } from '../ui/scroll-area';

export function NotificationPopover() {
  const { data: notifications = [], isLoading } = useNotifications();
  const { mutate: markAsRead } = useMarkAsRead();

  const unreadCount = notifications.filter((n: { read: any }) => !n.read).length;

  const handleMarkAllAsRead = () => {
    const unreadIds = notifications
      .filter((n: { read: any }) => !n.read)
      .map((n: { id: any }) => n.id);
    if (unreadIds.length > 0) {
      markAsRead(unreadIds);
    }
  };

  if (isLoading) return <Bell className="text-2xl text-gray-600" />;

  return (
    <Popover>
      <PopoverTrigger asChild className="text-2xl">
        <Button variant="ghost" size="icon" className="relative text-2xl w-full">
          <Bell className=" text-gray-600  transition-colors cursor-pointer hover:text-blue-800 text-2xl" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
              {unreadCount}
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-0" align="end">
        <div className="p-4 border-b flex justify-between items-center">
          <h3 className="font-semibold">Уведомления</h3>
          {unreadCount > 0 && (
            <Button variant="ghost" size="sm" onClick={handleMarkAllAsRead}>
              Отметить все
            </Button>
          )}
        </div>

        <ScrollArea className="max-h-96">
          {notifications.length === 0 ? (
            <p className="p-4 text-sm text-gray-500">Нет уведомлений</p>
          ) : (
            <ul>
              {notifications.map((n: any) => (
                <li
                  key={n.id}
                  className={`p-3 border-b text-sm ${
                    n.read ? 'bg-white' : 'bg-blue-50 font-medium'
                  }`}>
                  <p>{n.title}</p>
                  <p className="text-gray-600">{n.message}</p>
                  <p className="text-xs text-gray-400 mt-1">
                    {formatDistanceToNow(new Date(n.createdAt))}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </ScrollArea>
      </PopoverContent>
    </Popover>
  );
}
