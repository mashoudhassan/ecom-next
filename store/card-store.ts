import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CardItem {
  id: string;
  name: string;
  description: string | null;
  imageUrl: string | null;
  price: number;
  quantity: number;
}

interface CardStore {
  items: CardItem[];
  addItem: (item: CardItem) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getTotalItems: () => number;
}

export const useCardStore = create<CardStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item: CardItem) =>
        set((state) => {
          const existingItem = state.items.find((i) => i.id === item.id);
          if (existingItem) {
            return {
              items: state.items.map((i) =>
                i.id === item.id
                  ? { ...i, quantity: i.quantity + item.quantity }
                  : i
              ),
            };
          }
          return { items: [...state.items, item] };
        }),
      removeItem: (id: string) =>
        set((state) => ({
          items: state.items
            .map((item) =>
              item.id === id ? { ...item, quantity: item.quantity - 1 } : item
            )
            .filter((item) => item.quantity > 0),
        })),
      clearCart: () => set({ items: [] }),
      getTotalPrice: () => {
        const items = get().items; // ← read the store
        return items.reduce(
          (total, item) => total + item.price * item.quantity,
          0
        );
      },
      getTotalItems: () => {
        const items = get().items;
        return items.reduce((total, item) => total + item.quantity, 0);
      },
    }),

    { name: "card-storage" }
  )
);
