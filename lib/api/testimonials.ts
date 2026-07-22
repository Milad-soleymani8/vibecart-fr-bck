import { apiFetch } from "./client";
import type { Testimonial } from "@/types/testimonial";

export function getActiveTestimonials() {
  return apiFetch<Testimonial[]>("/api/testimonials");
}
