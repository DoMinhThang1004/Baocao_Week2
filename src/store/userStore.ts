import { create } from "zustand";

interface UserStore {
  count: number;
  increase: () => void;
}

export const useUserStore = create<UserStore>((set) => ({
  count: 0,
  increase: () => set((state) => ({ count: state.count + 1 })),
}));

