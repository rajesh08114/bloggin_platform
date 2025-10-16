"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { trpc } from "@/utils/trpc";
import slugify from "../../lib/slugify";

interface CategoryUpdateFormProps {
  category: {
    id: number;
    name: string;
    description?: string;
    slug: string;
  };
  onSuccess?: () => void;
}

export default function CategoryUpdateForm({
  category,
  onSuccess,
}: CategoryUpdateFormProps) {
  const { register, handleSubmit, watch, reset } = useForm({
    defaultValues: {
      name: category.name,
      description: category.description || "",
    },
  });

  const utils = trpc.useUtils();
  const updateCategory = trpc.category.update.useMutation({
    onSuccess: async () => {
      await utils.category.getAll.invalidate();
      if (onSuccess) onSuccess();
    },
  });

  const [slugToCheck, setSlugToCheck] = useState(category.slug);
  const { data: slugExists, refetch: checkSlug } = trpc.category.checkSlugExists.useQuery(
    slugToCheck,
    { enabled: false }
  );

  const [slugPreview, setSlugPreview] = useState(category.slug);

  const nameValue = watch("name");

  useEffect(() => {
    const newSlug = slugify(nameValue || "");
    if (newSlug && newSlug !== category.slug) {
      setSlugToCheck(newSlug);
      checkSlug();
    }
    if (newSlug && newSlug !== category.slug) checkSlug();
  }, [nameValue]);

  const onSubmit = (data: any) => {
    if (slugExists && slugPreview !== category.slug) {
      alert("Slug already exists! Please change the name.");
      return;
    }
    updateCategory.mutate({
      id: category.id,
      name: data.name,
      description: data.description,
      slug: slugPreview,
    });
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4 border rounded-lg p-6 bg-white dark:bg-gray-900"
    >
      <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100">
        Update Category
      </h2>

      <div>
        <label className="text-sm block mb-1">Name</label>
        <input
          {...register("name", { required: true })}
          className="border p-2 rounded w-full dark:bg-gray-800 dark:text-gray-100"
        />
      </div>

      <div className="text-sm text-gray-600 dark:text-gray-400">
        Slug:{" "}
        <span className={slugExists ? "text-red-500" : "text-green-500"}>
          {slugPreview}
        </span>
      </div>

      <div>
        <label className="text-sm block mb-1">Description</label>
        <textarea
          {...register("description")}
          rows={4}
          className="border p-2 rounded w-full dark:bg-gray-800 dark:text-gray-100"
        />
      </div>

      <button
        type="submit"
        disabled={updateCategory.status === "pending"}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-60"
      >
        {updateCategory.status ==="pending" ? "Updating..." : "Update Category"}
      </button>
    </form>
  );
}
