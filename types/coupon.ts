export interface CouponPreview {
  subtotal: number;
  discount: number;
  shippingCost: number;
  total: number;
}

export interface Coupon {
  id: string;
  code: string;
  type: "PERCENTAGE" | "FIXED";
  value: number;
  minimumOrderAmount: number | null;
  maximumDiscount: number | null;
  usageLimit: number | null;
  usedCount: number;
  onePerUser: boolean;
  startsAt: string | null;
  expiresAt: string | null;
  isActive: boolean;
}

export type CouponInput = Omit<Coupon, "id" | "usedCount">;
