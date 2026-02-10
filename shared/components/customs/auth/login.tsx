'use client';

import { cn } from '@/shared/lib/utils';
import { useRouter } from 'next/navigation';
import { Dialog, DialogContent } from '../../ui/dialog';
import { LoginForm } from './login-form';
import { DialogTitle } from '@radix-ui/react-dialog';

interface Props {
  classname?: string;
}

export const Login: React.FC<Props> = ({ classname }) => {
  const router = useRouter();

  const handleClose = () => {
    router.back();
  };

  return (
    <div className={cn('flex items-center', classname)}>
      <Dialog open={true} onOpenChange={handleClose}>
        <DialogTitle></DialogTitle>
        <DialogContent
          title="Авторизация"
          className={cn(
            'p-0 w-[1060px] min-w-[1060px] min-h-[550px] bg-white overflow-hidden flex border-0',
            classname,
          )}>
          <LoginForm onClose={handleClose} />
        </DialogContent>
      </Dialog>
    </div>
  );
};
