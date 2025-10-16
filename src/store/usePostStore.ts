import { create } from "zustand";

interface Post {
  id: number;
  title: string;
  slug: string;
  content: string;
  imageUrl: string | null;
  categories: { id: number; name: string }[];
}

interface PostState {
  posts: Post[];
  setPosts: (posts: Post[]) => void;
}

export const usePostStore = create<PostState>((set) => ({
  posts: [],
  setPosts: (posts) => set({ posts }),
}));
