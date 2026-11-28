import { useEffect, useState } from "react";
import type { CartItem, Product } from "../types";

const CART_KEY = "shopease_cart";

function loadCart(): CartItem[] {
    try {
        const saved = localStorage.getItem(CART_KEY);

        if (!saved) return [];

        const parsed: unknown = JSON.parse(saved);

        if (!Array.isArray(parsed)) return [];

        return parsed as CartItem[];
    } catch {
        return [];
    }
}

export function useCart() {
    const [cart, setCart] = useState<CartItem[]>(loadCart);

    useEffect(() => {
        localStorage.setItem(CART_KEY, JSON.stringify(cart));
    }, [cart]);

    function addToCart(product: Product) {
        setCart((previous) => {
            const existing = previous.find(
                (item) => item.product.id === product.id
            );

            if (existing) {
                if (existing.quantity >= product.stock) {
                    return previous;
                }

                return previous.map((item) => item.product.id === product.id ? { ...item, quantity: item.quantity +1 } : item);
            }

            if ( product.stock < 1 ) return previous;

            return [...previous, { product, quantity: 1 }];
        });
    }

    function removeFromCart(productId: number) {
        setCart((previous) =>
            previous.filter((item) => item.product.id !== productId)
        );
    }

    function updateQuantity(productId: number, quantity: number) {
    setCart((previous) =>
      previous.map((item) => {
        if (item.product.id !== productId) return item;

        return {
          ...item,
          quantity: Math.min(
            item.product.stock,
            Math.max(1, quantity)
          ),
        };
      })
    );
  }

  function clearCart() {
    setCart([]);
  }

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const cartTotal = cart.reduce(
    (total, item) =>
      total + item.product.price * item.quantity,
    0
  );

  return {
    cart,
    cartCount,
    cartTotal,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
  };
}

