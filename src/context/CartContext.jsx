import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { SEED_ORDERS } from "../data/products";

const CartContext = createContext(null);
const CART_KEY = "step_and_style_cart_v1";
const WISHLIST_KEY = "step_and_style_wishlist_v1";
const ORDERS_KEY = "step_and_style_orders_v1";

function readStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => readStorage(CART_KEY, []));
  const [wishlist, setWishlist] = useState(() => readStorage(WISHLIST_KEY, []));
  const [orders, setOrders] = useState(() => readStorage(ORDERS_KEY, SEED_ORDERS));
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {
      // ignore storage errors
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    } catch {
      // ignore storage errors
    }
  }, [orders]);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback((message, type = "success") => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-2), { id, message, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const addToCart = useCallback(
    (product, quantity = 1) => {
      setCart((prev) => {
        const existing = prev.find((item) => item.id === product.id);
        if (existing) {
          return prev.map((item) =>
            item.id === product.id
              ? { ...item, qty: item.qty + quantity }
              : item
          );
        }
        return [...prev, { ...product, qty: quantity }];
      });
      showToast(`Added "${product.name}" to bag`, "success");
    },
    [showToast]
  );

  const updateQty = useCallback((id, qty) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((item) => item.id !== id));
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty } : item))
    );
  }, []);

  const removeFromCart = useCallback(
    (id) => {
      setCart((prev) => prev.filter((item) => item.id !== id));
      showToast("Item removed from bag", "info");
    },
    [showToast]
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (productId, productName) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          showToast(
            productName
              ? `Removed "${productName}" from wishlist`
              : "Removed from wishlist",
            "info"
          );
          return prev.filter((id) => id !== productId);
        }
        showToast(
          productName
            ? `Saved "${productName}" to wishlist`
            : "Saved to wishlist",
          "heart"
        );
        return [productId, ...prev];
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback(
    (productId) => wishlist.includes(productId),
    [wishlist]
  );

  const placeOrder = useCallback(
    (orderPayload) => {
      const orderNum = Math.floor(1045 + Math.random() * 8900);
      const newOrder = {
        id: `SS-2026-${orderNum}`,
        status: "Pending",
        createdAt: new Date().toISOString(),
        ...orderPayload,
      };
      setOrders((prev) => [newOrder, ...prev]);
      setCart([]);
      showToast(`Order ${newOrder.id} confirmed!`, "success");
      return newOrder;
    },
    [showToast]
  );

  const updateOrderStatus = useCallback(
    (orderId, status) => {
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status } : o))
      );
      showToast(`Order ${orderId} marked as ${status}`, "info");
    },
    [showToast]
  );

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        updateQty,
        removeFromCart,
        clearCart,
        totalItems,
        totalPrice,
        wishlist,
        toggleWishlist,
        isWishlisted,
        orders,
        placeOrder,
        updateOrderStatus,
        toasts,
        showToast,
        dismissToast,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
