/* eslint-disable @next/next/no-img-element */
'use client';
import React from 'react';

import { cn } from '@/shared/lib/utils';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import { EllipsisVertical } from 'lucide-react';

interface Props {
  classname?: string;
  id: string;
  title: string;
  wallpaper: string;
  date: string;
  category?: string;
  views: number;
  author: {
    id: string;
    name: string;
    avatar: string;
  };
}

export const VideoCart: React.FC<Props> = ({
  classname,
  id,
  title,
  wallpaper,
  date,
  author,
  views,
}) => {
  return (
    <div className="w-[500px] rounded hover:bg-[#ebebeb96] p-2.5">
      <Link href={`/video/${id}`} className={cn('', classname)}>
        <div className="">
          <img src={wallpaper} alt={title} className="w-[500px] rounded" />
          <div className="display: flex p-1 justify-center items-center">
            <Link href={`/channel/${author.id}`}>
              <Avatar className="w-[50px] h-[50px]">
                <AvatarImage src={author.avatar} />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
            </Link>
            <div className="ml-2.5 w-full text-gray-600">
              <h2 className="text-xl text-gray-700 hover:text-gray-950">{title}</h2>
              <Link href={`/channel/${author.id}`} className="hover:text-[#3B6CAE]">
                {author.name}
              </Link>
              <div className="display: flex justify-between ">
                <p>{views} просмотров</p>
                <p>{date}</p>
              </div>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger className="border-0">
                <EllipsisVertical />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="outline: none">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Profile</DropdownMenuItem>
                <DropdownMenuItem>Billing</DropdownMenuItem>
                <DropdownMenuItem>Team</DropdownMenuItem>
                <DropdownMenuItem>Subscription</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </Link>
    </div>
  );
};
