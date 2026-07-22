export interface CrazyDeal {
  id: string;
  title: string;
  key: string;
  description: string | null;
  image: string;
  discountText: string | null;
  buttonText: string | null;
  buttonUrl: string | null;
  isActive: boolean;
  sortOrder: number;
  startsAt: string | null;
  expiresAt: string | null;
  productId: string | null;
  createdAt: string;
  updatedAt: string;
}
