import { z } from "zod";
import { eq, and, like, ne } from "drizzle-orm";
import { router, publicProcedure } from "../trpc";
import { db } from "../../lib/db";
import { postCategories, posts, categories } from "../schema";
import slugify from "../../lib/slugify";


export const postCategoryRouter = router({
  getAll: publicProcedure.query(async () => await db.select().from(postCategories)),
    create: publicProcedure
    .input(z.object({ postId: z.number(), categoryId: z.number() }))
    .mutation(async ({ input }) => {
      await db.insert(postCategories).values({ ...input });
        return { success: true };
    }),

    getpostcategories: publicProcedure
    .input(z.object({ postId: z.number() }))
    .query(async ({ input }) => {
      return await db.select().from(postCategories).where(eq(postCategories.postId, input.postId));
    }),

    delete: publicProcedure
    .input(z.object({ postId: z.number(), categoryId: z.number() }))
    .mutation(async ({ input }) => {
      await db.delete(postCategories).where(and(
        eq(postCategories.postId, input.postId),
        eq(postCategories.categoryId, input.categoryId)
      ));
        return { success: true };
    }),
});

