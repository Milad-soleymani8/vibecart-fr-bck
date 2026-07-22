import { apiFetch } from "./client";
import type { BlogImage } from "@/types/blog-image";

export function getActiveBlogImages() {
  return apiFetch<BlogImage[]>("/api/blog-images");
}
