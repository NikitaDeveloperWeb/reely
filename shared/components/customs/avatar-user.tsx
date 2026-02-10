import React from 'react';
import { cn } from '@/shared/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';

interface Props {
  classname?: string;
  src: string;
  firstname: string;
  lastname: string;
  size: 'sm' | 'md' | 'lg' | 'hg';
}

export const AvatarUser: React.FC<Props> = ({ classname, src, firstname, lastname, size }) => {
  return (
    <div className={cn('display: flex items-center', classname)}>
      <Avatar
        className={cn('', {
          'w-10 h-10': size === 'sm',
          'w-[50px] h-[50px]': size === 'md',
          'w-[100px] h-[100px]': size === 'lg',
          'w-[300px] h-[300px]': size === 'hg',
        })}>
        <AvatarImage src={src} />
        <AvatarFallback>{firstname.substring(0, 1) + lastname.substring(0, 1)} </AvatarFallback>
      </Avatar>
    </div>
  );
};
