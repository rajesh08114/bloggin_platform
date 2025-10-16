"use client";

import { useRouter, useParams } from "next/navigation";
import { trpc } from "@/utils/trpc";
import MarkdownPreview from "@/components/MarkdownPreview";
import { useState } from "react";

export default function PostSlugPage() {
  const router = useRouter();
  const params = useParams();
  const slug = params?.slug as string | undefined;

  // If slug is missing (shouldn't happen), show fallback
  if (!slug) return <p className="p-6">Invalid post slug.</p>;

  type Category = { id: number; name: string };
  type PostWithCategories = {
    title: string;
    content: string;
    published: boolean | null;
    id: number;
    slug: string;
    createdAt: string | null;
    updatedAt: string | null;
    categories?: Category[];
  };

  const { data: post, isLoading, error } = trpc.post.getBySlug.useQuery(slug) as {
    data: PostWithCategories | undefined;
    isLoading: boolean;
    error: any;
  };
  const utils = trpc.useContext();
  const deletePost = trpc.post.delete.useMutation({
    onSuccess: async () => {
      await utils.post.getAll.invalidate();
      router.push("/"); // go back to home after delete
    },
  });

  const [deleting, setDeleting] = useState(false);

  if (isLoading) return <p className="p-6">Loading post...</p>;
  if (error) return <p className="p-6 text-red-600">Error: {error.message}</p>;
  if (!post) return <p className="p-6">Post not found.</p>;

  const handleDelete = async () => {
    if (!confirm("Delete this post? This action cannot be undone.")) return;
    setDeleting(true);
    try {
      await deletePost.mutateAsync(post.id);
    } catch (e) {
      // mutate will raise; keep UX simple
      // show alert on error
      alert("Failed to delete post.");
      setDeleting(false);
    }
  };

  return (
    <article className="prose dark:prose-invert max-w-3xl mx-auto p-6 bg-white dark:bg-gray-900 rounded-lg shadow">
      <header className="mb-4">
        <h1 className="text-3xl font-bold">{post.title}</h1>
        <div className="flex flex-wrap gap-2 mt-2 items-center">
          <span className="text-sm text-gray-500 dark:text-gray-400">
            {post.createdAt ? new Date(post.createdAt).toLocaleString() : "Unknown date"}
          </span>
          {post.published ? (
            <span className="text-sm px-2 py-1 bg-green-100 text-green-800 rounded-full dark:bg-green-800/30">
              Published
            </span>
          ) : (
            <span className="text-sm px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full dark:bg-yellow-800/30">
              Draft
            </span>
          )}
        </div>

        {/* categories — if you store relationships, replace mapping logic accordingly */}
        {post.categories && post.categories.length > 0 && (
          <div className="mt-3 flex gap-2">
            {post.categories.map((c: any) => (
              <span
                key={c.id}
                className="text-sm px-2 py-1 border rounded text-gray-700 dark:text-gray-200"
              >
                {c.name}
              </span>
            ))}
          </div>
        )}

        <div className="mt-4 flex gap-2">
          <button
            onClick={() => router.push(`/new?edit=${post.slug}`)} // assumes edit page reads ?edit or you have /edit/[id]
            className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Edit
          </button>

          <button
            onClick={handleDelete}
            disabled={deleting || deletePost.status === "pending"}
            className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 disabled:opacity-60"
          >
            {deleting || deletePost.status === "pending" ? "Deleting..." : "Delete"}
          </button>
        </div>
      </header>

      <section className="mt-6">
        <MarkdownPreview content={post.content} />
      </section>
    </article>
  );
}
