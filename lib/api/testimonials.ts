import { createContentApi } from "./content-crud";
import type { Testimonial, TestimonialInput } from "@/types/testimonial";

export const testimonialApi = createContentApi<Testimonial, TestimonialInput>(
  "/api/testimonials",
);
