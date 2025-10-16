"use client";
import { useState } from "react";
import { useForm , Controller} from "react-hook-form";
import { trpc } from "@/utils/trpc";
import { toast } from "sonner";
import MarkdownEditor from "./MarkdownEditor";


export default function PostFormWithMedia() {
  const utils = trpc.useUtils();
  const [img, setImg] = useState<string | null>(null);
  const uploadMutation = trpc.upload.uploadImage.useMutation();
  const [imgurl , setImgurl] = useState<string>("");

  const createPost = trpc.post.create.useMutation({
    onSuccess: () => utils.post.getAll.invalidate(),
  });
  const { data: categories } = trpc.category.getAll.useQuery();

  const createCategory = trpc.postCategories.create.useMutation({
    onSuccess: async () => {
      await utils.postCategories.getAll.invalidate();
    },
  });

  const { register, handleSubmit, setValue, watch, control, reset } = useForm();
  const [uploading, setUploading] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64 = reader.result as string;
      setImg(base64);

      
      
    };
    reader.readAsDataURL(file);

  };




 const onSubmit = async (data: any) => {
  try {
    setUploading(true);

    // 1️⃣ Upload image first (if any)
    let uploadedUrl = "";
    if (img) {
      const res = await uploadMutation.mutateAsync({
        file: img,
        folder: "blog_images",
      });
      uploadedUrl = res.url;
    }

    // 2️⃣ Validate form fields
    if (!data.title) return toast.error("Title is required");
    if (!data.content) return toast.error("Content is required");
    if (!data.categoryIds?.length)
      return toast.error("Select at least one category");

    // 3️⃣ Prepare post data
    const post = {
      title: data.title,
      content: data.content,
      imageUrl: uploadedUrl || "",
      published: !!data.published,
      categoryIds: data.categoryIds.map((id: string) => parseInt(id, 10)),
      slug: data.title.toLowerCase().replace(/\s+/g, "-").replace(/[^\w-]+/g, ""),
    };

    // 4️⃣ Create the post
    await createPost.mutateAsync(post);
    toast.success("Post created successfully");

    // 5️⃣ Reset form
    setImg(null);
    reset();

  } catch (err: any) {
    console.error(err);
    toast.error("Error submitting post");
  } finally {
    setUploading(false);
  }
};


  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-3 bg-white dark:bg-gray-800 p-4 rounded shadow">
      <input {...register("title")} placeholder="Title" className="border p-2 w-full" suppressHydrationWarning/>

      <Controller
        name="content"
        control={control}
        defaultValue=""
        render={({ field }) => (
          <MarkdownEditor value={field.value} onChange={field.onChange} />
        )}
      />



      {/* Image Upload */}      <label className="block text-sm font-medium">Upload Image</label>
      <input type="file"  className="bg-gray-300" onChange={handleFileChange} accept="image/*" />
      {uploading && <p>Uploading...</p>}
      {img && (
        <img
          src={ img}
          alt="preview"
          className="w-40 h-40 object-cover rounded border"
        />
      )}
      <input type="hidden" {...register("imageUrl")} />

      {/* Category Selector */}
      <label className="block text-sm font-medium">Categories</label>
      <select multiple {...register("categoryIds")} className="border p-2 w-full h-32" suppressHydrationWarning>
        {categories?.map((cat) => (
          <option key={cat.id} value={cat.id} className="p-2 border" >
            {cat.name}
          </option>
        ))}
      </select>

      <label className="flex items-center gap-2">
        <input type="checkbox" {...register("published")} className="p-1" /> Published
      </label>

      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 items-center "
      suppressHydrationWarning>
        {createPost.status==="pending" ? "Creating..." : "Create Post"}
      </button>
    </form>
  );
}
