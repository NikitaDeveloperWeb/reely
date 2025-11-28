import { create } from 'zustand';

interface State {
  activeCategory: string;

  setActiveId: (activeId: string) => void;
}

export const useCateroryStore = create<State>()((set) => ({
  activeCategory: '0',
  setActiveId(activeCategory: string) {
    set({ activeCategory });
  },
}));
