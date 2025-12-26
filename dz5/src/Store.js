import { create } from "zustand";

export const Store = create((set) => ({
  users: [],
  user: null,

  fetchUsers: async () => {
    const res = await fetch("https://fakestoreapi.com/users");
    const data = await res.json();
    set({ users: data });
  },

  fetchUserById: async (id) => {
    const res = await fetch(`https://fakestoreapi.com/users/${id}`);
    const data = await res.json();
    set({ user: data });
  },
}));
