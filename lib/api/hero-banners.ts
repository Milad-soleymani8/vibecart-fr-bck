import { apiFetch } from "./client";
import type { HeroBanner, HeroBannerInput } from "@/types/hero-banner";

export function getActiveHeroBanners() {
  return apiFetch<HeroBanner[]>("/api/hero-banners");
}

export function getAllHeroBanners() {
  return apiFetch<HeroBanner[]>("/api/hero-banners?all=true");
}

export function createHeroBanner(data: HeroBannerInput) {
  return apiFetch<HeroBanner>("/api/hero-banners", {
    method: "POST",
    body: data,
  });
}

export function updateHeroBanner(id: string, data: Partial<HeroBannerInput>) {
  return apiFetch<HeroBanner>(`/api/hero-banners/${id}`, {
    method: "PATCH",
    body: data,
  });
}

export function deleteHeroBanner(id: string) {
  return apiFetch<HeroBanner>(`/api/hero-banners/${id}`, { method: "DELETE" });
}
