export interface Review {
  id: string;
  rating: number;
  title: string | null;
  comment: string;
  verified: boolean;
  status: "PENDING" | "APPROVED" | "REJECTED";
  createdAt: string;
  user: {
    id: string;
    firstName: string;
    lastName: string;
    avatar: string | null;
  };
}

export interface ReviewSummary {
  average: number;
  total: number;
  breakdown: { stars: number; count: number; percent: number }[];
}

export interface CreateReviewInput {
  rating: number;
  title?: string;
  comment: string;
}
