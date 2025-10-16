"use client";
import { useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { trpc } from "@/utils/trpc";
import { toast } from "sonner";
import MarkdownEditor from "./MarkdownEditor";

interface PostUpdateFormProps {
  post: any;
  onSuccess?: () => void;
}

export default function PostUpdateForm({ post, onSuccess }: PostUpdateFormProps) {
  const utils = trpc.useUtils();
  const [img, setImg] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  const updatePostMutation = trpc.post.update.useMutation({
    onSuccess: async () => {
      await utils.post.getAll.invalidate();
      toast.success("Post updated successfully");
      if (onSuccess) onSuccess();
    },
    onError: (err) => toast.error("Error updating post: " + err.message),
  });

  const updateImgMutation = trpc.upload.updateImage.useMutation();
  const getPublicId = trpc.upload.getpublicId.useMutation();
  const createCategory = trpc.postCategories.create.useMutation();
  const deleteCategory = trpc.postCategories.delete.useMutation();

  const { data: categories } = trpc.category.getAll.useQuery();
  const { data: postCategories, isLoading: isLoadingCats } = trpc.postCategories.getpostcategories.useQuery({ postId: post.id });

  const { register, handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      title: post.title,
      content: post.content,
      imageUrl: post.imageUrl || "",
      categoryIds: [], // Initially empty, will set after query loads
      published: post.published,
    },
  });

  const watchedCategories = watch("categoryIds");

  // Once postCategories load, set form value
  useEffect(() => {
    if (postCategories) {
      setValue(
        "categoryIds",
        (postCategories as any).map((pc: any) => pc.categoryId)
      );
    }
  }, [postCategories, setValue]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => setImg(reader.result as string);
    reader.readAsDataURL(file);
  };

  const onSubmit = async (data: any) => {
    try {
      setUploading(true);

      let newImageUrl = data.imageUrl;

      if (img) {
        const publicIdResponse = post.imageUrl
          ? await getPublicId.mutateAsync({ url: post.imageUrl })
          : null;

        const updatedImg = await updateImgMutation.mutateAsync({
          newFile: img,
          folder: "blog_images",
          publicId: publicIdResponse?.publicId || "",
        });

        newImageUrl = updatedImg.url;
        setValue("imageUrl", newImageUrl);
        toast.success("Image updated successfully");
      }

      const currentCats = postCategories?.map((pc) => pc.categoryId) || [];
      const newCats = (data.categoryIds || []).map((id: string) => Number(id));

      const catsToAdd = newCats.filter((id : number) => !currentCats.includes(id));
      const catsToRemove = currentCats.filter((id) => !newCats.includes(id));

      

      

      await updatePostMutation.mutateAsync({
        id: post.id,
        title: data.title,
        content: data.content,
        slug: post.slug,
        imageUrl: newImageUrl,
        categoryIds: newCats,
        published: !!data.published,
      });
    } catch (err: any) {
      console.error(err);
      toast.error("Error updating post");
    } finally {
      setUploading(false);
    }
  };

  if (isLoadingCats) return <p>Loading categories...</p>;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
      <input {...register("title")} className="border p-2 w-full" />
      <Controller
        name="content"
        control={control}
        defaultValue=""
        render={({ field }) => <MarkdownEditor value={field.value} onChange={field.onChange} />}
      />

      <label className="block text-sm font-medium">Upload Image</label>
      <input type="file" onChange={handleFileChange} accept="image/*" />
      {uploading && <p>Uploading...</p>}
      {img ? (
        <img src={img} alt="preview" className="w-100 h-50 object-cover rounded border" />
      ) : (
        post.imageUrl && (
          <img src={post.imageUrl} alt="current" className="w-100 h-50 object-cover rounded border" />
        )
      )}

      <label className="block text-sm font-medium">Categories</label>
      <select
        multiple
        {...register("categoryIds")}
        value={watchedCategories.map(String)} // make it controlled
        className="border p-2 w-full h-32"
      >
        {categories?.map((cat) => (
          <option key={cat.id} value={cat.id}>
            {cat.name}
          </option>
        ))}
      </select>

      <label className="flex items-center gap-2">
        <input type="checkbox" {...register("published")} /> Published
      </label>

      <button
        type="submit"
        disabled={updatePostMutation.isPending || uploading}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-60"
      >
        {updatePostMutation.isPending || uploading ? "Updating..." : "Update Post"}
      </button>
    </form>
  );
}
