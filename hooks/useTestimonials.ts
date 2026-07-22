"use client";
import { useQuery } from "@tanstack/react-query";
import { getActiveTestimonials } from "@/lib/api/testimonials";

export function useActiveTestimonials() {
  return useQuery({
    queryKey: ["testimonials", "active"],
    queryFn: getActiveTestimonials,
  });
}
