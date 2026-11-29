import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { Order } from "@/types/order";

interface OrderStore {
  orders: Order[];

  addOrder: (order: Order) => void;
  getOrderById: (orderId: string) => Order | undefined;
  clearOrders: () => void;
}

export const useOrderStore = create<OrderStore>()(
  persist(
    (set, get) => ({
      orders: [],

      addOrder: (order) => {
        set((state) => ({
          orders: [order, ...state.orders],
        }));
      },

      getOrderById: (orderId) => {
        return get().orders.find(
          (order) => order.id === orderId
        );
      },

      clearOrders: () => {
        set({ orders: [] });
      },
    }),
    {
      name: "pixora-orders",
      skipHydration: true,
    }
  )
);
