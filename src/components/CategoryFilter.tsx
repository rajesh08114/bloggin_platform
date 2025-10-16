"use client";

import { trpc } from "@/utils/trpc";
import { useFilterStore } from "../store/useFilterStore";

export default function CategoryFilter() {
  const { data: categories } = trpc.category.getAll.useQuery();
  const { categoryId, setCategory } = useFilterStore();

  return (
    <div className="flex p-3 flex-col sm:flex-row gap-3 items-center mb-4">
      <label className="text-gray-700 dark:text-gray-300">Filter by:</label>
      <select
        value={categoryId ?? ""}
        onChange={(e) => setCategory(e.target.value ? Number(e.target.value) : null)}
        className="border p-10 rounded dark:bg-gray-800 dark:text-gray-100"
      >
        <option value="">All Categories</option>
        {categories?.map((cat) => (
          <option key={cat.id} value={cat.id}>
            {cat.name}
          </option>
        ))}
      </select>
    </div>
  );
}
