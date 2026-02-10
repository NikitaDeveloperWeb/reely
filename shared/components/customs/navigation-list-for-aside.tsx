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

export const NavigationListASide: React.FC<Props> = ({ links, activePath, setActivePath }) => {
  return (
    <ul className="display:flex flex-col border-gray-400 border-b w-full pl-3 pb-2.5 ">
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
