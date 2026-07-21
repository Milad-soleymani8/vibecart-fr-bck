export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string | null;
  isFeatured: boolean;
  isActive: boolean;
  parentId: string | null;
}
