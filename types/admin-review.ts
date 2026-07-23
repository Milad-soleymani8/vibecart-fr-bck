export interface AdminReview {
  id: string;
  rating: number;
  title: string | null;
  comment: string;
  verified: boolean;
  status: "PENDING" | "APPROVED" | "REJECTED";
  createdAt: string;
  user: { id: string; firstName: string; lastName: string };
  product: { id: string; title: string; slug: string };
}
