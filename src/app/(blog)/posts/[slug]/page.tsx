import { Metadata } from "next";
import { trpc } from "../../../../utils/trpc";
import { getPostBySlug } from "../../../../../server/helpers/post";
import MarkdownPreview from "@/components/MarkdownPreview";
 

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = await getPostBySlug(params.slug);
  return {
    title: post?.title || "Post Not Found",
    description: post?.content.slice(0, 150) || "No description",
  };
}


export default async function PostPage({ params }: { params: { slug: string } }) {
  const  post = await getPostBySlug(params.slug);
  if (!post) return <p>Post not found</p>;

  return (
    <main className="max-w-3xl mx-auto p-6">
      <img src={post.imageUrl || ""} alt={post.title} className="w-full h-full object-cover rounded mb-4" />
      <h1 className="text-3xl font-bold mb-2">{post.title}</h1>
      <p className="text-sm text-gray-500">
        <MarkdownPreview content={post.content} />
        
      </p>
      <div className="mt-4 text-gray-600">
        <p>Published: {post.published ? "Yes" : "No"}</p>
        <p>Created At: {new Date(post.createdAt || "").toLocaleDateString()}</p>
        <p>Updated At: {new Date(post.updatedAt || "").toLocaleDateString()}</p>
      </div>

    </main>
  );
}
