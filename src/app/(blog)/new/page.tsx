import PostForm from "@/components/PostForm";
import CategoryForm from "@/components/CategoryForm";
export default function NewPostPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Create New Post</h1>
      <PostForm />
      <h2 className="text-xl font-bold mt-8 mb-4">Create New Category</h2>
      <CategoryForm />
      

    </div>
  );
}
