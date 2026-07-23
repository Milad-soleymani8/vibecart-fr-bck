"use client";
import { createContentHooks } from "@/lib/hooks/create-content-hooks";
import { blogImageApi } from "@/lib/api/blog-images";

export const {
  useActive: useActiveBlogImages,
  useAll: useAllBlogImages,
  useCreate: useCreateBlogImage,
  useUpdate: useUpdateBlogImage,
  useDelete: useDeleteBlogImage,
} = createContentHooks("blog-images", blogImageApi);
