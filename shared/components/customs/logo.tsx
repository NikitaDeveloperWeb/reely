import { cn } from '@/shared/lib/utils';
import { Play } from 'lucide-react';

interface Props {
  classname?: string;
}

export const Logo: React.FC<Props> = ({ classname }) => {
  return (
    <div className={cn('display: flex items-center hover:text-[#3B6CAE]', classname)}>
      <Play />
      <h1 className="ml-1">Reely </h1>
    </div>
  );
};
