import { create } from "zustand";
import { persist } from "zustand/middleware";

interface WishlistStore {
  items: number[];

  addToWishlist: (productId: number) => void;
  removeFromWishlist: (productId: number) => void;
  toggleWishlist: (productId: number) => void;
  isWishlisted: (productId: number) => boolean;
  clearWishlist: () => void;
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],

      addToWishlist: (productId) => {
        set((state) => {
          if (state.items.includes(productId)) {
            return state;
          }

          return {
            items: [...state.items, productId],
          };
        });
      },

      removeFromWishlist: (productId) => {
        set((state) => ({
          items: state.items.filter((id) => id !== productId),
        }));
      },

      toggleWishlist: (productId) => {
        const isAlreadyWishlisted = get().items.includes(productId);

        if (isAlreadyWishlisted) {
          get().removeFromWishlist(productId);
        } else {
          get().addToWishlist(productId);
        }
      },

      isWishlisted: (productId) => get().items.includes(productId),

      clearWishlist: () => set({ items: [] }),
    }),
    {
    name: "pixora-wishlist",
    skipHydration: true,
    }
  )
);
