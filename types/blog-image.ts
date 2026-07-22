export interface BlogImage {
  id: string;
  image: string;
  key: string;
  alt: string | null;
  link: string | null;
  isActive: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}
