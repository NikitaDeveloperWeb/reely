import React from 'react';
import { cn } from '@/shared/lib/utils';
import { VideoCart } from './video-cart';

interface Props {
  classname?: string;
}

export const VideosGroup: React.FC<Props> = ({ classname }) => {
  const videos = [
    {
      id: '11',
      title: 'First videos for Reely platform',
      wallpaper: 'https://i.ytimg.com/vi/z0Fgo0ccvNQ/maxresdefault.jpg',
      date: '11.02.2025 16:56',
      category: '',
      views: 1021,
      author: {
        id: '121',
        name: 'Nikita Rusakov',
        avatar: 'https://github.com/shadcn.png',
      },
    },
    {
      id: '11d',
      title: 'Vibe Coding 101 - Полный курс (От А до Я)',
      wallpaper: 'https://i.ytimg.com/vi/z0Fgo0ccvNQ/maxresdefault.jpg',
      date: '11.02.2025 16:56',
      category: '',
      views: 1021,
      author: {
        id: '121',
        name: 'Nikita Rusakov',
        avatar: 'https://github.com/shadcn.png',
      },
    },
    {
      id: '1s1',
      title: 'First videos',
      wallpaper: 'https://i.ytimg.com/vi/z0Fgo0ccvNQ/maxresdefault.jpg',
      date: '11.02.2025 16:56',
      category: '',
      views: 1021,
      author: {
        id: '121',
        name: 'Nikita Rusakov',
        avatar: 'https://github.com/shadcn.png',
      },
    },
    {
      id: '1ad1',
      title: 'First videos',
      wallpaper: 'https://i.ytimg.com/vi/z0Fgo0ccvNQ/maxresdefault.jpg',
      date: '11.02.2025 16:56',
      category: '',
      views: 1021,
      author: {
        id: '121',
        name: 'Nikita Rusakov',
        avatar: 'https://github.com/shadcn.png',
      },
    },
    {
      id: 'a11',
      title: 'First videos',
      wallpaper: 'https://i.ytimg.com/vi/z0Fgo0ccvNQ/maxresdefault.jpg',
      date: '11.02.2025 16:56',
      category: '',
      views: 1021,
      author: {
        id: '121',
        name: 'Nikita Rusakov',
        avatar: 'https://github.com/shadcn.png',
      },
    },
    {
      id: '1a1',
      title: 'First videos',
      wallpaper: 'https://i.ytimg.com/vi/z0Fgo0ccvNQ/maxresdefault.jpg',
      date: '11.02.2025 16:56',
      category: '',
      views: 1021,
      author: {
        id: '121',
        name: 'Nikita Rusakov',
        avatar: 'https://github.com/shadcn.png',
      },
    },
    {
      id: 'd11',
      title: 'First videos',
      wallpaper: 'https://i.ytimg.com/vi/z0Fgo0ccvNQ/maxresdefault.jpg',
      date: '11.02.2025 16:56',
      category: '',
      views: 1021,
      author: {
        id: '121',
        name: 'Nikita Rusakov',
        avatar: 'https://github.com/shadcn.png',
      },
    },
  ];
  // grid grid-cols-2 md:grid-cols-3 justify-items-start content-start
  return (
    <div
      className={cn(
        'display: flex items-start gap-5 w-full min-h-screen pt-5 pl-2.5 flex-wrap',
        classname,
      )}>
      {videos.map((video) => (
        <VideoCart
          id={video.id}
          title={video.title}
          wallpaper={video.wallpaper}
          date={video.date}
          author={video.author}
          key={video.id}
          views={video.views}
        />
      ))}
    </div>
  );
};
