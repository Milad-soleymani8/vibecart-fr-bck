"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export function createContentHooks<T, TInput>(
  key: string,
  api: ReturnType<
    typeof import("@/lib/api/content-crud").createContentApi<T, TInput>
  >,
) {
  const KEY = [key] as const;

  return {
    useActive: () =>
      useQuery({ queryKey: [...KEY, "active"], queryFn: api.getActive }),
    useAll: () => useQuery({ queryKey: [...KEY, "all"], queryFn: api.getAll }),
    useCreate: () => {
      const qc = useQueryClient();
      return useMutation({
        mutationFn: (data: TInput) => api.create(data),
        onSuccess: () => {
          qc.invalidateQueries({ queryKey: KEY });
          toast.success("Created.");
        },
        onError: (e) => toast.error(e instanceof Error ? e.message : "Failed."),
      });
    },
    useUpdate: () => {
      const qc = useQueryClient();
      return useMutation({
        mutationFn: ({ id, data }: { id: string; data: Partial<TInput> }) =>
          api.update(id, data),
        onSuccess: () => {
          qc.invalidateQueries({ queryKey: KEY });
          toast.success("Updated.");
        },
        onError: (e) => toast.error(e instanceof Error ? e.message : "Failed."),
      });
    },
    useDelete: () => {
      const qc = useQueryClient();
      return useMutation({
        mutationFn: (id: string) => api.remove(id),
        onSuccess: () => {
          qc.invalidateQueries({ queryKey: KEY });
          toast.success("Deleted.");
        },
        onError: (e) => toast.error(e instanceof Error ? e.message : "Failed."),
      });
    },
  };
}
