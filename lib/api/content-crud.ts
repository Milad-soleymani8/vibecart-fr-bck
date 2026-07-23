import { apiFetch } from "./client";

export function createContentApi<T, TInput>(basePath: string) {
  return {
    getActive: () => apiFetch<T[]>(basePath),
    getAll: () => apiFetch<T[]>(`${basePath}?all=true`),
    create: (data: TInput) =>
      apiFetch<T>(basePath, { method: "POST", body: data }),
    update: (id: string, data: Partial<TInput>) =>
      apiFetch<T>(`${basePath}/${id}`, { method: "PATCH", body: data }),
    remove: (id: string) =>
      apiFetch<T>(`${basePath}/${id}`, { method: "DELETE" }),
  };
}
