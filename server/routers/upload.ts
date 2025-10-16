import { z } from "zod";
import { publicProcedure, router } from "../trpc";
import cloudinary from "../../lib/cloudinary";

export const uploadRouter = router({
  uploadImage: publicProcedure
    .input(z.object({
      file: z.string(), // base64 or remote URL
      folder: z.string().optional()
    }))
    .mutation(async ({ input }) => {
      const { file, folder } = input;

      const result = await cloudinary.uploader.upload(file, {
        folder: folder || "posts",
      });

      return {
        url: result.secure_url,
        publicId: result.public_id,
      };
    }),
     
    updateImage: publicProcedure
    .input(z.object({
      publicId: z.string(),
      newFile: z.string(), // base64 or remote URL
      folder: z.string().optional()
    }))
    .mutation(async ({ input }) => {
      const { publicId, newFile, folder } = input;
      // First, delete the old image
      await cloudinary.uploader.destroy(publicId);
      // Then, upload the new image
      const result = await cloudinary.uploader.upload(newFile, {
        folder: folder || "posts",
      });
      return {
        url: result.secure_url,
        publicId: result.public_id,
      };
    }),


    getpublicId: publicProcedure
    .input(z.object({ url: z.string() }))
    .mutation(async ({ input }) => {
      const segments = input.url.split('/');
      const publicIdWithExtension = segments.slice(segments.indexOf('v1') + 2).join('/'); 
      const publicId = publicIdWithExtension.replace(/\.[^/.]+$/, ""); 
      return { publicId  };
    }),

    deleteImage: publicProcedure
    .input(z.object({ publicId: z.string() }))
    .mutation(async ({ input }) => {
      const result = await cloudinary.uploader.destroy(input.publicId);

      if (result.result !== "ok") {
        throw new Error(`Failed to delete image: ${input.publicId}`);
      }

      return { success: true, message: "Image deleted successfully" };
    }),
});
