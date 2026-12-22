import { createContext, useContext, useEffect, useState } from 'react';

const CartContext = createContext(null);
const STORAGE_KEY = 'caffeine-cove-cart';

// Read any previously saved order back out of the browser.
const readStoredCart = () => {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    return [];
  }
};

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(readStoredCart);

  // Keep the saved copy in step with the cart.
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (error) {
      // Storage is unavailable, so the cart just won't survive a refresh.
    }
  }, [items]);

  const addItem = (item) => {
    setItems((current) => {
      const existing = current.find((entry) => entry.id === item.id);

      if (existing) {
        return current.map((entry) =>
          entry.id === item.id ? { ...entry, quantity: entry.quantity + 1 } : entry
        );
      }

      return [
        ...current,
        {
          id: item.id,
          name: item.name,
          price: item.price,
          image: item.image,
          quantity: 1
        }
      ];
    });
  };

  // Drops the item entirely once the last one is taken off.
  const decreaseItem = (id) => {
    setItems((current) =>
      current.flatMap((entry) => {
        if (entry.id !== id) return [entry];
        return entry.quantity > 1 ? [{ ...entry, quantity: entry.quantity - 1 }] : [];
      })
    );
  };

  const removeItem = (id) => {
    setItems((current) => current.filter((entry) => entry.id !== id));
  };

  const clearCart = () => setItems([]);

  const getQuantity = (id) => {
    const entry = items.find((item) => item.id === id);
    return entry ? entry.quantity : 0;
  };

  const totalItems = items.reduce((sum, entry) => sum + entry.quantity, 0);
  const totalPrice = items.reduce((sum, entry) => sum + entry.price * entry.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        decreaseItem,
        removeItem,
        clearCart,
        getQuantity,
        totalItems,
        totalPrice
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart must be used inside a CartProvider');
  }

  return context;
};
