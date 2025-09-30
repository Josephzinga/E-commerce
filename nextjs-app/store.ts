import { create } from "zustand";
import { Product } from "./sanity.types";
import { persist } from "zustand/middleware";
import { StateCreator } from "zustand";

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CartState {
  items: CartItem[];
  addItem: (product: Product, qty?: number) => void;
  removeItem: (productId: string) => void;
  deleteCartProduct: (productId: string) => void;
  setQuantity: (productId: string, qty: number) => void;
  resetCart: () => void;
  hydrateItems: (items: CartItem[]) => void;
  getTotalPrice: () => number;
  getSubtotalPrice: () => number;
  getItemCount: (productId: string) => number;
  getItems: () => CartItem[];
}

const clampToInteger = (n: number) => Math.max(0, Math.floor(n));

export const createCartStore = (options?: {
  persistOption?: boolean;
  preLoadedItems?: CartItem[];
}) => {
  const initializer: StateCreator<CartState, [], [], CartState> = (
    set,
    get
  ) => ({
    items: options?.preLoadedItems ?? [],

    addItem: (product: Product, qty = 1) =>
      set((state: CartState) => {
        const quantityToAdd = clampToInteger(qty);
        const existing = state.items.find((i) => i.product._id === product._id);

        if (existing) {
          return {
            items: state.items.map((i) =>
              i.product._id === product._id
                ? { ...i, quantity: i.quantity + quantityToAdd }
                : i
            ),
          };
        }
        return {
          items: [...state.items, { product, quantity: quantityToAdd }],
        };
      }),

    removeItem: (productId: string) =>
      set((state: CartState) => ({
        items: state.items
          .map((it) =>
            it.product._id === productId
              ? { ...it, quantity: it.quantity - 1 }
              : it
          )
          .filter((it) => it.quantity > 0),
      })),

    deleteCartProduct: (productId: string) =>
      set((state: CartState) => ({
        items: state.items.filter(({ product }) => product?._id !== productId),
      })),

    setQuantity: (productId: string, qty: number) =>
      set((state: CartState) => {
        const normalized = clampToInteger(qty);
        if (normalized === 0) {
          return {
            items: state.items.filter((it) => it.product._id !== productId),
          };
        }
        return {
          items: state.items.map((it) =>
            it.product._id === productId ? { ...it, quantity: normalized } : it
          ),
        };
      }),

    resetCart: () => set({ items: [] }),

    hydrateItems: (items: CartItem[]) => set({ items: items ?? [] }),

    getTotalPrice: () =>
      get().items.reduce(
        (acc: number, item: CartItem) =>
          acc + (item.product.price ?? 0) * item.quantity,
        0
      ),

    getSubtotalPrice: () =>
      get().items.reduce((acc: number, item: CartItem) => {
        const price = item.product?.price ?? 0;
        const discountPercent = item.product?.discount ?? 0;
        const discountAmount = (discountPercent * price) / 100;
        const discountedPrice = price - discountAmount;
        return acc + discountedPrice * item.quantity;
      }, 0),

    getItemCount: (productId: string) => {
      const it = get().items.find((i: CartItem) => i.product._id === productId);
      return it ? it.quantity : 0;
    },

    getItems: () => get().items,
  });

  if (options?.persistOption && typeof window !== "undefined") {
    return create(
      persist(initializer, {
        name: "Cart-store",
        partialize: (s) => ({ items: s.items }),
      })
    );
  }

  return create(initializer);
};

const useCartStore = createCartStore({
  persistOption: typeof window !== "undefined",
});

export default useCartStore;
