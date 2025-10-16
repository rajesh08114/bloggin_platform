import { create } from "zustand";

interface FilterState {
  query: string;
  categoryId: number | null;
  setQuery: (q: string) => void;
  setCategory: (id: number | null) => void;
}

export const useFilterStore = create<FilterState>((set) => ({
  query: "",
  categoryId: null,
  setQuery: (q) => set({ query: q }),
  setCategory: (id) => set({ categoryId: id }),
}));
