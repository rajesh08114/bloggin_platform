"use client";

import { useForm } from "react-hook-form";
import { trpc } from "@/utils/trpc";
import { Toaster, toast } from "sonner";

interface CategoryFormData {
  name: string;
  description?: string;
}

export default function CategoryForm() {
  const utils = trpc.useUtils();
  const createCategory = trpc.category.create.useMutation({
    onSuccess: () => {
      utils.category.getAll.invalidate();
    },
  });

  const { register, handleSubmit, reset } = useForm<CategoryFormData>();

  const onSubmit = (data: CategoryFormData) => {
    if (!data.name) return toast.error("Category name is required");
    createCategory.mutate(data);
    toast.success("Category created!");
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-3 max-w-md border rounded-lg p-4 bg-white dark:bg-gray-800 shadow"
    >
      <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
        Add New Category
      </h2>

      <input
        {...register("name", { required: true })}
        placeholder="Category name"
        className="border p-2 rounded dark:bg-gray-700 dark:text-gray-100"
      />

      <textarea
        {...register("description")}
        placeholder="Description (optional)"
        className="border p-2 rounded dark:bg-gray-700 dark:text-gray-100"
      />

      <button
        type="submit"
        disabled={createCategory.status === "pending"}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-70"
      >
        {createCategory.status === "pending" ? "Creating..." : "Create Category"}
      </button>
    </form>
  );
}
