export interface Testimonial {
  id: string;
  key: string;
  name: string;
  instagramId: string | null;
  image: string | null;
  rating: number;
  comment: string;
  isActive: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}
