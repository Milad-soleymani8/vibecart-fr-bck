export interface AdminOrderItem {
  id: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  productTitle: string;
  variantName: string;
}

export interface AdminOrder {
  id: string;
  orderNumber: string;
  status: string;
  paymentMethod: string;
  subtotal: number;
  discount: number;
  shippingCost: number;
  total: number;
  createdAt: string;
  user: { id: string; firstName: string; lastName: string; email: string };
  items: AdminOrderItem[];
}

export interface AdminOrderListResponse {
  data: AdminOrder[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
