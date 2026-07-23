export interface BlogImage {
  id: string;
  key: string;
  image: string;
  alt: string | null;
  link: string | null;
  isActive: boolean;
  sortOrder: number;
}

export type BlogImageInput = Omit<BlogImage, "id">;
