import { prisma } from "@/lib/prisma";
import { createContentCrud } from "@/lib/content/content-crud-factory";

export const testimonialCrud = createContentCrud(prisma.testimonial);
