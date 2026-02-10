import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import React from 'react';
import { LinkElement } from './link-element';

interface Props {
  classname?: string;
  links?: {
    id: string;
    linkName: string;
    path: string;
    icon?: React.ReactNode;
  }[];
  activePath: string;
  setActivePath: (id: string) => void;
}

export const PersonalListForAside: React.FC<Props> = ({ links, activePath, setActivePath }) => {
  return (
    <ul className="display:flex flex-col border-gray-400 border-b w-full pl-3 pb-2.5">
      <Link href={`/profile/`} className="display: flex pb-2.5 pt-2.5 hover:text-blue-800">
        Вы <ChevronRight />
      </Link>
      {links &&
        links?.map((link, index) => (
          <LinkElement
            id={link.id}
            name={link.linkName}
            path={link.path}
            key={index}
            icon={link.icon}
          />
        ))}
    </ul>
  );
};
