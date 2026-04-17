import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartItem {
  inventoryId: string;
  name: string;
  stock: number;
  quantity: number;
  image?: string;
}

interface CartStore {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "quantity">) => void;
  removeItem: (inventoryId: string) => void;
  updateQty: (inventoryId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) => {
        const existing = get().items.find(
          (i) => i.inventoryId === item.inventoryId
        );
        if (existing) {
          set((s) => ({
            items: s.items.map((i) =>
              i.inventoryId === item.inventoryId
                ? { ...i, quantity: Math.min(i.quantity + 1, item.stock) }
                : i
            ),
          }));
        } else {
          set((s) => ({ items: [...s.items, { ...item, quantity: 1 }] }));
        }
      },
      removeItem: (id) =>
        set((s) => ({ items: s.items.filter((i) => i.inventoryId !== id) })),
      updateQty: (id, quantity) =>
        set((s) => ({
          items: s.items.map((i) =>
            i.inventoryId === id ? { ...i, quantity } : i
          ),
        })),
      clearCart: () => set({ items: [] }),
      totalItems: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
    }),
    { name: "nineventory-cart" }
  )
);
