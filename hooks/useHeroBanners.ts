"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import {
  getActiveHeroBanners,
  getAllHeroBanners,
  createHeroBanner,
  updateHeroBanner,
  deleteHeroBanner,
} from "@/lib/api/hero-banners";
import type { HeroBannerInput } from "@/types/hero-banner";

const KEY = ["hero-banners"] as const;

export function useActiveHeroBanners() {
  return useQuery({
    queryKey: [...KEY, "active"],
    queryFn: getActiveHeroBanners,
  });
}

export function useAllHeroBanners() {
  return useQuery({ queryKey: [...KEY, "all"], queryFn: getAllHeroBanners });
}

export function useCreateHeroBanner() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: HeroBannerInput) => createHeroBanner(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: KEY });
      toast.success("Banner created.");
    },
    onError: (error) =>
      toast.error(
        error instanceof Error ? error.message : "Failed to create banner.",
      ),
  });
}

export function useUpdateHeroBanner() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: Partial<HeroBannerInput>;
    }) => updateHeroBanner(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: KEY });
      toast.success("Banner updated.");
    },
    onError: (error) =>
      toast.error(
        error instanceof Error ? error.message : "Failed to update banner.",
      ),
  });
}

export function useDeleteHeroBanner() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteHeroBanner(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: KEY });
      toast.success("Banner deleted.");
    },
    onError: (error) =>
      toast.error(
        error instanceof Error ? error.message : "Failed to delete banner.",
      ),
  });
}
