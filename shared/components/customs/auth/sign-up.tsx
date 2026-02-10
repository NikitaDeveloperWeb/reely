'use client';
import { cn } from '@/shared/lib/utils';
import React from 'react';
import { Dialog, DialogContent, DialogTitle } from '../../ui/dialog';
import { useRouter } from 'next/navigation';
import { SignUpForm } from './sign-up-form';

interface Props {
  classname?: string;
}

export const SignUp: React.FC<Props> = ({ classname }) => {
  const router = useRouter();

  return (
    <div className={cn('display: flex items-center pt-40px pb-40px', classname)}>
      <Dialog open={true} onOpenChange={() => router.back()}>
        <DialogTitle></DialogTitle>
        <DialogContent
          title={'Регистрация'}
          className={cn(
            'p-4 w-[1060px] min-w-[1060px] min-h-[550px] bg-white overflow-hidden ',
            classname,
          )}>
          <SignUpForm />
        </DialogContent>
      </Dialog>
    </div>
  );
};
