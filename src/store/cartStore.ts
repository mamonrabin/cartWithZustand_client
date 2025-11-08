// store/cartStore.ts
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface Product {
  _id: string | number;
  title: string;
  price: number;
}
interface CartItem {
  product: Product;
  quantity: number;
}
interface CartState {
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (_id: string | number) => void;
  updateQuantity: (_id: string | number, quantity: number) => void;
  clearCart: () => void;
}

const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      cart: [],

      addToCart: (product) =>
        set((state) => {
          const existing = state.cart.find((i) => i.product._id === product._id);
          if (existing) {
            return {
              cart: state.cart.map((i) =>
                i.product._id === product._id ? { ...i, quantity: i.quantity + 1 } : i
              ),
            };
          }
          return { cart: [...state.cart, { product, quantity: 1 }] };
        }),

      removeFromCart: (_id) =>
        set((state) => ({
          cart: state.cart.filter((i) => i.product._id !== _id),
        })),

      updateQuantity: (_id, quantity) =>
        set((state) => ({
          cart: state.cart
            .map((i) => (i.product._id === _id ? { ...i, quantity } : i))
            .filter((i) => i.quantity > 0),
        })),

      clearCart: () => set({ cart: [] }),
    }),
    {
      name: "cart-storage",
      storage:
        typeof window !== "undefined"
          ? createJSONStorage(() => localStorage)
          : undefined,
      partialize: (state) => ({ cart: state.cart }),
      version: 1,
    }
  )
);

export default useCartStore;
