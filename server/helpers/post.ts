// src/server/helpers/post.ts
import { appRouter } from "../../server/index";

// If you don't need session/auth, context can be empty
export async function getPostBySlug(slug: string) {
  return await appRouter.createCaller({}).post.getBySlug(slug);
}
