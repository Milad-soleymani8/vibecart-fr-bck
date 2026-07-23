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
  productId: string | null;
}

export type CrazyDealInput = Omit<CrazyDeal, "id">;
