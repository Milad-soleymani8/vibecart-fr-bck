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
}

export type TestimonialInput = Omit<Testimonial, "id">;
