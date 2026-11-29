import type { Product } from "@/types/product";

export type DeliveryMethod = "standard" | "express";

export type PaymentMethod = "cod" | "gcash" | "card";

export type OrderStatus = "placed" | "processing" | "completed" | "cancelled";

export interface OrderCustomer {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  province: string;
  postalCode: string;
}

export interface OrderItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  createdAt: string;

  customer: OrderCustomer;
  items: OrderItem[];

  deliveryMethod: DeliveryMethod;
  paymentMethod: PaymentMethod;

  subtotal: number;
  totalSavings: number;
  shippingFee: number;
  total: number;

  status: OrderStatus;
}
