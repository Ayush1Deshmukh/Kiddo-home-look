import { create } from 'zustand';

export interface FlyingItem {
  id: string;
  uri: string;
  startX: number;
  startY: number;
  width: number;
  height: number;
}

interface CartState {
  items: Record<string, number>;
  totalCount: number;
  flyingItems: FlyingItem[];
}

interface CartActions {
  addItem: (productId: string) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
  getItemCount: (productId: string) => number;
  triggerFly: (uri: string, startX: number, startY: number, width: number, height: number) => void;
  removeFlyItem: (id: string) => void;
}

type CartStore = CartState & CartActions;

export const useCartStore = create<CartStore>((set, get) => ({
  items: {},
  totalCount: 0,
  flyingItems: [],

  triggerFly: (uri, startX, startY, width, height) => {
    const id = Date.now().toString() + Math.random().toString();
    set((state) => ({
      flyingItems: [...state.flyingItems, { id, uri, startX, startY, width, height }]
    }));
  },

  removeFlyItem: (id) => {
    set((state) => ({
      flyingItems: state.flyingItems.filter(item => item.id !== id)
    }));
  },

  addItem: (productId: string) => {
    set((state) => {
      const currentQty = state.items[productId] ?? 0;
      const updatedItems = { ...state.items, [productId]: currentQty + 1 };
      const newTotal = Object.values(updatedItems).reduce((sum, qty) => sum + qty, 0);
      return { items: updatedItems, totalCount: newTotal };
    });
  },

  removeItem: (productId: string) => {
    set((state) => {
      const currentQty = state.items[productId] ?? 0;
      if (currentQty === 0) return state; // nothing to remove
      const newQty = currentQty - 1;
      const updatedItems = { ...state.items, [productId]: newQty };
      if (newQty === 0) delete updatedItems[productId]; // clean up zero entries
      const newTotal = Object.values(updatedItems).reduce((sum, qty) => sum + qty, 0);
      return { items: updatedItems, totalCount: newTotal };
    });
  },

  clearCart: () => set({ items: {}, totalCount: 0 }),

  getItemCount: (productId: string) => get().items[productId] ?? 0,
}));

// CONVENIENCE SELECTORS — import and use these in components
// These are the ONLY ways components should read cart state.
export const selectItemCount = (productId: string) =>
  (state: CartStore) => state.items[productId] ?? 0;

export const selectTotalCount = (state: CartStore) => state.totalCount;
