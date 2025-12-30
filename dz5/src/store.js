import { create } from "zustand";
import axios from "axios";

export const useStore = create((set) => ({
  users: [],

  fetchUsers: async () => {
    try {
      const res = await axios.get("https://fakestoreapi.com/users");
      set({ users: res.data });
    } catch (error) {
      console.error("Ошибка при получении пользователей:", error);
    }
  },
}));
