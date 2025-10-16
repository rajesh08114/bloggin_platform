import { z } from "zod";
import { router, publicProcedure } from "../trpc";
import { eq, and, like, ne } from "drizzle-orm";
import { db } from "../../lib/db";
import { categories ,postCategories } from "../schema";
import slugify from "../../lib/slugify";

export const categoryRouter = router({
  getAll: publicProcedure.query(async () => await db.select().from(categories)),

  create: publicProcedure
    .input(z.object({ name: z.string(), description: z.string().optional() }))
    .mutation(async ({ input }) => {
      const slug = slugify(input.name);
      await db.insert(categories).values({ ...input, slug });
      return { success: true };
    }),
    update: publicProcedure
  .input(
    z.object({
      id: z.number(),
      name: z.string(),
      description: z.string().optional(),
      slug: z.string(),
    })
  )
  .mutation(async ({ input }) => {
    const existing = await db
      .select()
      .from(categories)
      .where(eq(categories.slug, input.slug));

    if (existing.length > 0 && existing[0].id !== input.id) {
      throw new Error("Slug already exists!");
    }

    await db
      .update(categories)
      .set({ name: input.name, description: input.description, slug: input.slug })
      .where(eq(categories.id, input.id));

    return { success: true };
  }),

checkSlugExists: publicProcedure
  .input(z.string())
  .query(async ({ input }) => {
    const existing = await db.select().from(categories).where(eq(categories.slug, input));
    return existing.length > 0;
  }),

  delete: publicProcedure
  .input(z.number())
  .mutation(async ({ input }) => {
    await db.transaction(async (tx) => {
      await tx.delete(postCategories).where(eq(postCategories.categoryId, input));
      await tx.delete(categories).where(eq(categories.id, input));
    });

    return { success: true };
  }),

});
