'use client';
import React from 'react';
import { cn } from '@/shared/lib/utils';
import Link from 'next/link';
import { useCateroryStore } from '@/shared/store/categories';

interface Props {
  classname?: string;
}

export const Categories: React.FC<Props> = ({ classname }) => {
  const categories = [
    {
      id: '0',
      name: 'Все',
    },
    {
      id: '1',
      name: 'Видеоигры',
    },
    {
      id: '2',
      name: 'Разработка',
    },
    {
      id: '3',
      name: 'Спорт',
    },
    {
      id: '4',
      name: 'Недавно опубликованные',
    },
    {
      id: '5',
      name: 'Путешествия',
    },
  ];
  const activeCategory = useCateroryStore((state) => state.activeCategory);
  const handleClickCategory = (id: string) => {
    if (activeCategory === id) {
      useCateroryStore.setState({ activeCategory: '' });
    } else {
      useCateroryStore.setState({ activeCategory: id });
    }
  };
  return (
    <div className={cn('display: flex items-center pt-3.5', classname)}>
      <ul className="display: flex ">
        {categories.map((category, index) => (
          <li
            key={index}
            className={cn(
              'ml-2.5  bg-gray-200 p-1.5 rounded pl-2.5 pr-2.5',
              activeCategory === category.id && 'bg-gray-700 text-white',
            )}>
            <Link
              href={`/categories/${category.id}`}
              onClick={() => {
                handleClickCategory(category.id);
              }}>
              {category.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};
