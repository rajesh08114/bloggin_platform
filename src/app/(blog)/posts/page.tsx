"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { trpc } from "@/utils/trpc";
import { useFilterStore } from "@/store/useFilterStore";
import { usePostStore } from "@/store/usePostStore";
import SearchFilterBar from "@/components/SearchFilterBar";
import Loading from "@/components/Loading";
import Head from "next/head";

interface PostPageProps {
  params: { slug: string };
}




export default function PostsPage() {
  const { query, categoryId } = useFilterStore();
  const [debouncedQuery, setDebouncedQuery] = useState(query);
  const [page, setPage] = useState(1);
  const { posts, setPosts } = usePostStore();

  // Step 1: Get all posts
  const { data: allPosts, isLoading } = trpc.post.getAll.useQuery();

  // Step 2: Store fetched posts in Zustand once
  useEffect(() => {
    if (allPosts) {
      setPosts(allPosts);
    }
  }, [allPosts, setPosts]);

  // Step 3: Debounce search query
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), 600);
    return () => clearTimeout(timer);
  }, [query]);

  // Step 4: Filter posts locally (instead of extra TRPC call)
  const filtered = posts.filter((p) => {
    const matchesQuery =
      !debouncedQuery ||
      p.title.toLowerCase().includes(debouncedQuery.toLowerCase()) ||
      p.content.toLowerCase().includes(debouncedQuery.toLowerCase());
    const matchesCategory =
      !categoryId ||
      p.categories?.some((c) => c.id === Number(categoryId));
    return matchesQuery && matchesCategory;
  });

  // Step 5: Pagination logic
  const itemsPerPage = 6;
  const startIndex = (page - 1) * itemsPerPage;
  const paginatedPosts = filtered.slice(startIndex, startIndex + itemsPerPage);
  const hasMore = startIndex + itemsPerPage < filtered.length;

  if (isLoading) return <Loading />;

  return (
    <main className="max-w-6xl mx-auto p-4 md:p-6 text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-900">
      <h1 className="text-3xl font-bold mb-4">Explore Posts</h1>
      <SearchFilterBar />

      {paginatedPosts.length === 0 && (
        <p className="mt-6 text-gray-500 dark:text-gray-400">No posts found.</p>
      )}

      <div className="grid gap-6 mt-4 sm:grid-cols-2 lg:grid-cols-3">
        {paginatedPosts.map((p) => (
          <Link
            key={p.id}
            href={`/posts/${p.slug}`}
            className="border rounded-lg overflow-hidden hover:shadow-lg dark:border-gray-700 transition"
          >
            {p.imageUrl && (
              <img
                src={p.imageUrl}
                alt={p.title}
                className="w-full h-48 object-cover"
              />
            )}
            <div className="p-4">
              <h2 className="text-xl font-semibold mb-1">{p.title}</h2>
              
              <p className="text-gray-700 dark:text-gray-300 text-sm">
                {p.content.slice(0, 120)}...
              </p>
              {p.categories?.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.categories.map((c) => (
                    <span
                      key={c.id}
                      className="text-xs bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 px-2 py-1 rounded-full"
                    >
                      #{c.name}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </Link>
        ))}
      </div>

      {filtered.length > 0 && (
        <div className="flex justify-between mt-6 items-center">
          <button
            onClick={() => setPage((p) => Math.max(p - 1, 1))}
            disabled={page === 1}
            className="px-4 py-2 bg-gray-200 dark:bg-gray-800 rounded disabled:opacity-60"
          >
            ← Prev
          </button>

          <span className="text-sm text-gray-500 dark:text-gray-400">
            Page {page}
          </span>

          <button
            onClick={() => setPage((p) => p + 1)}
            disabled={!hasMore}
            className="px-4 py-2 bg-gray-200 dark:bg-gray-800 rounded disabled:opacity-60"
          >
            Next →
          </button>
        </div>
      )}
    </main>
  );
}
