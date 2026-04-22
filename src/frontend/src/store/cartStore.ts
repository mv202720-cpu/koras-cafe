import { create } from "zustand";
import type { CartItem, MenuItem } from "../types";
import { cartItemPrice } from "../types";

interface CartState {
  items: CartItem[];
  couponCode: string;
  discount: number;
  isDrawerOpen: boolean;
  addItem: (menuItem: MenuItem, size: CartItem["size"]) => void;
  removeItem: (menuItemId: number, size: CartItem["size"]) => void;
  updateQuantity: (
    menuItemId: number,
    size: CartItem["size"],
    quantity: number,
  ) => void;
  clearCart: () => void;
  setCoupon: (code: string, discount: number) => void;
  removeCoupon: () => void;
  setDrawerOpen: (open: boolean) => void;
  getSubtotal: () => number;
  getTotal: () => number;
  getItemCount: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  couponCode: "",
  discount: 0,
  isDrawerOpen: false,

  addItem: (menuItem, size) => {
    set((state) => {
      const existing = state.items.find(
        (i) => i.menuItem.id === menuItem.id && i.size === size,
      );
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.menuItem.id === menuItem.id && i.size === size
              ? { ...i, quantity: i.quantity + 1 }
              : i,
          ),
        };
      }
      return { items: [...state.items, { menuItem, size, quantity: 1 }] };
    });
  },

  removeItem: (menuItemId, size) => {
    set((state) => ({
      items: state.items.filter(
        (i) => !(i.menuItem.id === menuItemId && i.size === size),
      ),
    }));
  },

  updateQuantity: (menuItemId, size, quantity) => {
    if (quantity <= 0) {
      get().removeItem(menuItemId, size);
      return;
    }
    set((state) => ({
      items: state.items.map((i) =>
        i.menuItem.id === menuItemId && i.size === size
          ? { ...i, quantity }
          : i,
      ),
    }));
  },

  clearCart: () => set({ items: [], couponCode: "", discount: 0 }),

  setCoupon: (code, discount) => set({ couponCode: code, discount }),

  removeCoupon: () => set({ couponCode: "", discount: 0 }),

  setDrawerOpen: (open) => set({ isDrawerOpen: open }),

  getSubtotal: () => {
    return get().items.reduce(
      (sum, item) => sum + cartItemPrice(item) * item.quantity,
      0,
    );
  },

  getTotal: () => {
    const subtotal = get().getSubtotal();
    const discount = get().discount;
    return Math.max(0, subtotal - discount);
  },

  getItemCount: () => {
    return get().items.reduce((sum, item) => sum + item.quantity, 0);
  },
}));
