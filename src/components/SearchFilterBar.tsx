"use client";
import { useFilterStore } from "@/store/useFilterStore";
import { trpc } from "@/utils/trpc";
import { useState, useRef, useEffect } from "react";

export default function SearchFilterBar() {
  const { query, categoryId, setQuery, setCategory } = useFilterStore();
  const { data: categories } = trpc.category.getAll.useQuery();

  return (
    <div className="w-full mb-4 p-3 bg-gray-100 dark:bg-gray-800 rounded">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
        <label htmlFor="search" className="sr-only">Search posts</label>
        <input
          id="search"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search posts..."
          className="sm:col-span-2 w-full px-3 py-2 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <div className="w-full relative">
          <label htmlFor="category" className="sr-only">Filter by category</label>
          <CategoryDropdown
            categories={categories || []}
            selectedId={categoryId}
            onSelect={(id) => setCategory(id)}
          />
        </div>
      </div>
    </div>
  );
}

function CategoryDropdown({
  categories,
  selectedId,
  onSelect,
}: {
  categories: { id: number; name: string }[];
  selectedId: number | null | undefined;
  onSelect: (id: number | null) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("click", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const selected = categories.find((c) => c.id === selectedId);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((s) => !s)}
        className="w-full max-w-xs sm:max-w-full px-3 py-1 text-sm rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 text-left flex items-center justify-between"
      >
        <span className="truncate">{selected ? selected.name : "All Categories"}</span>
        <svg className="w-4 h-4 ml-2" viewBox="0 0 20 20" fill="none" stroke="currentColor">
          <path d="M6 8l4 4 4-4" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div className="absolute z-50 mt-2 w-full max-w-xs sm:max-w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded shadow-lg overflow-hidden">
          <ul className="max-h-48 sm:max-h-64 overflow-auto">
            <li>
              <button
                className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700"
                onClick={() => {
                  onSelect(null);
                  setOpen(false);
                }}
              >
                All Categories
              </button>
            </li>
            {categories.map((cat) => (
              <li key={cat.id}>
                <button
                  className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 truncate"
                  onClick={() => {
                    onSelect(cat.id);
                    setOpen(false);
                  }}
                  title={cat.name}
                >
                  {cat.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
