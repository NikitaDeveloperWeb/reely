'use client';

import { useState } from 'react';
import { Input } from '../ui/input';
import { Search } from 'lucide-react';
import { useSearchSuggestions } from '@/shared/hooks/use-search-suggestions';
import { useRouter } from 'next/navigation';
import { useDebounce } from '@/shared/hooks/use-debounce';

export const SearchBar = () => {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 300);
  const { data: suggestions = [], isLoading } = useSearchSuggestions(debouncedQuery);
  const router = useRouter();

  const handleSelect = (title: string) => {
    setQuery(title);
    router.push(`/search?q=${encodeURIComponent(title)}`);
  };

  const handleSearch = () => {
    if (!query.trim()) return;
    router.push(`/search?q=${encodeURIComponent(query)}`);
  };

  // ✅ Подсказки показываются напрямую
  const showSuggestions = !!debouncedQuery && suggestions.length > 0;

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <div className="flex">
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Поиск видео..."
          className="rounded-r-none"
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
        />
        <button
          onClick={handleSearch}
          className="bg-gray-600 text-white px-4 rounded-r-lg hover:bg-gray-700 transition">
          <Search size={20} />
        </button>
      </div>

      {/* Подсказки */}
      {showSuggestions && (
        <ul className="absolute z-10 w-full bg-white border border-gray-300 rounded-lg mt-1 max-h-60 overflow-y-auto shadow-lg">
          {isLoading ? (
            <li className="px-4 py-2 text-gray-500">Поиск...</li>
          ) : suggestions.length > 0 ? (
            suggestions.map((item) => (
              <li
                key={item.id}
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center gap-3"
                onClick={() => {
                  if (item.type === 'video') {
                    setQuery(item.title);
                    router.push(`/videos/${item.id}`);
                  } else {
                    setQuery(item.name);
                    router.push(`/channel/${item.id}`);
                  }
                }}>
                {item.type === 'video' ? (
                  <span className="text-sm text-gray-700">{item.title}</span>
                ) : (
                  <>
                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-xs font-bold text-blue-600">C</span>
                    </div>
                    <span className="text-sm text-gray-700">
                      {item.name} <span className="text-xs text-gray-400">(канал)</span>
                    </span>
                  </>
                )}
              </li>
            ))
          ) : (
            <li className="px-4 py-2 text-gray-500">Ничего не найдено</li>
          )}
        </ul>
      )}

      {/* ✅ Затемнение: при клике — очищаем поле ввода → подсказки исчезнут */}
      {showSuggestions && (
        <div
          className="fixed inset-0 z-0"
          onClick={() => setQuery('')} // ← Очищаем запрос → showSuggestions станет false
        />
      )}
    </div>
  );
};
