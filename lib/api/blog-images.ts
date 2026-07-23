import { createContentApi } from "./content-crud";
import type { BlogImage, BlogImageInput } from "@/types/blog-image";

export const blogImageApi = createContentApi<BlogImage, BlogImageInput>(
  "/api/blog-images",
);
