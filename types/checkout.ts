export type PaymentMethod = "COD" | "ONLINE";

export interface CheckoutPayload {
  paymentMethod: PaymentMethod;
  shippingFirstName: string;
  shippingLastName: string;
  shippingEmail: string;
  shippingPhone: string;
  shippingCountry: string;
  shippingState: string;
  shippingCity: string;
  shippingZipCode: string;
  shippingAddress1: string;
  shippingAddress2?: string;
  couponCode?: string;
}

export interface CheckoutResponse {
  message: string;
  order: {
    id: string;
    orderNumber: string;
    status: string;
    total: number;
  };
}
