import { create } from "zustand";

export const useThemeStore = create((set) => ({
  theme: "light",
  setTheme: (newTheme: string) => {
    document.documentElement.classList.toggle("dark", newTheme === "dark");
    localStorage.setItem("theme", newTheme);
    set({ theme: newTheme });
  },
  toggleTheme: () =>
    set((state: { theme: string; }) => {
      const newTheme = state.theme === "light" ? "dark" : "light";
      document.documentElement.classList.toggle("dark", newTheme === "dark");
      localStorage.setItem("theme", newTheme);
      return { theme: newTheme };
    }),
  initTheme: () => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      document.documentElement.classList.toggle("dark", savedTheme === "dark");
      set({ theme: savedTheme });
    } else {
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      const theme = prefersDark ? "dark" : "light";
      document.documentElement.classList.toggle("dark", prefersDark);
      set({ theme });
    }
  },
}));
