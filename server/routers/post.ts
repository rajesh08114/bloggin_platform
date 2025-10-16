import { z } from "zod";
import { eq, and, ilike, ne, desc,sql,inArray } from "drizzle-orm";
import { router, publicProcedure } from "../trpc";
import { db } from "../../lib/db";
import { postCategories, posts } from "../schema";
import slugify from "../../lib/slugify";

export const postRouter = router({

 getAll: publicProcedure.query(async () => {
    const posts = await db.query.posts.findMany({
      with: {
        postCategories: {
          with: { category: true },
        },
      },
    });
    return posts.map((p) => ({
      ...p,
      categories: (p.postCategories as Array<{ category: any }>).map((pc) => pc.category),
    }));
  }),

  getById: publicProcedure.input(z.number()).query(async ({ input }) => {
    const res = await db.select().from(posts).where(eq(posts.id, input));
    return res[0];
  }),

  getBySlug: publicProcedure.input(z.string()).query(async ({ input }) => {
  const res = await db.query.posts.findMany({
    where: eq(posts.slug, input),
    with: {
      postCategories: {
        with: { category: true },
      },
    },
  });

  if (!res.length) return null;

  const post = res[0];
  return {
    ...post,
    categories: (post.postCategories as Array<{ category: any }>).map(
      (pc) => pc.category
    ),
  };
}),


  create: publicProcedure
    .input(
      z.object({
        title: z.string(),
        content: z.string(),
        slug: z.string(),
        imageUrl: z.string(),
        categoryIds: z.array(z.number()).optional(),
        published: z.boolean().default(false),
      })
    )
    .mutation(async ({ input }) => {
      const { categoryIds = [], ...rest } = input;
      const [newPost] = await db.insert(posts).values(rest).returning();
      if (categoryIds.length) {
        await db.insert(postCategories).values(
          categoryIds.map((cid) => ({
            postId: newPost.id,
            categoryId: cid,
          }))
        );
      }
      return { success: true, post: newPost };
    }),

  delete: publicProcedure
  .input(z.number())
  .mutation(async ({ input }) => {
    await db.transaction(async (tx) => {
      await tx.delete(postCategories).where(eq(postCategories.postId, input));
      await tx.delete(posts).where(eq(posts.id, input));
    });
    return { success: true };
  }),


  update: publicProcedure
    .input(
      z.object({
        id: z.number(),
        title: z.string(),
        content: z.string(),
        slug: z.string(),
        imageUrl: z.string(),
        categoryIds: z.array(z.number()).optional(),
        published: z.boolean(),
      })
    )
    .mutation(async ({ input }) => {
      const { id, categoryIds = [], ...rest } = input;
      await db.update(posts).set(rest).where(eq(posts.id, id));

      
      await db.delete(postCategories).where(eq(postCategories.postId, id));
      if (categoryIds.length) {
        await db.insert(postCategories).values(
          categoryIds.map((cid) => ({ postId: id, categoryId: cid }))
        );
      }
      return { success: true };
    }),
  search: publicProcedure
  .input(
    z.object({
      query: z.string().optional(),
      categoryId: z.number().optional(),
      page: z.number().default(1),
    })
  )
  .query(async ({ input }) => {
    const { query, categoryId, page } = input;
    const limit = 6;
    const offset = (page - 1) * limit;

    // Build filter dynamically
    const where = [];
    if (query) where.push(ilike(posts.title, `%${query}%`));
    if (categoryId) {
      where.push(
        inArray(
          posts.id,
          db
            .select({ id: postCategories.postId })
            .from(postCategories)
            .where(eq(postCategories.categoryId, categoryId))
        )
      );
    }

    const postResults = await db.query.posts.findMany({
      where: and(...where),
      limit,
      offset,
      orderBy: (p) => desc(p.createdAt),
      with: {
        postCategories: { with: { category: true } },
      },
    });

    const total = await db.select({ count: sql<number>`count(*)` }).from(posts);

    return {
      posts: postResults.map((p) => ({
        ...p,
        categories: (p.postCategories as Array<{ category: any }>).map((pc) => pc.category),
        
      })),
      hasMore: total[0].count > offset + limit,
    };
  }),



  
});