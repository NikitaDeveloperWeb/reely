import { Input } from '../ui/input';
import { cn } from '@/shared/lib/utils';

interface Props {
  classname?: string;
}

export const SearchInput: React.FC<Props> = ({ classname }) => {
  return (
    <div className={cn('w-full pl-5 pr-5 items-center display: flex justify-center', classname)}>
      <Input className="w-[500px]  " placeholder="Введите запрос..." />
    </div>
  );
};
