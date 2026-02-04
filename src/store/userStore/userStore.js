import { create } from "zustand";

export const userStore = create((set) => ({
  user: null,
  setUserData: (userData) => set({ user: userData }),
}));
