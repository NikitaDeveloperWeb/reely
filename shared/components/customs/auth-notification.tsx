import React from 'react';
import { cn } from '@/shared/lib/utils';
import { AuthButtons } from './auth-buttons';

interface Props {
  classname?: string;
}

export const AuthNotification: React.FC<Props> = ({ classname }) => {
  return (
    <div className={cn('display: flex items-center flex-col pt-10 justify-center', classname)}>
      <p className="text-gray-700 text-center">
        Авторизуйтесь чтобы пользоваться всеми возможностями
      </p>
      <AuthButtons classname="mt-6" />
    </div>
  );
};
