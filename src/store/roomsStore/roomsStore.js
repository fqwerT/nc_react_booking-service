import { create } from "zustand";

export const roomsStore = create((set) => ({
  rooms: [],
  setRooms: (rooms) => set({ rooms: rooms }),
}));
