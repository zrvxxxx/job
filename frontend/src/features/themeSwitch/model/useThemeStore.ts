import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import type { ThemeStore } from './types';

const useThemeStore = create<ThemeStore>()(persist(
  (set) => ({
    theme: 'light',
    setTheme: (theme) => set({ theme }),
    toggleTheme: () =>
      set((state) => ({
        theme: state.theme === 'light' ? 'dark' : 'light',
      })),
  }),
  { name: 'job-theme' }
));

export default useThemeStore;