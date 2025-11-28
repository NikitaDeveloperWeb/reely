import React from 'react';
import { Button } from '../ui/button';
import { User } from 'lucide-react';
import { cn } from '@/shared/lib/utils';

interface Props {
  classname?: string;
}

export const AuthButtons: React.FC<Props> = ({ classname }) => {
  return (
    <div className={cn('display: flex items-center', classname)}>
      <Button>
        <User /> | Войти
      </Button>
    </div>
  );
};
