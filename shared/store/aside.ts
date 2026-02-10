import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface State {
  activePath: string;
  asideVisableState: boolean;
  setActivePath: (id: string) => void;
  setVisableState: (visible: boolean) => void;
}

// Ключ для localStorage
const STORAGE_KEY = 'aside-store';

export const useAsideStore = create<State>()(
  persist(
    (set, get) => ({
      // Значения по умолчанию
      activePath: '0',
      asideVisableState: true,

      // Методы
      setActivePath: (activePath: string) => set({ activePath }),
      setVisableState: (asideVisableState: boolean) => set({ asideVisableState }),
    }),
    {
      name: STORAGE_KEY, // Ключ в localStorage
    },
  ),
);
