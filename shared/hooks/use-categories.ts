import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

interface Category {
  id: string;
  name: string;
}

export const useCategories = () => {
  return useQuery<Category[]>({
    queryKey: ['categories'],
    queryFn: async () => {
      const res = await axios.get('/api/categories');
      return res.data;
    },
    staleTime: 1000 * 60 * 5, // 5 мин
    refetchOnWindowFocus: false,
  });
};
