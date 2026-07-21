export interface Brand {
  id: string;
  name: string;
  slug: string;
  logo: string | null;
  isFeatured: boolean;
  isActive: boolean;
}
