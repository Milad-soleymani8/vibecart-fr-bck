import { CategoryWithRelations } from "./category-include";

export function formatCategory(category: CategoryWithRelations) {
  return {
    id: category.id,

    name: category.name,
    slug: category.slug,

    image: category.image,
    isFeatured: category.isFeatured,

    parent: category.parent,
    children: category.children,

    createdAt: category.createdAt,
    updatedAt: category.updatedAt,
  };
}
