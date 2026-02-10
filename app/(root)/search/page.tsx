import { Metadata } from 'next';
import { SearchResults } from '@/shared/components/customs/search-results';
import { SearchBar } from '@/shared/components/customs';

export const metadata: Metadata = {
  title: 'Результаты поиска',
};

// ✅ Добавьте async и await
const SearchPage = async ({ searchParams }: { searchParams: Promise<{ q?: string }> }) => {
  const { q } = await searchParams; // ✅ Распаковываем
  const query = q || '';

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">
        Результаты поиска: <span className="text-blue-600">&quot;{query}&quot;</span>
      </h1>
      <SearchBar />
      <SearchResults query={query} />
    </div>
  );
};

export default SearchPage;
