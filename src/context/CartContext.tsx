import type { ReactNode } from "react";
import { createContext, useContext } from "react";
import type { Product } from "../types/product";
import { useLocalStorage } from "../hooks/useLocalStorage";

interface CartContextType {
  cart: Product[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: number) => void;
}

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useLocalStorage<Product[]>("cart", []);

  const addToCart = (product: Product) => {
    setCart((prev) => [...prev, { ...product, cartId: Date.now() }]);
  };

  const removeFromCart = (id: number) => {
    setCart((prev) =>
      prev.filter((item) => (item.cartId ?? item.id) !== id),
    );
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}