import React from 'react';
import { Button } from '../ui/button';
import { User } from 'lucide-react';
import { cn } from '@/shared/lib/utils';
import Link from 'next/link';

interface Props {
  classname?: string;
}

export const AuthButtons: React.FC<Props> = ({ classname }) => {
  return (
    <div className={cn('display: flex items-center', classname)}>
      <Link href="/login">
        <Button>
          <User /> | Войти
        </Button>
      </Link>
    </div>
  );
};
