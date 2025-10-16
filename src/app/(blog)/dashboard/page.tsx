"use client";

import { trpc } from "@/utils/trpc";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import PostUpdateForm from "@/components/PostUpdateForm";
import CategoryUpdateForm from "@/components/CategoryUpdateForm";
import Loading from "@/components/Loading";
import { toast } from "sonner";

export default function DashboardPage() {
  const router = useRouter();
  const utils = trpc.useUtils();

  const { data: posts, isLoading: postLoading, isError: postError } = trpc.post.getAll.useQuery();
  const { data: categories, isLoading: categoryLoading, isError: categoryError } = trpc.category.getAll.useQuery();

  if (postError || categoryError) toast.error("Error loading dashboard data");

  const deletePost = trpc.post.delete.useMutation({
    onSuccess: async () => {
      await utils.post.getAll.invalidate();
      toast.success("Post deleted successfully");
    },
  });

  const deleteCategory = trpc.category.delete.useMutation({
    onSuccess: async () => {
      await utils.category.getAll.invalidate();
      toast.success("Category deleted successfully");
    },
  });

  const [selectedPost, setSelectedPost] = useState<any | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<any | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const handleDeletePost = async (id: number) => {
    if (!confirm("Are you sure you want to delete this post?")) return;
    setDeletingId(id);
    try {
      await deletePost.mutateAsync(id);
    } catch {
      toast.error("Failed to delete post");
    } finally {
      setDeletingId(null);
    }
  };

  const handleDeleteCategory = async (id: number) => {
    if (!confirm("Are you sure you want to delete this category?")) return;
    setDeletingId(id);
    try {
      await deleteCategory.mutateAsync(id);
    } catch {
      toast.error("Failed to delete category");
    } finally {
      setDeletingId(null);
    }
  };

  if (postLoading || categoryLoading) return <Loading />;

  const published = posts?.filter((p) => p.published) ?? [];
  const drafts = posts?.filter((p) => !p.published) ?? [];

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800 dark:text-gray-100">
        Dashboard
      </h1>

      {/* 🟩 Posts Sections */}
      <DashboardSection
        title="Published Posts"
        color="green"
        posts={published}
        onEdit={setSelectedPost}
        onDelete={handleDeletePost}
        deletingId={deletingId}
      />
      <DashboardSection
        title="Draft Posts"
        color="yellow"
        posts={drafts}
        onEdit={setSelectedPost}
        onDelete={handleDeletePost}
        deletingId={deletingId}
      />

      {/* 🟦 Categories Section */}
      <CategorySection
        categories={categories ?? []}
        onEdit={setSelectedCategory}
        onDelete={handleDeleteCategory}
        deletingId={deletingId}
      />

      {/* 🪄 Modals */}
      <Dialog open={!!selectedPost} onOpenChange={() => setSelectedPost(null)}>
        <DialogContent className="w-full h-full max-w-3xl max-h-screen overflow-auto">
          <DialogHeader>
            <DialogTitle>Edit Post</DialogTitle>
          </DialogHeader>
          {selectedPost && (
            <PostUpdateForm
              post={selectedPost}
              onSuccess={() => setSelectedPost(null)}
            />
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={!!selectedCategory} onOpenChange={() => setSelectedCategory(null)}>
        <DialogContent className="w-full h-full max-w-2xl max-h-screen overflow-auto">
          <DialogHeader>
            <DialogTitle>Edit Category</DialogTitle>
          </DialogHeader>
          {selectedCategory && (
            <CategoryUpdateForm
              category={selectedCategory}
              onSuccess={() => setSelectedCategory(null)}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

/* ===============================
   📄 Posts Section Component
================================= */
function DashboardSection({ title, color, posts, onEdit, onDelete, deletingId }: any) {
  return (
    <section className="mb-10">
      <h2 className={`text-xl font-semibold mb-3 text-${color}-700 dark:text-${color}-400`}>
        {title} ({posts.length})
      </h2>

      <div className="overflow-x-auto border rounded-lg dark:border-gray-700">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-100 dark:bg-gray-800">
            <tr>
              <th className="px-4 py-2 text-left text-sm font-semibold">Title</th>
              <th className="px-4 py-2 text-left text-sm font-semibold">Slug</th>
              <th className="px-4 py-2 text-left text-sm font-semibold">Date</th>
              <th className="px-4 py-2 text-left text-sm font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            {posts?.map((post: any) => (
              <tr key={post.id} className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                <td className="px-4 py-2">{post.title}</td>
                <td className="px-4 py-2 text-sm text-gray-500">{post.slug}</td>
                <td className="px-4 py-2 text-sm text-gray-500">
                  {new Date(post.createdAt).toLocaleDateString()}
                </td>
                <td className="px-4 py-2 flex gap-2">
                  <button
                    onClick={() => onEdit(post)}
                    className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onDelete(post.id)}
                    disabled={deletingId === post.id}
                    className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 text-sm disabled:opacity-60"
                  >
                    {deletingId === post.id ? "Deleting..." : "Delete"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

/* ===============================
   📁 Categories Section Component
================================= */
function CategorySection({ categories, onEdit, onDelete, deletingId }: any) {
  return (
    <section className="mb-10">
      <h2 className="text-xl font-semibold mb-3 text-blue-700 dark:text-blue-400">
        Categories ({categories.length})
      </h2>

      <div className="overflow-x-auto border rounded-lg dark:border-gray-700">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-100 dark:bg-gray-800">
            <tr>
              <th className="px-4 py-2 text-left text-sm font-semibold">Name</th>
              <th className="px-4 py-2 text-left text-sm font-semibold">Slug</th>
              <th className="px-4 py-2 text-left text-sm font-semibold">Description</th>
              <th className="px-4 py-2 text-left text-sm font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            {categories.map((c: any) => (
              <tr key={c.id} className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                <td className="px-4 py-2">{c.name}</td>
                <td className="px-4 py-2 text-sm text-gray-500">{c.slug}</td>
                <td className="px-4 py-2 text-sm text-gray-500">
                  {c.description || "—"}
                </td>
                <td className="px-4 py-2 flex gap-2">
                  <button
                    onClick={() => onEdit(c)}
                    className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onDelete(c.id)}
                    disabled={deletingId === c.id}
                    className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 text-sm disabled:opacity-60"
                  >
                    {deletingId === c.id ? "Deleting..." : "Delete"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
