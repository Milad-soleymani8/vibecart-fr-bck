"use client";
import { createContentHooks } from "@/lib/hooks/create-content-hooks";
import { testimonialApi } from "@/lib/api/testimonials";

export const {
  useActive: useActiveTestimonials,
  useAll: useAllTestimonials,
  useCreate: useCreateTestimonial,
  useUpdate: useUpdateTestimonial,
  useDelete: useDeleteTestimonial,
} = createContentHooks("testimonials", testimonialApi);
