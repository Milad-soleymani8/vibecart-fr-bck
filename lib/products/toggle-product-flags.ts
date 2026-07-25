import { prisma } from "@/lib/prisma";
import type { ToggleProductFlagsInput } from "@/lib/validations/product";
import { productInclude } from "./product-include";

export async function toggleProductFlags(
  slug: string,
  data: ToggleProductFlagsInput,
) {
  return prisma.product.update({
    where: { slug },
    data,
    include: productInclude,
  });
}
