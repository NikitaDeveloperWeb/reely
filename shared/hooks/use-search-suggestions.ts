import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { SearchSuggestion } from '@/app/types/search';

export const useSearchSuggestions = (query: string) => {
  return useQuery<SearchSuggestion[]>({
    queryKey: ['search-suggestions', query],
    queryFn: async () => {
      if (!query) return [];
      const res = await axios.get('/api/search/suggestions', {
        params: { q: query, limit: 8 },
      });
      return res.data;
    },
    enabled: !!query,
  });
};
