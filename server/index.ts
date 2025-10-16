import { router } from "./trpc";
import { postRouter } from "./routers/post";
import { categoryRouter } from "./routers/category";
import { uploadRouter } from "./routers/upload";
import { postCategoryRouter } from "./routers/postCategories";

export const appRouter = router({
  post: postRouter,
  category: categoryRouter,
  upload: uploadRouter,
  postCategories: postCategoryRouter,
});

export type AppRouter = typeof appRouter;
