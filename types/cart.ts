export interface CartProductImage {
  id: string;
  image: string;
  alt: string | null;
  sortOrder: number;
}

export interface CartProduct {
  id: string;
  title: string;
  slug: string;
  images: CartProductImage[];
}

export interface CartVariant {
  id: string;
  sku: string;
  size: string;
  price: number;
  originalPrice: number;
  discountPercent: number;
  stock: number;
  isDefault: boolean;
  isActive: boolean;
  product: CartProduct;
}

export interface CartItem {
  id: string;
  quantity: number;
  variantId: string;
  cartId: string;
  createdAt: string;
  variant: CartVariant;
}

export interface Cart {
  id: string;
  userId: string | null;
  guestToken: string | null;
  items: CartItem[];
  createdAt: string;
  updatedAt: string;
}

export interface CartLineItem {
  id: string;
  image: string;
  title: string;
  note: string;
  unitPrice: number;
  qty: number;
  stock: number;
}

export interface AddToCartPayload {
  variantId: string;
  quantity?: number;
}

export interface UpdateCartItemPayload {
  quantity: number;
}
