"use client";
import Link from "next/link";
import { useThemeStore } from "@/store/useThemeStore"; // from Zustand

type ThemeStore = {
  theme: string;
  toggleTheme: () => void;
};

export default function Header() {
  const { theme, toggleTheme } = useThemeStore() as ThemeStore;

  return (
    <header className="flex items-center justify-between px-6 py-4 border-b dark:border-gray-700">
      <Link href="/" className="text-2xl font-bold text-blue-600">MyBlog</Link>
      <nav className="flex items-center gap-4">
        <Link href="/">Home</Link>
        <Link href="/posts">Posts</Link>
        <Link href="/dashboard">Dashboard</Link>
        <Link href ="/new">New Post</Link>
        <button onClick={toggleTheme} className="p-2 border rounded">
          {theme === "light" ? "🌙" : "☀️"}
        </button>
      </nav>
    </header>
  );
}
