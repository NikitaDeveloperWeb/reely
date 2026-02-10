'use client';

import { Button } from '../ui/button';
import { useSubscribe } from '@/shared/hooks/use-subscribe';
import { useState } from 'react';

interface Props {
  channelId: string;
  isSubscribed: boolean;
  variant?: 'default' | 'outline';
  size?: 'sm' | 'lg';
  // Новый пропс: кастомный текст
  unsubText?: string;
  subText?: string;
}

export const SubscribeButton: React.FC<Props> = ({
  channelId,
  isSubscribed: initialSubscribed,
  variant = 'default',
  size = 'lg',
  unsubText = 'Отписаться',
  subText = '+ Подписаться',
}) => {
  const [isSubscribed, setIsSubscribed] = useState(initialSubscribed);
  const { mutate: toggleSubscribe, isPending } = useSubscribe(channelId);

  const handleClick = () => {
    setIsSubscribed(!isSubscribed);
    toggleSubscribe(!isSubscribed);
  };

  return (
    <Button
      onClick={handleClick}
      disabled={isPending}
      variant={isSubscribed ? 'outline' : variant}
      size={size}
      className={isSubscribed ? 'text-gray-700' : ''}>
      {isPending ? 'Загрузка...' : isSubscribed ? unsubText : subText}
    </Button>
  );
};
