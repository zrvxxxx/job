import { create } from 'zustand';

import type { User, UserStore } from './types';

const useUserStore = create<UserStore>((set) => ({
  user: null as User,
  setUser: (user: User) => set({ user }),
  clearUser: () => set({ user: null }),
}));

export default useUserStore;
