import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartItem {
  productId: string;
  slug: string;
  title: string;
  image: string;
  price: number;
  stock: number;
  servingSize?: string;
  flavor?: string;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  isDrawerOpen: boolean;
  addItem: (item: CartItem) => void;
  removeItem: (productId: string, servingSize?: string, flavor?: string) => void;
  updateQuantity: (productId: string, servingSize: string | undefined, flavor: string | undefined, quantity: number) => void;
  clearCart: () => void;
  openDrawer: () => void;
  closeDrawer: () => void;
  toggleDrawer: () => void;
  subtotal: () => number;
  totalItems: () => number;
}

function sameLine(a: CartItem, productId: string, servingSize?: string, flavor?: string): boolean {
  return a.productId === productId && a.servingSize === servingSize && a.flavor === flavor;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isDrawerOpen: false,

      addItem: (item) => {
        set((state) => {
          const existing = state.items.find((i) => sameLine(i, item.productId, item.servingSize, item.flavor));
          if (existing) {
            const maxQty = Math.min(existing.quantity + item.quantity, existing.stock);
            return {
              items: state.items.map((i) =>
                sameLine(i, item.productId, item.servingSize, item.flavor) ? { ...i, quantity: maxQty } : i
              ),
            };
          }
          return { items: [...state.items, item] };
        });
      },

      removeItem: (productId, servingSize, flavor) => {
        set((state) => ({
          items: state.items.filter((i) => !sameLine(i, productId, servingSize, flavor)),
        }));
      },

      updateQuantity: (productId, servingSize, flavor, quantity) => {
        set((state) => ({
          items: state.items
            .map((i) =>
              sameLine(i, productId, servingSize, flavor)
                ? { ...i, quantity: Math.max(1, Math.min(quantity, i.stock)) }
                : i
            )
            .filter((i) => i.quantity > 0),
        }));
      },

      clearCart: () => set({ items: [] }),
      openDrawer: () => set({ isDrawerOpen: true }),
      closeDrawer: () => set({ isDrawerOpen: false }),
      toggleDrawer: () => set((state) => ({ isDrawerOpen: !state.isDrawerOpen })),

      subtotal: () => get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),
      totalItems: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
    }),
    { name: "red-cherry-bakery-cart" }
  )
);
