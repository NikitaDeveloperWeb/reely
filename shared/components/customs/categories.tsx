'use client';

import React from 'react';
import { Button } from '../ui/button';

interface Props {
  categories: { id: string; name: string }[];
  selected?: string | null;
  onSelect: (id: string | null) => void;
}

export const Categories: React.FC<Props> = ({ categories, selected, onSelect }) => {
  return (
    <div className="flex gap-3 px-3 py-4 overflow-x-auto">
      <Button
        variant={selected === null ? 'default' : 'outline'}
        size="sm"
        onClick={() => onSelect(null)}>
        Все
      </Button>
      {categories.map((cat) => (
        <Button
          key={cat.id}
          variant={selected === cat.id ? 'default' : 'outline'}
          size="sm"
          onClick={() => onSelect(cat.id)}>
          {cat.name}
        </Button>
      ))}
    </div>
  );
};
