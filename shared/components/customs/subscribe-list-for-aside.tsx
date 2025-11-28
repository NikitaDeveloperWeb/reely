import React from 'react';
import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { LinkElement } from './link-element';

interface Props {
  classname?: string;
  subscribe?: {
    id: string;
    name: string;
    avatar: string;
  }[];
}

export const SubscribesListAside: React.FC<Props> = ({ subscribe }) => {
  return (
    <ul className="display:flex flex-col border-gray-400 border-b w-full pl-3 pt-2.5 pb-2.5 ">
      <Link href={`/subscribe`} className="display: flex pb-2.5 hover:text-blue-800">
        Подписки <ChevronRight />
      </Link>
      {subscribe &&
        subscribe?.map((sub) => (
          <LinkElement
            id={sub.id}
            name={sub.name}
            path={`channel/${sub.id}`}
            avatar={sub.avatar}
            key={sub.id}
          />
        ))}
    </ul>
  );
};
