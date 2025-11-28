import { create } from 'zustand';

interface State {
  activePath: string;
  asideVisableState: boolean;
  setActiveId: (activeId: string) => void;
  setVisableState: (activeId: boolean) => void;
}

export const useAsideStore = create<State>()((set) => ({
  activePath: '0',
  asideVisableState: true,
  setActiveId(activePath: string) {
    set({ activePath });
  },
  setVisableState(visableState: boolean) {
    set({
      asideVisableState: visableState,
    });
  },
}));
