"use client";
import { useQuery } from "@tanstack/react-query";
import { getActiveBlogImages } from "@/lib/api/blog-images";

export function useActiveBlogImages() {
  return useQuery({
    queryKey: ["blog-images", "active"],
    queryFn: getActiveBlogImages,
  });
}
