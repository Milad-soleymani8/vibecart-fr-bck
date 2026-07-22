export type OrderStatus =
  | "PENDING"
  | "PROCESSING"
  | "PAID"
  | "SHIPPED"
  | "DELIVERED"
  | "CANCELLED";
export type PaymentMethod = "COD" | "ONLINE";

export interface OrderProductImage {
  id: string;
  image: string;
  alt: string | null;
  sortOrder: number;
}

export interface OrderProduct {
  id: string;
  title: string;
  slug: string;
  images: OrderProductImage[];
}

export interface OrderVariant {
  id: string;
  sku: string;
  size: string;
  price: number;
  originalPrice: number;
  discountPercent: number;
  product: OrderProduct;
}

export interface OrderItem {
  id: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  variantId: string;
  productTitle: string;
  variantName: string;
  variant: OrderVariant;
}

export interface OrderCoupon {
  id: string;
  code: string;
}

export interface OrderUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  subtotal: number;
  discount: number;
  shippingCost: number;
  total: number;
  shippingFirstName: string;
  shippingLastName: string;
  shippingEmail: string;
  shippingPhone: string;
  shippingCountry: string;
  shippingState: string;
  shippingCity: string;
  shippingZipCode: string;
  shippingAddress1: string;
  shippingAddress2: string | null;
  userId: string;
  couponId: string | null;
  createdAt: string;
  updatedAt: string;
  items: OrderItem[];
  user: OrderUser;
  coupon: OrderCoupon | null;
}
